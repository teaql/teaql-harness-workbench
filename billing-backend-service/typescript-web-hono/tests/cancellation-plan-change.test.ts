import assert from 'node:assert/strict';
import test from 'node:test';
import { BillingService } from '../src/billing-service';
import { CancellationService } from '../src/cancellation-service';
import { CancellationSnapshot } from '../src/paddle-cancellation';
import { PlanChanges } from '../src/plan-changes';
import { fixture, id, prices } from './fixtures';

test('a prepared downgrade excludes cancellation writes and its scheduled price still permits stopping renewal', async () => {
  const f = await fixture();
  let release!: () => void;
  const released = new Promise<void>(resolve => { release = resolve; });
  let scheduling: ReturnType<PlanChanges['change']> | undefined;
  try {
    assert.equal((await f.checkout(f.orgA, 'finance', 'PRO')).status, 201);
    assert.equal((await f.post(f.event())).status, 200);
    const paidUntil = '2026-12-28T10:00:00Z';
    const originalPrice = prices[1].priceId, nextPrice = prices[0].priceId;
    const subscriptionId = id('sub', 1), customerId = id('ctm', 1);
    const request = new Request('http://billing/', { headers: { authorization: 'finance' } });
    let periodEnd = paidUntil;
    let providerPrice = originalPrice;
    let posted = 0;
    let scheduled: string | null = null;
    let start!: () => void;
    const started = new Promise<void>(resolve => { start = resolve; });
    const snapshot = (): CancellationSnapshot => ({
      subscriptionId, customerId, priceId: providerPrice,
      status: 'active', periodEndsAt: periodEnd, scheduledCancelAt: scheduled,
    });
    const planBinding = (priceId: string) => ({
      subscriptionId, customerId, priceId,
      periodEndsAt: paidUntil, periodStartsAt: '2026-11-28T10:00:00Z',
      status: 'active' as const, scheduledChange: false,
    });
    const changes = new PlanChanges(f.service, {
      async changeBinding() { return planBinding(providerPrice); },
      async previewChange(_subscription, priceId) { return { ...planBinding(priceId), amountDueMinor: 0 }; },
      async applyChange(_subscription, priceId) {
        start();
        await released;
        providerPrice = priceId;
        return planBinding(priceId);
      },
    });
    const cancellations = new CancellationService(f.service, {
      async cancellationState() { return snapshot(); },
      async cancelAtPeriodEnd() { posted++; scheduled = periodEnd; return snapshot(); },
    });
    scheduling = changes.change(request, f.orgA, 'PLUS', 'month', paidUntil, 0);
    await Promise.race([started, scheduling]);
    await assert.rejects(cancellations.cancel(request, f.orgA, paidUntil), { code: 'PLAN_CHANGE_RECONCILIATION_REQUIRED' });
    assert.equal(posted, 0);
    assert.deepEqual((await cancellations.history(request, f.orgA)).commands, []);
    release();
    assert.equal((await scheduling).state, 'SCHEDULED');
    assert.equal(providerPrice, nextPrice);
    assert.equal((await f.service.subscription(request, f.orgA)).currentPlan, 'PRO');
    const statusReader = new BillingService(f.runtime, f.gateway, {
      create: f.paddle.create.bind(f.paddle),
      async subscriptionLifecycle() { return snapshot(); },
    }, prices);
    assert.equal((await statusReader.paymentStatus(request, f.orgA)).providerStatus, 'active');

    periodEnd = '2027-01-28T10:00:00Z';
    await assert.rejects(cancellations.status(request, f.orgA), { code: 'CANCELLATION_BINDING_CONFLICT' });
    await assert.rejects(statusReader.paymentStatus(request, f.orgA), { code: 'SUBSCRIPTION_BINDING_CONFLICT' });
    periodEnd = paidUntil;
    const preview = await cancellations.status(request, f.orgA);
    assert.equal(preview.cancellation, 'NOT_SCHEDULED');
    assert.equal(preview.paidAccessUntil, paidUntil);
    assert.equal((await cancellations.cancel(request, f.orgA, paidUntil)).cancellation, 'SCHEDULED');
    assert.equal(posted, 1);
    const history = await cancellations.history(request, f.orgA);
    assert.equal(history.commands.length, 1);
    assert.equal(history.commands[0].state, 'CONFIRMED');
    const after = await f.service.subscription(request, f.orgA);
    assert.equal(after.currentPlan, 'PRO');
    assert.equal(after.validUntil, paidUntil);

    let terminalPrice = id('pri', 100);
    const restart = new BillingService(f.runtime, f.gateway, {
      create: f.paddle.create.bind(f.paddle),
      async subscriptionLifecycle() {
        return { ...snapshot(), status: 'canceled', periodEndsAt: null, priceId: terminalPrice };
      },
    }, prices, () => Date.parse(paidUntil));
    await assert.rejects(restart.checkout(request, f.orgA, 'PRO', 'month'), { code: 'SUBSCRIPTION_BINDING_CONFLICT' });
    assert.equal(f.paddle.calls.length, 1);
    terminalPrice = nextPrice;
    assert.equal((await restart.checkout(request, f.orgA, 'PRO', 'month')).transactionId, id('txn', 2));
    assert.equal(f.paddle.calls.length, 2);
    assert.equal((await restart.subscription(request, f.orgA)).currentPlan, 'FREE');

  } finally {
    release();
    await scheduling?.catch(() => {});
    await f.cleanup();
  }
});
