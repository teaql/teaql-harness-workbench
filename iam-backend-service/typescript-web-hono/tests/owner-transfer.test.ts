import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { IamRuntime } from '../src/iam-runtime';
import { IamService, Principal } from '../src/iam-service';
import { OwnerTransferService } from '../src/owner-transfer-service';
import { IamError, BILLING_PERMISSIONS, DEVELOPER_PERMISSIONS, referenceId } from '../src/iam-policy';
import { createIamApp } from '../src/app';
import { Q } from '../src/generated/Q';

const denied = (code: string) => (error: unknown) => error instanceof IamError && error.code === code;
async function fixture() {
  const directory = await mkdtemp(join(tmpdir(), 'teaql-iam-owner-transfer-'));
  const path = join(directory, 'iam.sqlite');
  const audit: Readonly<Record<string, unknown>>[] = [];
  const runtime = new IamRuntime(path, event => { audit.push(event); });
  try {
    await runtime.initialize([...BILLING_PERMISSIONS, ...DEVELOPER_PERMISSIONS]);
    const service = new IamService(runtime);
    const owner = { userId: await service.provisionUser('github-user-301', 'owner', 'owner@example.com') };
    const recipient = { userId: await service.provisionUser('github-user-302', 'recipient', 'recipient@example.com') };
    const developer = { userId: await service.provisionUser('github-user-303', 'developer', 'developer@example.com') };
    const admin = { userId: await service.provisionUser('github-user-304', 'admin', 'admin@example.com') };
    const stranger = { userId: await service.provisionUser('github-user-305', 'stranger', 'stranger@example.com') };
    const a = await service.createTeam(owner, { name: 'Organization A', slug: 'organization-a' });
    const b = await service.createTeam(owner, { name: 'Organization B', slug: 'organization-b' });
    const c = await service.createTeam(recipient, { name: 'Organization C', slug: 'organization-c' });
    const member = await service.addMember(owner, a.id, recipient.userId, ['FINANCE']);
    await service.addMember(owner, a.id, developer.userId, ['DEVELOPER']);
    await service.addMember(owner, a.id, admin.userId, ['ADMIN']);
    let clock = Date.parse('2026-11-26T10:00:00Z');
    const transfers = new OwnerTransferService(runtime, { now: () => new Date(clock), lifetimeMs: 60_000 });
    return { directory, path, runtime, service, transfers, audit, owner, recipient, developer, admin, stranger,
      a, b, c, member, advance: (milliseconds: number) => { clock += milliseconds; },
      cleanup: async () => { await runtime.close(); await rm(directory, { recursive: true, force: true }); } };
  } catch (error) {
    await runtime.close(); await rm(directory, { recursive: true, force: true }); throw error;
  }
}
type Fixture = Awaited<ReturnType<typeof fixture>>;
async function withFixture(work: (f: Fixture) => Promise<void>) {
  const f = await fixture();
  try { await work(f); } finally { await f.cleanup(); }
}
async function ownerId(f: Fixture, teamId = f.a.id): Promise<string> {
  const team = await Q.tenantTeams().withIdIs(teamId).limit(1).comment('Read committed owner')
    .purpose('Verify atomic Organization ownership').executeForOne(f.runtime.context());
  return referenceId(team!.ownerUser);
}
async function explicitRoles(f: Fixture, teamId: string, userId: string) {
  const members = await Q.teamMemberships().filterByTenantTeam(teamId).filterByUserAccount(userId).limit(2)
    .comment('Read target membership').purpose('Verify role changes stay scoped to one Organization').executeForList(f.runtime.context());
  assert.equal(members.length, 1);
  const roles = await Q.membershipRoles().filterByTeamMembership(String(members[0].id)).limit(5)
    .comment('Read explicit member roles').purpose('Verify former Owner demotion without OWNER rows').executeForList(f.runtime.context());
  return roles.map(role => referenceId(role.roleDefinition)).sort();
}
async function transferAudits(f: Fixture, transferId: string) {
  const rows = await Q.accessChangeRecords().limit(100).comment('Read synthetic audit fixture')
    .purpose('Verify ownership transition audit idempotency').executeForList(f.runtime.context());
  assert(rows.length < 100);
  return rows.filter(row => row.actionCode === 'OWNERSHIP_TRANSFER_ACCEPTED' && row.resourceReference === transferId);
}

