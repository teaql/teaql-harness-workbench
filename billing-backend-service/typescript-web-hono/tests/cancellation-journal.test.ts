import { spawnSync } from 'node:child_process';
import test from 'node:test';
import assert from 'node:assert/strict';
import { copyFile, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import Database from 'better-sqlite3';
import { CancellationService } from '../src/cancellation-service';
import { CancellationSnapshot } from '../src/paddle-cancellation';
import { BillingError } from '../src/billing-contracts';
import { BillingService } from '../src/billing-service';
import { BillingRuntime } from '../src/billing-runtime';
import { createBillingApp } from '../src/billing-app';
import { fixture, id, prices, now, secret } from './fixtures';
const end='2026-12-28T10:00:00Z';const confirmation={confirm:true,expectedPeriodEnd:end};
const body=(r:Response)=>r.json() as Promise<Record<string,any>>;
async function setup(){
  const f=await fixture();
  try{
    await f.checkout();await f.post(f.event());
    const provider={posts:0,reads:0,state:{subscriptionId:id('sub',1),customerId:id('ctm',1),priceId:id('pri',1),status:'active',periodEndsAt:end,scheduledCancelAt:null} as CancellationSnapshot,
      async cancellationState(_id:string){this.reads++;return structuredClone(this.state);},
      async cancelAtPeriodEnd(_id:string){this.posts++;this.state.scheduledCancelAt=end;return structuredClone(this.state);}};
    const build=(fault?:(stage:string)=>void)=>{const service=new CancellationService(f.service,provider,{fault});
      const app=createBillingApp(f.service,f.webhooks,secret,now,{cancellations:service});return{service,app};};
    const {service,app}=build();
    const request=(path='cancellation',method='GET',role='owner',input?:object,target=app,org=f.orgA)=>target.request(`/v1/organizations/${org}/${path}`,{
      method,headers:{authorization:role,'content-type':'application/json'},...(input===undefined?{}:{body:JSON.stringify(input)}),});
    const history=async(target=app,role='finance')=>{const r=await request('cancellation-commands','GET',role,undefined,target);assert.equal(r.status,200);return(await body(r)).commands as Record<string,any>[];};
    return{...f,provider,service,app,build,request,history};
  }catch(error){await f.cleanup();throw error;}
}
type Fixture=Awaited<ReturnType<typeof setup>>;
const check=(name:string,run:(f:Fixture)=>Promise<void>)=>test(name,async()=>{const f=await setup();try{await run(f);}finally{await f.cleanup();}});
async function reopened(f:Fixture){
  const destination=join(f.dir,'reopened.sqlite'),db=new Database(f.runtime.filename);
  try{await db.backup(destination);}finally{db.close();}
  const runtime=new BillingRuntime(destination);await runtime.initialize();
  const billing=new BillingService(runtime,f.gateway,f.paddle,prices,now),service=new CancellationService(billing,f.provider);
  return{runtime,service,app:createBillingApp(billing,f.webhooks,secret,now,{cancellations:service})};
}
check('a confirmed cancellation has one durable record with the original Finance actor and no provider customer data',async f=>{
  const result=await f.request('cancellation','POST','finance',confirmation);assert.equal(result.status,200);
  const rows=await f.history();assert.equal(rows.length,1);assert.equal(rows[0].state,'CONFIRMED');assert.equal(rows[0].resultCode,'PROVIDER_CONFIRMED');
  assert.equal(rows[0].actorSubject,f.people.finance.userId);assert.equal(rows[0].expectedPeriodEnd,new Date(end).toISOString());
  assert(!JSON.stringify(rows).includes('ctm_'));assert(!JSON.stringify(rows).includes('pri_'));assert(!JSON.stringify(rows).includes('sub_'));
  assert.equal((await f.request('cancellation','POST','owner',confirmation)).status,200);assert.equal((await f.history()).length,1);assert.equal(f.provider.posts,1);
});
check('history can be read while provider is unavailable and still enforces Finance and Organization permissions',async f=>{
  await f.request('cancellation','POST','owner',confirmation);const before=f.provider.reads;
  f.provider.cancellationState=async()=>{throw Error('outage');};assert.equal((await f.history()).length,1);assert.equal(f.provider.reads,before);
  for(const role of ['developer','admin','unknown'])assert([401,403].includes((await f.request('cancellation-commands','GET',role)).status));
  assert.equal((await f.request('cancellation-commands','GET','finance',undefined,f.app,f.orgB)).status,403);
});
check('a lost provider response is UNCERTAIN, then a matching readback is OBSERVED rather than falsely labeled a direct confirmation',async f=>{
  f.provider.cancelAtPeriodEnd=async()=>{f.provider.posts++;f.provider.state.scheduledCancelAt=end;throw Error('lost');};
  assert.equal((await f.request('cancellation','POST','owner',confirmation)).status,503);assert.equal((await f.history())[0].state,'UNCERTAIN');
  assert.equal((await f.request()).status,200);const row=(await f.history())[0];assert.equal(row.state,'OBSERVED');assert.equal(row.resultCode,'SCHEDULE_OBSERVED');assert.equal(f.provider.posts,1);
});
check('the original provider confirmation supersedes a concurrent readback observation', async f => {
  let releaseResponse!: () => void;
  let markScheduled!: () => void;
  const responseGate = new Promise<void>(resolve => { releaseResponse = resolve; });
  const scheduled = new Promise<void>(resolve => { markScheduled = resolve; });
  const cancel = f.provider.cancelAtPeriodEnd.bind(f.provider);
  f.provider.cancelAtPeriodEnd = async subscription => {
    const result = await cancel(subscription);
    markScheduled();
    await responseGate;
    return result;
  };

  const response = Promise.resolve(f.request('cancellation', 'POST', 'owner', confirmation));
  try {
    const observedBeforeResponse = await Promise.race([scheduled.then(() => true), response.then(() => false)]);
    assert.equal(observedBeforeResponse, true);
    assert.equal((await f.request('cancellation', 'GET', 'finance')).status, 200);
    const before = await f.history();
    assert.equal(before.length, 1);
    assert.equal(before[0].state, 'OBSERVED');
    assert.equal(before[0].resultCode, 'SCHEDULE_OBSERVED');
  } finally {
    releaseResponse();
    await response;
  }
  assert.equal((await response).status, 200);
  const after = await f.history();
  assert.equal(after.length, 1);
  assert.equal(after[0].state, 'CONFIRMED');
  assert.equal(after[0].resultCode, 'PROVIDER_CONFIRMED');
  assert.equal(f.provider.posts, 1);
});
check('negative readback leaves uncertainty durable and cannot authorize another POST',async f=>{
  f.provider.cancelAtPeriodEnd=async()=>{f.provider.posts++;throw Error('timeout before known acceptance');};
  assert.equal((await f.request('cancellation','POST','owner',confirmation)).status,503);await f.request();
  let row=(await f.history())[0];assert.equal(row.state,'UNCERTAIN');assert.equal(row.resultCode,'NOT_CONFIRMED_BY_READBACK');
  const again=await f.request('cancellation','POST','owner',confirmation);assert.equal(again.status,409);assert.equal((await body(again)).error,'CANCELLATION_RECONCILIATION_REQUIRED');assert.equal(f.provider.posts,1);
});
check('a definitive provider rejection is recorded and a new explicit confirmation creates a separate attempt',async f=>{
  f.provider.cancelAtPeriodEnd=async()=>{f.provider.posts++;throw new BillingError(409,'PADDLE_CANCELLATION_REJECTED');};
  assert.equal((await f.request('cancellation','POST','owner',confirmation)).status,409);assert.equal((await f.history())[0].state,'REJECTED');
  assert.equal((await f.request('cancellation','POST','owner',confirmation)).status,409);assert.equal((await f.history()).length,2);assert.equal(f.provider.posts,2);
});
check('a failure inside intent preparation rolls back the record and audit before any provider call',async f=>{
  const broken=f.build(stage=>{if(stage==='command-prepared')throw Error('injected');});const before=f.audit.length;
  assert.equal((await f.request('cancellation','POST','owner',confirmation,broken.app)).status,500);
  assert.equal((await f.history()).length,0);assert.equal(f.audit.length,before);assert.equal(f.provider.posts,0);
});
check('an interruption after intent commit survives a fresh runtime and blocks another command even after negative readback',async f=>{
  const broken=f.build(stage=>{if(stage==='before-provider')throw Error('interrupted before dispatch');});
  assert.equal((await f.request('cancellation','POST','owner',confirmation,broken.app)).status,500);assert.equal((await f.history())[0].state,'PREPARED');
  const second=await reopened(f);try{
    assert.equal((await f.history(second.app))[0].state,'PREPARED');
    assert.equal((await f.request('cancellation','POST','owner',confirmation,second.app)).status,409);assert.equal(f.provider.posts,0);
    await f.request('cancellation','GET','finance',undefined,second.app);assert.equal((await f.history(second.app))[0].state,'UNCERTAIN');
    assert.equal((await f.request('cancellation','POST','owner',confirmation,second.app)).status,409);assert.equal(f.provider.posts,0);
  }finally{await second.runtime.close();}
});
check('an interruption after provider acceptance is observed after reopening without another POST',async f=>{
  const broken=f.build(stage=>{if(stage==='after-provider')throw Error('interrupted after acceptance');});
  assert.equal((await f.request('cancellation','POST','owner',confirmation,broken.app)).status,500);assert.equal((await f.history())[0].state,'PREPARED');assert.equal(f.provider.posts,1);
  const second=await reopened(f);try{
    const response=await f.request('cancellation','GET','finance',undefined,second.app);assert.equal(response.status,200);
    const rows=await f.history(second.app);assert.equal(rows[0].state,'OBSERVED');assert.equal(rows[0].actorSubject,f.people.owner.userId);
    assert.equal((await f.request('cancellation','POST','finance',confirmation,second.app)).status,200);assert.equal(f.provider.posts,1);
  }finally{await second.runtime.close();}
});
check('result-save failure keeps the prior durable intent and rolls back the attempted final audit',async f=>{
  const broken=f.build(stage=>{if(stage==='command-finalized')throw Error('result store failed');});
  const before=f.audit.length;assert.equal((await f.request('cancellation','POST','owner',confirmation,broken.app)).status,503);
  assert.equal((await f.history())[0].state,'PREPARED');assert(f.audit.length>before);assert.equal(f.provider.posts,1);
  await f.request();assert.equal((await f.history())[0].state,'OBSERVED');
});
check('readback transaction failure leaves the command uncertain and a later read can reconcile it',async f=>{
  f.provider.cancelAtPeriodEnd=async()=>{f.provider.posts++;f.provider.state.scheduledCancelAt=end;throw Error('lost');};
  await f.request('cancellation','POST','owner',confirmation);const before=f.audit.length;
  const broken=f.build(stage=>{if(stage==='command-reconciled')throw Error('readback write failed');});
  assert.equal((await f.request('cancellation','GET','finance',undefined,broken.app)).status,500);assert.equal((await f.history())[0].state,'UNCERTAIN');assert.equal(f.audit.length,before);
  await f.request();assert.equal((await f.history())[0].state,'OBSERVED');assert.equal(f.provider.posts,1);
});
check('a canceled provider state with no matching date does not fabricate confirmation of the original command',async f=>{
  f.provider.cancelAtPeriodEnd=async()=>{f.provider.posts++;throw Error('lost');};await f.request('cancellation','POST','owner',confirmation);
  f.provider.state.status='canceled';f.provider.state.periodEndsAt=null;await f.request();
  const row=(await f.history())[0];assert.equal(row.state,'UNCERTAIN');assert.equal(row.resultCode,'CANCELED_DATE_UNAVAILABLE');
});
check('history is bounded to the newest twenty attempts and contains no raw exception text',async f=>{
  f.provider.cancelAtPeriodEnd=async()=>{f.provider.posts++;throw new BillingError(409,'PADDLE_CANCELLATION_REJECTED');};
  for(let i=0;i<23;i++)assert.equal((await f.request('cancellation','POST','owner',confirmation)).status,409);
  const rows=await f.history();assert.equal(rows.length,20);assert.equal(new Set(rows.map(row=>row.commandKey)).size,20);assert(rows.every(row=>row.resultCode==='PROVIDER_REJECTED'));
});
check('independent service instances sharing a database cannot dispatch the same unresolved operation twice',async f=>{
  f.provider.cancelAtPeriodEnd=async()=>{f.provider.posts++;throw Error('uncertain');};const second=f.build();
  const responses=await Promise.all([f.request('cancellation','POST','owner',confirmation),f.request('cancellation','POST','finance',confirmation,second.app)]);
  assert.deepEqual(responses.map(r=>r.status).sort(),[409,503]);assert.equal(f.provider.posts,1);assert.equal((await f.history()).length,1);
});
check('the old-schema paid database gains command tables without altering paid access or its source fixture',async f=>{
  const source=join(__dirname,'fixtures/day-six-billing.sqlite'),before=await readFile(source),filename=join(f.dir,'legacy.sqlite');await copyFile(source,filename);
  const old=new Database(filename,{readonly:true});try{assert.equal((old.prepare("select count(*) as n from sqlite_master where name='cancellation_command_data'").get() as {n:number}).n,0);}finally{old.close();}
  const runtime=new BillingRuntime(filename);try{
    await runtime.initialize();const billing=new BillingService(runtime,f.gateway,f.paddle,prices,now),commands=new CancellationService(billing,f.provider);
    const request=new Request('http://billing/',{headers:{authorization:'owner'}});
    const view=await billing.view(request,f.orgA,'developer.requests.execute');assert.equal(view.plan,'PLUS');assert.equal(view.validUntil,end);
    const post=new Request('http://billing/',{method:'POST',headers:{authorization:'owner'}});await commands.cancel(post,f.orgA,end);
    const history=await commands.history(request,f.orgA);assert.equal(history.commands[0].state,'CONFIRMED');
    assert.deepEqual(await readFile(source),before);
  }finally{await runtime.close();}
});

check('an independent Node process reads the durable command with no shared JavaScript state',async f=>{
  await f.request('cancellation','POST','finance',confirmation);
  const snapshot=join(f.dir,'process.sqlite'),db=new Database(f.runtime.filename);try{await db.backup(snapshot);}finally{db.close();}
  const account=await f.service.billing.account(f.runtime.context('process-test'),f.orgA);assert(account?.id);
  const child=spawnSync(process.execPath,['-r','ts-node/register',join(__dirname,'journal-process-reader.cjs'),snapshot,String(account.id)],{
    cwd:join(__dirname,'..'),encoding:'utf8',timeout:60000,env:{...process.env,TEAQL_LOG_ENDPOINT:join(f.dir,'child-runtime.jsonl')},maxBuffer:1024*1024});
  assert.equal(child.status,0,child.stderr);const line=child.stdout.split('\n').find(s=>s.startsWith('COMMAND_PROCESS_RESULT '));assert(line);
  const rows=JSON.parse(line.slice('COMMAND_PROCESS_RESULT '.length));assert.equal(rows.length,1);assert.equal(rows[0].state,'CONFIRMED');assert.equal(rows[0].actorSubject,f.people.finance.userId);
});
