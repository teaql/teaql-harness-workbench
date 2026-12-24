import test from 'node:test';
import assert from 'node:assert/strict';
import { fixture, prices, now, secret, id } from './fixtures';
import { CancellationService } from '../src/cancellation-service';
import { SessionService, csrfToken } from '../../../iam-backend-service/typescript-web-hono/src/session-service';
import { authConfig } from '../../../iam-backend-service/typescript-web-hono/src/auth-config';
import { GitHubOAuth } from '../../../iam-backend-service/typescript-web-hono/src/github-oauth';
import { createBrowserApp } from '../../../iam-backend-service/typescript-web-hono/src/browser-app';
import { BillingService } from '../src/billing-service';
import { HttpIamGateway } from '../src/iam-gateway';
import { createBillingApp } from '../src/billing-app';
async function browserFixture(){
  const f=await fixture();const origin='http://127.0.0.1:3110',billingOrigin='http://127.0.0.1:3111';
  const sessions=new SessionService(f.iamRuntime),config=authConfig({IAM_ORIGIN:origin});
  const credentials={} as Record<string,{cookie:string;csrf:string}>;
  for(const [name,person]of Object.entries(f.people)){
    const s=await sessions.issue(person.userId,3600,undefined,'LOCAL_DEMO');credentials[name]={cookie:`teaql_session=${s.token}`,csrf:csrfToken(s.token)};
  }
  let iamApp:ReturnType<typeof createBrowserApp>;let down=false,calls=0,loseCancellationResponse=false;
  const iamTransport:typeof fetch=async(input,init)=>iamApp.fetch(new Request(String(input),init));
  const service=new BillingService(f.runtime,new HttpIamGateway(origin,iamTransport),f.paddle,prices,now);
  const cancellationProvider={reads:0,cancels:0,scheduled:false,
    async cancellationState(subscriptionId:string){this.reads++;return{subscriptionId,customerId:id('ctm',1),priceId:id('pri',1),status:'active' as const,periodEndsAt:'2026-12-28T10:00:00Z',scheduledCancelAt:this.scheduled?'2026-12-28T10:00:00Z':null};},
    async cancelAtPeriodEnd(subscriptionId:string){this.cancels++;this.scheduled=true;return this.cancellationState(subscriptionId);},
  };
  const billingApp=createBillingApp(service,f.webhooks,secret,now,{mode:'local-fixture',cancellations:new CancellationService(service,cancellationProvider)});
  const transport:typeof fetch=async(input,init)=>{calls++;if(down)throw Error('test outage');
    const response=await billingApp.fetch(new Request(String(input),init));
    if(loseCancellationResponse&&init?.method==='POST'&&String(input).endsWith('/cancellation')){loseCancellationResponse=false;throw Error('response lost after command');}
    return response;
  };
  const invitations: string[] = [];
  iamApp=createBrowserApp(f.iamService,sessions,new GitHubOAuth(config),config,undefined,{origin:billingOrigin,transport},
    async mail => { invitations.push(mail.token); });
  const request=(path:string,role='owner',method='GET',body?:object,extra:Record<string,string>={})=>iamApp.request(origin+path,{
    method,headers:{cookie:credentials[role]?.cookie??'',...(method==='GET'?{}:{origin,'x-csrf-token':credentials[role]?.csrf??'','content-type':'application/json'}),...extra},
    ...(body===undefined?{}:{body:JSON.stringify(body)}),
  });
  return{...f,iamApp,billingApp,sessions,request,credentials,invitations,cancellationProvider,get calls(){return calls;},setDown(){down=true;},loseNextCancellationResponse(){loseCancellationResponse=true;}};
}
const check=(name:string,run:(f:Awaited<ReturnType<typeof browserFixture>>)=>Promise<void>)=>test(name,async()=>{
  const f=await browserFixture();try{await run(f);}finally{await f.cleanup();}
});
check('one recipient session gets Finance in A and Developer in B only after each separate acceptance', async f => {
  const email = 'recipient@example.test';
  for (const [team, sender, role] of [[f.orgA, 'owner', 'FINANCE'], [f.orgB, 'outsider', 'DEVELOPER']]) {
    assert.equal((await f.request('/v1/teams/' + team + '/invitations', sender, 'POST', { email, role })).status, 201);
  }
  const userId = await f.iamService.provisionUser('github-user-1251', 'recipient', email);
  const session = await f.sessions.issue(userId, 3600, undefined, 'LOCAL_DEMO');
  f.credentials.recipient = { cookie: 'teaql_session=' + session.token, csrf: csrfToken(session.token) };
  const reads = async () => {
    const statuses = [];
    for (const org of [f.orgA, f.orgB]) for (const resource of ['subscription', 'entitlement']) {
      statuses.push((await f.request('/billing/v1/organizations/' + org + '/' + resource, 'recipient')).status);
    }
    return statuses;
  };
  const accept = (index: number) => f.request('/v1/me/invitations/accept', 'recipient', 'POST', { token: f.invitations[index] });
  assert.deepEqual(await reads(), [403,403,403,403]);
  assert.equal((await accept(1)).status, 200);
  assert.deepEqual(await reads(), [403,403,403,200]);
  const accepted = await accept(0);
  assert.equal(accepted.status, 200);
  assert.deepEqual(await reads(), [200,403,403,200]);
  assert.equal((await accept(0)).status, 404);
  await f.iamService.removeMember(f.people.owner, f.orgA, (await accepted.json()).membershipId);
  assert.deepEqual(await reads(), [403,403,403,200]);
  assert.equal(f.paddle.calls.length, 0);
});
check('same-origin Owner checkout follows READY → COMPLETED only after signed webhook',async f=>{
  const base=`/billing/v1/organizations/${f.orgA}`;
  const before=await(await f.request(base+'/subscription')).json();assert.equal(before.currentPlan,'FREE');assert.equal(before.checkout,null);
  assert.equal((await f.request(base+'/checkout','owner','POST',{plan:'PLUS',interval:'month'})).status,201);
  const pending=await(await f.request(base+'/subscription')).json();assert.equal(pending.currentPlan,'FREE');assert.equal(pending.checkout.state,'READY');
  assert.equal((await f.request('/?organization='+f.orgA+'&checkout=return')).status,200);
  assert.equal((await(await f.request(base+'/subscription')).json()).currentPlan,'FREE');
  assert.equal((await f.post(f.event(),f.billingApp)).status,200);
  const confirmed=await(await f.request(base+'/subscription')).json();assert.equal(confirmed.currentPlan,'PLUS');assert.equal(confirmed.checkout.state,'COMPLETED');assert.equal(confirmed.validUntil,'2026-12-28T10:00:00Z');
});
check('Finance can continue the recorded checkout through the same-origin proxy', async f => {
  const prefix = `/billing/v1/organizations/${f.orgA}/checkout`;
  const initial = await f.request(prefix, 'finance', 'POST', { plan: 'PLUS', interval: 'month' });
  assert.equal(initial.status, 201);
  const first = await initial.json();
  const resumed = await f.request(prefix + '/resume', 'finance', 'POST', {});
  assert.equal(resumed.status, 200);
  assert.deepEqual(await resumed.json(), first);
  assert.equal(f.paddle.calls.length, 1);
});
check('Finance and Developer permissions remain separated through proxy and real session adapters',async f=>{
  const base=`/billing/v1/organizations/${f.orgA}`;
  assert.equal((await f.request(base+'/checkout','finance','POST',{plan:'PLUS',interval:'month'})).status,201);await f.post(f.event(),f.billingApp);
  assert.equal((await f.request(base+'/subscription','finance')).status,200);
  assert.equal((await f.request(base+'/entitlement','finance')).status,403);
  assert.equal((await f.request(base+'/subscription','developer')).status,403);
  assert.equal((await f.request(base+'/checkout','developer','POST',{plan:'PLUS',interval:'month'})).status,403);
  assert.equal((await(await f.request(base+'/entitlement','developer')).json()).plan,'PLUS');
});
check('same-origin routes reject cross-Organization access and role revocation without cached grants',async f=>{
  for(const role of ['owner','finance','developer'])for(const suffix of ['subscription','entitlement'])assert.equal((await f.request(`/billing/v1/organizations/${f.orgB}/${suffix}`,role)).status,403);
  assert.equal((await f.request(`/billing/v1/organizations/${f.orgB}/checkout`,'owner','POST',{plan:'PLUS',interval:'month'})).status,403);
  assert.equal((await f.request(`/billing/v1/organizations/${f.orgA}/../${f.orgB}/subscription`,'owner')).status,403);
  await f.iamService.removeMember(f.people.owner,f.orgA,String(f.financeMember.id));
  assert.equal((await f.request(`/billing/v1/organizations/${f.orgA}/subscription`,'finance')).status,403);
});
check('proxy validates session, Origin and CSRF before making a checkout call',async f=>{
  const path=`/billing/v1/organizations/${f.orgA}/checkout`;const before=f.calls;
  assert.equal((await f.iamApp.request('http://127.0.0.1:3110'+path,{method:'POST',headers:{'x-user-id':f.people.owner.userId,'content-type':'application/json'},body:'{}'})).status,401);
  assert.equal((await f.request(path,'owner','POST',{plan:'PLUS',interval:'month'},{'x-csrf-token':'forged'})).status,403);
  assert.equal((await f.request(path,'owner','POST',{plan:'PLUS',interval:'month'},{origin:'https://other.example'})).status,403);
  assert.equal(f.calls,before);assert.equal(f.paddle.calls.length,0);
});
check('proxy does not expose webhooks or arbitrary backend paths; config contains no Paddle credentials or price IDs',async f=>{
  const before=f.calls;
  for(const path of ['/billing/webhooks/paddle','/billing/health','/billing/v1/organizations/%2F/subscription','/billing/https://other.example']){
    const r=await f.request(path);assert.equal(r.status,404,path);
  }
  assert.equal(f.calls,before);
  const r=await f.request('/billing/config');assert.equal(r.status,200);const text=await r.text();assert(!text.includes('pri_'));assert(!text.includes('API_KEY'));assert.equal(JSON.parse(text).mode,'local-fixture');
});
check('Billing outage returns 503 and never fabricates a Free subscription; frontend module assets are served',async f=>{
  for(const path of ['/assets/billing-controller.js','/assets/billing-panel.js','/assets/billing-api.js','/assets/cancellation-controller.js','/assets/cancellation-panel.js','/assets/command-history-controller.js','/assets/command-history-panel.js']){
    const r=await f.request(path);assert.equal(r.status,200,path);assert.match(r.headers.get('content-type')??'',/javascript/);
  }
  f.setDown();const r=await f.request(`/billing/v1/organizations/${f.orgA}/subscription`);assert.equal(r.status,503);const value=await r.json();assert.equal(value.error,'BILLING_UNAVAILABLE');assert(!('plan'in value));
});
check('billing summary keeps purchased plan separate from expired current access',async f=>{
  await f.checkout();await f.post(f.event());
  const later=new BillingService(f.runtime,f.gateway,f.paddle,prices,()=>Date.parse('2026-12-29T10:00:00Z'));
  const request=new Request('http://billing/',{headers:{authorization:'finance'}});
  const summary=await later.subscription(request,f.orgA);assert.equal(summary.plan,'PLUS');assert.equal(summary.currentPlan,'FREE');assert.equal(summary.validUntil,'2026-12-28T10:00:00Z');assert.equal(summary.checkout?.state,'COMPLETED');
});

