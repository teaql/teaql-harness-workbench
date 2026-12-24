import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, rm, readFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { authConfig } from '../src/auth-config';
import { IamRuntime } from '../src/iam-runtime';
import { IamService } from '../src/iam-service';
import { OrganizationDirectory } from '../src/organization-directory';
import { SessionService, csrfToken, challenge } from '../src/session-service';
import { OwnerTransferService } from '../src/owner-transfer-service';
import { GitHubOAuth, Fetcher } from '../src/github-oauth';
import { createBrowserApp } from '../src/browser-app';
import { Q } from '../src/generated/Q';
const config = authConfig({ GITHUB_CLIENT_ID: 'test-client', GITHUB_CLIENT_SECRET: 'synthetic-secret' });
const origin = config.origin;
async function fixture(run: (value: { runtime: IamRuntime; service: IamService; sessions: SessionService; directory: string; advance: (ms: number) => void }) => Promise<void>) {
  const directory = await mkdtemp(join(tmpdir(), 'teaql-iam-auth-'));
  const runtime = new IamRuntime(join(directory, 'iam.sqlite')); let now = Date.now();
  try { await runtime.initialize(); await run({ runtime, service: new IamService(runtime), sessions: new SessionService(runtime, () => now), directory, advance: ms => { now += ms; } }); }
  finally { await runtime.close(); await rm(directory, { recursive: true, force: true }); }
}
function provider(options: { id?: number; login?: string; emails?: unknown[]; fail?: boolean } = {}) {
  const calls: { url: string; init: RequestInit }[] = [];
  const transport: Fetcher = async (input, init = {}) => {
    const url = String(input); calls.push({ url, init });
    if (options.fail) return Response.json({ error: 'synthetic-secret token-should-not-leak' }, { status: 500 });
    if (url === 'https://github.com/login/oauth/access_token') return Response.json({ access_token: 'test-github-access-token', token_type: 'bearer' });
    assert.equal((init.headers as Record<string, string>).Authorization, 'Bearer test-github-access-token');
    if (url === 'https://api.github.com/user') return Response.json({ id: options.id ?? 123, login: options.login ?? 'octocat', email: 'unverified@example.com' });
    assert.equal(url, 'https://api.github.com/user/emails?per_page=100');
    return Response.json(options.emails ?? [{ email: 'verified@example.com', primary: true, verified: true }]);
  };
  return { client: new GitHubOAuth(config, transport), calls };
}
function cookie(response: Response, name: string) {
  const match = response.headers.getSetCookie().find(value => value.startsWith(`${name}=`));
  assert.ok(match); return match.split(';')[0];
}
async function login(app: ReturnType<typeof createBrowserApp>, returnTo?: string) {
  const start = await app.request('/auth/github', { method: 'POST', headers: { Origin: origin, 'Content-Type': 'application/json' }, body: JSON.stringify({ ageConfirmed: true, returnTo }) });
  assert.equal(start.status, 200); const url = new URL((await start.json()).authorizationUrl);
  const callback = await app.request(`/auth/github/callback?code=one-time-code&state=${url.searchParams.get('state')}`, { headers: { Cookie: cookie(start, config.flowCookie) } });
  assert.equal(callback.status, 302); assert.equal(callback.headers.get('location'), returnTo ?? '/');
  const browserCookie = cookie(callback, config.sessionCookie);
  const session = await app.request('/auth/session', { headers: { Cookie: browserCookie } });
  assert.equal(session.status, 200);
  return { start, callback, url, browserCookie, session: await session.json() };
}
test('complete GitHub callback, session, organization management and logout', async () => fixture(async ({ service, sessions, runtime, directory }) => {
  const mock = provider(); const app = createBrowserApp(service, sessions, mock.client, config);
  const logged = await login(app);
  assert.equal(logged.url.searchParams.get('scope'), 'user:email');
  assert.equal(logged.url.searchParams.get('code_challenge_method'), 'S256');
  const exchange = new URLSearchParams(String(mock.calls[0].init.body));
  assert.equal(exchange.get('redirect_uri'), config.callbackUrl);
  assert.equal(challenge(exchange.get('code_verifier')!), logged.url.searchParams.get('code_challenge'));
  assert.equal(logged.session.user.email, 'verified@example.com');
  const cookieFlags = logged.callback.headers.getSetCookie().find(value => value.startsWith(`${config.sessionCookie}=`))!;
  assert.match(cookieFlags, /HttpOnly/i); assert.match(cookieFlags, /SameSite=Lax/i); assert.match(cookieFlags, /Path=\//i);
  const headers = { Cookie: logged.browserCookie, Origin: origin, 'X-CSRF-Token': logged.session.csrfToken, 'Content-Type': 'application/json' };
  const teamResponse = await app.request('/v1/teams', { method: 'POST', headers, body: JSON.stringify({ name: 'My Organization', slug: 'my-organization' }) });
  assert.equal(teamResponse.status, 201); const team = await teamResponse.json();
  const teams = await app.request('/v1/teams', { headers }); assert.equal(teams.status, 200);
  assert.deepEqual((await teams.json()).items.map((row: any) => row.id), [team.id]);
  const financeId = await service.provisionUser('github-user-456', 'finance', 'finance@example.com');
  const added = await app.request(`/v1/teams/${team.id}/members`, { method: 'POST', headers, body: JSON.stringify({ userId: financeId, roles: ['FINANCE'] }) });
  assert.equal(added.status, 410);
  await service.addMember({ userId: logged.session.user.id }, team.id, financeId, ['FINANCE']);
  const members = await app.request(`/v1/teams/${team.id}/members`, { headers }); assert.equal(members.status, 200);
  const people = (await members.json()).items; assert.equal(people.length, 2);
  assert.equal(people.find((row: any) => row.userId === financeId).username, 'finance');
  assert.equal(JSON.stringify(people).includes('@example.com'), false);
  assert.equal(await service.checkPermission({ userId: financeId }, team.id, 'iam.members.read'), false);
  const rows = await Q.loginSessions().limit(3).comment('Inspect session persistence').purpose('Prove raw credentials are absent').executeForList(runtime.context());
  assert.equal(rows.length, 1); assert.match(rows[0].sessionDigest!, /^[a-f0-9]{64}$/);
  const bytes = await readFile(join(directory, 'iam.sqlite'));
  for (const secret of ['test-github-access-token', 'synthetic-secret', logged.browserCookie.split('=')[1], exchange.get('code_verifier')!]) assert.equal(bytes.includes(Buffer.from(secret)), false);
  const logout = await app.request('/auth/logout', { method: 'POST', headers }); assert.equal(logout.status, 204);
  assert.equal((await app.request('/auth/session', { headers })).status, 401);
  assert.equal((await app.request('/v1/teams', { headers })).status, 401);
  assert.equal(mock.calls.length, 3);
}));

test('invitation OAuth matches verified aliases, rejects injected grants and keeps the control private', async () =>
  fixture(async ({ runtime, service, sessions, advance }) => {
    const email = 'alex@example.com';
    const owner = { userId: await service.provisionUser('github-user-888', 'owner', 'owner@example.com') };
    const a = (await service.createTeam(owner, { name: 'Northstar', slug: 'northstar' })).id;
    const b = (await service.createTeam(owner, { name: 'South', slug: 'south' })).id;
    const mock = provider({ emails: [{ email: 'primary@example.com', primary: true, verified: true },
      { email, verified: true }, { email: 'unverified@example.com', verified: false }] });
    const tokens: string[] = [];
    const app = createBrowserApp(service, sessions, mock.client, config, undefined, undefined,
      async message => { tokens.push(message.token); });
    const raw = (await sessions.issue(owner.userId, 3600)).token;
    const sender = { Origin: origin, Cookie: config.sessionCookie + '=' + raw, 'X-CSRF-Token': csrfToken(raw) };
    const post = (path: string, body: object, headers: Record<string,string>) =>
      app.request(path, { method: 'POST', body: JSON.stringify(body), headers: { ...headers, 'Content-Type': 'application/json' } });
    const path = (id: string) => '/v1/teams/' + id + '/invitations';
    const request = { email, role: 'FINANCE' };
    assert.equal((await post(path(a), request, { ...sender, 'X-CSRF-Token': '' })).status, 403);
    assert.equal((await post(path(a), { ...request, teamId: b }, sender)).status, 400);
    const created = await post(path(a), request, sender);
    assert.equal(created.status, 201);
    const row = await created.json();
    assert.ok(!JSON.stringify(row).includes(tokens[0]));
    assert.equal((await post(path(b) + '/' + row.id + '/revoke', {}, sender)).status, 404);
    const root = '/v1/me/invitations/';
    const body = { token: tokens[0] };
    assert.equal((await post(root + 'review', body, {})).status, 401);
    const logged = await login(app, '/?view=invitation');
    const viewer = { Origin: origin, Cookie: logged.browserCookie, 'X-CSRF-Token': logged.session.csrfToken };
    assert.equal(logged.session.user.email, 'primary@example.com');
    assert.ok(!JSON.stringify(logged.session).includes(email));
    const alex = { userId: logged.session.user.id };
    const preview = await post(root + 'review', body, viewer);
    assert.equal((await preview.json()).organization, 'Northstar');
    assert.equal(await service.checkPermission(alex, a, 'iam.team.read'), false);
    assert.equal((await post(root + 'accept', { ...body, role: 'ADMIN', teamId: b }, viewer)).status, 400);
    assert.equal((await post(root + 'accept', body, { ...viewer, Origin: 'https://example.net' })).status, 403);
    assert.equal((await post(root + 'accept', body, viewer)).status, 200);
    assert.deepEqual((await service.getTeam(alex, a)).roles, ['FINANCE']);
    assert.equal((await app.request('/v1/teams/' + b, { headers: viewer })).status, 403);
    await post(path(b), { ...request, email: 'unverified@example.com' }, sender);
    assert.equal((await post(root + 'accept', { token: tokens[1] }, viewer)).status, 403);
    await post(path(b), request, sender);
    advance(600001);
    assert.equal((await post(root + 'review', { token: tokens[2] }, viewer)).status, 403);
  }));
test('GitHub sign-in returns the invited member to the reviewed transfer route', async () => fixture(async ({ service, sessions, runtime }) => {
  const owner = { userId: await service.provisionUser('github-user-890', 'owner', 'owner@example.com') };
  const recipient = await service.provisionUser('github-user-123', 'octocat', 'verified@example.com');
  const team = await service.createTeam(owner, { name: 'Transfer workspace', slug: 'transfer-workspace' });
  await service.addMember(owner, team.id, recipient, ['DEVELOPER']);
  const offer = await new OwnerTransferService(runtime).initiate(owner, team.id, recipient);
  const returnTo = `/?organization=${team.id}&transfer=${offer.id}`;
  const mock = provider();
  const app = createBrowserApp(service, sessions, mock.client, config);
  const logged = await login(app, returnTo);
  const reviewed = await app.request(`/v1/teams/${team.id}/owner-transfers/${offer.id}`, {
    headers: { Cookie: logged.browserCookie },
  });
  assert.equal(reviewed.status, 200);
  assert.equal((await reviewed.json()).id, offer.id);
  assert.equal(logged.url.searchParams.has('returnTo'), false);
}));
test('OAuth state rejects wrong browser, expiry, duplicate parameters and concurrent replay', async () => fixture(async ({ service, sessions, advance }) => {
  const flow = await sessions.beginFlow(); const other = await sessions.beginFlow();
  await assert.rejects(sessions.consumeFlow(flow.state, other.browser), /INVALID_OAUTH_FLOW/);
  assert.deepEqual(await sessions.consumeFlow(flow.state, flow.browser), { verifier: flow.browser.split('.')[1], returnTo: undefined });
  await assert.rejects(sessions.consumeFlow(flow.state, flow.browser), /INVALID_OAUTH_FLOW/);
  const expiring = await sessions.beginFlow(); advance(600001);
  await assert.rejects(sessions.consumeFlow(expiring.state, expiring.browser), /INVALID_OAUTH_FLOW/);
  const concurrent = await sessions.beginFlow();
  const results = await Promise.allSettled([sessions.consumeFlow(concurrent.state, concurrent.browser), sessions.consumeFlow(concurrent.state, concurrent.browser)]);
  assert.equal(results.filter(row => row.status === 'fulfilled').length, 1);
  const mock = provider(); const app = createBrowserApp(service, sessions, mock.client, config);
  assert.equal((await app.request('/auth/github/callback?state=a&state=b&code=c')).status, 400);
  assert.equal((await app.request('/auth/github/callback?code=c')).status, 400);
  assert.equal(mock.calls.length, 0);
}));
test('browser writes require exact origin and CSRF; forged identity headers are ignored', async () => fixture(async ({ service, sessions }) => {
  const mock = provider(); const app = createBrowserApp(service, sessions, mock.client, config);
  assert.equal((await app.request('/auth/github', { method: 'POST', headers: { Origin: 'https://evil.example' }, body: '{}' })).status, 403);
  assert.equal((await app.request('/auth/github', { method: 'POST', headers: { Origin: origin }, body: '{}' })).status, 400);
  assert.equal((await app.request('/auth/github', { method: 'POST', headers: { Origin: origin },
    body: JSON.stringify({ ageConfirmed: true, returnTo: '/account' }) })).status, 400);
  assert.equal((await app.request('/v1/teams', { headers: { 'X-User-Id': '1' } })).status, 401);
  const logged = await login(app); const common = { Cookie: logged.browserCookie, 'Content-Type': 'application/json' };
  const body = JSON.stringify({ name: 'Blocked', slug: 'blocked' });
  for (const headers of [common, { ...common, Origin: origin }, { ...common, Origin: 'https://evil.example', 'X-CSRF-Token': logged.session.csrfToken }, { ...common, Origin: origin, 'X-CSRF-Token': 'wrong' }]) {
    assert.equal((await app.request('/v1/teams', { method: 'POST', headers, body })).status, 403);
    assert.equal((await app.request('/auth/logout', { method: 'POST', headers })).status, 403);
  }
  assert.equal((await app.request('/auth/session', { headers: common })).status, 200);
  assert.equal((await app.request('/auth/session', { headers: { Cookie: `${config.sessionCookie}=forged` } })).status, 401);
  assert.deepEqual((await new OrganizationDirectory(service.runtime).listTeams({ userId: logged.session.user.id })).items, []);
}));
test('sessions rotate, expire, persist across process restart and check current account state', async () => fixture(async ({ runtime, service, sessions, advance, directory }) => {
  const userId = await service.provisionUser('github-user-789', 'session-user', 'session@example.com');
  const old = await sessions.issue(userId, 60); const next = await sessions.issue(userId, 120, old.token);
  assert.equal(await sessions.authenticate(old.token), undefined);
  assert.equal((await sessions.authenticate(next.token))?.userId, userId);
  const reopened = new IamRuntime(join(directory, 'iam.sqlite'));
  try { await reopened.initialize(); assert.equal((await new SessionService(reopened).authenticate(next.token))?.userId, userId); }
  finally { await reopened.close(); }
  advance(120001); assert.equal(await sessions.authenticate(next.token), undefined);
  const live = await sessions.issue(userId, 600);
  const account = await Q.userAccounts().withIdIs(userId).limit(1).comment('Load test account').purpose('Simulate suspension after login').executeForOne(runtime.context());
  account!.updateAccountStateToSuspended(); await account!.auditAs('Suspend synthetic test account').save(runtime.context());
  assert.equal(await sessions.authenticate(live.token), undefined);
  await assert.rejects(service.provisionUser('github-user-789', 'session-user', 'session@example.com'), /INACTIVE_ACCOUNT/);
}));
test('verified GitHub email is mandatory, provider errors are sanitized and identity uses stable ID', async () => fixture(async ({ service }) => {
  for (const emails of [[], [{ email: 'public@example.com', primary: true, verified: false }]]) {
    await assert.rejects(provider({ emails }).client.identity('code', 'verifier'), /VERIFIED_GITHUB_EMAIL_REQUIRED/);
  }
  await assert.rejects(provider({ fail: true }).client.identity('code', 'verifier'), error => String(error) === 'Error: GITHUB_AUTH_FAILED');
  const first = await service.provisionUser('github-user-101', 'before', 'shared@example.com');
  const second = await service.provisionUser('github-user-101', 'after', 'updated@example.com'); assert.equal(first, second);
  const separate = await service.provisionUser('github-user-102', 'unrelated', 'updated@example.com'); assert.notEqual(first, separate);
  const row = await Q.userAccounts().withIdIs(first).limit(1).comment('Inspect refreshed identity').purpose('Prove stable subject without email account linking').executeForOne(service.runtime.context());
  assert.equal(row!.githubUsername, 'after'); assert.equal(row!.verifiedEmail, 'updated@example.com');
}));
test('organization directory paginates and never reveals other organizations or member emails', async () => fixture(async ({ service, runtime }) => {
  const alice = { userId: await service.provisionUser('github-user-301', 'alice', 'alice@example.com') };
  const bob = { userId: await service.provisionUser('github-user-302', 'bob', 'bob@example.com') };
  const hidden = await service.createTeam(bob, { name: 'Private Bob', slug: 'private-bob' });
  const owned = [];
  for (let i = 0; i < 26; i++) owned.push(await service.createTeam(alice, { name: `Org ${i}`, slug: `org-${i}` }));
  const directory = new OrganizationDirectory(runtime);
  const page1 = await directory.listTeams(alice); const page2 = await directory.listTeams(alice, page1.nextCursor!);
  assert.equal(page1.items.length, 25); assert.equal(page2.items.length, 1); assert.equal(page2.nextCursor, null);
  assert.equal(new Set([...page1.items, ...page2.items].map(row => row.id)).size, 26);
  assert.equal([...page1.items, ...page2.items].some(row => row.id === hidden.id), false);
  await assert.rejects(directory.listMembers(alice, hidden.id), /NO_TEAM_ACCESS/);
  await assert.rejects(directory.listTeams(alice, 'bad'), /INVALID_CURSOR/);
  const membership = await service.addMember(alice, owned[0].id, bob.userId, ['DEVELOPER']);
  assert.equal((await directory.listTeams(bob)).items.length, 2);
  await assert.rejects(directory.listMembers(bob, owned[0].id), /PERMISSION_DENIED/);
  await service.removeMember(alice, owned[0].id, membership.id);
  assert.equal((await directory.listTeams(bob)).items.length, 1);
}));
test('HTTPS configuration sets host cookies and rejects unsafe deployment settings', async () => fixture(async ({ service, sessions }) => {
  assert.throws(() => authConfig({ IAM_ORIGIN: 'http://example.com' }));
  assert.throws(() => authConfig({ NODE_ENV: 'production' }));
  assert.throws(() => authConfig({ GITHUB_CLIENT_ID: 'only-one' }));
  assert.throws(() => authConfig({ IAM_ORIGIN: 'https://example.com/path' }));
  const secure = authConfig({ IAM_ORIGIN: 'https://console.example.com', GITHUB_CLIENT_ID: 'id', GITHUB_CLIENT_SECRET: 'secret', NODE_ENV: 'production' });
  const app = createBrowserApp(service, sessions, new GitHubOAuth(secure), secure);
  const start = await app.request('/auth/github', { method: 'POST', headers: { Origin: secure.origin }, body: JSON.stringify({ ageConfirmed: true }) });
  assert.equal(start.status, 200); const flag = start.headers.get('set-cookie')!;
  assert.match(flag, /__Host-teaql_oauth=/); assert.match(flag, /Secure/); assert.match(flag, /HttpOnly/); assert.doesNotMatch(flag, /Domain=/);
  const health = await app.request('/health'); assert.equal(health.headers.get('cache-control'), 'no-store');
  assert.match(health.headers.get('content-security-policy')!, /frame-ancestors 'none'/);
  const unconfigured = createBrowserApp(service, sessions, new GitHubOAuth(authConfig({})), authConfig({}));
  assert.equal((await (await unconfigured.request('/auth/config')).json()).githubConfigured, false);
  assert.equal((await unconfigured.request('/auth/github', { method: 'POST', headers: { Origin: origin }, body: JSON.stringify({ ageConfirmed: true }) })).status, 503);
}));
