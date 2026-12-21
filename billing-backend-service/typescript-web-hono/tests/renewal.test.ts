import test from 'node:test';
import assert from 'node:assert/strict';
import { BillingService } from '../src/billing-service';
import { BillingRuntime } from '../src/billing-runtime';
import { WebhookService } from '../src/webhook-service';
import { createBillingApp } from '../src/billing-app';
import { Q } from '../src/generated/Q';
import { E } from '../src/generated/E';
import { fixture, id, now, prices, secret } from './fixtures';
type Fixture = Awaited<ReturnType<typeof fixture>>;
const clock = () => Date.parse('2026-12-28T10:00:00Z');
const body = (r: Response) => r.json() as Promise<Record<string, any>>;
const check = (name: string, run: (f: Fixture) => Promise<void>) => test(name, async () => {
  const f = await fixture(); try { await run(f); } finally { await f.cleanup(); }
});
function renewal(f: Fixture, n = 100, start = '2026-12-28T10:00:00Z', end = '2027-01-28T10:00:00Z') {
  const event = f.event(0, n); event.data.id = id('txn', n); event.occurred_at = new Date(clock()).toISOString();
  event.data.origin = 'subscription_recurring'; event.data.custom_data = null;
  event.data.billing_period = { starts_at: start, ends_at: end }; return event;
}
function app(f: Fixture, time = clock, fault: (stage: string) => void = () => {}) {
  return createBillingApp(new BillingService(f.runtime, f.gateway, f.paddle, prices, time),
    new WebhookService(f.runtime, prices, fault, time), secret, now);
}
async function initial(f: Fixture) { assert.equal((await f.checkout()).status, 201); assert.equal((await f.post(f.event())).status, 200); }
async function snapshot(runtime: BillingRuntime) {
  const c = runtime.context('renewal-observer');
  const subscriptions = await Q.subscriptionRecords().limit(20).comment('Inspect renewal subscription').purpose('Verify renewal state and rollback').executeForList(c);
  const entitlements = await Q.organizationEntitlements().limit(20).comment('Inspect renewal entitlement').purpose('Verify monotonic access and isolation').executeForList(c);
  const receipts = await Q.webhookReceipts().limit(30).comment('Inspect renewal receipts').purpose('Verify durable charge deduplication').executeForList(c);
  return { subscriptionTransactions: subscriptions.map(s => E.subscriptionRecord(s).lastTransactionKey().eval()),
    access: entitlements.map(e => ({ organization: String(E.organizationEntitlement(e).organizationAccountId().eval()), until: E.organizationEntitlement(e).validUntil().eval(), transaction: E.organizationEntitlement(e).lastTransactionKey().eval() })),
    receipts: receipts.length };
}
check('a bound recurring transaction extends access without a new checkout or trusted custom_data', async f => {
  await initial(f); const target = app(f); const event = renewal(f);
  event.data.custom_data = { organizationId: f.orgB, checkout_key: 'untrusted-and-ignored' };
  assert.deepEqual(await body(await f.post(event, target)), { status: 'renewed' });
  const view = await body(await target.request(`/v1/organizations/${f.orgA}/entitlement`, { headers: { authorization: 'developer' } }));
  assert.equal(view.plan, 'PLUS'); assert.equal(view.validUntil, '2027-01-28T10:00:00Z');
  assert.equal(f.paddle.calls.length, 1); assert.equal((await snapshot(f.runtime)).receipts, 2);
  const other = await body(await target.request(`/v1/organizations/${f.orgB}/entitlement`, { headers: { authorization: 'outsider' } }));
  assert.equal(other.plan, 'FREE');
});
check('concurrent exact renewals and distinct events for one transaction extend once', async f => {
  await initial(f); const target = app(f), event = renewal(f);
  const results = await Promise.all(Array.from({ length: 6 }, async () => body(await f.post(event, target))));
  assert.equal(results.filter(r => r.status === 'renewed').length, 1);
  assert.equal(results.filter(r => r.status === 'duplicate').length, 5);
  const replay = { ...event, notification_id: id('ntf', 202) };
  assert.deepEqual(await body(await f.post(replay, target)), { status: 'duplicate' });
  const second = structuredClone(event); second.event_id = id('evt', 101);
  assert.equal((await body(await f.post(second, target))).status, 'duplicate-transaction');
  assert.equal((await snapshot(f.runtime)).receipts, 2);
  const changed = structuredClone(event); changed.data.billing_period.ends_at = '2027-02-28T10:00:00Z';
  assert.equal((await f.post(changed, target)).status, 409);
});
check('older paid periods are durably acknowledged without shortening access or moving the last charge backward', async f => {
  await initial(f); const target = app(f, () => Date.parse('2027-02-28T10:00:00Z'));
  assert.equal((await body(await f.post(renewal(f, 102, '2027-02-28T10:00:00Z', '2027-03-28T10:00:00Z'), target))).status, 'renewed');
  const older = renewal(f, 100); assert.equal((await body(await f.post(older, target))).status, 'stale');
  assert.equal((await body(await f.post(older, target))).status, 'duplicate');
  const state = await snapshot(f.runtime); assert.equal(state.access[0].until, '2027-03-28T10:00:00Z');
  assert.equal(state.access[0].transaction, id('txn', 102)); assert.equal(state.subscriptionTransactions[0], id('txn', 102)); assert.equal(state.receipts, 3);
});
check('renewal before the initial binding returns retryable failure and succeeds after initial provisioning', async f => {
  await f.checkout(); const target = app(f), event = renewal(f);
  const early = await f.post(event, target); assert.equal(early.status, 503); assert.equal((await body(early)).error, 'RENEWAL_BINDING_PENDING');
  assert.equal((await snapshot(f.runtime)).receipts, 0);
  await f.post(f.event()); assert.equal((await body(await f.post(event, target))).status, 'renewed');
});
check('customer, subscription, price, quantity, currency and cycle mismatches cannot extend access', async f => {
  await initial(f); const target = app(f), before = await snapshot(f.runtime);
  const mutations: ((e: Record<string, any>) => void)[] = [
    e => e.data.customer_id = id('ctm', 99), e => e.data.subscription_id = id('sub', 99),
    e => e.data.items[0].price.id = id('pri', 2), e => e.data.items[0].quantity = 2,
    e => e.data.currency_code = 'EUR', e => e.data.items[0].price.billing_cycle.interval = 'year',
    e => e.data.status = 'paid', e => e.data.collection_mode = 'manual',
    e => e.data.items[0].price.trial_period = { interval: 'day', frequency: 7 },
  ];
  for (const mutate of mutations) { const event = renewal(f); mutate(event); assert((await f.post(event, target)).status >= 400); }
  assert.deepEqual(await snapshot(f.runtime), before);
});
check('missing, invalid, future-starting and expired renewal periods cannot add paid time', async f => {
  await initial(f); const target = app(f, () => Date.parse('2027-03-01T00:00:00Z')), before = await snapshot(f.runtime);
  for (const period of [null, { starts_at: 'bad', ends_at: '2027-04-01T00:00:00Z' },
    { starts_at: '2027-04-01T00:00:00Z', ends_at: '2027-05-01T00:00:00Z' },
    { starts_at: '2026-12-28T10:00:00Z', ends_at: '2027-01-28T10:00:00Z' }]) {
    const event = renewal(f); event.data.billing_period = period; assert((await f.post(event, target)).status >= 400);
  }
  assert.deepEqual(await snapshot(f.runtime), before);
});
for (const stage of ['renewal-subscription-saved', 'renewal-entitlement-saved', 'renewal-receipt-saved']) {
  check(`failure at ${stage} rolls back the business operation and committed audit, then retry succeeds`, async f => {
    await initial(f); const before = await snapshot(f.runtime), auditCount = f.audit.length;
    const broken = app(f, clock, current => { if (stage === current) throw Error('injected'); });
    assert.equal((await f.post(renewal(f), broken)).status, 500);
    assert.deepEqual(await snapshot(f.runtime), before); assert.equal(f.audit.length, auditCount);
    assert.equal((await body(await f.post(renewal(f), app(f)))).status, 'renewed');
  });
}
check('renewal state and idempotency survive reopening the database', async f => {
  await initial(f); const event = renewal(f); await f.post(event, app(f));
  const reopened = new BillingRuntime(f.runtime.filename);
  try { await reopened.initialize(); assert.equal((await snapshot(reopened)).access[0].until, '2027-01-28T10:00:00Z');
    assert.equal((await new WebhookService(reopened, prices, undefined, clock).accept(JSON.stringify(event))).status, 'duplicate');
  } finally { await reopened.close(); }
});
check('renewal does not expand Finance permissions or cross-Organization reads', async f => {
  await initial(f); const target = app(f); await f.post(renewal(f), target);
  for (const [org, path, role, status] of [
    [f.orgA, 'subscription', 'finance', 200], [f.orgA, 'entitlement', 'finance', 403],
    [f.orgA, 'subscription', 'developer', 403], [f.orgA, 'entitlement', 'developer', 200],
    [f.orgB, 'subscription', 'finance', 403], [f.orgB, 'entitlement', 'developer', 403],
  ] as const) assert.equal((await target.request(`/v1/organizations/${org}/${path}`, { headers: { authorization: role } })).status, status);
});
check('renewal journey uses a simulated clock and reports only actual verified state', async f => {
  let time = now(); const target = app(f, () => time); const request = new Request('http://billing/', { headers: { authorization: 'developer' } });
  const service = new BillingService(f.runtime, f.gateway, f.paddle, prices, () => time);
  const steps: Record<string, unknown>[] = [];
  const observe = async (step: string) => { const view = await service.view(request, f.orgA, 'developer.requests.execute'); steps.push({ step, simulatedTime: new Date(time).toISOString(), plan: view.plan, validUntil: view.validUntil }); };
  await initial(f); await observe('initial payment'); time = clock(); await observe('period expires without renewal');
  assert.equal((await body(await f.post(renewal(f), target))).status, 'renewed'); await observe('confirmed recurring payment');
  const stale = renewal(f, 101, '2026-11-28T10:00:00Z', '2026-12-28T10:00:00Z');
  assert.equal((await body(await f.post(stale, target))).status, 'stale'); await observe('older period arrives');
  assert.deepEqual(steps.map(s => s.plan), ['PLUS', 'FREE', 'PLUS', 'PLUS']);
  const report = { mode: 'local-fixture', realPaddleSandboxVerified: false, steps, state: await snapshot(f.runtime) };
  console.log('DAY_FOUR_LOCAL_JOURNEY ' + JSON.stringify(report));
});
check('a charge already bound to another Organization cannot be reused as a renewal', async f => {
  await initial(f); await f.checkout(f.orgB, 'outsider', 'PRO'); await f.post(f.event(1, 2));
  const before = await snapshot(f.runtime), event = renewal(f); event.data.id = f.paddle.calls[1].transactionId;
  assert.equal((await f.post(event, app(f))).status, 409); assert.deepEqual(await snapshot(f.runtime), before);
});
check('the HTTP renewal route verifies the original signature before dispatch', async f => {
  await initial(f); const before = await snapshot(f.runtime), raw = JSON.stringify(renewal(f));
  const response = await app(f).request('/webhooks/paddle', { method: 'POST', headers: { 'paddle-signature': 'invalid' }, body: raw });
  assert.equal(response.status, 401); assert.deepEqual(await snapshot(f.runtime), before);
});
