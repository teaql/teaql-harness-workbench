import test from 'node:test';
import assert from 'node:assert/strict';
import { BillingService } from '../src/billing-service';
import { createBillingApp } from '../src/billing-app';
import { parseUsagePolicy, serviceMonth } from '../src/usage-policy';
import { UsageCommand, UsageService, WorkResult } from '../src/usage-service';
import { WebhookService } from '../src/webhook-service';
import { fixture, id, now, secret, sign } from './fixtures';

const policy = parseUsagePolicy(JSON.stringify({
  revision: 'synthetic-test-v1',
  plans: {
    FREE: { units: 12, storageBytes: 8, inputWeight: 1, outputWeight: 2 },
    PLUS: { units: 100, storageBytes: 24, inputWeight: 1, outputWeight: 2 },
  },
}))!;
const request = (user = 'developer') => new Request('http://local.test/internal', { headers: { authorization: user } });
const command = (operationKey: string, overrides: Partial<UsageCommand> = {}): UsageCommand => ({
  operationKey, kind: 'ASSESS', workFingerprint: 'd'.repeat(64), inputUnits: 2, maxOutputUnits: 4, ...overrides,
});
const completion = (outputUnits: number): WorkResult<string> => ({ outcome: 'COMPLETED', result: 'fixture result', outputUnits });
const denied = (code: string) => ({ code });

async function withLedger(run: (f: Awaited<ReturnType<typeof fixture>>) => Promise<void>) {
  const f = await fixture();
  try { await run(f); } finally { await f.cleanup(); }
}

test('policy explicitly requires Free and keeps operator quantities out of source defaults', () => {
  assert.equal(parseUsagePolicy(undefined), undefined);
  assert.throws(() => parseUsagePolicy('{"revision":"x","plans":{}}'), /Invalid usage policy/);
  assert.throws(() => parseUsagePolicy('{"revision":"x","plans":{"FREE":{"units":1,"storageBytes":5,"inputWeight":0,"outputWeight":1}}}'));
  assert.deepEqual(Object.keys(policy.plans).sort(), ['FREE', 'PLUS']);
});

test('paid service months clamp a short UTC month but regain the original anniversary', () => {
  const anchor = '2028-01-31T07:30:00.500Z';
  assert.equal(serviceMonth('PLUS', Date.parse('2028-02-29T07:30:00.499Z'), anchor).startsAt, anchor);
  const february = serviceMonth('PLUS', Date.parse('2028-02-29T07:30:00.500Z'), anchor);
  assert.equal(february.startsAt, '2028-02-29T07:30:00.500Z');
  assert.equal(february.resetsAt, '2028-03-31T07:30:00.500Z');
  assert.throws(() => serviceMonth('PLUS', Date.parse('2028-02-29T07:30:00.500Z')), denied('USAGE_ANCHOR_RECONCILIATION_REQUIRED'));
  assert.equal(serviceMonth('FREE', Date.parse('2028-02-29T07:30:00.500Z')).resetsAt, '2028-03-01T00:00:00.000Z');
});

test('a completed assessment with findings charges its measured amount once per Organization', () => withLedger(async f => {
  const ledger = new UsageService(f.service, policy);
  let runs = 0;
  const metered = command('shared-reference');
  const completed = await ledger.execute(request(), f.orgA, metered, async (budget) => {
    runs++;
    assert.deepEqual(budget, { inputUnits: 2, maxOutputUnits: 4 });
    return { outcome: 'COMPLETED', outputUnits: 2, result: { findings: ['fixture diagnostic'] } };
  });
  assert.equal(completed.receipt.chargedUnits, 6);
  assert.equal(completed.result?.findings.length, 1);
  const replay = await ledger.execute(request(), f.orgA, metered, async () => { runs++; return completion(0); });
  assert.equal(replay.processed, false);
  assert.equal(replay.result, undefined);
  assert.deepEqual(replay.receipt, completed.receipt);
  assert.equal(runs, 1);
  assert.equal((await ledger.view(request(), f.orgA)).allowance.usedUnits, 6);
  const other = await ledger.view(request('outsider'), f.orgB);
  assert.equal(other.allowance.usedUnits, 0);
  await assert.rejects(ledger.execute(request(), f.orgA, command('shared-reference', { inputUnits: 3 }), async () => completion(0)), denied('USAGE_OPERATION_CONFLICT'));
}));

