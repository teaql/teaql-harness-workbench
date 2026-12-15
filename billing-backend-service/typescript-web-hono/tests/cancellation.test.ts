import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { CancellationService } from '../src/cancellation-service';
import { CancellationGateway, CancellationSnapshot } from '../src/paddle-cancellation';
import { BillingService } from '../src/billing-service';
import { BillingError } from '../src/billing-contracts';
import { createBillingApp } from '../src/billing-app';
import { fixture, id, prices, now, secret } from './fixtures';
type Fixture = Awaited<ReturnType<typeof fixture>>;
const end = '2026-12-28T10:00:00Z';
const input = { confirm: true, expectedPeriodEnd: end };
const body = (r: Response) => r.json() as Promise<Record<string, any>>;
class LocalProvider implements CancellationGateway {
  reads = 0; cancels = 0;
  state: CancellationSnapshot = { subscriptionId: id('sub', 1), customerId: id('ctm', 1), priceId: id('pri', 1), status: 'active', periodEndsAt: end, scheduledCancelAt: null };
  async cancellationState(_id: string) { this.reads++; return structuredClone(this.state); }
  async cancelAtPeriodEnd(_id: string) { this.cancels++; this.state.scheduledCancelAt = end; return structuredClone(this.state); }
}
async function setup() {
  const f = await fixture();
  try {
    await f.checkout(); await f.post(f.event());
    const provider = new LocalProvider();
    const app = createBillingApp(f.service, f.webhooks, secret, now, { mode: 'local-fixture', cancellations: new CancellationService(f.service, provider) });
    const path = `/v1/organizations/${f.orgA}/cancellation`;
    const request = (method = 'GET', role = 'owner', value?: object, org = f.orgA) => app.request(`/v1/organizations/${org}/cancellation`, {
      method, headers: { authorization: role, 'content-type': 'application/json' }, ...(value === undefined ? {} : { body: JSON.stringify(value) }),
    });
    return { ...f, provider, app, path, request };
  } catch (error) { await f.cleanup(); throw error; }
}
const check = (name: string, run: (f: Awaited<ReturnType<typeof setup>>) => Promise<void>) => test(name, async () => {
  const f = await setup(); try { await run(f); } finally { await f.cleanup(); }
});
check('preview then cancel preserves paid access and refunds while auditing durable command intent and confirmation', async f => {
  const preview = await body(await f.request()); assert.equal(preview.cancellation, 'NOT_SCHEDULED'); assert.equal(preview.periodEndsAt, end);
  const audit = f.audit.length;
  const response = await f.request('POST', 'owner', input); assert.equal(response.status, 200);
  const result = await body(response); assert.equal(result.cancellation, 'SCHEDULED'); assert.equal(result.cancelAt, end);
  assert.equal(result.paidAccessUntil, end); assert.equal(result.refund, 'not-requested'); assert.equal(f.provider.cancels, 1); assert.equal(f.audit.length, audit + 2);
  const developer = await f.service.view(new Request('http://billing/', { headers: { authorization: 'developer' } }), f.orgA, 'developer.requests.execute');
  assert.equal(developer.plan, 'PLUS'); assert.equal(developer.validUntil, end);
  const expired = new BillingService(f.runtime, f.gateway, f.paddle, prices, () => Date.parse(end));
  assert.equal((await expired.view(new Request('http://billing/', { headers: { authorization: 'developer' } }), f.orgA, 'developer.requests.execute')).plan, 'FREE');
  const again = await body(await f.request('POST', 'finance', input)); assert.equal(again.outcome, 'already-confirmed'); assert.equal(f.provider.cancels, 1);
});
check('Developer, Admin, unauthenticated and cross-Organization callers cannot read or cancel provider state', async f => {
  for (const role of ['developer', 'admin', 'unknown']) for (const method of ['GET', 'POST']) {
    const r = await f.request(method, role, method === 'POST' ? input : undefined); assert([401, 403].includes(r.status));
  }
  for (const method of ['GET', 'POST']) assert.equal((await f.request(method, 'finance', method === 'POST' ? input : undefined, f.orgB)).status, 403);
  assert.equal(f.provider.reads, 0); assert.equal(f.provider.cancels, 0);
});
check('empty confirmation, browser-selected provider IDs and immediate cancellation instructions are rejected', async f => {
  for (const value of [{}, { confirm: false, expectedPeriodEnd: end }, { ...input, subscriptionId: id('sub', 99) },
    { ...input, effective_from: 'immediately' }, { ...input, organizationId: f.orgB }, { confirm: true, expectedPeriodEnd: 'invalid' }]) {
    assert.equal((await f.request('POST', 'owner', value)).status, 400);
  }
  assert.equal(f.provider.reads, 0); assert.equal(f.provider.cancels, 0);
});
check('provider customer, subscription or price mismatch stops cancellation and disclosure', async f => {
  for (const field of ['subscriptionId', 'customerId', 'priceId'] as const) {
    const prior = f.provider.state[field]; f.provider.state[field] = id(field === 'subscriptionId' ? 'sub' : field === 'customerId' ? 'ctm' : 'pri', 99);
    assert.equal((await f.request()).status, 409); assert.equal((await f.request('POST', 'owner', input)).status, 409);
    f.provider.state[field] = prior;
  }
  assert.equal(f.provider.cancels, 0);
});
check('a changed billing period requires a fresh confirmation instead of silently moving the cancellation date', async f => {
  f.provider.state.periodEndsAt = '2027-01-28T10:00:00Z';
  const r = await f.request('POST', 'finance', input); assert.equal(r.status, 409); assert.equal((await body(r)).error, 'CANCELLATION_PREVIEW_CHANGED');
  assert.equal(f.provider.cancels, 0);
});
check('a timeout after provider acceptance reports uncertainty, and readback prevents a second cancel', async f => {
  f.provider.cancelAtPeriodEnd = async () => { f.provider.cancels++; f.provider.state.scheduledCancelAt = end; throw Error('response lost'); };
  const response = await f.request('POST', 'owner', input); assert.equal(response.status, 503); assert.equal((await body(response)).error, 'CANCELLATION_OUTCOME_UNCERTAIN');
  assert.equal((await body(await f.request())).cancellation, 'SCHEDULED');
  assert.equal((await body(await f.request('POST', 'owner', input))).outcome, 'already-confirmed'); assert.equal(f.provider.cancels, 1);
});
check('provider read outage fails closed and never issues a cancellation request', async f => {
  f.provider.cancellationState = async () => { throw new BillingError(503, 'CANCELLATION_STATUS_UNAVAILABLE'); };
  assert.equal((await f.request()).status, 503); assert.equal((await f.request('POST', 'owner', input)).status, 503); assert.equal(f.provider.cancels, 0);
});
check('a response without the expected cancellation schedule cannot be reported as success', async f => {
  f.provider.cancelAtPeriodEnd = async () => { f.provider.cancels++; return structuredClone(f.provider.state); };
  const response = await f.request('POST', 'owner', input); assert.equal(response.status, 503); assert.equal((await body(response)).error, 'CANCELLATION_OUTCOME_UNCERTAIN');
});
check('membership revoked during provider I/O prevents both disclosure and cancellation', async f => {
  f.provider.cancellationState = async () => { await f.iamService.removeMember(f.people.owner, f.orgA, String(f.financeMember.id)); return structuredClone(f.provider.state); };
  assert.equal((await f.request('POST', 'finance', input)).status, 403); assert.equal(f.provider.cancels, 0);
  assert.equal((await f.request('GET', 'finance')).status, 403);
});
check('parallel cancellation requests use one in-process command and release the lock afterward', async f => {
  let release!: () => void, entered!: () => void;
  const gate = new Promise<void>(r => { release = r; }), started = new Promise<void>(r => { entered = r; });
  const original = f.provider.cancellationState.bind(f.provider);
  f.provider.cancellationState = async id => { entered(); await gate; return original(id); };
  const first = Promise.resolve(f.request('POST', 'owner', input));
  try { await started; const second = await f.request('POST', 'finance', input); assert.equal(second.status, 409); assert.equal((await body(second)).error, 'CANCELLATION_IN_PROGRESS'); }
  finally { release(); }
  assert.equal((await first).status, 200); assert.equal(f.provider.cancels, 1);
  assert.equal((await f.request('POST', 'owner', input)).status, 200); assert.equal(f.provider.cancels, 1);
});
check('already canceled provider subscriptions do not trigger another command', async f => {
  f.provider.state.status = 'canceled'; f.provider.state.periodEndsAt = null;
  const confirmation = await f.request('POST', 'owner', input);
  assert.equal(confirmation.status, 409);
  assert.equal((await body(confirmation)).error, 'CANCELLATION_PREVIEW_CHANGED');
  assert.equal((await body(await f.request())).cancellation, 'CANCELED');
  assert.equal(f.provider.cancels, 0);
});
check('no subscription and ended periods cannot issue provider cancellation', async f => {
  assert.equal((await f.request('POST', 'outsider', input, f.orgB)).status, 404);
  assert.equal(f.provider.reads, 0);
  f.provider.state.periodEndsAt = '2026-11-01T00:00:00Z';
  const result = await f.request('POST', 'owner', { confirm: true, expectedPeriodEnd: f.provider.state.periodEndsAt });
  assert.equal(result.status, 409); assert.equal((await body(result)).error, 'CANCELLATION_PERIOD_ENDED'); assert.equal(f.provider.cancels, 0);
});
check('local cancellation journey retains paid access and stores no provider-only content', async f => {
  const before = await body(await f.request()); const result = await body(await f.request('POST', 'finance', input));
  const later = await body(await f.request());
  assert.equal(before.cancellation, 'NOT_SCHEDULED'); assert.equal(result.cancellation, 'SCHEDULED'); assert.equal(later.cancellation, 'SCHEDULED');
  assert.equal(later.paidAccessUntil, end);
  assert(!readFileSync(f.runtime.filename).includes(Buffer.from('management_urls')));
  console.log('DAY_FIVE_LOCAL_JOURNEY ' + JSON.stringify({ mode: 'local-fixture', realPaddleSandboxVerified: false, before, confirmed: result, readback: later, providerCancelCalls: f.provider.cancels }));
});


