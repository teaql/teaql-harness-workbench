import assert from 'node:assert/strict';
import test from 'node:test';
import { createBillingApp } from '../src/billing-app';
import { BillingService } from '../src/billing-service';
import { SubscriptionLifecycle } from '../src/billing-contracts';
import { PlanChanges, scheduledPlanChange } from '../src/plan-changes';
import { Refunds } from '../src/refunds';
import { WebhookService } from '../src/webhook-service';
import { fixture, id, now, prices, secret } from './fixtures';

const paidUntil = '2026-12-28T10:00:00Z';
const receivedAt = '2026-11-28T10:00:00Z';
const subscriptionId = id('sub', 1), customerId = id('ctm', 1);
const baseBinding = { subscriptionId, customerId, periodEndsAt: paidUntil, periodStartsAt: receivedAt,
  status: 'active' as const, scheduledChange: false };
const bound = (priceId: string) => ({ ...baseBinding, priceId });

test('plan upgrade rechecks permission and quote before one successful provider update', async () => {
  const f = await fixture();
  try {
    await f.checkout();
    assert.equal((await f.post(f.event())).status, 200);
    let providerCalls = 0;
    let actualPrice = prices[0].priceId;
    const changes = new PlanChanges(f.service, {
      async changeBinding() { return bound(actualPrice); },
      async previewChange(_sub, priceId, mode) {
        assert.equal(mode, 'prorated_immediately');
        return { ...bound(priceId), amountDueMinor: 18000 };
      },
      async applyChange(_sub, priceId) { providerCalls++; actualPrice = priceId; return bound(priceId); },
    });
    const app = createBillingApp(f.service, f.webhooks, secret, now, { planChanges: changes });
    const request = (org: string, role: string, action: string, input: object) => app.request(
      '/v1/organizations/' + org + '/plan-change/' + action, {
        method: 'POST', headers: { authorization: role, 'content-type': 'application/json' }, body: JSON.stringify(input),
      });
    const target = { plan: 'PRO', interval: 'month' };
    const input = { ...target, paidUntil, amountDueMinor: 18000 };
    assert.equal((await request(f.orgA, 'developer', 'preview', target)).status, 403);
    assert.equal((await request(f.orgB, 'finance', 'confirm', input)).status, 403);
    assert.equal((await request(f.orgA, 'finance', 'confirm', { ...input, amountDueMinor: 1 })).status, 409);
    assert.equal(providerCalls, 0);
    const change = await request(f.orgA, 'finance', 'confirm', input);
    assert.equal(change.status, 200);
    assert.equal((await change.json()).state, 'AWAITING_PAYMENT');
    assert.equal((await request(f.orgA, 'finance', 'confirm', input)).status, 409);
    assert.equal(providerCalls, 1);
    const access = () => f.service.view(new Request('http://billing/', { headers: { authorization: 'developer' } }),
      f.orgA, 'developer.requests.execute');
    assert.equal((await access()).plan, 'PLUS');
    const payment = f.event(0, 100);
    payment.data.id = id('txn', 100);
    payment.data.origin = 'subscription_update';
    payment.data.items[0].price.id = prices[1].priceId;
    payment.data.details = { totals: { grand_total: '18001' } };
    assert.equal((await f.post(payment, app)).status, 409);
    payment.data.details.totals.grand_total = '18000';
    assert.equal((await f.post(payment, app)).status, 200);
    assert.equal((await f.post(payment, app)).status, 200);
    const view = await access();
    assert.equal(view.plan, 'PRO');
    assert.equal(view.validUntil, paidUntil);
  } finally {
    await f.cleanup();
  }
});

