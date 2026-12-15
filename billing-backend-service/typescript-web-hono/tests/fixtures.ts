import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createHmac } from 'node:crypto';
import { IamRuntime } from '../../../iam-backend-service/typescript-web-hono/src/iam-runtime';
import { IamService } from '../../../iam-backend-service/typescript-web-hono/src/iam-service';
import { BILLING_PERMISSIONS, DEVELOPER_PERMISSIONS } from '../../../iam-backend-service/typescript-web-hono/src/iam-policy';
import { BillingRuntime } from '../src/billing-runtime';
import { BillingService } from '../src/billing-service';
import { WebhookService } from '../src/webhook-service';
import { createBillingApp } from '../src/billing-app';
import { IamGateway, PaddleGateway, PriceSpec } from '../src/billing-contracts';
export const id = (prefix: string, n: number) => prefix + '_' + String(n).padStart(26,'0');
export const prices: PriceSpec[] = [{ priceId: id('pri',1), plan: 'PLUS', interval: 'month' },
  { priceId: id('pri',2), plan: 'PRO', interval: 'month' }];
export const secret = 'local-test-signature-key-not-a-paddle-credential';
export const now = () => Date.parse('2026-11-28T10:00:00Z');
export function sign(raw: string, time = Math.floor(now()/1000), key = secret) {
  return 'ts=' + time + ';h1=' + createHmac('sha256',key).update(time+':'+raw).digest('hex');
}
export class LocalPaddle implements PaddleGateway {
  calls: { correlation: string; price: PriceSpec; transactionId: string }[] = [];
  async create(price: PriceSpec, correlation: string) {
    const transactionId = id('txn',this.calls.length+1);
    this.calls.push({ correlation, price, transactionId });
    return { transactionId, checkoutUrl: 'https://checkout.example.test/' + transactionId };
  }
  async resume(transactionId: string, priceId: string, correlation: string) {
    const saved = this.calls.find(call => call.transactionId === transactionId);
    if (!saved || saved.price.priceId !== priceId || saved.correlation !== correlation) {
      throw new Error('Missing matching synthetic checkout');
    }
    return { transactionId, checkoutUrl: 'https://checkout.example.test/' + transactionId };
  }
}
export async function fixture() {
  const dir = mkdtempSync(join(tmpdir(),'teaql-day2-test-'));
  const iamRuntime = new IamRuntime(join(dir,'iam.sqlite'));
  const audit: Readonly<Record<string,unknown>>[] = [];
  const runtime = new BillingRuntime(join(dir,'billing.sqlite'), e => audit.push(e));
  try {
  await iamRuntime.initialize([...BILLING_PERMISSIONS,...DEVELOPER_PERMISSIONS]); await runtime.initialize();
  const iamService = new IamService(iamRuntime);
  const people = {} as Record<'owner'|'finance'|'developer'|'outsider'|'admin', { userId: string }>;
  let seq = 1;
  for (const role of ['owner','finance','developer','outsider','admin'] as const) {
    people[role] = { userId: await iamService.provisionUser('github-user-'+seq++,role,role+'@example.test') };
  }
  const teamA = await iamService.createTeam(people.owner,{name:'Acme',slug:'acme'});
  const teamB = await iamService.createTeam(people.outsider,{name:'Other',slug:'other'});
  const orgA = String(teamA.id), orgB = String(teamB.id);
  const financeMember = await iamService.addMember(people.owner,orgA,people.finance.userId,['FINANCE']);
  await iamService.addMember(people.owner,orgA,people.developer.userId,['DEVELOPER']);
  await iamService.addMember(people.owner,orgA,people.admin.userId,['ADMIN']);
  const gateway: IamGateway = {
    async authenticate(request) { return people[request.headers.get('authorization') as keyof typeof people]; },
    async allowed(_request, actor, org, permission) {
      try { return await iamService.checkPermission(actor,org,permission); } catch { return false; }
    },
  };
  const paddle = new LocalPaddle(); const service = new BillingService(runtime,gateway,paddle,prices,now);
  const webhooks = new WebhookService(runtime,prices,undefined,now);
  const app = createBillingApp(service,webhooks,secret,now);
  const request = (path: string, method = 'GET', role = 'owner', input?: object) => app.request(path,{
    method,headers:{authorization:role,'content-type':'application/json'},...(input?{body:JSON.stringify(input)}:{}),
  });
  const checkout = (org = orgA, role = 'owner', plan = 'PLUS') => request('/v1/organizations/'+org+'/checkout','POST',role,{plan,interval:'month'});
  function event(call = 0, eventNumber = 1, subscriptionNumber = call+1): Record<string,any> {
    const c = paddle.calls[call];
    return { event_id:id('evt',eventNumber),notification_id:id('ntf',eventNumber),event_type:'transaction.completed',
      occurred_at:new Date(now()).toISOString(),data:{id:c.transactionId,customer_id:id('ctm',call+1),subscription_id:id('sub',subscriptionNumber),
        billing_period:{starts_at:new Date(now()).toISOString(),ends_at:'2026-12-28T10:00:00Z'},status:'completed',collection_mode:'automatic',currency_code:'USD',origin:'api',custom_data:{checkout_key:c.correlation},
        items:[{quantity:1,price:{id:c.price.priceId,billing_cycle:{interval:c.price.interval,frequency:1},trial_period:null}}] } };
  }
  const post = (event: object, target = app) => { const raw=JSON.stringify(event);return target.request('/webhooks/paddle',{
    method:'POST',headers:{'content-type':'application/json','paddle-signature':sign(raw)},body:raw,
  }); };
  return { dir,iamRuntime,iamService,runtime,audit,people,orgA,orgB,financeMember,gateway,paddle,service,webhooks,app,request,checkout,event,post,
    async cleanup(){await runtime.close();await iamRuntime.close();rmSync(dir,{recursive:true,force:true});} };
  } catch (error) {
    await runtime.close(); await iamRuntime.close(); rmSync(dir,{recursive:true,force:true}); throw error;
  }
}
