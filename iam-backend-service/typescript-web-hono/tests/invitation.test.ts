import { test, TestContext } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Q } from '../src/generated/Q';
import { IamRuntime } from '../src/iam-runtime';
import { InvitationService, InvitationMail } from '../src/invitation-service';
import { invitationDelivery, invitationMessage } from '../src/invitation-mail';
import { BILLING_PERMISSIONS, DEVELOPER_PERMISSIONS } from '../src/iam-policy';
import { AuditLogService } from '../src/audit-log-service';
import { OrganizationDirectory } from '../src/organization-directory';

const email = 'alex@example.com';
const billing = 'billing.subscription.manage';
const developer = 'developer.requests.execute';
async function fixture(t: TestContext) {
  const dir = await mkdtemp(join(tmpdir(), 'iam-invites-'));
  const db = join(dir, 'test.sqlite');
  const runtime = new IamRuntime(db);
  t.after(async () => { try { await runtime.close(); } finally { await rm(dir, { recursive: true, force: true }); } });
  await runtime.initialize([...BILLING_PERMISSIONS, ...DEVELOPER_PERMISSIONS]);
  const mail: InvitationMail[] = [];
  const capture = async (message: InvitationMail) => { mail.push(message); };
  let time = Date.now();
  const now = () => time;
  const service = new InvitationService(runtime, capture, now);
  let seq = 100;
  const user = async (name: string) => ({ userId: await service.provisionUser('github-user-' + ++seq, name, name + '@example.com') });
  const owner = await user('owner');
  const a = (await service.createTeam(owner, { name: 'Northstar', slug: 'northstar' })).id;
  const b = (await service.createTeam(owner, { name: 'South', slug: 'south' })).id;
  const directory = new OrganizationDirectory(runtime);
  const audit = new AuditLogService(runtime);
  return { db, runtime, service, user, owner, a, b, directory, mail, audit, capture, now, advance: (ms: number) => { time += ms; } };
}

test('a first login can accept Finance in A while keeping Developer in B', async t => {
  const { service, user, owner, a, b, directory, mail, audit, db } = await fixture(t);
  const invite = await service.create(owner, a, ' Alex@Example.Com ', 'FINANCE');
  assert.equal(invite.email, email);
  assert.equal((await directory.listMembers(owner, a)).items.length, 1);
  const alex = await user('alex');
  await service.create(owner, b, email, 'DEVELOPER');
  const first = mail[0].token;
  assert.equal((await service.respond(alex, first, 'review')).organization, 'Northstar');
  assert.equal((await directory.listTeams(alex)).items.length, 0);
  assert.equal(await service.checkPermission(alex, a, billing), false);
  await service.respond(alex, mail[1].token, 'accept');
  assert.equal(await service.checkPermission(alex, a, billing), false);
  await service.respond(alex, first, 'accept');
  assert.deepEqual((await service.getTeam(alex, a)).roles, ['FINANCE']);
  assert.deepEqual((await service.getTeam(alex, b)).roles, ['DEVELOPER']);
  assert.deepEqual(await Promise.all([a,b].flatMap(team => [billing,developer].map(p => service.checkPermission(alex, team, p)))),
    [true, false, false, true]);
  await assert.rejects(service.respond(alex, first, 'accept'), /INVITATION_UNAVAILABLE/);
  await assert.rejects(service.create(owner, a, email, 'DEVELOPER'), /MEMBER_EXISTS/);
  assert.equal((await service.list(owner, a)).items.length, 0);
  const events = (await audit.business(owner, a)).items.filter(x => x.resourceKind === 'team_invitation');
  assert.deepEqual(events.map(x => x.action), ['INVITATION_ACCEPTED', 'INVITATION_CREATED']);
  assert.equal(String(events[0].actorId), alex.userId);
  assert.equal(String(events[0].subjectId), alex.userId);
  assert.equal(JSON.stringify([events,invite]).includes(first), false);
  assert.equal(JSON.stringify(events).includes(email), false);
  assert.equal((await readFile(db)).includes(first), false);
});

