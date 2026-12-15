import test from 'node:test';
import assert from 'node:assert/strict';
import { BillingService } from '../src/billing-service';
import { BillingError, CheckoutLookup, PaddleGateway, SubscriptionLifecycle } from '../src/billing-contracts';
import { createBillingApp } from '../src/billing-app';
import { E } from '../src/generated/E';
import { Q } from '../src/generated/Q';
import { WebhookService } from '../src/webhook-service';
import { fixture, id, now, prices, secret } from './fixtures';

type Fixture = Awaited<ReturnType<typeof fixture>>;
const expiry = '2026-12-28T10:00:00Z';
const replacementExpiry = '2027-01-28T10:00:00Z';
const actorRequest = (role = 'finance') => new Request('http://billing.invalid', { headers: { authorization: role } });
const body = (response: Response) => response.json() as Promise<Record<string, any>>;
const check = (name: string, run: (f: Fixture) => Promise<void>) => test(name, async () => {
  const f = await fixture();
  try { await run(f); } finally { await f.cleanup(); }
});

function lifecycle(f: Fixture, clock: () => number = now) {
  const gateway: PaddleGateway = {
    create: f.paddle.create.bind(f.paddle),
    resume: f.paddle.resume.bind(f.paddle),
  };
  const service = new BillingService(f.runtime, f.gateway, gateway, prices, clock);
  const app = createBillingApp(service, new WebhookService(f.runtime, prices, undefined, clock), secret, now);
  const snapshot = (status: SubscriptionLifecycle['status']): SubscriptionLifecycle => ({
    subscriptionId: id('sub', 1), customerId: id('ctm', 1), priceId: prices[0].priceId,
    periodEndsAt: expiry, status,
  });
  const allowProviderLifecycle = (status: SubscriptionLifecycle['status']) => {
    gateway.subscriptionLifecycle = async subscriptionId => {
      assert.equal(subscriptionId, id('sub', 1));
      return snapshot(status);
    };
  };
  const inspect = (status: CheckoutLookup['status']) => {
    gateway.inspectCheckout = async (transactionId, priceId, correlation) => {
      const match = f.paddle.calls.some(call => call.transactionId === transactionId &&
        call.price.priceId === priceId && call.correlation === correlation);
      if (!match) throw new BillingError(409, 'CHECKOUT_BINDING_CONFLICT');
      return { status, transactionId };
    };
  };
  return { gateway, app, service, allowProviderLifecycle, inspect };
}

check('a canceled expired subscription can be replaced while its bindings and delayed renewal receipt are retained', async f => {
  assert.equal((await f.checkout()).status, 201);
  const first = f.event();
  assert.equal((await f.post(first)).status, 200);
  const later = lifecycle(f, () => Date.parse(expiry));
  const request = actorRequest();
  assert.equal((await later.service.subscription(request, f.orgA)).currentPlan, 'FREE');
  for (const recoverable of ['active', 'past_due', 'paused'] as const) {
    later.allowProviderLifecycle(recoverable);
    await assert.rejects(later.service.checkout(request, f.orgA, 'PRO', 'month'),
      { code: 'PREVIOUS_SUBSCRIPTION_NOT_CANCELED' });
  }
  assert.equal(f.paddle.calls.length, 1);

  later.allowProviderLifecycle('canceled');
  const next = await later.service.checkout(request, f.orgA, 'PRO', 'month');
  assert.equal((await later.service.resumeCheckout(request, f.orgA)).transactionId, next.transactionId);
  assert.equal((await later.service.subscription(request, f.orgA)).currentPlan, 'FREE');

  // A historical payment can be retained without reactivating the closed subscription.
  const delayed = f.event(0, 3);
  delayed.data.id = id('txn', 3);
  delayed.data.origin = 'subscription_recurring';
  delayed.occurred_at = expiry;
  delayed.data.billing_period = { starts_at: expiry, ends_at: replacementExpiry };
  assert.deepEqual(await body(await f.post(delayed, later.app)), { status: 'stale' });
  assert.equal((await later.service.subscription(request, f.orgA)).currentPlan, 'FREE');

  const replacement = f.event(1, 2);
  replacement.occurred_at = expiry;
  replacement.data.billing_period = { starts_at: expiry, ends_at: replacementExpiry };
  assert.deepEqual(await body(await f.post(replacement, later.app)), { status: 'applied' });
  const renewed = await later.service.subscription(request, f.orgA);
  assert.equal(renewed.currentPlan, 'PRO');
  assert.equal(renewed.subscriptionId, id('sub', 2));
  assert.deepEqual(await body(await f.post(delayed, later.app)), { status: 'duplicate' });
  assert.deepEqual(await body(await f.post(first, later.app)), { status: 'duplicate' });
  const context = f.runtime.context('lifecycle-test');
  const records = await Q.subscriptionRecords().limit(3).comment('Read replacement subscription test bindings')
    .purpose('Verify old and new provider bindings remain durable').executeForList(context);
  assert.deepEqual(records.map(row => [E.subscriptionRecord(row).providerSubscriptionKey().eval(),
    E.subscriptionRecord(row).providerClosedFlag().eval()]).sort(), [[id('sub', 1), true], [id('sub', 2), false]]);
  const entitlements = await Q.organizationEntitlements().limit(2).comment('Read replacement entitlement test row')
    .purpose('Verify one current access pointer and allowance anchor after re-subscription').executeForList(context);
  assert.equal(entitlements.length, 1);
  assert.equal(E.organizationEntitlement(entitlements[0]).allowanceAnchor().eval(), expiry);
});

