import test from 'node:test';
import assert from 'node:assert/strict';
import { PaddleSandbox } from '../src/paddle-sandbox';
import { BillingError } from '../src/billing-contracts';
import { id } from './fixtures';
const end = '2026-12-28T10:00:00Z';
function providerData() {
  return { id: id('sub', 1), customer_id: id('ctm', 1), status: 'active', currency_code: 'USD', collection_mode: 'automatic',
    current_billing_period: { starts_at: '2026-11-28T10:00:00Z', ends_at: end }, scheduled_change: null as null | { action: string; effective_at: string },
    items: [{ quantity: 1, price: { id: id('pri', 1), billing_cycle: { interval: 'month', frequency: 1 }, trial_period: null } }],
    management_urls: { cancel: 'https://example.test/private-fixture-only' }, customer_email: 'private-fixture@example.test' };
}
const error = (status: number, code: string) => (e: unknown) => e instanceof BillingError && e.status === status && e.code === code;
test('Sandbox cancellation uses server-bound subscription, next_billing_period only, bounded deadline and no redirects', async () => {
  const calls: string[] = [];
  const transport: typeof fetch = async (url, init) => {
    calls.push(String(url)); assert.equal(new Headers(init?.headers).get('authorization'), 'Bearer local-test-api-key');
    assert.equal(init?.redirect, 'error'); assert(init?.signal);
    const data = providerData();
    if (init?.method === 'POST') { assert.equal(String(url), 'https://sandbox-api.paddle.com/subscriptions/' + id('sub', 1) + '/cancel');
      assert.deepEqual(JSON.parse(String(init.body)), { effective_from: 'next_billing_period' }); data.scheduled_change = { action: 'cancel', effective_at: end };
    } else { assert.equal(init?.method, 'GET'); assert.equal(init?.body, undefined); assert.equal(String(url), 'https://sandbox-api.paddle.com/subscriptions/' + id('sub', 1)); }
    return Response.json({ data });
  };
  const paddle = new PaddleSandbox('local-test-api-key', transport);
  const before = await paddle.cancellationState(id('sub', 1)); assert.equal(before.scheduledCancelAt, null);
  const result = await paddle.cancelAtPeriodEnd(id('sub', 1)); assert.equal(result.scheduledCancelAt, end); assert.equal(calls.length, 2);
  assert(!JSON.stringify(result).includes('private-fixture')); assert(!JSON.stringify(result).includes('management_urls'));
});
test('provider read and cancel outages are distinct and neither transport retries automatically', async () => {
  let calls = 0; const paddle = new PaddleSandbox('local-test-api-key', async () => { calls++; throw Error('network'); });
  await assert.rejects(paddle.cancellationState(id('sub', 1)), error(503, 'CANCELLATION_STATUS_UNAVAILABLE'));
  await assert.rejects(paddle.cancelAtPeriodEnd(id('sub', 1)), error(503, 'CANCELLATION_OUTCOME_UNCERTAIN')); assert.equal(calls, 2);
});
test('malformed, oversized and mismatched cancellation responses fail closed', async () => {
  for (const value of ['{', 'x'.repeat(65537), JSON.stringify({ data: { ...providerData(), id: id('sub', 99) } })]) {
    const paddle = new PaddleSandbox('local-test-api-key', async () => new Response(value));
    await assert.rejects(paddle.cancellationState(id('sub', 1)), error(503, 'CANCELLATION_STATUS_UNAVAILABLE'));
    await assert.rejects(paddle.cancelAtPeriodEnd(id('sub', 1)), error(503, 'CANCELLATION_OUTCOME_UNCERTAIN'));
  }
});
test('paused, past-due, manual, non-USD, multi-item and other scheduled changes remain outside this slice', async () => {
  for (const mutation of [
    (d: any) => d.status = 'paused', (d: any) => d.status = 'past_due',
    (d: any) => d.collection_mode = 'manual', (d: any) => d.currency_code = 'EUR',
    (d: any) => d.items.push(d.items[0]), (d: any) => d.scheduled_change = { action: 'pause', effective_at: end },
  ]) { const data = providerData(); mutation(data); const paddle = new PaddleSandbox('local-test-api-key', async () => Response.json({ data }));
    await assert.rejects(paddle.cancellationState(id('sub', 1)), e => e instanceof BillingError && e.status === 409);
  }
});
test('an ended provider subscription is projected without inventing a current billing period', async () => {
  const data = { ...providerData(), status: 'canceled', current_billing_period: null };
  const result = await new PaddleSandbox('local-test-api-key', async () => Response.json({ data })).cancellationState(id('sub', 1));
  assert.equal(result.status, 'canceled'); assert.equal(result.periodEndsAt, null);
});
test('provider rejection and server failure do not become cancellation success', async () => {
  const denied = new PaddleSandbox('local-test-api-key', async () => new Response('{}', { status: 400 }));
  await assert.rejects(denied.cancelAtPeriodEnd(id('sub', 1)), error(409, 'PADDLE_CANCELLATION_REJECTED'));
  const down = new PaddleSandbox('local-test-api-key', async () => new Response('{}', { status: 500 }));
  await assert.rejects(down.cancelAtPeriodEnd(id('sub', 1)), error(503, 'CANCELLATION_OUTCOME_UNCERTAIN'));
});
