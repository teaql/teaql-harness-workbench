const test = require('node:test');
const assert = require('node:assert/strict');
const { pathToFileURL } = require('node:url');
const { resolve } = require('node:path');
const { JSDOM } = require('jsdom');

const session = { user: { id: '12', username: 'recipient', email: 'recipient@example.test' }, csrfToken: 'fixture', expiresAt: '2027-01-01T00:00:00Z' };
const team = { id: '7', name: 'Workbench', slug: 'workbench', ownerUserId: '10', viewerUserId: '12', permissions: [] };
const base = '/v1/teams/7/owner-transfers';
let run = 0;
const tick = () => new Promise(resolve => setImmediate(resolve));
const empty = { items: [], nextCursor: null };
const transfer = id => ({ id, teamId: '7', recipientUserId: '12', state: 'PENDING', expired: false, expiresAt: '2027-01-01T00:00:00Z' });
const auditPage = (id, action, cursor) => ({
  items: [{ id, action, createdAt: '2026-12-10T00:00:00Z', requestReference: id }],
  nextCursor: cursor,
});

async function until(check) {
  for (let index = 0; index < 40; index++) {
    const value = check();
    if (value) return value;
    await tick();
  }
  assert.fail('Console did not render the expected state.');
}

async function consolePage(t, path, route) {
  const dom = new JSDOM('<aside id="sidebar"></aside><main><div id="breadcrumb"></div><div id="identity"></div><div id="notice"></div><div id="app"></div></main>', {
    url: new URL(path, 'http://127.0.0.1:3100').href,
  });
  const navigations = [];
  const calls = [];
  const values = {
    document: dom.window.document,
    history: dom.window.history,
    location: {
      get search() { return dom.window.location.search; },
      origin: dom.window.location.origin,
      assign: destination => navigations.push(destination),
    },
    confirm: () => true,
    fetch: async (input, options) => {
      const url = new URL(input, dom.window.location.origin);
      const call = { url, method: options.method ?? 'GET', body: options.body, signal: options.signal };
      calls.push(call);
      const response = await route(call);
      if (response instanceof Response) return response;
      if (response !== undefined) return Response.json(response);
      if (url.pathname === '/auth/session') return Response.json(session);
      if (url.pathname === '/v1/teams') return Response.json(empty);
      if (url.pathname === '/v1/teams/7') return Response.json(team);
      if (url.pathname === '/billing/config') return Response.json({ mode: 'local-fixture', sandboxVerified: false, prices: [] });
      assert.fail(`No matching console route: ${call.method} ${url.pathname}`);
    },
  };
  const previous = new Map(Object.keys(values).map(key => [key, Object.getOwnPropertyDescriptor(globalThis, key)]));
  for (const [key, value] of Object.entries(values)) {
    Object.defineProperty(globalThis, key, { configurable: true, writable: true, value });
  }
  t.after(() => {
    for (const [key, descriptor] of previous) {
      if (descriptor) Object.defineProperty(globalThis, key, descriptor);
      else delete globalThis[key];
    }
    dom.window.close();
  });
  const module = pathToFileURL(resolve(__dirname, '../dist/console.js'));
  module.searchParams.set('test', ++run);
  await import(module.href);
  return {
    dom,
    calls,
    navigations,
    button(label) { return [...dom.window.document.querySelectorAll('button')].find(node => node.textContent === label); },
    input(selector) { return dom.window.document.querySelector(selector); },
    text() { return dom.window.document.querySelector('#app').textContent; },
  };
}