check('old active billing diagnostics remain separate from local entitlement expiry', async f => {
  assert.equal((await f.checkout()).status, 201);
  assert.equal((await f.post(f.event())).status, 200);
  const later = lifecycle(f, () => Date.parse(expiry));
  later.allowProviderLifecycle('past_due');
  const result = await later.service.paymentStatus(actorRequest(), f.orgA);
  assert.deepEqual(result, {
    organizationId: f.orgA, providerStatus: 'past_due', checkoutState: 'COMPLETED', paidAccessUntil: expiry,
  });
  const developer = actorRequest('developer');
  assert.equal((await later.service.view(developer, f.orgA, 'developer.requests.execute')).plan, 'FREE');
  await assert.rejects(later.service.paymentStatus(developer, f.orgA), { code: 'FORBIDDEN' });
});

check('reconciliation closes a provider-canceled READY checkout and retains the old intent', async f => {
  const { service, inspect } = lifecycle(f);
  const request = actorRequest();
  const first = await service.checkout(request, f.orgA, 'PLUS', 'month');
  inspect('other');
  await assert.rejects(service.reconcileCheckout(request, f.orgA), { code: 'CHECKOUT_PROVIDER_RECONCILIATION_REQUIRED' });
  assert.equal((await service.subscription(request, f.orgA)).checkout?.state, 'READY');
  await assert.rejects(service.checkout(request, f.orgA, 'PLUS', 'month'), { code: 'CHECKOUT_PENDING_RECONCILIATION' });

  inspect('canceled');
  assert.deepEqual(await service.reconcileCheckout(request, f.orgA), {
    organizationId: f.orgA, state: 'CLOSED', transactionId: first.transactionId,
  });
  assert.equal((await service.subscription(request, f.orgA)).checkout?.state, 'CLOSED');
  const restarted = await service.checkout(request, f.orgA, 'PLUS', 'month');
  assert.notEqual(restarted.transactionId, first.transactionId);
  const context = f.runtime.context('lifecycle-test');
  const records = await Q.checkoutIntents().limit(3).comment('Read reconciled checkout test records')
    .purpose('Verify the terminal provider binding survives a new attempt').executeForList(context);
  assert.deepEqual(records.map(row => [E.checkoutIntent(row).providerTransactionKey().eval(),
    String(E.checkoutIntent(row).checkoutStateId().eval())]).sort(), [[first.transactionId, '1004'], [restarted.transactionId, '1002']]);
});

check('a verified transaction can recover an uncertain checkout but only a signed payment grants access', async f => {
  const { gateway, service, app, inspect } = lifecycle(f);
  const request = actorRequest();
  gateway.create = async (price, correlation) => {
    await f.paddle.create(price, correlation);
    throw new BillingError(502, 'PADDLE_CREATE_UNCERTAIN');
  };
  await assert.rejects(service.checkout(request, f.orgA, 'PLUS', 'month'), { code: 'PADDLE_CREATE_UNCERTAIN' });
  assert.equal((await service.subscription(request, f.orgA)).checkout?.state, 'PENDING');
  await assert.rejects(service.reconcileCheckout(request, f.orgA), { code: 'CHECKOUT_PROVIDER_REFERENCE_REQUIRED' });
  inspect('completed');
  const matching = f.paddle.calls[0].transactionId;
  assert.deepEqual(await service.reconcileCheckout(request, f.orgA, matching), {
    organizationId: f.orgA, state: 'PAYMENT_PENDING', transactionId: matching,
  });
  assert.equal((await service.subscription(request, f.orgA)).currentPlan, 'FREE');
  assert.deepEqual(await body(await f.post(f.event(), app)), { status: 'applied' });
  assert.equal((await service.subscription(request, f.orgA)).currentPlan, 'PLUS');
  assert.equal(f.paddle.calls.length, 1);
});

