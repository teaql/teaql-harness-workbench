import assert from 'node:assert/strict';
import test from 'node:test';
import { Refunds } from '../src/refunds';
import { UsageCommand, UsageService } from '../src/usage-service';
import { parseUsagePolicy } from '../src/usage-policy';
import { fixture, id, prices } from './fixtures';

test('verified early termination stops new paid work and bytes without hiding existing data or payment dates', async () => {
  const f = await fixture();
  try {
    const checkout = await f.checkout();
    assert.equal(checkout.status, 201);
    assert.equal((await f.post(f.event())).status, 200);
    const receivedAt = '2026-11-28T10:00:00Z', periodEnd = '2026-12-28T10:00:00Z';
    const subscriptionId = id('sub', 1), customerId = id('ctm', 1), priceId = prices[0].priceId;
    const refunds = new Refunds(f.service, {
      async paidTransaction(transactionId) {
        return { transactionId, subscriptionId, customerId, priceId, origin: 'api',
          paidMinor: 2000, period: { starts_at: receivedAt, ends_at: periodEnd } };
      },
      async changeBinding() {
        return { subscriptionId, customerId, priceId, periodEndsAt: periodEnd, periodStartsAt: receivedAt,
          status: 'active', scheduledChange: false };
      },
      async refundAdjustment() { assert.fail('No provider adjustment at this stage'); },
    });
    const allowance = { units: 500, storageBytes: 1000, inputWeight: 1, outputWeight: 1 };
    const policy = parseUsagePolicy(JSON.stringify({
      revision: 'fixture', plans: { FREE: allowance, PLUS: allowance },
    }))!;
    const usage = new UsageService(f.service, policy);
    const dev = new Request('http://billing/', { headers: { authorization: 'developer' } });
    const operation: UsageCommand = {
      operationKey: 'completed-before-refund', kind: 'ASSESS', workFingerprint: 'a'.repeat(64),
      inputUnits: 10, maxOutputUnits: 10,
    };
    const first = await usage.execute(dev, f.orgA, operation, async () => ({
      outcome: 'COMPLETED', result: 'fixture', outputUnits: 10,
    }));
    await usage.storage.register(dev, f.orgA, 'existing', 'MODEL', 10);
    await refunds.register('fixture-support-operator', f.orgA, 'case-refund-hold', receivedAt);

    const status = await usage.view(dev, f.orgA);
    assert.equal(status.plan, 'PLUS');
    assert.equal(status.validUntil, periodEnd);
    await assert.rejects(usage.execute(dev, f.orgA, { ...operation, operationKey: 'new-processing' }, async () => {
      assert.fail('Processing must not start after verified refund request');
    }), { code: 'REFUND_USAGE_ON_HOLD' });
    await assert.rejects(usage.storage.register(dev, f.orgA, 'new-storage', 'MODEL', 10), { code: 'REFUND_USAGE_ON_HOLD' });
    const replay = await usage.execute(dev, f.orgA, operation, async () => { assert.fail('No repeat dispatch'); });
    assert.deepEqual(replay.receipt, first.receipt);
    assert.equal((await usage.storage.inspect(dev, f.orgA, 'existing')).bytes, 10);
    assert.equal((await usage.storage.delete(dev, f.orgA, 'existing')).state, 'RECOVERABLE');
  } finally { await f.cleanup(); }
});