test('role restrictions apply to create, list, resend, revoke and changes of organization', async t => {
  const { service, user, owner, a, b, mail } = await fixture(t);
  const admin = await user('admin');
  const alex = await user('alex');
  await service.create(owner, a, 'admin@example.com', 'ADMIN');
  await service.respond(admin, mail[0].token, 'accept');
  for (const role of ['ADMIN','FINANCE']) await assert.rejects(service.create(admin, a, email, role), /PROTECTED_ROLE/);
  for (const role of ['OWNER', ['DEVELOPER','FINANCE'], null]) await assert.rejects(service.create(owner, a, email, role), /INVALID_ROLES/);
  for (const bad of ['foo','a@example.com,b@example.com','a@example.com\r\nBcc: b@example.com'])
    await assert.rejects(service.create(owner, a, bad, 'FINANCE'), /INVALID_INVITATION_EMAIL/);
  const fin = await service.create(owner, a, email, 'FINANCE');
  assert.deepEqual((await service.list(admin, a)).items, []);
  assert.deepEqual((await service.list(owner, b)).items, []);
  for (const op of ['resend','revoke'] as const) {
    await assert.rejects(service[op](admin, a, fin.id), /PROTECTED_ROLE/);
    await assert.rejects(service[op](owner, b, fin.id), /INVITATION_UNAVAILABLE/);
  }
  await assert.rejects(service.create(admin, b, email, 'DEVELOPER'), /NO_TEAM_ACCESS/);
  for (const action of ['accept','review','decline'] as const)
    await assert.rejects(service.respond(admin, mail[1].token, action), /INVITATION_ACCOUNT_MISMATCH/);
  await service.respond(alex, mail[1].token, 'accept');
  const dev = await user('dev');
  await service.create(admin, a, 'dev@example.com', 'DEVELOPER');
  await service.respond(dev, mail[2].token, 'accept');
  for (const actor of [dev,alex]) {
    await assert.rejects(service.list(actor, a), /PERMISSION_DENIED/);
    await assert.rejects(service.create(actor, a, 'new@example.com', 'DEVELOPER'), /PERMISSION_DENIED/);
  }
  assert.equal(mail.length, 3);
});

test('resend rotates the link, decline and revoke are terminal and expiry is exact', async t => {
  const { service, owner, a, user, mail, advance, audit } = await fixture(t);
  const alex = await user('alex');
  const first = await service.create(owner, a, email, 'DEVELOPER');
  await assert.rejects(service.create(owner, a, email.toUpperCase(), 'FINANCE'), /INVITATION_PENDING/);
  await service.resend(owner, a, first.id);
  assert.notEqual(mail[0].token, mail[1].token);
  await assert.rejects(service.respond(alex, mail[0].token, 'accept'), /INVITATION_UNAVAILABLE/);
  await service.respond(alex, mail[1].token, 'decline');
  await assert.rejects(service.respond(alex, mail[1].token, 'accept'), /INVITATION_UNAVAILABLE/);
  const second = await service.create(owner, a, email, 'FINANCE');
  await service.revoke(owner, a, second.id);
  await assert.rejects(service.respond(alex, mail[2].token, 'accept'), /INVITATION_UNAVAILABLE/);
  const third = await service.create(owner, a, email, 'DEVELOPER');
  advance(7 * 86400_000 - 1);
  assert.equal((await service.respond(alex, mail[3].token, 'review')).state, 'PENDING');
  advance(1);
  assert.deepEqual((await service.list(owner, a)).items, []);
  await assert.rejects(service.respond(alex, mail[3].token, 'accept'), /INVITATION_UNAVAILABLE/);
  await assert.rejects(service.resend(owner, a, third.id), /INVITATION_UNAVAILABLE/);
  await service.create(owner, a, email, 'FINANCE');
  assert.equal(await service.checkPermission(alex, a, billing), false);
  const changes = (await audit.business(owner, a)).items.map(row => row.action);
  for (const event of ['RESENT','DECLINED','REVOKED','EXPIRED']) assert.ok(changes.includes('INVITATION_' + event));
});

test('concurrent create and accept each commit once on the SQLite writer', async t => {
  const { service, owner, user, a, mail, directory, audit } = await fixture(t);
  const alex = await user('alex');
  const creates = await Promise.allSettled([email, email.toUpperCase()].map(to => service.create(owner, a, to, 'DEVELOPER')));
  assert.equal(creates.filter(result => result.status === 'fulfilled').length, 1);
  assert.equal(mail.length, 1);
  const accepts = await Promise.allSettled([1,2].map(() => service.respond(alex, mail[0].token, 'accept')));
  assert.equal(accepts.filter(result => result.status === 'fulfilled').length, 1);
  assert.equal((await directory.listMembers(owner, a)).items.length, 2);
  assert.equal((await audit.business(owner, a, {action: 'INVITATION_ACCEPTED'})).items.length, 1);
});