check('an initial webhook without a period waits for the pending transaction binding', async f => {
  const { gateway, service } = lifecycle(f);
  let providerReady!: () => void;
  let bindTransaction!: () => void;
  const created = new Promise<void>(resolve => { providerReady = resolve; });
  const bind = new Promise<void>(resolve => { bindTransaction = resolve; });
  gateway.create = async (price, correlation) => {
    const provider = await f.paddle.create(price, correlation);
    providerReady();
    await bind;
    return provider;
  };
  let reads = 0;
  const subscriptionSource = { async subscription(subscriptionId: string) {
    reads++;
    return { subscriptionId, customerId: id('ctm', 1), priceId: prices[0].priceId,
      startsAt: new Date(now()).toISOString(), endsAt: expiry };
  } };
  const app = createBillingApp(service, new WebhookService(f.runtime, prices, undefined, now, subscriptionSource), secret, now);
  const creating = service.checkout(actorRequest(), f.orgA, 'PLUS', 'month');
  await Promise.race([created, creating]);
  const event = f.event();
  event.data.billing_period = null;
  try {
    const early = await f.post(event, app);
    assert.equal(early.status, 503);
    assert.deepEqual(await body(early), { error: 'CHECKOUT_BINDING_PENDING' });
    assert.equal(reads, 0);
  } finally {
    bindTransaction();
    await creating;
  }
  assert.deepEqual(await body(await f.post(event, app)), { status: 'applied' });
  assert.equal(reads, 1);
});

check('missing-period reconciliation rejects a later subscription period for an older initial payment', async f => {
  assert.equal((await f.checkout()).status, 201);
  const later = lifecycle(f, () => Date.parse(expiry));
  const event = f.event();
  event.data.billing_period = null;
  const source = { async subscription(subscriptionId: string) {
    return { subscriptionId, customerId: id('ctm', 1), priceId: prices[0].priceId,
      startsAt: expiry, endsAt: replacementExpiry };
  } };
  const payment = new WebhookService(f.runtime, prices, undefined, () => Date.parse(expiry), source);
  const app = createBillingApp(later.service, payment, secret, now);
  const response = await f.post(event, app);
  assert.equal(response.status, 503);
  assert.deepEqual(await body(response), { error: 'BILLING_PERIOD_RECONCILIATION_REQUIRED' });
  assert.equal((await later.service.subscription(actorRequest(), f.orgA)).currentPlan, 'FREE');
});

check('an accepted termination request blocks a later paid renewal without blocking prior receipts', async f => {
  assert.equal((await f.checkout()).status, 201);
  const initial = f.event();
  assert.deepEqual(await body(await f.post(initial)), { status: 'applied' });
  const context = f.runtime.context('lifecycle-test');
  const account = await f.service.account(context, f.orgA);
  assert(account);
  const entitlement = await f.service.entitlement(context, String(account.id));
  assert(entitlement);
  const subscriptionRecordId = String(E.organizationEntitlement(entitlement).subscriptionRecordId().eval());
  const receivedAt = '2026-12-12T10:00:00Z';
  await context.transaction(async transaction => {
    const row = await Q.refundRequests().comment('Seed the accepted termination in the renewal test')
      .purpose('Verify that a pending refund prevents provider renewal from restoring access').newEntity(transaction);
    row.updateOrganizationAccount(String(account.id));
    row.updateSubscriptionRecord(subscriptionRecordId);
    row.updateTransactionKey(f.paddle.calls[0].transactionId);
    row.updateRequestKey('termination-test');
    row.updateReceivedAt(receivedAt);
    row.updateAmountMinor(2000);
    row.updateCurrencyCode('USD');
    row.updateRefundStatus('TERMINATED');
    row.updateLastTransitionAt(receivedAt);
    await row.auditAs('Store the fixture termination request as one verified support intake').save(transaction);
    entitlement.updateValidUntil(receivedAt);
    await entitlement.auditAs('Apply fixture termination cutoff to the entitlement').save(transaction);
  });
  const later = lifecycle(f, () => Date.parse(expiry));
  const paidRenewal = f.event(0, 2);
  paidRenewal.data.id = id('txn', 2);
  paidRenewal.data.origin = 'subscription_recurring';
  paidRenewal.occurred_at = expiry;
  paidRenewal.data.billing_period = { starts_at: expiry, ends_at: replacementExpiry };
  const rejected = await f.post(paidRenewal, later.app);
  assert.equal(rejected.status, 409);
  assert.deepEqual(await body(rejected), { error: 'RENEWAL_BLOCKED_BY_TERMINATION' });
  assert.deepEqual(await body(await f.post(initial, later.app)), { status: 'duplicate' });
  assert.equal((await later.service.subscription(actorRequest(), f.orgA)).currentPlan, 'FREE');
});