test('validation, provider errors, invalid measurements release holds; valid generation charges and exhaustion prevents work', () => withLedger(async f => {
  const ledger = new UsageService(f.service, policy);
  const invalid = await ledger.execute(request(), f.orgA, command('bad-format'), async () => ({ outcome: 'REJECTED_INPUT' }));
  assert.equal(invalid.receipt.status, 'RELEASED');
  assert.equal(invalid.receipt.chargedUnits, 0);
  const failed = await ledger.execute(request(), f.orgA, command('failed'), async () => { throw new Error('synthetic processor failure'); });
  assert.equal(failed.receipt.resultCode, 'FAILED');
  const overreported = await ledger.execute(request(), f.orgA, command('measurement'), async () => completion(5));
  assert.equal(overreported.receipt.resultCode, 'FAILED');
  assert.equal((await ledger.view(request(), f.orgA)).allowance.reservedUnits, 0);
  const generated = await ledger.execute(request(), f.orgA, command('generate', { kind: 'GENERATE', inputUnits: 4 }), async () => completion(4));
  assert.equal(generated.receipt.chargedUnits, 12);
  await assert.rejects(ledger.execute(request(), f.orgA, command('closed'), async () => { assert.fail('Work must not start'); }), denied('USAGE_LIMIT_REACHED'));
}));

test('an in-flight reservation blocks simultaneous excess and duplicate work, allowing only the actual charge', () => withLedger(async f => {
  const ledger = new UsageService(f.service, policy);
  let start!: () => void;
  let release!: () => void;
  const started = new Promise<void>(resolve => { start = resolve; });
  const gate = new Promise<void>(resolve => { release = resolve; });
  const pending = ledger.execute(request(), f.orgA, command('in-flight'), async () => {
    start();
    await gate;
    return completion(1);
  });
  try {
    await started;
    const current = (await ledger.view(request(), f.orgA)).allowance;
    assert.equal(current.reservedUnits, 10);
    assert.equal(current.remainingUnits, 2);
    const retry = await ledger.execute(request(), f.orgA, command('in-flight'), async () => { assert.fail('Duplicate dispatch'); });
    assert.equal(retry.receipt.status, 'RESERVED');
    await assert.rejects(ledger.execute(request(), f.orgA, command('distinct'), async () => { assert.fail('Oversubscribed'); }), denied('USAGE_LIMIT_REACHED'));
  } finally { release(); await pending; }
  const final = (await ledger.view(request(), f.orgA)).allowance;
  assert.equal(final.usedUnits, 4);
  assert.equal(final.reservedUnits, 0);
}));

test('a partial reservation write rolls back before dispatch, and the same operation can then succeed', () => withLedger(async f => {
  const broken = new UsageService(f.service, policy, stage => {
    if (stage === 'allowance-reserved') throw new Error('fixture failure after balance write');
  });
  const commandId = command('transaction');
  await assert.rejects(broken.execute(request(), f.orgA, commandId, async () => { assert.fail('No provider dispatch'); }), /fixture failure/);
  assert.equal((await broken.view(request(), f.orgA)).allowance.reservedUnits, 0);
  const service = new UsageService(f.service, policy);
  assert.equal((await service.execute(request(), f.orgA, commandId, async () => completion(3))).receipt.chargedUnits, 8);
}));

test('an uncommitted finalization rolls back the charge and retains one dispatch reservation across services', () => withLedger(async f => {
  const broken = new UsageService(f.service, policy, stage => {
    if (stage === 'allowance-settled') throw new Error('fixture failure while settling');
  });
  const commandId = command('uncertain-settlement');
  await assert.rejects(broken.execute(request(), f.orgA, commandId, async () => completion(4)), /fixture failure/);
  const other = new UsageService(f.service, policy);
  const held = (await other.view(request(), f.orgA)).allowance;
  assert.equal(held.usedUnits, 0);
  assert.equal(held.reservedUnits, 10);
  const replay = await other.execute(request(), f.orgA, commandId, async () => { assert.fail('No second dispatch'); });
  assert.equal(replay.receipt.status, 'RESERVED');
}));

test('usage and storage enforce current IAM roles and reject unrelated Organizations', () => withLedger(async f => {
  const ledger = new UsageService(f.service, policy);
  const paid = request('finance');
  await assert.rejects(ledger.view(paid, f.orgA), denied('FORBIDDEN'));
  await assert.rejects(ledger.execute(request(), f.orgB, command('cross-scope'), async () => { assert.fail('No cross-scope dispatch'); }), denied('FORBIDDEN'));
  await ledger.storage.register(request(), f.orgA, 'asset-id', 'MODEL', 2);
  await assert.rejects(ledger.storage.inspect(request('outsider'), f.orgB, 'asset-id'), denied('STORAGE_OBJECT_NOT_FOUND'));
  await assert.rejects(ledger.storage.register(paid, f.orgA, 'new-asset', 'MODEL', 2), denied('FORBIDDEN'));
}));

