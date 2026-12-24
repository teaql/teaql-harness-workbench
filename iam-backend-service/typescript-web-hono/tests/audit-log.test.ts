import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { IamRuntime } from '../src/iam-runtime';
import { IamService } from '../src/iam-service';
import { AuditLogService } from '../src/audit-log-service';
import { SessionService } from '../src/session-service';
import { createIamApp } from '../src/app';
import { createBrowserApp } from '../src/browser-app';
import { authConfig } from '../src/auth-config';
import { GitHubOAuth } from '../src/github-oauth';
import { Q } from '../src/generated/Q';
async function fixture(run: (runtime: IamRuntime, directory: string) => Promise<void>) {
  const directory = await mkdtemp(join(tmpdir(), 'teaql-iam-audit-'));
  const runtime = new IamRuntime(join(directory, 'iam.sqlite'));
  try { await runtime.initialize(); await run(runtime, directory); }
  finally { await runtime.close(); await rm(directory, { recursive: true, force: true }); }
}
test('business audit is scoped, newest first, filtered, paginated and read only', async () => fixture(async runtime => {
  const service = new IamService(runtime); const logs = new AuditLogService(runtime);
  const owner = { userId: await service.provisionUser('github-user-9401', 'owner', 'owner@example.com') };
  const admin = { userId: await service.provisionUser('github-user-9402', 'admin', 'admin@example.com') };
  const finance = { userId: await service.provisionUser('github-user-9403', 'finance', 'finance@example.com') };
  const dev = { userId: await service.provisionUser('github-user-9404', 'dev', 'dev@example.com') };
  const a = await service.createTeam(owner, { name: 'A', slug: 'audit-a' });
  const b = await service.createTeam(dev, { name: 'B', slug: 'audit-b' });
  const adminMember = await service.addMember(owner, a.id, admin.userId, ['ADMIN']);
  await service.addMember(owner, a.id, finance.userId, ['FINANCE']);
  const member = await service.addMember(owner, a.id, dev.userId, ['DEVELOPER']);
  await assert.rejects(service.setMemberRoles(owner, a.id, member.id, []), /INVALID_ROLES/);
  for (let index = 0; index < 27; index++) await service.setMemberRoles(owner, a.id, member.id, index % 2 ? ['DEVELOPER'] : ['FINANCE']);
  const first = await logs.business(owner, a.id); const second = await logs.business(owner, a.id, { cursor: first.nextCursor! });
  assert.equal(first.items.length, 25); assert.ok(second.items.length > 0);
  assert.equal(new Set([...first.items, ...second.items].map(row => row.id)).size, first.items.length + second.items.length);
  assert.ok(BigInt(first.items[0].id!) > BigInt(first.items.at(-1)!.id!));
  assert.equal(first.items[0].action, 'MEMBER_ROLES_CHANGED');
  assert.equal(first.items[0].actorId, owner.userId); assert.equal(first.items[0].resourceId, member.id);
  assert.equal((await logs.business(admin, a.id, { action: 'TEAM_CREATED' })).items.length, 1);
  await assert.rejects(logs.business(finance, a.id), /PERMISSION_DENIED/);
  await assert.rejects(logs.business(owner, b.id), /NO_TEAM_ACCESS/);
  await assert.rejects(logs.business(owner, a.id, { cursor: 'bad' }), /INVALID_CURSOR/);
  const app = createIamApp(service, async () => owner);
  assert.equal((await app.request(`/v1/teams/${a.id}/audit-log?teamId=${b.id}`)).status, 400);
  assert.equal((await app.request(`/v1/teams/${a.id}/audit-log`, { method: 'POST', body: '{}' })).status, 404);
  const membershipPath = `/v1/teams/${a.id}/members/${adminMember.id}`;
  assert.equal((await app.request(membershipPath, { method: 'DELETE' })).status, 204);
  assert.equal((await app.request(membershipPath, { method: 'DELETE' })).status, 204);
  const removed = await logs.business(owner, a.id, { action: 'MEMBER_REMOVED' });
  assert.equal(removed.items.length, 1);
  assert.equal(removed.items[0].resourceId, adminMember.id);
  await assert.rejects(logs.business(admin, a.id), /NO_TEAM_ACCESS/);
}));
test('own login events persist, remain private and roll back with failed session issuance', async () => fixture(async (runtime, directory) => {
  const service = new IamService(runtime); const logs = new AuditLogService(runtime); const sessions = new SessionService(runtime);
  const a = { userId: await service.provisionUser('github-user-9411', 'alice', 'alice@example.com') };
  const b = { userId: await service.provisionUser('github-user-9412', 'bob', 'bob@example.com') };
  const session = await sessions.issue(a.userId, 600); await sessions.issue(b.userId, 600);
  await sessions.revoke(session.token); await sessions.revoke(session.token);
  const own = await logs.ownAuthentication(a);
  assert.deepEqual(own.items.map(row => row.action), ['LOGOUT', 'LOGIN_SUCCEEDED']);
  assert.equal((await logs.ownAuthentication(b)).items.length, 1);
  assert.equal(JSON.stringify(own).includes(session.token), false);
  const app = createIamApp(service, async () => a);
  assert.equal((await app.request(`/v1/me/login-events?userId=${b.userId}`)).status, 400);
  await assert.rejects(sessions.issue(a.userId, 600, undefined, 'INVALID' as never), /INVALID_AUTHENTICATION_EVENT/);
  const rows = await Q.loginSessions().filterByUserAccount(a.userId).limit(5)
    .comment('Inspect rolled-back session issuance').purpose('Prove no session exists without matching audit').executeForList(runtime.context());
  assert.equal(rows.length, 1);
  const reopened = new IamRuntime(join(directory, 'iam.sqlite'));
  try { await reopened.initialize(); assert.equal((await new AuditLogService(reopened).ownAuthentication(a)).items.length, 2); }
  finally { await reopened.close(); }
}));
test('OAuth failure/cancellation are recorded with fixed reasons and no unverified identity or secret payload', async () => fixture(async runtime => {
  const service = new IamService(runtime); const sessions = new SessionService(runtime);
  const config = authConfig({ GITHUB_CLIENT_ID: 'fake-id', GITHUB_CLIENT_SECRET: 'DO_NOT_LOG_SECRET' });
  const github = new GitHubOAuth(config, async () => Response.json({ error: 'DO_NOT_LOG_SECRET' }, { status: 500 }));
  const app = createBrowserApp(service, sessions, github, config);
  const invalid = await app.request('/auth/github/callback?state=RAW_CODE_SECRET&code=RAW_CODE_SECRET'); assert.equal(invalid.status, 400);
  for (const cancelled of [false, true]) {
    const flow = await sessions.beginFlow();
    const response = await app.request(`/auth/github/callback?state=${flow.state}&${cancelled ? 'error=access_denied' : 'code=RAW_CODE_SECRET'}`,
      { headers: { Cookie: `${config.flowCookie}=${flow.browser}` } });
    assert.equal(response.status, cancelled ? 302 : 502);
  }
  const events = await Q.authenticationEvents().orderByIdAscending().limit(20)
    .comment('Inspect synthetic anonymous security records').purpose('Verify sanitized failure logging without account attribution').executeForList(runtime.context());
  assert.deepEqual(events.filter(row => row.eventCode === 'LOGIN_FAILED').map(row => row.reasonCode), ['INVALID_OAUTH_FLOW', 'GITHUB_AUTH_FAILED']);
  assert.equal(events.filter(row => row.eventCode === 'LOGIN_CANCELLED').length, 1);
  assert.equal(events.filter(row => row.userAccount).length, 0);
  const content = JSON.stringify(events);
  assert.equal(content.includes('RAW_CODE_SECRET'), false); assert.equal(content.includes('DO_NOT_LOG_SECRET'), false);
}));
test('rolled-back member changes never leave a business audit record', async () => fixture(async runtime => {
  const service = new IamService(runtime); const logs = new AuditLogService(runtime);
  const owner = { userId: await service.provisionUser('github-user-9421', 'owner', 'owner@example.com') };
  const member = await service.provisionUser('github-user-9422', 'member', 'member@example.com');
  const team = await service.createTeam(owner, { name: 'Rollback', slug: 'audit-rollback' });
  const faulty = new IamService(runtime, stage => { if (stage === 'role-saved') throw new Error('synthetic failure'); });
  await assert.rejects(faulty.addMember(owner, team.id, member, ['DEVELOPER']));
  assert.deepEqual((await logs.business(owner, team.id)).items.map(row => row.action), ['TEAM_CREATED']);
}));
