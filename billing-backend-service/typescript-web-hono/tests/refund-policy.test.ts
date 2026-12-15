import assert from 'node:assert/strict';
import test from 'node:test';
import { refundAmount } from '../src/refund-policy';

const paid = {
  paidMinor: 20000,
  startsAt: '2026-01-31T10:00:00Z',
  endsAt: '2027-01-31T10:00:00Z',
};

test('the current monthly fee is refunded in full at the confirmed request time', () => {
  assert.deepEqual(refundAmount({
    ...paid, interval: 'month', paidMinor: 2000,
    endsAt: '2026-02-28T10:00:00Z', receivedAt: '2026-02-06T10:00:00Z',
  }), { amountMinor: 2000, completedMonths: 0 });
});

test('annual refund uses paid fee divided by twelve and the original anniversary', () => {
  assert.deepEqual(refundAmount({ ...paid, interval: 'year', receivedAt: '2026-05-05T10:00:00Z' }),
    { amountMinor: 15000, completedMonths: 3 });
  assert.deepEqual(refundAmount({ ...paid, interval: 'year', receivedAt: '2026-02-28T10:00:00Z' }),
    { amountMinor: 18333, completedMonths: 1 });
});

test('out-of-period or invalid amounts require manual review', () => {
  assert.throws(() => refundAmount({ ...paid, interval: 'year', receivedAt: paid.endsAt }), /REFUND_REQUIRES_REVIEW/);
  assert.throws(() => refundAmount({ ...paid, interval: 'year', receivedAt: paid.startsAt, paidMinor: 0 }), /REFUND_REQUIRES_REVIEW/);
});