test('signed-in recipients retain the transfer link and can act only on the reviewed request', async t => {
  const view = await consolePage(t, '/?organization=7&transfer=17', ({ url, method }) => {
    if (url.pathname === base + '/17' && method === 'GET') return transfer('17');
    if (url.pathname === base + '/18' && method === 'GET') return transfer('18');
    if (url.pathname === base + '/18/accept' && method === 'POST') return { ...transfer('18'), state: 'ACCEPTED' };
  });

  const input = await until(() => view.input('#transfer-id'));
  assert.equal(input.value, '17');
  assert.equal(view.dom.window.location.search, '?organization=7&transfer=17');
  view.button('View transfer').click();
  const oldAccept = await until(() => view.button('Accept transfer'));

  input.value = '18';
  input.dispatchEvent(new view.dom.window.Event('input', { bubbles: true }));
  assert.equal(view.button('Accept transfer'), undefined);
  oldAccept.click();
  await tick();
  assert.equal(view.calls.filter(call => call.url.pathname.endsWith('/accept')).length, 0);

  view.button('View transfer').click();
  (await until(() => view.button('Accept transfer'))).click();
  await until(() => view.calls.some(call => call.url.pathname === base + '/18/accept' && call.method === 'POST'));
  await until(() => view.input('#transfer-id') !== input && view.input('#transfer-id'));
  assert.deepEqual(view.calls.filter(call => call.url.pathname.endsWith('/accept'))
    .map(call => call.url.pathname), [base + '/18/accept']);
});

test('editing a transfer request during review discards the old response', async t => {
  let finish;
  const reviewing = new Promise(resolve => { finish = resolve; });
  const view = await consolePage(t, '/?organization=7&transfer=17', ({ url }) => {
    if (url.pathname === base + '/17') return reviewing;
  });
  const input = await until(() => view.input('#transfer-id'));
  view.button('View transfer').click();
  await until(() => view.calls.some(call => call.url.pathname === base + '/17'));
  input.value = '18';
  input.dispatchEvent(new view.dom.window.Event('input', { bubbles: true }));
  finish(transfer('17'));
  await until(() => !view.button('View transfer').disabled);
  assert.equal(view.button('Accept transfer'), undefined);
  assert.doesNotMatch(view.text(), /Transfer 17/);
});

test('GitHub sign-in carries the transfer destination after a cancelled attempt', async t => {
  const view = await consolePage(t, '/?organization=7&transfer=17&login=cancelled', ({ url }) => {
    if (url.pathname === '/auth/session') return Response.json({ error: 'AUTH_REQUIRED' }, { status: 401 });
    if (url.pathname === '/auth/config') return { githubConfigured: true };
    if (url.pathname === '/auth/github') return { authorizationUrl: 'https://github.com/login/oauth/authorize' };
  });
  const button = await until(() => view.button('Continue with GitHub'));
  view.input('#app input[type=checkbox]').checked = true;
  button.click();
  await until(() => view.navigations.length);
  const request = view.calls.find(call => call.url.pathname === '/auth/github');
  assert.deepEqual(JSON.parse(request.body), { ageConfirmed: true, returnTo: '/?organization=7&transfer=17' });
  assert.equal(view.navigations[0], 'https://github.com/login/oauth/authorize');
});

test('audit pagination uses the submitted filter and ignores an old page after a new search', async t => {
  let finish;
  const oldPage = new Promise(resolve => { finish = resolve; });
  const view = await consolePage(t, '/', ({ url }) => {
    if (url.pathname !== '/v1/me/login-events') return;
    const action = url.searchParams.get('action');
    const cursor = url.searchParams.get('cursor');
    if (action === 'LOGIN_STARTED' && !cursor) return auditPage('100', action, '80');
    if (action === 'LOGIN_STARTED' && cursor === '80') return oldPage;
    if (action === 'LOGIN_FAILED' && !cursor) return auditPage('120', action, '110');
    if (action === 'LOGIN_FAILED' && cursor === '110') return auditPage('105', action, null);
    assert.fail(`Audit cursor is paired with the wrong filter: ${url.search}`);
  });

  (await until(() => view.button('Login history'))).click();
  const filter = await until(() => view.input('#audit-filter-account'));
  filter.value = 'LOGIN_STARTED';
  view.button('View audit events').click();
  await until(() => view.text().includes('Event 100'));
  filter.value = 'LOGIN_FAILED';
  view.button('Load older events').click();
  await until(() => view.calls.some(call => call.url.searchParams.get('cursor') === '80'));
  view.button('View audit events').click();
  await until(() => view.text().includes('Event 120'));
  view.button('Load older events').click();
  await until(() => view.text().includes('Event 105'));
  finish(auditPage('75', 'LOGIN_STARTED', '65'));
  await tick();
  assert.doesNotMatch(view.text(), /Event 100|Event 75/);
  assert.equal(view.button('Load older events').hidden, true);
  assert.deepEqual(view.calls.filter(call => call.url.pathname === '/v1/me/login-events').map(call => [
    call.url.searchParams.get('action'), call.url.searchParams.get('cursor'),
  ]), [
    ['LOGIN_STARTED', null], ['LOGIN_STARTED', '80'], ['LOGIN_FAILED', null], ['LOGIN_FAILED', '110'],
  ]);
});