test('a deferred price change preserves the paid plan and applies only on matching renewal', async () => {
  const f = await fixture();
  try {
    await f.checkout(f.orgA, 'finance', 'PRO');
    assert.equal((await f.post(f.event())).status, 200);
    let clock = now();
    const service = new BillingService(f.runtime, f.gateway, f.paddle, prices, () => clock);
    const changes = new PlanChanges(service, {
      async changeBinding() { return bound(prices[1].priceId); },
      async previewChange(_sub, priceId, mode) {
        assert.equal(mode, 'do_not_bill');
        return { ...bound(priceId), amountDueMinor: 0 };
      },
      async applyChange(_sub, priceId) { return bound(priceId); },
    });
    const request = new Request('http://billing/', { headers: { authorization: 'finance' } });
    assert.equal((await changes.change(request, f.orgA, 'PLUS', 'month', paidUntil, 0)).state, 'SCHEDULED');
    const view = () => service.view(new Request('http://billing/', { headers: { authorization: 'developer' } }),
      f.orgA, 'developer.requests.execute');
    assert.equal((await view()).plan, 'PRO');
    clock = Date.parse(paidUntil);
    const webhooks = new WebhookService(f.runtime, prices, undefined, () => clock, undefined, scheduledPlanChange);
    const event = f.event(0, 100);
    event.occurred_at = paidUntil;
    event.data.id = id('txn', 100);
    event.data.origin = 'subscription_recurring';
    event.data.items[0].price.id = prices[0].priceId;
    event.data.billing_period = { starts_at: paidUntil, ends_at: '2027-01-28T10:00:00Z' };
    assert.deepEqual(await webhooks.accept(JSON.stringify(event)), { status: 'renewed' });
    assert.equal((await view()).plan, 'PLUS');
    assert.deepEqual(await webhooks.accept(JSON.stringify(event)), { status: 'duplicate' });
  } finally {
    await f.cleanup();
  }
});

test('support refund intake is idempotent and an adjustment must match a canceled subscription', async () => {
  const f = await fixture();
  try {
    await f.checkout();
    assert.equal((await f.post(f.event())).status, 200);
    let status: SubscriptionLifecycle['status'] = 'active';
    const adjustment = {
      id: id('adj', 2), action: 'refund', transaction_id: id('txn', 1), currency_code: 'USD',
      status: 'pending_approval', totals: { total: '2200', tax: '200' },
    };
    const refunds = new Refunds(f.service, {
      async paidTransaction(transactionId) {
        return { transactionId, subscriptionId, customerId, priceId: prices[0].priceId, origin: 'api',
          paidMinor: 2000, period: { starts_at: receivedAt, ends_at: paidUntil } };
      },
      async changeBinding() { return { ...bound(prices[0].priceId), status }; },
      async refundAdjustment() { return adjustment; },
    });
    const app = createBillingApp(f.service, f.webhooks, secret, now, { refunds, operatorKey: 'test-operator-key-with-32-characters' });
    const denied = await app.request('/internal/refunds/' + f.orgA + '/register', { method: 'POST' });
    assert.equal(denied.status, 401);
    const result = await refunds.register('support-fixture', f.orgA, 'mail_case_1', receivedAt);
    assert.equal(result.amountMinor, 2000);
    const duplicate = await refunds.register('support-fixture', f.orgA, 'mail_case_1', receivedAt);
    assert.equal(duplicate.requestKey, result.requestKey);
    const developer = new Request('http://billing/', { headers: { authorization: 'developer' } });
    assert.equal((await f.service.view(developer, f.orgA, 'developer.requests.execute')).plan, 'PLUS');
    await assert.rejects(refunds.link('support-fixture', f.orgA, 'mail_case_1', adjustment.id), /REFUND_SUBSCRIPTION_STILL_OPEN/);
    status = 'canceled';
    assert.equal((await refunds.link('support-fixture', f.orgA, 'mail_case_1', adjustment.id)).status, 'applied');
    assert.equal((await f.service.view(developer, f.orgA, 'developer.requests.execute')).plan, 'FREE');
    const event = { event_type: 'adjustment.updated', event_id: id('evt', 500), data: { ...adjustment, status: 'approved' } };
    assert.equal((await f.post(event, app)).status, 200);
    assert.equal((await f.post(event, app)).status, 200);
    const finance = await refunds.history(new Request('http://billing/', { headers: { authorization: 'finance' } }), f.orgA);
    assert.equal(finance.refunds[0].state, 'APPROVED');
    await assert.rejects(refunds.history(new Request('http://billing/', { headers: { authorization: 'finance' } }), f.orgB),
      /FORBIDDEN/);
  } finally {
    await f.cleanup();
  }
});