test('recipient must already be an active member and initiating caller must be Owner', async () => withFixture(async f => {
  await assert.rejects(f.transfers.initiate(f.owner, f.a.id, f.stranger.userId), denied('ACTIVE_MEMBER_REQUIRED'));
  await assert.rejects(f.transfers.initiate(f.owner, f.a.id, f.owner.userId), denied('SELF_TRANSFER'));
  for (const caller of [f.admin, f.developer, f.recipient]) {
    await assert.rejects(f.transfers.initiate(caller, f.a.id, f.developer.userId), denied('PERMISSION_DENIED'));
  }
  const member = await Q.teamMemberships().withIdIs(f.member.id).limit(1).comment('Load suspension fixture')
    .purpose('Verify recipient membership eligibility').executeForOne(f.runtime.context());
  member!.updateMembershipStateToSuspended();
  await member!.auditAs('Suspend synthetic target membership').save(f.runtime.context());
  await assert.rejects(f.transfers.initiate(f.owner, f.a.id, f.recipient.userId), denied('ACTIVE_MEMBER_REQUIRED'));
}));

test('acceptance demotes former Owner to Admin and leaves other Organizations unchanged', async () => withFixture(async f => {
  assert.equal(await ownerId(f, f.a.id), f.owner.userId);
  assert.equal(await ownerId(f, f.b.id), f.owner.userId);
  const beforeB = await f.service.getTeam(f.owner, f.b.id);
  const beforeBRoles = await explicitRoles(f, f.b.id, f.owner.userId);
  const transfer = await f.transfers.initiate(f.owner, f.a.id, f.recipient.userId);
  assert.equal(transfer.state, 'PENDING');
  assert.equal(await ownerId(f), f.owner.userId);
  await assert.rejects(f.transfers.accept(f.owner, f.a.id, transfer.id), denied('RECIPIENT_REQUIRED'));
  const accepted = await f.transfers.accept(f.recipient, f.a.id, transfer.id);
  assert.equal(accepted.state, 'ACCEPTED');
  assert.equal(await ownerId(f), f.recipient.userId);
  assert.deepEqual(await explicitRoles(f, f.a.id, f.owner.userId), ['1002']);
  assert.deepEqual(await explicitRoles(f, f.a.id, f.recipient.userId), ['1004']);
  assert.equal(await f.service.checkPermission(f.owner, f.a.id, 'iam.owner.transfer'), false);
  assert.equal(await f.service.checkPermission(f.owner, f.a.id, 'iam.members.manage'), true);
  assert.equal(await f.service.checkPermission(f.owner, f.a.id, 'billing.subscription.manage'), false);
  assert.equal(await f.service.checkPermission(f.recipient, f.a.id, 'iam.owner.transfer'), true);
  assert.deepEqual(await f.service.getTeam(f.owner, f.b.id), beforeB);
  assert.deepEqual(await explicitRoles(f, f.b.id, f.owner.userId), beforeBRoles);
  assert.equal(await f.service.checkPermission(f.owner, f.b.id, 'iam.owner.transfer'), true);
  assert.equal(await ownerId(f, f.c.id), f.recipient.userId);
  assert.equal(await f.service.checkPermission(f.recipient, f.b.id, 'iam.team.read'), false);
  assert.equal((await transferAudits(f, transfer.id)).length, 1);
}));