test('signed annual payment activates monthly service windows; late settlement stays in its original window', () => withLedger(async f => {
  let clock = Date.parse('2028-01-31T12:15:00Z');
  const prices = [{ plan: 'PLUS', interval: 'year', priceId: id('pri', 1) }] as const;
  const billing = new BillingService(f.runtime, f.gateway, f.paddle, prices, () => clock);
  const webhooks = new WebhookService(f.runtime, prices, undefined, () => clock);
  const app = createBillingApp(billing, webhooks, secret, () => clock);
  await billing.checkout(request('owner'), f.orgA, 'PLUS', 'year');
  const paid = f.event();
  paid.data.billing_period = { starts_at: '2028-01-31T12:15:00Z', ends_at: '2029-01-31T12:15:00Z' };
  const raw = JSON.stringify(paid);
  const response = await app.request('/webhooks/paddle', {
    method: 'POST', headers: { 'paddle-signature': sign(raw, Math.floor(clock / 1000)) }, body: raw,
  });
  assert.equal(response.status, 200, await response.text());
  const ledger = new UsageService(billing, policy);
  const january = await ledger.view(request(), f.orgA);
  assert.equal(january.plan, 'PLUS');
  assert.equal(january.validUntil, '2029-01-31T12:15:00Z');
  assert.equal(january.allowance.resetsAt, '2028-02-29T12:15:00.000Z');
  await ledger.execute(request(), f.orgA, command('month-change'), async () => {
    clock = Date.parse('2028-02-29T12:15:00Z');
    return completion(1);
  });
  const february = await ledger.view(request(), f.orgA);
  assert.equal(february.plan, 'PLUS');
  assert.equal(february.allowance.usedUnits, 0);
  assert.equal(february.allowance.resetsAt, '2028-03-31T12:15:00.000Z');
  const replay = await ledger.execute(request(), f.orgA, command('month-change'), async () => { assert.fail('No cross-month duplicate'); });
  assert.equal(replay.receipt.chargedUnits, 4);
}));

test('retained storage survives loss of paid access without more allocations; expiry alone does not free bytes', () => withLedger(async f => {
  let clock = now();
  const billing = new BillingService(f.runtime, f.gateway, f.paddle, f.service.prices, () => clock);
  const ledger = new UsageService(billing, policy);
  assert.equal((await f.checkout()).status, 201);
  assert.equal((await f.post(f.event())).status, 200);
  const example = await ledger.storage.register(request(), f.orgA, 'version-2026-1', 'VERSION', 18);
  assert.deepEqual(await ledger.storage.register(request(), f.orgA, 'version-2026-1', 'VERSION', 18), example);
  clock = Date.parse('2026-12-29T00:00:00Z');
  const expired = await ledger.view(request(), f.orgA);
  assert.equal(expired.plan, 'FREE');
  assert.equal(expired.allowance.storageUsedBytes, 18);
  assert.equal(expired.allowance.storageOverLimit, true);
  assert.equal((await ledger.storage.inspect(request(), f.orgA, 'version-2026-1')).state, 'ACTIVE');
  await assert.rejects(ledger.storage.register(request(), f.orgA, 'other-version', 'VERSION', 1), denied('STORAGE_LIMIT_REACHED'));
  const deleted = await ledger.storage.delete(request(), f.orgA, 'version-2026-1', 1);
  assert.equal(deleted.recoverUntil, '2026-12-30T00:00:00.000Z');
  assert.deepEqual(await ledger.storage.delete(request(), f.orgA, 'version-2026-1', 90), deleted);
  await assert.rejects(ledger.storage.confirmCleared(request(), f.orgA, 'version-2026-1'), denied('STORAGE_RECOVERY_ACTIVE'));
  assert.equal((await ledger.storage.restore(request(), f.orgA, 'version-2026-1')).state, 'ACTIVE');
  await ledger.storage.delete(request(), f.orgA, 'version-2026-1', 0);
  await assert.rejects(ledger.storage.restore(request(), f.orgA, 'version-2026-1'), denied('STORAGE_RECOVERY_EXPIRED'));
  assert.equal((await ledger.view(request(), f.orgA)).allowance.storageUsedBytes, 18);
  assert.equal((await ledger.storage.confirmCleared(request(), f.orgA, 'version-2026-1')).state, 'CLEARED');
  await ledger.storage.confirmCleared(request(), f.orgA, 'version-2026-1');
  assert.equal((await ledger.view(request(), f.orgA)).allowance.storageUsedBytes, 0);
  await ledger.storage.register(request(), f.orgA, 'new-version', 'VERSION', 8);
  assert.equal((await ledger.view(request(), f.orgA)).allowance.storageUsedBytes, 8);
}));
