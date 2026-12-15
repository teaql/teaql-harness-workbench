const test = require('node:test');
const assert = require('node:assert/strict');
const { pathToFileURL } = require('node:url');
const { resolve } = require('node:path');
const { JSDOM } = require('jsdom');

const session = { user: { id: '12', username: 'recipient', email: 'recipient@example.test' }, csrfToken: 'fixture', expiresAt: '2027-01-01T00:00:00Z' };
const team = { id: '7', name: 'Workbench', slug: 'workbench', ownerUserId: '10' };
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
  const dom = new JSDOM('<main><div id="identity"></div><div id="notice"></div><div id="app"></div></main>', {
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
      const call = { url, method: options.method ?? 'GET', body: options.body };
      calls.push(call);
      const response = await route(call);
      if (response instanceof Response) return response;
      if (response !== undefined) return Response.json(response);
      if (url.pathname === '/auth/session') return Response.json(session);
      if (url.pathname === '/v1/teams') return Response.json(empty);
      if (url.pathname === '/v1/teams/7') return Response.json(team);
      if (url.pathname.endsWith('/permissions/check')) return Response.json({ allowed: false });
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
  const view = await consolePage(t, '/?organization=7', ({ url, method, body }) => {
    if (url.pathname === '/v1/teams/7/permissions/check' && JSON.parse(body).permission === 'iam.members.read') {
      return { allowed: true };
    }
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