check('same-origin Finance cancellation preserves developer access and independently rejects other roles and Organizations', async f => {
  await f.checkout(); await f.post(f.event(), f.billingApp); const path = `/billing/v1/organizations/${f.orgA}/cancellation`;
  assert.equal((await f.request(path, 'developer')).status, 403);
  assert.equal((await f.request(path, 'developer', 'POST', { confirm: true, expectedPeriodEnd: '2026-12-28T10:00:00Z' })).status, 403);
  assert.equal((await f.request(`/billing/v1/organizations/${f.orgB}/cancellation`, 'finance')).status, 403);
  const preview = await (await f.request(path, 'finance')).json(); assert.equal(preview.cancellation, 'NOT_SCHEDULED');
  const result = await f.request(path, 'finance', 'POST', { confirm: true, expectedPeriodEnd: preview.periodEndsAt });
  assert.equal(result.status, 200); assert.equal((await result.json()).cancellation, 'SCHEDULED'); assert.equal(f.cancellationProvider.cancels, 1);
  const entitlement = await (await f.request(`/billing/v1/organizations/${f.orgA}/entitlement`, 'developer')).json(); assert.equal(entitlement.plan, 'PLUS');
});
check('same-origin cancellation requires Origin, CSRF and POST while rejecting browser-selected cancellation mode', async f => {
  await f.checkout(); await f.post(f.event(), f.billingApp); const path = `/billing/v1/organizations/${f.orgA}/cancellation`;
  const confirmation = { confirm: true, expectedPeriodEnd: '2026-12-28T10:00:00Z' }, before = f.calls;
  assert.equal((await f.request(path, 'owner', 'POST', confirmation, { origin: 'https://other.example' })).status, 403);
  assert.equal((await f.request(path, 'owner', 'POST', confirmation, { 'x-csrf-token': 'wrong' })).status, 403);
  assert.equal((await f.request(path, 'owner', 'DELETE')).status, 405); assert.equal(f.calls, before);
  assert.equal((await f.request(path, 'owner', 'POST', { ...confirmation, effective_from: 'immediately' })).status, 400);
  assert.equal(f.cancellationProvider.cancels, 0);
});
check('revoked Finance session cannot cancel and the proxy does not cache a former permission', async f => {
  await f.checkout(); await f.post(f.event(), f.billingApp);
  await f.iamService.removeMember(f.people.owner, f.orgA, String(f.financeMember.id));
  const path = `/billing/v1/organizations/${f.orgA}/cancellation`;
  assert.equal((await f.request(path, 'finance')).status, 403);
  assert.equal((await f.request(path, 'finance', 'POST', { confirm: true, expectedPeriodEnd: '2026-12-28T10:00:00Z' })).status, 403);
  assert.equal(f.cancellationProvider.cancels, 0);
});