check('near renewal the provider write is withheld before confirming any schedule', async f => {
  const periodEndsAt = new Date(now() + 30 * 60_000).toISOString();
  f.provider.state.periodEndsAt = periodEndsAt;
  const response = await f.request('POST', 'owner', { confirm: true, expectedPeriodEnd: periodEndsAt });
  assert.equal(response.status, 409);
  assert.equal((await body(response)).error, 'CANCELLATION_RENEWAL_WINDOW');
  assert.equal(f.provider.cancels, 0);
});

check('the dispatch check detects a new period observed after the intent is saved', async f => {
  const read = f.provider.cancellationState.bind(f.provider);
  f.provider.cancellationState = async subscription => {
    if (f.provider.reads === 1) f.provider.state.periodEndsAt = '2027-01-28T10:00:00Z';
    return read(subscription);
  };
  const response = await f.request('POST', 'finance', input);
  assert.equal(response.status, 409);
  assert.equal((await body(response)).error, 'CANCELLATION_PREVIEW_CHANGED');
  assert.equal(f.provider.cancels, 0);
  const history = await body(await f.app.request('/v1/organizations/'+f.orgA+'/cancellation-commands',
    { headers: { authorization: 'owner' } }));
  assert.equal(history.commands[0].resultCode, 'NOT_DISPATCHED');
});