test('only intended recipient can read/accept and a foreign Organization cannot use transfer ID', async () => withFixture(async f => {
  const offer = await f.transfers.initiate(f.owner, f.a.id, f.recipient.userId);
  await assert.rejects(f.transfers.accept(f.developer, f.a.id, offer.id), denied('TRANSFER_ACCESS_DENIED'));
  await assert.rejects(f.transfers.getTransfer(f.admin, f.a.id, offer.id), denied('TRANSFER_ACCESS_DENIED'));
  await assert.rejects(f.transfers.accept(f.recipient, f.c.id, offer.id), denied('TRANSFER_NOT_FOUND'));
  await assert.rejects(f.transfers.getTransfer(f.owner, f.b.id, offer.id), denied('TRANSFER_NOT_FOUND'));
  assert.equal(await ownerId(f), f.owner.userId);
}));

test('concurrent offers and repeated acceptance result in one live request and one ownership transition', async () => withFixture(async f => {
  const offers = await Promise.allSettled([
    f.transfers.initiate(f.owner, f.a.id, f.recipient.userId),
    f.transfers.initiate(f.owner, f.a.id, f.developer.userId),
  ]);
  assert.equal(offers.filter(result => result.status === 'fulfilled').length, 1);
  const success = offers.find(result => result.status === 'fulfilled');
  assert(success?.status === 'fulfilled');
  const offer = success.value;
  const receiver = offer.recipientUserId === f.recipient.userId ? f.recipient : f.developer;
  const accepted = await Promise.allSettled([
    f.transfers.accept(receiver, f.a.id, offer.id), f.transfers.accept(receiver, f.a.id, offer.id),
  ]);
  assert.equal(accepted.filter(result => result.status === 'fulfilled').length, 1);
  await assert.rejects(f.transfers.accept(receiver, f.a.id, offer.id), denied('TRANSFER_NOT_PENDING'));
  assert.equal(await ownerId(f), receiver.userId);
  assert.equal((await transferAudits(f, offer.id)).length, 1);
}));

test('recipient removal cancels offer permanently, even after rejoining', async () => withFixture(async f => {
  const offer = await f.transfers.initiate(f.owner, f.a.id, f.recipient.userId);
  await f.service.removeMember(f.owner, f.a.id, f.member.id);
  assert.equal((await f.transfers.getTransfer(f.owner, f.a.id, offer.id)).state, 'CANCELLED');
  await assert.rejects(f.transfers.accept(f.recipient, f.a.id, offer.id), denied('NO_TEAM_ACCESS'));
  assert.equal((await f.service.addMember(f.owner, f.a.id, f.recipient.userId, ['FINANCE'])).id, f.member.id);
  await assert.rejects(f.transfers.accept(f.recipient, f.a.id, offer.id), denied('TRANSFER_NOT_PENDING'));
  assert.equal(await ownerId(f), f.owner.userId);
}));

test('repeated removal clears a legacy offer and role assignments for an already removed member', async () => withFixture(async f => {
  const offer = await f.transfers.initiate(f.owner, f.a.id, f.recipient.userId);
  await f.runtime.context().transaction(async tx => {
    const member = await Q.teamMemberships().withIdIs(f.member.id).limit(1).comment('Load legacy member fixture')
      .purpose('Verify cleanup when an older removal left roles and an offer behind').executeForOne(tx);
    assert.ok(member);
    member.updateMembershipStateToRemoved();
    await member.auditAs('Model a legacy removal without cleanup').save(tx);
  });
  await f.service.removeMember(f.owner, f.a.id, f.member.id);
  assert.deepEqual(await explicitRoles(f, f.a.id, f.recipient.userId), []);
  assert.equal((await f.transfers.getTransfer(f.owner, f.a.id, offer.id)).state, 'CANCELLED');
}));

