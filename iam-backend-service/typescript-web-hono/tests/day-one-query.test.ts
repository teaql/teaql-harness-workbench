import { test } from 'node:test';
import Database from 'better-sqlite3';
import assert from 'node:assert/strict';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { IamRuntime } from '../src/iam-runtime';
import { DayOneQueries } from '../src/day-one-query-examples';
import { SessionService } from '../src/session-service';
import { OwnerTransferService } from '../src/owner-transfer-service';
import { Q } from '../src/generated/Q';
import { E } from '../src/generated/E';

test('Day 1 executable queries, E loading, isolation and audit masking', async () => {
  const directory = await mkdtemp(join(tmpdir(), 'teaql-day-one-query-'));
  const audit: Readonly<Record<string, unknown>>[] = [];
  const runtime = new IamRuntime(join(directory, 'iam.sqlite'), event => { audit.push(event); });
  const report: Record<string, unknown> = {};
  const sqlEvents: { parameterizedSQL: string; parameters: readonly unknown[]; maskedParameters?: readonly boolean[]; debugSQL: string }[] = [];
  runtime.dataService.setDiagnosticSQLLogSink({ write: event => { sqlEvents.push(event); } });
  try {
    await runtime.initialize(); const service = new DayOneQueries(runtime);
    const alex = { userId: await service.provisionUser('github-user-9301', 'alex-builder', 'alex-private@example.com') };
    const sam = { userId: await service.provisionUser('github-user-9302', 'sam-finance', 'sam-private@example.com') };
    const morgan = { userId: await service.provisionUser('github-user-9303', 'morgan-dev', 'morgan-private@example.com') };
    const outsider = { userId: await service.provisionUser('github-user-9304', 'other-owner', 'other-private@example.com') };
    const acme = await service.createTeam(alex, { name: 'Acme Developer Studio', slug: 'acme' });
    const lab = await service.createTeam(alex, { name: 'Side Project Lab', slug: 'lab' });
    const other = await service.createTeam(outsider, { name: 'Other Organization', slug: 'other' });
    await service.addMember(alex, acme.id, sam.userId, ['FINANCE']);
    const developer = await service.addMember(alex, acme.id, morgan.userId, ['DEVELOPER']);
    const foreign = await service.addMember(outsider, other.id, morgan.userId, ['DEVELOPER']);
    const organizations = await service.organizations(alex);
    assert.deepEqual(organizations.map(row => row.name), ['Acme Developer Studio', 'Side Project Lab']);
    const members = await service.members(alex, acme.id);
    assert.deepEqual(members.map(row => row.username), ['alex-builder', 'sam-finance', 'morgan-dev']);
    assert.deepEqual(members.map(row => row.explicitRoleCount), [0, 1, 1]);
    assert.equal(JSON.stringify(members).includes('@'), false);
    assert.deepEqual(await service.memberById(alex, acme.id, developer.id), { id: developer.id, userId: morgan.userId });
    await assert.rejects(service.memberById(alex, acme.id, foreign.id), /MEMBER_NOT_FOUND/);
    await assert.rejects(service.members(alex, other.id), /NO_TEAM_ACCESS/);
    await assert.rejects(service.members(sam, acme.id), /PERMISSION_DENIED/);
    const ownerMembership = await Q.teamMemberships().filterByTenantTeam(acme.id).filterByUserAccount(alex.userId)
      .limit(1).comment('Load membership without role relation').purpose('Demonstrate E NotLoaded handling')
      .executeForOne(runtime.context(alex.userId));
    assert.throws(() => E.teamMembership(ownerMembership!).membershipRoleList().size().eval(), { name: 'TeaQLNotLoadedError' });
    assert.throws(() => E.teamMembership(ownerMembership!).membershipRoleList().size().orElse(0), { name: 'TeaQLNotLoadedError' });
    const projected = await Q.teamMemberships().withIdIs(developer.id)
      .selectUserAccountWith(Q.userAccountsWithMinimalFields().selectGithubUsername()).limit(1)
      .comment('Load only member username').purpose('Verify omitted email remains NotLoaded')
      .executeForOne(runtime.context(alex.userId));
    const account = E.teamMembership(projected!).userAccount().eval()!;
    assert.throws(() => E.userAccount(account).verifiedEmail().eval(), { name: 'TeaQLNotLoadedError' });
    const sessions = new SessionService(runtime); await sessions.issue(alex.userId, 60); await sessions.beginFlow();
    const transfers = new OwnerTransferService(runtime);
    const offer = await transfers.initiate(alex, acme.id, morgan.userId);
    await transfers.accept(morgan, acme.id, offer.id);
    assert.equal((await service.getTeam(alex, lab.id)).ownerUserId, alex.userId);
    const user = await Q.userAccounts().withIdIs(alex.userId).limit(1).comment('Read authorized account record')
      .purpose('Distinguish stored email from masked audit value').executeForOne(runtime.context(alex.userId));
    assert.equal(user!.verifiedEmail, 'alex-private@example.com');
    const serializedAudit = JSON.stringify(audit);
    assert.ok(audit.length > 0); assert.equal(serializedAudit.includes('alex-private@example.com'), false);
    assert.equal(serializedAudit.includes('sam-private@example.com'), false);
    assert.equal(JSON.stringify(sqlEvents).includes('alex-private@example.com'), false);
    const maskedSql = sqlEvents.find(event => event.parameterizedSQL.includes('verified_email') && event.maskedParameters?.some(Boolean));
    assert.ok(maskedSql, 'SQL diagnostics must mark sensitive parameters as masked');
    report.sqlDiagnosticSample = maskedSql;
    const inspection = new Database(join(directory, 'iam.sqlite'), { readonly: true });
    try {
      report.sqliteSchema = inspection.prepare("SELECT name, sql FROM sqlite_master WHERE type='table' ORDER BY name").all();
    } finally { inspection.close(); }
    report.organizations = organizations; report.members = members;
    report.checks = { scopedDirectIdDenied: true, outsiderOrganizationDenied: true, financeMemberAdministrationDenied: true,
      unloadedRelationThrows: true, orElseDoesNotHideNotLoaded: true, omittedEmailThrows: true,
      emptyLoadedRoleCountIsZero: true, auditEmailValueAbsent: true, sqlSensitiveParameterMasked: true, authorizedStoredEmailPreserved: true,
      ownerTransferLeavesOtherOrganizationUnchanged: true };
    report.auditSample = audit.find(event => JSON.stringify(event).includes('UserAccount'));
    if (process.env.DAY_ONE_REPORT) await writeFile(process.env.DAY_ONE_REPORT, JSON.stringify(report, null, 2) + '\n');
  } finally { await runtime.close(); await rm(directory, { recursive: true, force: true }); }
});