test('a late member edit leaves Login history selected', async t => {
  let finish;
  const editing = new Promise(resolve => { finish = resolve; });
  const view = await consolePage(t, '/?organization=7&view=members', ({ url, method }) => {
    if (url.pathname === '/v1/teams/7') return { ...team, permissions: ['iam.members.read', 'iam.members.manage', 'iam.roles.assign'] };
    if (url.pathname === '/v1/teams/7/members') {
      return { items: [{ id: '19', userId: '20', username: 'developer', roles: ['DEVELOPER'] }], nextCursor: null };
    }
    if (url.pathname === '/v1/teams/7/members/19/roles' && method === 'PUT') return editing;
  });

  (await until(() => view.button('Save roles'))).click();
  await until(() => view.calls.some(call => call.method === 'PUT'));
  view.button('Login history').click();
  await until(() => view.text().includes('Your login events'));
  finish({});
  await tick();
  await tick();

  assert.match(view.text(), /Your login events/);
  assert.equal(view.calls.filter(call => call.url.pathname === '/v1/teams/7').length, 1);
  assert.equal(view.dom.window.document.querySelector('#notice').textContent, '');
});

test('a failed Organization load cannot overwrite a newer page notice', async t => {
  let finish;
  const loading = new Promise(resolve => { finish = resolve; });
  const view = await consolePage(t, '/?organization=7', ({ url }) => {
    if (url.pathname === '/v1/teams/7') return loading;
  });
  await until(() => view.calls.some(call => call.url.pathname === '/v1/teams/7'));
  view.button('Login history').click();
  finish(Response.json({ error: 'ORGANIZATION_UNAVAILABLE' }, { status: 503 }));
  await tick();
  await tick();

  assert.match(view.text(), /Your login events/);
  assert.equal(view.dom.window.document.querySelector('#notice').textContent, '');
});

test('a failed Organization load still reports the error in its current page', async t => {
  const view = await consolePage(t, '/?organization=7', ({ url }) => {
    if (url.pathname === '/v1/teams/7') {
      return Response.json({ error: 'ORGANIZATION_UNAVAILABLE' }, { status: 503 });
    }
  });

  const notice = view.dom.window.document.querySelector('#notice');
  await until(() => notice.className === 'error');
  assert.match(notice.textContent, /ORGANIZATION UNAVAILABLE/);
  assert.ok(view.button('← All organizations'));
});

const all = { ...team, ownerUserId: '12', roles: ['OWNER'], permissions: [
  'billing.transactions.read', 'billing.subscription.manage', 'developer.requests.execute',
  'iam.members.read', 'iam.members.manage', 'iam.roles.assign', 'iam.audit.read', 'iam.owner.transfer',
] };
const billing = '/billing/v1/organizations/7';
const plan = { organizationId: '7', plan: 'PLUS', currentPlan: 'PLUS', validUntil: null, subscriptionId: null, checkout: null };
const usage = { organizationId: '7', plan: 'PLUS', validUntil: null, allowance: 'not-configured' };
const paths = view => view.calls.map(call => call.url.pathname);