check('an already scheduled date must match the confirmation', async f => {
  f.provider.state.scheduledCancelAt = f.provider.state.periodEndsAt = '2027-01-28T10:00:00Z';
  const response = await f.request('POST', 'finance', input);
  assert.equal(response.status, 409);
  assert.equal((await body(response)).error, 'CANCELLATION_PREVIEW_CHANGED');
  assert.equal(f.provider.cancels, 0);
});

check('dispatch result survives a concurrent Finance role change and is visible to the current Owner', async f => {
  const cancel = f.provider.cancelAtPeriodEnd.bind(f.provider);
  f.provider.cancelAtPeriodEnd = async subscription => {
    const snapshot = await cancel(subscription);
    await f.iamService.setMemberRoles(f.people.owner, f.orgA, f.financeMember.id, ['DEVELOPER']);
    return snapshot;
  };
  const response = await f.request('POST', 'finance', input);
  assert.equal(response.status, 403);
  assert.deepEqual(await response.json(), { error: 'FORBIDDEN' });
  const history = await body(await f.app.request('/v1/organizations/'+f.orgA+'/cancellation-commands',
    { headers: { authorization: 'owner' } }));
  assert.equal(history.commands[0].state, 'CONFIRMED');
  assert.equal(f.provider.cancels, 1);
});