test('recipient account and membership are revalidated at acceptance', async () => withFixture(async f => {
  const offer = await f.transfers.initiate(f.owner, f.a.id, f.recipient.userId);
  const user = await Q.userAccounts().withIdIs(f.recipient.userId).limit(1).comment('Load target account fixture')
    .purpose('Verify account state is checked on acceptance').executeForOne(f.runtime.context());
  user!.updateAccountStateToSuspended();
  await user!.auditAs('Suspend synthetic recipient after offer').save(f.runtime.context());
  await assert.rejects(f.transfers.accept(f.recipient, f.a.id, offer.id), denied('INACTIVE_ACCOUNT'));
  user!.updateAccountStateToActive();
  await user!.auditAs('Restore synthetic recipient account').save(f.runtime.context());
  const member = await Q.teamMemberships().withIdIs(f.member.id).limit(1).comment('Load target member fixture')
    .purpose('Verify membership state is checked on acceptance').executeForOne(f.runtime.context());
  member!.updateMembershipStateToSuspended();
  await member!.auditAs('Suspend synthetic recipient membership').save(f.runtime.context());
  await assert.rejects(f.transfers.accept(f.recipient, f.a.id, offer.id), denied('NO_TEAM_ACCESS'));
  assert.equal(await ownerId(f), f.owner.userId);
}));

test('expired offer cannot be accepted and does not block a fresh offer', async () => withFixture(async f => {
  const offer = await f.transfers.initiate(f.owner, f.a.id, f.recipient.userId);
  f.advance(60_000);
  await assert.rejects(f.transfers.accept(f.recipient, f.a.id, offer.id), denied('TRANSFER_EXPIRED'));
  assert.equal((await f.transfers.getTransfer(f.owner, f.a.id, offer.id)).expired, true);
  const replacement = await f.transfers.initiate(f.owner, f.a.id, f.recipient.userId);
  assert.notEqual(replacement.id, offer.id);
  assert.equal((await f.transfers.getTransfer(f.owner, f.a.id, offer.id)).state, 'CANCELLED');
  await f.transfers.accept(f.recipient, f.a.id, replacement.id);
  assert.equal(await ownerId(f), f.recipient.userId);
}));

test('cancel and decline require the appropriate participant and prevent later acceptance', async () => withFixture(async f => {
  const first = await f.transfers.initiate(f.owner, f.a.id, f.recipient.userId);
  await assert.rejects(f.transfers.cancel(f.recipient, f.a.id, first.id), denied('PERMISSION_DENIED'));
  assert.equal((await f.transfers.cancel(f.owner, f.a.id, first.id)).state, 'CANCELLED');
  await assert.rejects(f.transfers.accept(f.recipient, f.a.id, first.id), denied('TRANSFER_NOT_PENDING'));
  const second = await f.transfers.initiate(f.owner, f.a.id, f.recipient.userId);
  await assert.rejects(f.transfers.decline(f.owner, f.a.id, second.id), denied('RECIPIENT_REQUIRED'));
  assert.equal((await f.transfers.decline(f.recipient, f.a.id, second.id)).state, 'DECLINED');
  await assert.rejects(f.transfers.accept(f.recipient, f.a.id, second.id), denied('TRANSFER_NOT_PENDING'));
  assert.equal(await ownerId(f), f.owner.userId);
}));

test('stale initiating owner cannot authorize a transfer after ownership changed', async () => withFixture(async f => {
  const offer = await f.transfers.initiate(f.owner, f.a.id, f.recipient.userId);
  const team = await Q.tenantTeams().withIdIs(f.a.id).limit(1).comment('Load team for stale-owner fixture')
    .purpose('Verify request binds initiating ownership').executeForOne(f.runtime.context());
  team!.updateOwnerUser(f.developer.userId);
  await team!.auditAs('Change synthetic owner to exercise stale request rejection').save(f.runtime.context());
  await assert.rejects(f.transfers.accept(f.recipient, f.a.id, offer.id), denied('OWNER_CHANGED'));
  assert.equal(await ownerId(f), f.developer.userId);
}));