test('Owner sends one Finance role, can resend and revoke, and the pending list is lazy', async t => {
  let pending = [];
  const base = '/v1/teams/7/invitations';
  const view = await consolePage(t, '/?organization=7&view=members', ({ url, method, body }) => {
    if (url.pathname === '/v1/teams/7') return all;
    if (url.pathname === '/v1/teams/7/members') return empty;
    if (url.pathname === base && method === 'POST') {
      const item = { ...JSON.parse(body), expiresAt: '2027-01-02T00:00:00Z', id: '111' };
      pending = [item];
      return item;
    }
    if (url.pathname === base) return { items: pending, nextCursor: null };
    if (url.pathname === base + '/111/resend') return pending[0];
    if (url.pathname === base + '/111/revoke') { pending = []; return { state: 'REVOKED' }; }
  });
  (await until(() => view.button('Invite member'))).click();
  assert.equal(paths(view).includes(base), false);
  assert.equal(view.input('#member-account-id'), null);
  view.input('#invitation-email').value = 'alex@example.com';
  view.input('input[value=FINANCE]').click();
  assert.equal(view.input('input[value=DEVELOPER]').checked, false);
  view.button('Invite as Finance').click();
  (await until(() => view.button('Resend'))).click();
  assert.deepEqual(JSON.parse(view.calls.find(c => c.url.pathname === base && c.method === 'POST').body),
    { email: 'alex@example.com', role: 'FINANCE' });
  await until(() => view.text().includes('previous link') && !view.button('Invite member').disabled);
  view.button('Revoke').click();
  await until(() => view.text().includes('No pending invitations'));
  assert.equal(pending.length, 0);
});
test('Admin invitation offers only Developer', async t => {
  const view = await consolePage(t, '/?organization=7&view=members', ({ url }) => {
    if (url.pathname === '/v1/teams/7') return { ...all, ownerUserId: '9', roles: ['ADMIN'] };
    if (url.pathname === '/v1/teams/7/members') return empty;
  });
  (await until(() => view.button('Invite member'))).click();
  assert.equal(view.input('input[value=FINANCE]'), null);
  assert.equal(view.input('input[value=ADMIN]'), null);
  assert.equal(view.input('input[value=DEVELOPER]').checked, true);
});
const invitationPath = '/?view=invitation';
const inviteToken = 'x'.repeat(43);
const letter = invitationPath + '#' + inviteToken;
const inbox = '/v1/me/invitations/';
test('signed out invitation keeps the secret out of OAuth and clears the fragment', async t => {
  const view = await consolePage(t, letter, ({ url }) => {
    if (url.pathname === '/auth/session') return Response.json({}, { status: 401 });
    if (url.pathname === '/auth/config') return { githubConfigured: true };
    if (url.pathname === '/auth/github') return { authorizationUrl: 'https://github.com/login/oauth/authorize' };
  });
  const button = await until(() => view.button('Continue with GitHub'));
  view.input('#app input[type=checkbox]').checked = true;
  button.click();
  await until(() => view.navigations.length);
  assert.deepEqual(JSON.parse(view.calls.at(-1).body), { ageConfirmed: true, returnTo: invitationPath });
  assert.equal(view.dom.window.location.hash, '');
  assert.equal(view.dom.window.sessionStorage.getItem('teaql:invitation'), inviteToken);
});
for (const action of ['accept','decline']) test('recipient must explicitly ' + action + ' without team access', async t => {
  const view = await consolePage(t, letter, ({ url }) => {
    if (url.pathname === inbox + 'review') return { organization: 'Northstar', teamId: '7',
      slug: 'northstar', inviter: 'owner', role: 'FINANCE', expiresAt: '2027-01-01T00:00:00Z' };
    if (url.pathname === inbox + action) return action === 'accept' ? { teamId: '7', state: 'ACCEPTED' } : { state: 'DECLINED' };
  });
  const join = await until(() => view.button('Join as Finance'));
  assert.deepEqual(paths(view), ['/auth/session', inbox + 'review']);
  assert.match(view.text(), /No developer access/);
  const control = action === 'accept' ? join : view.button('Decline');
  control.click(); control.click();
  await until(() => !view.dom.window.sessionStorage.getItem('teaql:invitation'));
  assert.deepEqual(paths(view), ['/auth/session', inbox + 'review', inbox + action]);
  assert.deepEqual(JSON.parse(view.calls.at(-1).body), { token: inviteToken });
  assert.deepEqual(view.navigations, action === 'accept' ? ['/?organization=7'] : []);
});
test('wrong GitHub account offers sign-in again without disclosing organization details', async t => {
  const view = await consolePage(t, letter, ({ url }) => {
    if (url.pathname === inbox + 'review') return Response.json({ error: 'INVITATION_ACCOUNT_MISMATCH' }, { status: 403 });
    if (url.pathname === '/auth/logout') return new Response(null, { status: 204 });
  });
  (await until(() => view.button('Sign in with GitHub again'))).click();
  await until(() => view.navigations.length);
  assert.deepEqual(view.navigations, [invitationPath]);
  assert.doesNotMatch(view.text(), /Join as|Decline|Northstar/);
  assert.equal(view.dom.window.sessionStorage.getItem('teaql:invitation'), inviteToken);
});
function pop(view, path) {
  const { window } = view.dom;
  window.history.pushState(null, '', path);
  window.dispatchEvent(new window.PopStateEvent('popstate'));
}

