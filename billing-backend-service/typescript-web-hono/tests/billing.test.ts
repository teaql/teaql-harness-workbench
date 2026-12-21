import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { receiptIdentity } from '../src/webhook-receipt';
import { createBillingApp } from '../src/billing-app';
import { BillingRuntime } from '../src/billing-runtime';
import { BillingService } from '../src/billing-service';
import { WebhookService } from '../src/webhook-service';
import { Q } from '../src/generated/Q';
import { E } from '../src/generated/E';
import { fixture, id, now, prices, secret, sign } from './fixtures';
type Fixture = Awaited<ReturnType<typeof fixture>>;
const check = (name: string, run: (f: Fixture) => Promise<void>) => test(name, async () => {
  const f=await fixture();try { await run(f); } finally { await f.cleanup(); }
});
const body = (r: Response) => r.json() as Promise<Record<string,any>>;
async function counts(runtime: BillingRuntime) {
  const c=runtime.context('test-observer');
  const subscriptions=await Q.subscriptionRecords().limit(20).comment('Inspect subscriptions').purpose('Assert durable billing result').executeForList(c);
  const entitlements=await Q.organizationEntitlements().limit(20).comment('Inspect entitlement rows').purpose('Assert one plan per Organization').executeForList(c);
  const receipts=await Q.webhookReceipts().limit(20).comment('Inspect receipts').purpose('Assert exactly-once transaction application').executeForList(c);
  return [subscriptions.length,entitlements.length,receipts.length];
}
check('checkout return and subscription.created cannot grant; completed payment grants the matching Organization',async f=>{
  assert.equal((await f.checkout()).status,201);
  assert.equal((await body(await f.request(`/v1/organizations/${f.orgA}/entitlement`))).plan,'FREE');
  assert.equal((await f.request('/checkout/success?plan=MAX')).status,404);
  const created=f.event();created.event_type='subscription.created';
  assert.equal((await body(await f.post(created))).status,'ignored');
  assert.deepEqual(await counts(f.runtime),[0,0,0]);
  assert.deepEqual(await body(await f.post(f.event())),{status:'applied'});
  assert.deepEqual(await counts(f.runtime),[1,1,1]);
  const a=await body(await f.request(`/v1/organizations/${f.orgA}/entitlement`));assert.equal(a.plan,'PLUS');
  assert.equal(a.allowance,'not-configured');
  const b=await body(await f.request(`/v1/organizations/${f.orgB}/entitlement`,'GET','outsider'));assert.equal(b.plan,'FREE');
});
check('sequential and concurrent duplicate webhooks commit only once',async f=>{
  await f.checkout();const event=f.event();
  const responses=await Promise.all(Array.from({length:6},()=>f.post(event)));
  const states=await Promise.all(responses.map(body));assert.equal(states.filter(s=>s.status==='applied').length,1);
  assert.equal(states.filter(s=>s.status==='duplicate').length,5);
  assert.deepEqual(await counts(f.runtime),[1,1,1]);
  assert.equal((await body(await f.post(f.event(0,2)))).status,'duplicate-transaction');
  assert.deepEqual(await counts(f.runtime),[1,1,1]);
});
check('a Paddle replay has a new delivery ID but the same signed event', async f => {
  await f.checkout();
  const original = f.event();
  assert.equal((await body(await f.post(original))).status, 'applied');
  const replay = { ...original, notification_id: id('ntf', 42) };
  const bad = await f.app.request('/webhooks/paddle', { method: 'POST',
    headers: { 'paddle-signature': sign(JSON.stringify(original)) }, body: JSON.stringify(replay) });
  assert.equal(bad.status, 401);
  assert.deepEqual(await body(await f.post(replay)), { status: 'duplicate' });
  const changed = { ...replay, data: { ...original.data, notification_id: id('ntf', 43) } };
  assert.equal((await f.post(changed)).status, 409);
  assert.deepEqual(await counts(f.runtime), [1,1,1]);
});
test('legacy receipts still require the exact original signed content', () => {
  const first = { notification_id: id('ntf', 1), event_id: id('evt', 1), data: { total: '2000' } };
  const stored = createHash('sha256').update(JSON.stringify(first)).digest('hex');
  const replay = { ...first, notification_id: id('ntf', 2) };
  receiptIdentity(first, JSON.stringify(first)).assertSame(stored);
  receiptIdentity(replay, JSON.stringify(replay), first.notification_id).assertSame(stored);
  assert.throws(() => receiptIdentity(replay, JSON.stringify(replay)).assertSame(stored), /EVENT_PAYLOAD_CONFLICT/);
  const changed = { ...replay, data: { total: '3000' } };
  assert.throws(() => receiptIdentity(changed, JSON.stringify(changed), first.notification_id).assertSame(stored),
    /EVENT_PAYLOAD_CONFLICT/);
});
check('a reused event ID with changed payload is rejected',async f=>{
  await f.checkout();await f.post(f.event());
  const conflict=f.event();conflict.occurred_at=new Date(now()-1000).toISOString();
  const r=await f.post(conflict);assert.equal(r.status,409);assert.equal((await body(r)).error,'EVENT_PAYLOAD_CONFLICT');
  assert.deepEqual(await counts(f.runtime),[1,1,1]);
});
check('missing, tampered, stale, future, wrong-key and duplicate-timestamp signatures fail closed',async f=>{
  await f.checkout();const raw=JSON.stringify(f.event());
  for(const signature of [null,sign(raw)+'00',sign(raw,Math.floor(now()/1000)-6),sign(raw,Math.floor(now()/1000)+6),sign(raw,undefined,'wrong-key'),sign(raw)+';ts='+Math.floor(now()/1000)]) {
    const r=await f.app.request('/webhooks/paddle',{method:'POST',headers:signature?{'paddle-signature':signature}:{},body:raw});assert.equal(r.status,401);
  }
  const changed=await f.app.request('/webhooks/paddle',{method:'POST',headers:{'paddle-signature':sign(raw)},body:raw+' '});assert.equal(changed.status,401);
  assert.deepEqual(await counts(f.runtime),[0,0,0]);
});
check('Finance can create checkout and read billing but cannot use developer entitlement; Developer cannot buy or read transactions',async f=>{
  assert.equal((await f.checkout(f.orgA,'developer')).status,403);
  assert.equal((await f.checkout(f.orgA,'admin')).status,403);
  assert.equal(f.paddle.calls.length,0);
  assert.equal((await f.checkout(f.orgA,'finance')).status,201);await f.post(f.event());
  assert.equal((await f.request(`/v1/organizations/${f.orgA}/subscription`,'GET','finance')).status,200);
  assert.equal((await f.request(`/v1/organizations/${f.orgA}/entitlement`,'GET','finance')).status,403);
  assert.equal((await f.request(`/v1/organizations/${f.orgA}/subscription`,'GET','developer')).status,403);
  assert.equal((await body(await f.request(`/v1/organizations/${f.orgA}/entitlement`,'GET','developer'))).plan,'PLUS');
});
check('every billing route denies cross-Organization actors and forged input identity',async f=>{
  for(const role of ['owner','finance','developer','admin']) {
    assert.equal((await f.request(`/v1/organizations/${f.orgB}/subscription`,'GET',role)).status,403);
    assert.equal((await f.request(`/v1/organizations/${f.orgB}/entitlement`,'GET',role)).status,403);
    assert.equal((await f.checkout(f.orgB,role)).status,403);
  }
  const r=await f.request(`/v1/organizations/${f.orgA}/checkout`,'POST','owner',{plan:'PLUS',interval:'month',organizationId:f.orgB,actor:f.people.outsider});assert.equal(r.status,400);
  const forged=await f.app.request(`/v1/organizations/${f.orgA}/subscription`,{headers:{'x-user-id':f.people.owner.userId}});assert.equal(forged.status,401);
  assert.equal(f.paddle.calls.length,0);
});
check('tampered checkout correlation, transaction, price, quantity, cycle, currency, status or subscription cannot grant',async f=>{
  await f.checkout();await f.checkout(f.orgB,'outsider','PRO');
  const mutations:((e:Record<string,any>)=>void)[]=[
    e=>e.data.custom_data.checkout_key=f.paddle.calls[1].correlation,
    e=>e.data.id=id('txn',99),e=>e.data.items[0].price.id=id('pri',2),
    e=>e.data.items[0].quantity=2,e=>e.data.currency_code='EUR',e=>e.data.status='paid',
    e=>e.data.items[0].price.billing_cycle.interval='year',e=>e.data.items[0].price.trial_period={interval:'day',frequency:7},
    e=>e.data.subscription_id=null,e=>e.data.origin='subscription_recurring',
  ];
  for(const mutate of mutations){const e=f.event();mutate(e);const r=await f.post(e);assert(r.status>=400,JSON.stringify(await body(r)));}
  assert.deepEqual(await counts(f.runtime),[0,0,0]);
  assert.equal((await f.post(f.event())).status,200);assert.deepEqual(await counts(f.runtime),[1,1,1]);
  assert.equal((await body(await f.request(`/v1/organizations/${f.orgB}/entitlement`,'GET','outsider'))).plan,'FREE');
});
check('one Paddle subscription cannot be rebound to another Organization',async f=>{
  await f.checkout();await f.post(f.event());await f.checkout(f.orgB,'outsider','PRO');
  const r=await f.post(f.event(1,2,1));assert.equal(r.status,409);
  assert.deepEqual(await counts(f.runtime),[1,1,1]);
});
check('failure after first save rolls back subscription, entitlement, receipt and committed audit; retry succeeds',async f=>{
  await f.checkout();const before=f.audit.length;
  const broken=createBillingApp(f.service,new WebhookService(f.runtime,prices,stage=>{if(stage==='subscription-saved')throw new Error('injected');}),secret,now);
  assert.equal((await f.post(f.event(),broken)).status,500);
  assert.deepEqual(await counts(f.runtime),[0,0,0]);assert.equal(f.audit.length,before);
  assert.equal((await body(await f.post(f.event()))).status,'applied');assert.deepEqual(await counts(f.runtime),[1,1,1]);
});
check('failure after receipt save rolls back the entire business operation',async f=>{
  await f.checkout();const before=f.audit.length;
  const broken=createBillingApp(f.service,new WebhookService(f.runtime,prices,stage=>{if(stage==='receipt-saved')throw new Error('injected');}),secret,now);
  assert.equal((await f.post(f.event(),broken)).status,500);
  assert.deepEqual(await counts(f.runtime),[0,0,0]);assert.equal(f.audit.length,before);
  assert.equal((await body(await f.post(f.event()))).status,'applied');
});
check('a new Billing runtime reads persisted entitlement and durable deduplication',async f=>{
  await f.checkout();await f.post(f.event());
  const reopened=new BillingRuntime(f.runtime.filename);
  try {
    await reopened.initialize();assert.deepEqual(await counts(reopened),[1,1,1]);
    assert.equal((await new WebhookService(reopened,prices).accept(JSON.stringify(f.event()))).status,'duplicate');
    const rows=await Q.organizationEntitlements().limit(2).comment('Read persisted plan').purpose('Verify durable state independent of original runtime').executeForList(reopened.context());
    assert.equal(E.organizationEntitlement(rows[0]).planTierId().eval(),'1002');
  } finally {await reopened.close();}
});
check('role revocation takes effect on the next billing request',async f=>{
  assert.equal((await f.request(`/v1/organizations/${f.orgA}/subscription`,'GET','finance')).status,200);
  await f.iamService.removeMember(f.people.owner,f.orgA,String(f.financeMember.id));
  assert.equal((await f.request(`/v1/organizations/${f.orgA}/subscription`,'GET','finance')).status,403);
  assert.equal((await f.checkout(f.orgA,'finance')).status,403);
});
check('parallel checkout creation cannot create two initial transactions',async f=>{
  const results=await Promise.all([f.checkout(),f.checkout()]);
  assert.deepEqual(results.map(r=>r.status).sort(),[201,409]);assert.equal(f.paddle.calls.length,1);
});
check('checkout and subscription reads require the same canonical Organization ID', async f => {
  const first = await f.checkout(f.orgA, 'finance');
  assert.equal(first.status, 201);

  const paddedOrganization = '0' + f.orgA;
  const repeated = await f.checkout(paddedOrganization, 'finance');
  assert.equal(repeated.status, 400);
  assert.deepEqual(await body(repeated), { error: 'INVALID_ORGANIZATION' });
  assert.equal((await f.request(`/v1/organizations/${paddedOrganization}/subscription`, 'GET', 'finance')).status, 400);
  assert.equal(f.paddle.calls.length, 1);
});
check('Finance can resume the same unpaid checkout after reopening billing', async f => {
  const first = await f.checkout(f.orgA, 'finance', 'PRO');
  assert.equal(first.status, 201);
  const firstCheckout = await body(first);
  const billing = await body(await f.request(`/v1/organizations/${f.orgA}/subscription`, 'GET', 'finance'));
  assert.equal(billing.checkout.state, 'READY');
  const resume = () => f.request(`/v1/organizations/${f.orgA}/checkout/resume`, 'POST', 'finance', {});
  const resumed = await resume();
  assert.equal(resumed.status, 200);
  assert.deepEqual(await body(resumed), firstCheckout);
  assert.equal(f.paddle.calls.length, 1);
  await f.post(f.event());
  assert.equal((await resume()).status, 409);
  assert.equal(f.paddle.calls.length, 1);
});
check('large and malformed webhook bodies fail without storing payment payloads',async f=>{
  const huge=await f.app.request('/webhooks/paddle',{method:'POST',body:'a'.repeat(262145)});assert.equal(huge.status,413);
  const raw='{';const bad=await f.app.request('/webhooks/paddle',{method:'POST',headers:{'paddle-signature':sign(raw)},body:raw});assert.equal(bad.status,400);
  await f.checkout();const event=f.event();event.data.customer={email:'private-person@example.test',card:'4242424242424242'};
  assert.equal((await f.post(event)).status,200);
  const database=readFileSync(f.runtime.filename);assert(!database.includes(Buffer.from('private-person@example.test')));assert(!database.includes(Buffer.from('4242424242424242')));
});
check('missing purpose, missing audit and a database duplicate are rejected',async f=>{
  const context=f.runtime.context('negative-policy-test');
  await assert.rejects(async()=>{
    const q=Q.organizationAccounts().limit(1) as unknown as {executeForList(c:typeof context):Promise<unknown>};await q.executeForList(context);
  });
  const account=await Q.organizationAccounts().comment('Prepare policy negative case').purpose('Verify required audit intent').newEntity(context);
  account.updateBillingPlatform('1');account.updateIamTeamKey('policy-negative');
  await assert.rejects(account.save(context));
  await account.auditAs('Persist unique account for constraint test').save(context);
  const duplicate=await Q.organizationAccounts().comment('Prepare uniqueness negative case').purpose('Verify database uniqueness').newEntity(context);
  duplicate.updateBillingPlatform('1');duplicate.updateIamTeamKey('policy-negative');
  await assert.rejects(duplicate.auditAs('Attempt duplicate constraint test').save(context));
});
check('entitlement expires at the signed billing-period end and replay cannot extend it',async f=>{
  await f.checkout();await f.post(f.event());
  const later=()=>Date.parse('2026-12-28T10:00:00Z');
  const expired=new BillingService(f.runtime,f.gateway,f.paddle,prices,later);
  const request=new Request('http://billing/',{headers:{authorization:'developer'}});
  const result=await expired.view(request,f.orgA,'developer.requests.execute');assert.equal(result.plan,'FREE');
  assert.equal((await body(await f.post(f.event()))).status,'duplicate');
  assert.equal((await expired.view(request,f.orgA,'developer.requests.execute')).plan,'FREE');
});
check('missing, invalid and already-expired billing periods cannot grant access',async f=>{
  await f.checkout();
  const missing=f.event();missing.data.billing_period=null;assert.equal((await f.post(missing)).status,503);
  const invalid=f.event();invalid.data.billing_period.ends_at='not-a-time';assert.equal((await f.post(invalid)).status,400);
  const expired=f.event();expired.data.billing_period={starts_at:'2026-10-01T00:00:00Z',ends_at:'2026-10-28T00:00:00Z'};
  assert.equal((await f.post(expired)).status,409);assert.deepEqual(await counts(f.runtime),[0,0,0]);
});
check('initial payment becomes eligible once its billing period starts', async f => {
  await f.checkout();
  let time = now();
  const event = f.event();
  const start = time + 30_000;
  event.data.billing_period.starts_at = new Date(start).toISOString();
  const service = new BillingService(f.runtime, f.gateway, f.paddle, prices, () => time);
  const app = createBillingApp(service, new WebhookService(f.runtime, prices, undefined, () => time), secret, now);
  const early = await f.post(event, app);
  assert.equal(early.status, 503);
  assert.deepEqual(await body(early), { error: 'INITIAL_PERIOD_NOT_STARTED' });
  assert.deepEqual(await counts(f.runtime), [0, 0, 0]);
  time = start;
  assert.deepEqual(await body(await f.post(event, app)), { status: 'applied' });
  assert.deepEqual(await counts(f.runtime), [1, 1, 1]);
});
check('a second event for a completed transaction cannot change its subscription or customer binding',async f=>{
  await f.checkout();await f.post(f.event());
  const changed=f.event(0,2);changed.data.subscription_id=id('sub',99);assert.equal((await f.post(changed)).status,409);
  const customer=f.event(0,3);customer.data.customer_id=id('ctm',99);assert.equal((await f.post(customer)).status,409);
  assert.deepEqual(await counts(f.runtime),[1,1,1]);
});