test('each acceptance write boundary rolls back ownership, roles, request and audit on failure', async t => {
  for (const stage of ['owner-changed', 'role-saved', 'owner-demoted', 'transfer-accepted']) {
    await t.test(stage, async () => withFixture(async f => {
      const offer = await f.transfers.initiate(f.owner, f.a.id, f.recipient.userId);
      const beforeAudit = f.audit.length;
      const beforeB = await f.service.getTeam(f.owner, f.b.id);
      const faulty = new OwnerTransferService(f.runtime, { now: () => new Date('2026-11-26T10:00:00Z'),
        fault: point => { if (point === stage) throw new Error('injected transfer failure'); } });
      await assert.rejects(faulty.accept(f.recipient, f.a.id, offer.id), /injected transfer failure/);
      assert.equal(await ownerId(f), f.owner.userId);
      assert.deepEqual(await explicitRoles(f, f.a.id, f.owner.userId), []);
      assert.equal((await f.transfers.getTransfer(f.owner, f.a.id, offer.id)).state, 'PENDING');
      assert.equal(f.audit.length, beforeAudit);
      assert.equal((await transferAudits(f, offer.id)).length, 0);
      assert.deepEqual(await f.service.getTeam(f.owner, f.b.id), beforeB);
      await f.transfers.accept(f.recipient, f.a.id, offer.id);
      assert.equal(await ownerId(f), f.recipient.userId);
    }));
  }
});

test('HTTP transfer actions allow only recipient input and server-verified identity', async () => withFixture(async f => {
  const sessions = new Map<string, Principal>([['owner', f.owner], ['recipient', f.recipient], ['admin', f.admin]]);
  const app = createIamApp(f.service, async request => sessions.get(request.headers.get('authorization') ?? ''), f.transfers);
  const base = `/v1/teams/${f.a.id}/owner-transfers`;
  const request = (path: string, identity: string, method = 'POST', body?: object) => app.request(path, {
    method, headers: { authorization: identity, 'content-type': 'application/json' },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  });
  assert.equal((await request(base, 'owner', 'POST', { recipientUserId: f.recipient.userId, initiatingOwner: f.stranger.userId })).status, 400);
  assert.equal((await request(base, 'admin', 'POST', { recipientUserId: f.recipient.userId })).status, 403);
  const response = await request(base, 'owner', 'POST', { recipientUserId: f.recipient.userId });
  assert.equal(response.status, 201);
  const offer = await response.json() as { id: string };
  assert.equal((await request(`${base}/${offer.id}`, 'recipient', 'GET')).status, 200);
  assert.equal((await request(`${base}/unknown`, 'recipient', 'GET')).status, 400);
  assert.equal((await request(`/v1/teams/${f.a.id}/members/unknown`, 'owner', 'DELETE')).status, 400);
  assert.equal((await request(`${base}/${offer.id}/accept`, 'recipient', 'POST', { ownerUserId: f.stranger.userId })).status, 400);
  assert.equal((await request(`${base}/${offer.id}/accept`, 'recipient', 'POST', {})).status, 200);
  assert.equal((await request(`${base}/${offer.id}/accept`, 'recipient')).status, 409);
  assert.equal((await f.service.getTeam(f.recipient, f.a.id)).ownerUserId, f.recipient.userId);
  const noAuth = createIamApp(f.service);
  assert.equal((await noAuth.request(base, { method: 'POST', headers: { 'x-user-id': f.owner.userId } })).status, 401);
}));

test('pending ownership request and accepted ownership survive database reopen', async () => withFixture(async f => {
  const offer = await f.transfers.initiate(f.owner, f.a.id, f.recipient.userId);
  await f.runtime.close();
  const reopened = new IamRuntime(f.path);
  try {
    await reopened.initialize([...BILLING_PERMISSIONS, ...DEVELOPER_PERMISSIONS]);
    const transfers = new OwnerTransferService(reopened, { now: () => new Date('2026-11-26T10:00:00Z') });
    assert.equal((await transfers.getTransfer(f.recipient, f.a.id, offer.id)).state, 'PENDING');
    await transfers.accept(f.recipient, f.a.id, offer.id);
  } finally { await reopened.close(); }
  const final = new IamRuntime(f.path);
  try {
    await final.initialize();
    const service = new IamService(final);
    assert.equal((await service.getTeam(f.recipient, f.a.id)).ownerUserId, f.recipient.userId);
    assert.equal(await service.checkPermission(f.owner, f.a.id, 'iam.owner.transfer'), false);
    assert.equal((await service.getTeam(f.owner, f.b.id)).ownerUserId, f.owner.userId);
  } finally { await final.close(); }
}));