check('a cancellation response lost at the proxy is uncertain and is reconciled by readback without a second command', async f => {
  await f.checkout(); await f.post(f.event(), f.billingApp); const path = `/billing/v1/organizations/${f.orgA}/cancellation`;
  const confirmation = { confirm: true, expectedPeriodEnd: '2026-12-28T10:00:00Z' };
  f.loseNextCancellationResponse(); const response = await f.request(path, 'finance', 'POST', confirmation);
  assert.equal(response.status, 503); assert.equal((await response.json()).error, 'CANCELLATION_OUTCOME_UNCERTAIN');
  assert.equal(f.cancellationProvider.cancels, 1);
  assert.equal((await(await f.request(path, 'finance')).json()).cancellation, 'SCHEDULED');
  assert.equal((await(await f.request(path, 'finance', 'POST', confirmation)).json()).outcome, 'already-confirmed');
  assert.equal(f.cancellationProvider.cancels, 1);
});

check('same-origin command history is Finance-only, Organization-scoped and GET-only',async f=>{
  await f.checkout();await f.post(f.event(),f.billingApp);const base=`/billing/v1/organizations/${f.orgA}`;
  const confirmation={confirm:true,expectedPeriodEnd:'2026-12-28T10:00:00Z'};
  assert.equal((await f.request(base+'/cancellation','finance','POST',confirmation)).status,200);
  const response=await f.request(base+'/cancellation-commands','finance');assert.equal(response.status,200);const result=await response.json();
  assert.equal(result.organizationId,f.orgA);assert.equal(result.commands.length,1);assert.equal(result.commands[0].state,'CONFIRMED');
  assert.equal((await f.request(base+'/cancellation-commands','developer')).status,403);
  assert.equal((await f.request(`/billing/v1/organizations/${f.orgB}/cancellation-commands`,'finance')).status,403);
  assert.equal((await f.request(base+'/cancellation-commands','owner','POST',{})).status,405);
});