test('same workspace switches synchronously and ignores a late billing response', async t => {
  let release;
  const slow = new Promise(resolve => { release = resolve; });
  const view = await consolePage(t, '/?organization=7&view=members', ({ url }) => {
    if (url.pathname === '/v1/teams/7') return all;
    if (url.pathname === '/v1/teams/7/members') return empty;
    if (url.pathname === '/billing/config') return slow;
    if (url.pathname === billing + '/subscription') return plan;
    if (url.pathname === billing + '/entitlement') return usage;
  });
  await until(() => view.button('Invite member'));
  assert.deepEqual(paths(view), ['/auth/session', '/v1/teams/7', '/v1/teams/7/members']);
  const menu = view.input('.view-links');
  const finance = view.button('Billing');
  const developer = view.button('Developer console');
  finance.click();
  assert.equal(view.input('[aria-current]'), finance);
  assert.deepEqual(paths(view).slice(3), ['/billing/config', billing + '/subscription']);
  const pending = view.calls[3];
  developer.click();
  assert.ok(pending.signal.aborted);
  assert.equal(view.input('[aria-current]'), developer);
  assert.equal(view.input('.view-links'), menu);
  await until(() => view.input('[data-testid="billing-developer"]'));
  release({ mode: 'sandbox-unverified', sandboxVerified: false, prices: [] });
  await tick();
  assert.match(view.text(), /Developer access/);
  assert.doesNotMatch(view.text(), /Account & billing/);
  view.button('Refresh status').click();
  await until(() => view.input('[data-testid="billing-developer"]'));
  assert.deepEqual(paths(view).slice(5), [billing + '/entitlement', billing + '/entitlement']);
  finance.click();
  await until(() => view.input('[data-testid="billing-finance"]'));
  assert.deepEqual(paths(view).slice(7), ['/billing/config', billing + '/subscription']);
  assert.equal(view.input('[aria-current]'), finance);
  assert.equal(view.input('.view-links'), menu);
});

test('overview tiles settle independently, links stay in place and audit does not wait for members', async t => {
  let release;
  const slow = new Promise(resolve => { release = resolve; });
  const view = await consolePage(t, '/?organization=7', ({ url }) => {
    if (url.pathname === '/v1/teams/7') return all;
    if (url.pathname === '/v1/teams/7/members') return slow;
    if (url.pathname === '/v1/teams/7/audit-log') return auditPage('3', 'TEAM_CREATED', null);
    if (url.pathname === billing + '/subscription') return plan;
    if (url.pathname === billing + '/entitlement') return Response.json({}, { status: 503 });
  });
  await until(() => view.text().includes('Plus') && view.text().includes('Organization created') && view.text().includes('Unavailable'));
  assert.deepEqual(paths(view).slice(2), [billing + '/subscription', billing + '/entitlement', '/v1/teams/7/members', '/v1/teams/7/audit-log']);
  const menu = view.input('.view-links');
  view.input('a[href$="view=billing"]').click();
  assert.equal(view.input('[aria-current]').textContent, 'Billing');
  await until(() => view.input('[data-testid="billing-finance"]'));
  release(empty);
  await tick();
  assert.equal(view.input('.view-links'), menu);
  assert.deepEqual(paths(view).slice(6), ['/billing/config', billing + '/subscription']);
});

