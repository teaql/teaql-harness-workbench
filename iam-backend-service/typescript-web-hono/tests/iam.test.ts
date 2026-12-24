import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { IamRuntime } from '../src/iam-runtime';
import { IamService } from '../src/iam-service';
import { IamError, BILLING_PERMISSIONS, DEVELOPER_PERMISSIONS, referenceId } from '../src/iam-policy';
import { createIamApp } from '../src/app';
import { Q } from '../src/generated/Q';

const optional = [...BILLING_PERMISSIONS, ...DEVELOPER_PERMISSIONS];
function denied(code: string) { return (error: unknown) => error instanceof IamError && error.code === code; }

test('IAM SQLite and HTTP acceptance', async t => {
  const directory = await mkdtemp(join(tmpdir(), 'teaql-iam-acceptance-'));
  const database = join(directory, 'iam.sqlite');
  const audit: Readonly<Record<string, unknown>>[] = [];
  let runtime = new IamRuntime(database, event => { audit.push(event); });
  try {
    await runtime.initialize(optional);
    const service = new IamService(runtime);
    const owner = { userId: await service.provisionUser('github-user-101', 'owner', 'owner@example.com') };
    const finance = { userId: await service.provisionUser('github-user-102', 'finance', 'finance@example.com') };
    const developer = { userId: await service.provisionUser('github-user-103', 'developer', 'developer@example.com') };
    const admin = { userId: await service.provisionUser('github-user-104', 'admin', 'admin@example.com') };
    const outsider = { userId: await service.provisionUser('github-user-105', 'outsider', 'outsider@example.com') };
    let teamId = '', otherTeamId = '', financeMember = '', developerMember = '', adminMember = '';

    await t.test('atomic team creation persists owner membership and string GitHub subject', async () => {
      const team = await service.createTeam(owner, { name: 'First team', slug: 'first-team' });
      teamId = team.id;
      otherTeamId = (await service.createTeam(outsider, { name: 'Other team', slug: 'other-team' })).id;
      const members = await Q.teamMemberships().filterByTenantTeam(teamId).limit(10)
        .comment('Read back owner membership').purpose('Verify team creation invariant').executeForList(runtime.context());
      assert.equal(members.length, 1);
      assert.equal(referenceId(members[0].userAccount), owner.userId);
      assert.equal(referenceId(members[0].membershipState), '1001');
      const user = await Q.userAccounts().withIdIs(owner.userId).limit(1)
        .comment('Read back GitHub identity').purpose('Verify opaque string identity').executeForOne(runtime.context());
      assert.equal(user!.githubSubject, 'github-user-101');
      assert.equal(await service.provisionUser('github-user-101', 'owner', 'owner@example.com'), owner.userId);
    });

    await t.test('Finance gets billing grants without developer or role-management access', async () => {
      financeMember = (await service.addMember(owner, teamId, finance.userId, ['FINANCE'])).id;
      developerMember = (await service.addMember(owner, teamId, developer.userId, ['DEVELOPER'])).id;
      adminMember = (await service.addMember(owner, teamId, admin.userId, ['ADMIN'])).id;
      assert.equal(await service.checkPermission(finance, teamId, 'billing.transactions.read'), true);
      assert.equal(await service.checkPermission(finance, teamId, 'billing.subscription.manage'), true);
      assert.equal(await service.checkPermission(finance, teamId, 'developer.requests.execute'), false);
      assert.equal(await service.checkPermission(finance, teamId, 'iam.roles.assign'), false);
      assert.equal(await service.checkPermission(finance, teamId, 'unknown.action'), false);
      await assert.rejects(service.setMemberRoles(finance, teamId, developerMember, ['ADMIN']), denied('PERMISSION_DENIED'));
    });

    await t.test('cross-Team reads, checks and role mutations fail, including a foreign member ID', async () => {
      assert.equal(await service.checkPermission(finance, otherTeamId, 'billing.transactions.read'), false);
      await assert.rejects(service.getTeam(owner, otherTeamId), denied('NO_TEAM_ACCESS'));
      await assert.rejects(service.addMember(owner, otherTeamId, finance.userId, ['FINANCE']), denied('NO_TEAM_ACCESS'));
      await assert.rejects(service.setMemberRoles(outsider, otherTeamId, financeMember, ['DEVELOPER']), denied('MEMBER_NOT_FOUND'));
      assert.equal(await service.checkPermission(finance, teamId, 'billing.transactions.read'), true);
    });

    await t.test('one user can have different roles in two Teams without role leakage', async () => {
      await service.addMember(outsider, otherTeamId, finance.userId, ['DEVELOPER']);
      assert.equal(await service.checkPermission(finance, otherTeamId, 'developer.requests.execute'), true);
      assert.equal(await service.checkPermission(finance, otherTeamId, 'billing.transactions.read'), false);
      assert.equal(await service.checkPermission(finance, teamId, 'developer.requests.execute'), false);
    });

    await t.test('workspace permissions track current grants, organization and role changes', async () => {
      const billing = ['billing.subscription.manage', 'billing.transactions.read', 'iam.team.read'];
      const developerOnly = ['developer.requests.execute', 'iam.team.read'];
      const view = await service.getTeam(finance, teamId);
      assert.equal(view.viewerUserId, finance.userId);
      assert.deepEqual(view.permissions, billing);
      assert.deepEqual((await service.getTeam(finance, otherTeamId)).permissions, developerOnly);
      await service.setMemberRoles(owner, teamId, financeMember, ['DEVELOPER', 'FINANCE']);
      assert.deepEqual((await service.getTeam(finance, teamId)).permissions,
        ['billing.subscription.manage', 'billing.transactions.read', ...developerOnly]);
      await service.setMemberRoles(owner, teamId, financeMember, ['FINANCE']);
      assert.deepEqual((await service.getTeam(finance, teamId)).permissions, billing);
      assert.equal(await service.checkPermission(finance, teamId, 'developer.requests.execute'), false);
    });

    await t.test('Admin cannot grant Finance/Admin or mutate protected memberships; Owner cannot be assigned', async () => {
      await assert.rejects(service.setMemberRoles(admin, teamId, adminMember, ['ADMIN', 'FINANCE']), denied('PROTECTED_ROLE'));
      await assert.rejects(service.setMemberRoles(admin, teamId, developerMember, ['ADMIN']), denied('PROTECTED_ROLE'));
      await assert.rejects(service.removeMember(admin, teamId, financeMember), denied('PROTECTED_ROLE'));
      await assert.rejects(service.addMember(admin, teamId, outsider.userId, ['FINANCE']), denied('PROTECTED_ROLE'));
      await assert.rejects(service.setMemberRoles(owner, teamId, developerMember, ['OWNER']), denied('INVALID_ROLES'));
      const members = await Q.teamMemberships().filterByTenantTeam(teamId).filterByUserAccount(owner.userId).limit(1)
        .comment('Locate owner for negative mutation').purpose('Verify owner protection').executeForList(runtime.context());
      await assert.rejects(service.removeMember(owner, teamId, String(members[0].id)), denied('OWNER_MEMBERSHIP_PROTECTED'));
      await service.setMemberRoles(admin, teamId, developerMember, ['DEVELOPER']);
    });

    await t.test('combined roles union grants; role changes and removal take effect on next request', async () => {
      await service.setMemberRoles(owner, teamId, developerMember, ['DEVELOPER', 'FINANCE']);
      assert.equal(await service.checkPermission(developer, teamId, 'billing.subscription.manage'), true);
      assert.equal(await service.checkPermission(developer, teamId, 'developer.requests.execute'), true);
      await service.setMemberRoles(owner, teamId, developerMember, ['DEVELOPER']);
      assert.equal(await service.checkPermission(developer, teamId, 'billing.subscription.manage'), false);
      await service.removeMember(owner, teamId, developerMember);
      assert.equal(await service.checkPermission(developer, teamId, 'developer.requests.execute'), false);
      assert.equal((await service.addMember(owner, teamId, developer.userId, ['DEVELOPER'])).id, developerMember);
    });

    await t.test('duplicate slug/membership rejected and concurrent additions do not duplicate a membership', async () => {
      await assert.rejects(service.createTeam(owner, { name: 'Duplicate', slug: 'first-team' }), denied('TEAM_SLUG_EXISTS'));
      await assert.rejects(service.addMember(owner, teamId, finance.userId, ['FINANCE']), denied('MEMBER_EXISTS'));
      const results = await Promise.allSettled([
        service.addMember(owner, teamId, outsider.userId, ['DEVELOPER']),
        service.addMember(owner, teamId, outsider.userId, ['DEVELOPER']),
      ]);
      assert.equal(results.filter(result => result.status === 'fulfilled').length, 1);
      const rows = await Q.teamMemberships().filterByTenantTeam(teamId).filterByUserAccount(outsider.userId).limit(3)
        .comment('Read concurrent membership result').purpose('Verify single logical membership').executeForList(runtime.context());
      assert.equal(rows.length, 1);
    });

    await t.test('failure after Team save rolls back Team, membership and committed audit', async () => {
      const before = audit.length;
      const faulty = new IamService(runtime, stage => { if (stage === 'team-saved') throw new Error('injected team failure'); });
      await assert.rejects(faulty.createTeam(owner, { name: 'Rollback', slug: 'rolled-back' }), /injected team failure/);
      const rows = await Q.tenantTeams().withTeamSlugIs('rolled-back').limit(1)
        .comment('Read independent rollback result').purpose('Verify failed creation leaves no team').executeForList(runtime.context());
      assert.equal(rows.length, 0);
      assert.equal(audit.length, before);
    });

    await t.test('failure after role save rolls back grant and audit', async () => {
      const before = audit.length;
      const faulty = new IamService(runtime, stage => { if (stage === 'role-saved') throw new Error('injected role failure'); });
      await assert.rejects(faulty.setMemberRoles(owner, teamId, developerMember, ['DEVELOPER', 'FINANCE']), /injected role failure/);
      assert.equal(await service.checkPermission(developer, teamId, 'billing.transactions.read'), false);
      assert.equal(audit.length, before);
    });

    await t.test('HTTP boundary trusts injected authentication, not actor/context fields from clients', async () => {
      const closed = createIamApp(service);
      assert.equal((await closed.request('/v1/teams/' + teamId, { headers: { 'x-user-id': owner.userId } })).status, 401);
      const sessions = new Map([['owner-session', owner], ['finance-session', finance], ['outsider-session', outsider]]);
      const app = createIamApp(service, async request => sessions.get(request.headers.get('authorization') ?? ''));
      const request = (path: string, method: string, session: string, body?: object) => app.request(path, {
        method, headers: { authorization: session, 'content-type': 'application/json' },
        ...(body === undefined ? {} : { body: JSON.stringify(body) }),
      });
      assert.equal((await request('/v1/teams/' + teamId, 'GET', 'finance-session')).status, 200);
      assert.equal((await request('/v1/teams/' + otherTeamId, 'GET', 'owner-session')).status, 403);
      const check = await request(`/v1/teams/${teamId}/permissions/check`, 'POST', 'finance-session', { permission: 'billing.transactions.read' });
      assert.deepEqual(await check.json(), { allowed: true });
      const blocked = await request(`/v1/teams/${teamId}/permissions/check`, 'POST', 'finance-session', { permission: 'developer.requests.execute' });
      assert.deepEqual(await blocked.json(), { allowed: false });
      const forged = await request('/v1/teams', 'POST', 'owner-session', { name: 'Forged', slug: 'forged', ownerUser: outsider.userId, dataService: {} });
      assert.equal(forged.status, 400);
      const created = await request('/v1/teams', 'POST', 'owner-session', { name: 'HTTP team', slug: 'http-team' });
      assert.equal(created.status, 201);
      const httpTeam = await created.json() as { id: string };
      const added = await request(`/v1/teams/${httpTeam.id}/members`, 'POST', 'owner-session', { userId: developer.userId, roles: ['DEVELOPER'] });
      assert.equal(added.status, 410);
      assert.equal(await service.checkPermission(developer, httpTeam.id, 'developer.requests.execute'), false);
      const httpMember = await service.addMember(owner, httpTeam.id, developer.userId, ['DEVELOPER']);
      assert.equal((await request(`/v1/teams/${httpTeam.id}/members/${httpMember.id}/roles`, 'PUT', 'owner-session', { roles: ['FINANCE'] })).status, 200);
      assert.equal(await service.checkPermission(developer, httpTeam.id, 'billing.transactions.read'), true);
      assert.equal((await request(`/v1/teams/${httpTeam.id}/members/${httpMember.id}`, 'DELETE', 'owner-session')).status, 204);
      assert.equal(await service.checkPermission(developer, httpTeam.id, 'billing.transactions.read'), false);
      assert.equal((await request(`/v1/teams/${teamId}/members/${developerMember}/roles`, 'PUT', 'finance-session', { roles: ['ADMIN'] })).status, 403);
    });

    await t.test('missing intent, missing audit and stale writes are rejected', async () => {
      const context = runtime.context(owner.userId);
      await assert.rejects(async () => {
        const query = Q.tenantTeams().limit(1) as unknown as { executeForList(c: typeof context): Promise<unknown> };
        await query.executeForList(context);
      });
      const user = await Q.userAccounts().comment('Initialize missing audit test').purpose('Verify audit enforcement').newEntity(context);
      user.updateIamPlatform('1'); user.updateGithubSubject('github-user-999'); user.updateGithubUsername('audit-test');
      user.updateVerifiedEmail('audit@example.com'); user.updateAccountStateToActive();
      await assert.rejects(user.save(context));
      const first = await Q.tenantTeams().withIdIs(teamId).limit(1)
        .comment('Load first version').purpose('Verify optimistic locking').executeForOne(context);
      const stale = await Q.tenantTeams().withIdIs(teamId).limit(1)
        .comment('Load stale version').purpose('Verify independent stale mutation rejection').executeForOne(runtime.context(owner.userId));
      first!.updateTeamName('First update');
      await first!.auditAs('Apply valid team update in concurrency test').save(context);
      stale!.updateTeamName('Stale update');
      await assert.rejects(stale!.auditAs('Attempt stale update in concurrency test').save(runtime.context(owner.userId)));
    });

    await t.test('caught save failure still makes the entire transaction rollback-only', async () => {
      const before = audit.length;
      await assert.rejects(runtime.context(owner.userId).transaction(async tx => {
        const team = await Q.tenantTeams().withIdIs(teamId).limit(1)
          .comment('Load team before rollback-only test').purpose('Verify caught save failure isolation').executeForOne(tx);
        team!.updateTeamName('Must roll back');
        await team!.auditAs('First write before caught failure').save(tx);
        const invalid = await Q.userAccounts().comment('Initialize invalid save')
          .purpose('Verify failure marks transaction rollback-only').newEntity(tx);
        try { await invalid.save(tx); } catch { /* Intentional: runtime must still roll back. */ }
      }));
      const restored = await service.getTeam(owner, teamId);
      assert.equal(restored.name, 'First update');
      assert.equal(audit.length, before);
    });

    await t.test('suspended identity and membership deny formerly authorized access', async () => {
      const user = await Q.userAccounts().withIdIs(finance.userId).limit(1)
        .comment('Load account for suspension fixture').purpose('Verify account lifecycle authorization').executeForOne(runtime.context());
      user!.updateAccountStateToSuspended();
      await user!.auditAs('Suspend account in trusted lifecycle fixture').save(runtime.context());
      assert.equal(await service.checkPermission(finance, teamId, 'billing.transactions.read'), false);
      user!.updateAccountStateToActive();
      await user!.auditAs('Restore account after lifecycle test').save(runtime.context());
      await service.removeMember(owner, teamId, financeMember);
      assert.equal(await service.checkPermission(finance, teamId, 'billing.transactions.read'), false);
    });

    await t.test('real HTTP socket responds and closes without leaving a server running', async () => {
      const { serve } = await import('@hono/node-server');
      const app = createIamApp(service);
      const server = serve({ fetch: app.fetch, hostname: '127.0.0.1', port: 0 });
      try {
        if (!server.listening) await new Promise<void>(resolve => server.once('listening', resolve));
        const address = server.address();
        assert(address && typeof address !== 'string');
        const response = await fetch(`http://127.0.0.1:${address.port}/health`);
        assert.equal(response.status, 200);
        assert.deepEqual(await response.json(), { status: 'UP' });
      } finally {
        await new Promise<void>((resolve, reject) => server.close(error => error ? reject(error) : resolve()));
      }
    });

    await t.test('database survives restart, bootstrap is idempotent, role revocations remain effective', async () => {
      await runtime.close();
      runtime = new IamRuntime(database);
      await runtime.initialize(optional);
      await runtime.initialize(optional);
      const restarted = new IamService(runtime);
      assert.equal((await restarted.getTeam(owner, teamId)).id, teamId);
      assert.equal(await restarted.checkPermission(finance, teamId, 'billing.transactions.read'), false);
      assert.equal(await restarted.checkPermission(developer, teamId, 'developer.requests.execute'), true);
    });
  } finally {
    await runtime.close();
    await rm(directory, { recursive: true, force: true });
  }
});