test('revoked inviter authority and suspended membership prevent activation', async t => {
  const { service, owner, user, a, mail, runtime } = await fixture(t);
  const admin = await user('admin');
  const alex = await user('alex');
  const account = await service.addMember(owner, a, admin.userId, ['ADMIN']);
  const invite = await service.create(admin, a, email, 'DEVELOPER');
  await service.respond(alex, mail[0].token, 'review');
  await service.removeMember(owner, a, account.id);
  await assert.rejects(service.respond(alex, mail[0].token, 'accept'), /NO_TEAM_ACCESS/);
  await service.revoke(owner, a, invite.id);
  const member = await service.addMember(owner, a, alex.userId, ['FINANCE']);
  await service.removeMember(owner, a, member.id);
  await service.create(owner, a, email, 'DEVELOPER');
  const result = await service.respond(alex, mail[1].token, 'accept');
  assert.equal(result.membershipId, member.id);
  assert.equal(await service.checkPermission(alex, a, billing), false);
  const tx = runtime.context(owner.userId);
  const row = await Q.teamMemberships().filterByTenantTeam(a).filterByUserAccount(alex.userId).limit(1)
    .comment('Load rejoined member').purpose('Exercise suspension rule').executeForOne(tx);
  row!.updateMembershipStateToSuspended();
  await row!.auditAs('Suspend test member').save(tx);
  await assert.rejects(service.create(owner, a, email, 'DEVELOPER'), /MEMBER_SUSPENDED/);
  await assert.rejects(service.addMember(owner, a, alex.userId, ['DEVELOPER']), /MEMBER_SUSPENDED/);
  assert.equal(await service.checkPermission(alex, a, developer), false);
});

test('faults at membership, role or invitation save roll back the entire acceptance including audit', async t => {
  const { service, owner, user, a, mail, runtime, directory, audit, capture, now } = await fixture(t);
  const alex = await user('alex');
  await service.create(owner, a, email, 'FINANCE');
  const before = await audit.business(owner, a);
  for (const failAt of ['member-saved','role-saved','invitation-accepted']) {
    const faulty = new InvitationService(runtime, capture, now, at => { if (at === failAt) throw new Error('injected'); });
    await assert.rejects(faulty.respond(alex, mail[0].token, 'accept'), /injected/);
    assert.equal((await directory.listMembers(owner, a)).items.length, 1);
    assert.equal((await service.list(owner, a)).items.length, 1);
    assert.deepEqual(await audit.business(owner, a), before);
    assert.equal(await service.checkPermission(alex, a, billing), false);
  }
  await service.respond(alex, mail[0].token, 'accept');
  assert.equal(await service.checkPermission(alex, a, billing), true);
});

test('missing mail configuration creates no row, SMTP failure leaves one retryable invitation', async t => {
  const { runtime, owner, service, a, mail, now } = await fixture(t);
  assert.equal(invitationDelivery('https://example.com', {}), undefined);
  assert.throws(() => invitationDelivery('https://example.com', { IAM_SMTP_HOST: 'smtp.example.com' }), /Incomplete/);
  await assert.rejects(new InvitationService(runtime).create(owner, a, email, 'FINANCE'), /INVITATION_MAIL_NOT_CONFIGURED/);
  assert.equal((await service.list(owner, a)).items.length, 0);
  const failing = new InvitationService(runtime, async () => { throw new Error('private SMTP detail'); }, now);
  await assert.rejects(failing.create(owner, a, email, 'FINANCE'), { message: 'INVITATION_DELIVERY_FAILED' });
  const page = await service.list(owner, a);
  assert.equal(page.items.length, 1);
  await service.resend(owner, a, page.items[0].id);
  const message = invitationMessage('https://example.com', mail[0]);
  assert.equal(message.to.address, email);
  assert.ok(message.text.includes('https://example.com/?view=invitation#' + mail[0].token));
  assert.ok(message.text.includes('Finance'));
});