test('a forbidden response refreshes access once, then denies stale deep links without reading billing', async t => {
  let reads = 0;
  const view = await consolePage(t, '/?organization=7&view=billing', ({ url }) => {
    if (url.pathname === '/v1/teams/7') return ++reads === 1 ? all : { ...team, permissions: ['developer.requests.execute'] };
    if (url.pathname === billing + '/subscription' || url.pathname === '/billing/config') return Response.json({}, { status: 403 });
    if (url.pathname === billing + '/entitlement') return usage;
  });
  await until(() => view.text().includes('unavailable for your current role'));
  assert.equal(reads, 2);
  assert.equal(view.button('Billing'), undefined);
  view.button('Developer console').click();
  await until(() => view.input('[data-testid="billing-developer"]'));
  pop(view, '/?organization=7&view=billing');
  assert.match(view.text(), /unavailable for your current role/);
  assert.equal(paths(view).filter(path => path === billing + '/subscription').length, 1);
});

test('organization switches discard old permissions and responses for another viewer fail closed', async t => {
  const view = await consolePage(t, '/?organization=7&view=developer', ({ url }) => {
    if (url.pathname === '/v1/teams/7') return all;
    if (url.pathname === billing + '/entitlement') return usage;
    if (url.pathname === '/v1/teams/8') return { ...team, id: '8', permissions: ['billing.transactions.read'] };
    if (url.pathname === '/v1/teams/9') return { ...all, id: '9', viewerUserId: '22' };
  });
  await until(() => view.input('[data-testid="billing-developer"]'));
  pop(view, '/?organization=8&view=developer');
  assert.equal(view.button('Developer console'), undefined);
  await until(() => view.button('Billing'));
  assert.match(view.text(), /unavailable for your current role/);
  pop(view, '/?organization=9&view=billing');
  await until(() => view.input('#notice').className === 'error');
  assert.equal(view.input('.view-links'), null);
  assert.deepEqual(paths(view).slice(3), ['/v1/teams/8', '/v1/teams/9']);
});

test('a successful role edit reloads the workspace without retaining obsolete menu items', async t => {
  let edited = false;
  const view = await consolePage(t, '/?organization=7&view=members', ({ url, method }) => {
    if (url.pathname === '/v1/teams/7') return edited ? { ...team, permissions: ['developer.requests.execute'] } : all;
    if (url.pathname === '/v1/teams/7/members') {
      return { items: [{ id: '19', userId: '20', username: 'developer', roles: ['DEVELOPER'] }], nextCursor: null };
    }
    if (url.pathname === '/v1/teams/7/members/19/roles' && method === 'PUT') {
      edited = true;
      return {};
    }
  });
  (await until(() => view.button('Save roles'))).click();
  await until(() => view.text().includes('unavailable for your current role'));
  assert.equal(paths(view).filter(path => path === '/v1/teams/7').length, 2);
  assert.equal(view.button('Members'), undefined);
  assert.equal(view.button('Billing'), undefined);
  assert.ok(view.button('Developer console'));
});

test('after a minute, focus revalidates permissions without remounting an unchanged workspace', async t => {
  const clock = Date.now();
  const now = t.mock.method(Date, 'now', () => clock);
  const view = await consolePage(t, '/?organization=7&view=developer', ({ url }) => {
    if (url.pathname === '/v1/teams/7') return all;
    if (url.pathname === billing + '/entitlement') return usage;
  });
  const content = await until(() => view.input('[data-testid="billing-developer"]'));
  const { window } = view.dom;
  window.dispatchEvent(new window.Event('focus'));
  assert.equal(view.calls.length, 3);
  now.mock.mockImplementation(() => clock + 60_001);
  window.dispatchEvent(new window.Event('focus'));
  await tick();
  assert.deepEqual(paths(view).slice(3), ['/v1/teams/7']);
  assert.equal(view.input('[data-testid="billing-developer"]'), content);
});
