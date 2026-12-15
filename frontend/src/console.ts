import { mountBilling } from './billing-panel.js';
interface User { id: string; username: string; email: string }
interface Team { id: string; name: string; slug: string; ownerUserId: string }
interface Member { id: string; userId: string; username: string; roles: string[] }
interface Page<T> { items: T[]; nextCursor: string | null }
const app = document.querySelector<HTMLElement>('#app')!;
const identity = document.querySelector<HTMLElement>('#identity')!;
const notice = document.querySelector<HTMLElement>('#notice')!;
let csrf = ''; let user: User;
let pageGeneration = 0; let disposeBilling: () => void = () => {};
const idPattern = '[1-9][0-9]{0,29}';
const isId = new RegExp(`^${idPattern}$`);
function queryId(params: URLSearchParams, key: string) {
  const values = params.getAll(key);
  return values.length === 1 && isId.test(values[0]) ? values[0] : undefined;
}
function transferPath(organizationId: string, transferId: string) {
  return `/?organization=${organizationId}&transfer=${transferId}`;
}
function currentTransferPath() {
  const params = new URLSearchParams(location.search);
  const organizationId = queryId(params, 'organization');
  const transferId = queryId(params, 'transfer');
  return organizationId && transferId ? transferPath(organizationId, transferId) : undefined;
}
function redirectToSignIn() {
  csrf = '';
  location.assign(currentTransferPath() ?? '/');
}
function beginPage() {
  pageGeneration++; disposeBilling(); disposeBilling = () => {};
  message(''); app.replaceChildren(element('p', 'Loading organization…')); return pageGeneration;
}
function element<K extends keyof HTMLElementTagNameMap>(tag: K, text = '', className = '') {
  const node = document.createElement(tag); node.textContent = text; node.className = className; return node;
}
function message(text: string, error = false) { notice.textContent = text; notice.className = error ? 'error' : ''; }
function action(label: string, callback: () => Promise<unknown>, className = '') {
  const button = element('button', label, className); button.type = 'button';
  button.onclick = async () => {
    const generation = pageGeneration;
    button.disabled = true;
    try { await callback(); }
    catch (error) { if (generation === pageGeneration) message(String(error), true); }
    finally { button.disabled = false; }
  };
  return button;
}
async function api<T>(path: string, method = 'GET', body?: unknown): Promise<T> {
  const response = await fetch(path, { method, credentials: 'same-origin', headers: {
    ...(body === undefined ? {} : { 'Content-Type': 'application/json' }), ...(method === 'GET' ? {} : { 'X-CSRF-Token': csrf }),
  }, body: body === undefined ? undefined : JSON.stringify(body) });
  if (!response.ok) {
    const value = await response.json().catch(() => ({ error: 'REQUEST_FAILED' }));
    if (response.status === 401 && user) redirectToSignIn();
    throw new Error(String(value.error).replaceAll('_', ' '));
  }
  return response.status === 204 ? undefined as T : response.json();
}
function field(form: HTMLElement, title: string, name: string, placeholder = '') {
  const input = element('input'); input.name = name; input.id = name; input.required = true; input.placeholder = placeholder; input.maxLength = 80;
  const label = element('label', title); label.htmlFor = input.id; form.append(label, input); return input;
}
function formButton(form: HTMLFormElement, label: string, callback: () => Promise<unknown>) {
  const button = element('button', label, 'primary'); button.type = 'submit'; form.append(button);
  form.onsubmit = async event => {
    event.preventDefault();
    const generation = pageGeneration;
    button.disabled = true;
    try { await callback(); }
    catch (error) { if (generation === pageGeneration) message(String(error), true); }
    finally { button.disabled = false; }
  };
}
function intro(title: string, description: string) {
  const section = element('section', '', 'intro'); section.append(element('div', 'YOUR ORGANIZATIONS', 'eyebrow'), element('h1', title), element('p', description)); return section;
}
async function signIn() {
  const config = await api<{ githubConfigured: boolean }>('/auth/config');
  const card = element('section', '', 'card signin');
  card.append(element('div', 'TEAQL WORKBENCH', 'eyebrow'), element('h1', 'Your next organization starts here.'),
    element('p', 'Sign in with GitHub to create organizations, manage members, and keep access under your control.'));
  const label = element('label'); const age = element('input'); age.type = 'checkbox';
  label.append(age, document.createTextNode('I confirm that I am at least 18 years old.')); card.append(label);
  const button = action('Continue with GitHub', async () => {
    if (!age.checked) throw new Error('Please confirm that you are at least 18.');
    const returnTo = currentTransferPath();
    const result = await api<{ authorizationUrl: string }>('/auth/github', 'POST',
      returnTo ? { ageConfirmed: true, returnTo } : { ageConfirmed: true });
    location.assign(result.authorizationUrl);
  }, 'primary');
  button.disabled = !config.githubConfigured; card.append(button);
  if (!config.githubConfigured) card.append(element('p', 'Local setup: configure your GitHub OAuth App credentials in the IAM service environment to enable sign-in.', 'muted'));
  card.append(element('p', 'We request your GitHub identity and a verified email. Repository access is not requested.', 'muted'));
  app.replaceChildren(card);
  if (new URLSearchParams(location.search).has('login')) message('GitHub sign-in was cancelled. You can try again.');
}
async function dashboard() {
  const generation = beginPage();
  history.replaceState(null, '', '/');
  app.replaceChildren(intro('Organizations', 'Each organization has its own owner, members, and permissions.'));
  const grid = element('div', '', 'grid'); const list = element('section', '', 'card'); list.append(element('h2', 'Your workspaces'));
  let cursor: string | null | undefined;
  const more = action('Load more organizations', async () => load());
  async function load() {
    const page = await api<Page<Team>>(`/v1/teams${cursor ? `?cursor=${encodeURIComponent(cursor)}` : ''}`);
    if (generation !== pageGeneration) return;
    for (const team of page.items) {
      const row = element('div', '', 'org'); row.append(action(team.name, () => organization(team.id)), element('p', `/${team.slug}`, 'muted'));
      if (team.ownerUserId === user.id) row.append(element('span', 'OWNER', 'badge')); list.insertBefore(row, more);
    }
    if (!cursor && !page.items.length) list.insertBefore(element('p', 'No organizations yet. Create your first workspace.'), more);
    cursor = page.nextCursor; more.hidden = !cursor;
  }
  list.append(more);
  const card = element('section', '', 'card'); card.append(element('h2', 'Create an organization'));
  const form = element('form'); const name = field(form, 'Organization name', 'organization-name', 'Acme Studio');
  const slug = field(form, 'URL slug', 'organization-slug', 'acme-studio'); slug.pattern = '[a-z0-9]+(-[a-z0-9]+)*';
  formButton(form, 'Create organization', async () => {
    const team = await api<Team>('/v1/teams', 'POST', { name: name.value, slug: slug.value });
    if (generation === pageGeneration) await organization(team.id, 'Organization created. You are its owner.');
  });
  card.append(form, element('p', 'You can own more than one organization.', 'muted'));
  grid.append(list, card);
  app.append(grid);
  try { await load(); }
  catch (error) { if (generation === pageGeneration) message(String(error), true); }
}
function roleInputs(container: HTMLElement, selected: string[] = ['DEVELOPER']) {
  const checks = ['ADMIN', 'DEVELOPER', 'FINANCE'].map(role => {
    const label = element('label'); const input = element('input'); input.type = 'checkbox'; input.checked = selected.includes(role);
    label.append(input, document.createTextNode(role)); container.append(label); return { role, input };
  });
  return () => checks.filter(item => item.input.checked).map(item => item.role);
}
async function organization(teamId: string, successMessage?: string) {
  const generation = beginPage();
  app.append(action('← All organizations', dashboard));
  try {
    await loadOrganization(teamId, generation);
    if (successMessage && generation === pageGeneration) message(successMessage);
  } catch (error) {
    if (generation === pageGeneration) message(String(error), true);
  }
}
async function loadOrganization(teamId: string, generation: number) {
  const params = new URLSearchParams(location.search);
  const sameOrganization = queryId(params, 'organization') === teamId;
  const returned = sameOrganization && params.get('checkout') === 'return';
  const transferId = sameOrganization ? queryId(params, 'transfer') : undefined;
  const team = await api<Team>(`/v1/teams/${encodeURIComponent(teamId)}`);
  if (generation !== pageGeneration) return;
  if (team.id !== teamId) throw new Error('The response belongs to a different organization.');
  const address = transferId ? transferPath(team.id, transferId) : `/?organization=${encodeURIComponent(team.id)}`;
  history.replaceState(null, '', address + (returned ? '&checkout=return' : ''));
  app.replaceChildren(intro(team.name, `/${team.slug} · Organization ${team.id}`));
  app.append(action('← All organizations', dashboard));
  const billingRoot = element('section', '', 'billing-area'); app.append(billingRoot);
  disposeBilling = mountBilling(billingRoot, team.id, () => csrf, { returned, expired: redirectToSignIn }).dispose;
  const card = element('section', '', 'card'); card.append(element('h2', 'Members & access'));
  app.append(card);
  const canManage = (await api<{ allowed: boolean }>(`/v1/teams/${team.id}/permissions/check`, 'POST', { permission: 'iam.members.read' })).allowed;
  if (generation !== pageGeneration) return;
  if (!canManage) card.append(element('p', 'Your membership is active. Member management is available to Owners and Admins.'));
  else {
    let cursor: string | null | undefined;
    const more = action('Load more members', async () => load()); card.append(more);
    async function load() {
      const page = await api<Page<Member>>(`/v1/teams/${team.id}/members${cursor ? `?cursor=${encodeURIComponent(cursor)}` : ''}`);
      if (generation !== pageGeneration) return;
      for (const member of page.items) {
        const row = element('div', '', 'member'); row.append(element('strong', member.username), element('p', `Account ID: ${member.userId}`, 'muted'));
        const roles = element('div', '', 'row'); member.roles.forEach(role => roles.append(element('span', role, 'badge'))); row.append(roles);
        if (member.userId !== team.ownerUserId) {
          const editable = team.ownerUserId === user.id || member.roles.every(role => role === 'DEVELOPER');
          if (editable) {
            const controls = element('div', '', 'row'); const getRoles = roleInputs(controls, member.roles);
            if (team.ownerUserId !== user.id) controls.querySelectorAll<HTMLInputElement>('input').forEach((input, i) => { if (i !== 1) input.disabled = true; });
            controls.append(action('Save roles', async () => {
              await api(`/v1/teams/${team.id}/members/${member.id}/roles`, 'PUT', { roles: getRoles() });
              if (generation === pageGeneration) await organization(team.id, 'Member roles updated.');
            }), action('Remove', async () => {
              if (!confirm(`Remove ${member.username} from this organization?`)) return;
              await api(`/v1/teams/${team.id}/members/${member.id}`, 'DELETE');
              if (generation === pageGeneration) await organization(team.id, 'Member removed.');
            }, 'danger')); row.append(controls);
          }
        }
        card.insertBefore(row, more);
      }
      cursor = page.nextCursor; more.hidden = !cursor;
    }
    await load();
    if (generation !== pageGeneration) return;
    const add = element('form'); add.append(element('h3', 'Add an existing TeaQL account'));
    const id = field(add, 'Account ID', 'member-account-id'); id.pattern = '[0-9]+';
    add.append(element('p', 'The person must first sign in to TeaQL and give you their Account ID.', 'muted'));
    const controls = element('div', '', 'row'); const roles = roleInputs(controls); add.append(controls);
    if (team.ownerUserId !== user.id) controls.querySelectorAll<HTMLInputElement>('input').forEach((input, i) => { if (i !== 1) input.disabled = true; });
    formButton(add, 'Add member', async () => {
      await api(`/v1/teams/${team.id}/members`, 'POST', { userId: id.value, roles: roles() });
      if (generation === pageGeneration) await organization(team.id, 'Member added.');
    }); card.append(add);
  }
  if (generation !== pageGeneration) return;
  transferPanel(team, transferId, generation);
  await organizationAudit(team, generation);
}
function transferPanel(team: Team, transferId: string | undefined, generation: number) {
  const card = element('section', '', 'card'); card.append(element('h2', 'Ownership transfer'));
  card.append(element('p', 'The recipient must already be an active member and accept the transfer. The previous Owner becomes an Admin.'));
  const base = `/v1/teams/${team.id}/owner-transfers`;
  const form = element('form');
  const requestId = field(form, 'Transfer request ID', 'transfer-id');
  requestId.pattern = idPattern;
  requestId.value = transferId ?? '';
  const result = element('div');
  let reviewGeneration = 0;

  function clearReview() {
    reviewGeneration++;
    result.replaceChildren();
  }
  requestId.addEventListener('input', clearReview);

  if (team.ownerUserId === user.id) {
    const offer = element('form');
    const recipient = field(offer, 'Recipient account ID', 'transfer-recipient');
    recipient.pattern = idPattern;
    formButton(offer, 'Offer ownership', async () => {
      const transfer = await api<{ id: string }>(base, 'POST', { recipientUserId: recipient.value });
      if (generation !== pageGeneration) return;
      if (!isId.test(transfer.id)) throw new Error('The transfer response has an invalid request ID.');
      clearReview();
      requestId.value = transfer.id;
      message(`Transfer created. Send this link to the recipient: ${location.origin}${transferPath(team.id, transfer.id)}`);
    });
    card.append(offer);
  }

  formButton(form, 'View transfer', async () => {
    const requestedId = requestId.value;
    if (!isId.test(requestedId)) throw new Error('Enter a valid transfer request ID.');
    clearReview();
    const review = reviewGeneration;
    const isCurrentReview = () => generation === pageGeneration && review === reviewGeneration && requestId.value === requestedId;
    const path = `${base}/${requestedId}`;
    let transfer: { id: string; teamId: string; state: string; expired: boolean; expiresAt: string; recipientUserId: string };
    try {
      transfer = await api<typeof transfer>(path);
    } catch (error) {
      if (isCurrentReview()) throw error;
      return;
    }
    if (!isCurrentReview()) return;
    if (transfer.id !== requestedId || transfer.teamId !== team.id) throw new Error('The response belongs to a different transfer.');
    result.append(element('p', `Transfer ${transfer.id} · ${transfer.state}${transfer.expired ? ' · EXPIRED' : ''} · Expires ${transfer.expiresAt}`));
    if (transfer.state !== 'PENDING' || transfer.expired) return;
    const controls = element('div', '', 'row');
    let submitting = false;
    for (const verb of transfer.recipientUserId === user.id ? ['accept', 'decline'] : ['cancel']) {
      controls.append(action(`${verb[0].toUpperCase()}${verb.slice(1)} transfer`, async () => {
        if (!isCurrentReview() || submitting) return;
        if (verb === 'accept' && !confirm(`Accept ownership of this organization (transfer ${transfer.id})?`)) return;
        submitting = true;
        try {
          await api(`${path}/${verb}`, 'POST', {});
        } catch (error) {
          if (isCurrentReview()) throw error;
          return;
        } finally {
          submitting = false;
        }
        if (!isCurrentReview()) return;
        await organization(team.id, `Ownership transfer ${verb} completed.`);
      }));
    }
    result.append(controls);
  });
  card.append(form, result); app.append(card);
}
interface AuditEntry {
  id: string; action: string; createdAt: string | number; requestReference: string;
  actorId?: string; subjectId?: string; resourceKind?: string; resourceId?: string;
  before?: string; after?: string; outcome?: string; reason?: string; method?: string;
}
function auditViewer(card: HTMLElement, path: string) {
  const form = element('form'); const filter = field(form, 'Action code (optional)', `audit-filter-${path.includes('/me/') ? 'account' : 'team'}`, path.includes('/me/') ? 'LOGIN_SUCCEEDED' : 'MEMBER_ROLES_CHANGED');
  filter.required = false; filter.pattern = '[A-Z_]+';
  const rows = element('div');
  const generation = pageGeneration;
  type AuditQuery = { actionCode: string; cursor: string | null };
  let activeQuery: AuditQuery | undefined;
  const isCurrentQuery = (query: AuditQuery) => generation === pageGeneration && query === activeQuery;
  const more = element('button', 'Load older events');
  more.type = 'button';
  more.hidden = true;
  more.onclick = async () => {
    const query = activeQuery;
    if (!query?.cursor || more.disabled) return;
    more.disabled = true;
    try {
      await load(query, query.cursor);
    } catch (error) {
      if (isCurrentQuery(query)) message(String(error), true);
    } finally {
      if (isCurrentQuery(query)) more.disabled = false;
    }
  };
  async function load(query: AuditQuery, cursor: string | null) {
    const params = new URLSearchParams();
    if (cursor) params.set('cursor', cursor);
    if (query.actionCode) params.set('action', query.actionCode);
    let page: Page<AuditEntry>;
    try {
      page = await api<Page<AuditEntry>>(`${path}?${params}`);
    } catch (error) {
      if (isCurrentQuery(query)) throw error;
      return;
    }
    if (!isCurrentQuery(query)) return;
    if (!cursor && !page.items.length) rows.append(element('p', 'No events in this scope.'));
    for (const entry of page.items) {
      const row = element('div', '', 'member'); row.append(element('strong', entry.action),
        element('p', `${new Date(entry.createdAt).toLocaleString()} · Event ${entry.id}`, 'muted'));
      if (entry.actorId) row.append(element('p', `Actor ${entry.actorId} · ${entry.resourceKind} ${entry.resourceId}`, 'muted'));
      if (entry.before !== undefined) row.append(element('p', `${entry.before} → ${entry.after}`));
      if (entry.outcome) row.append(element('p', `${entry.outcome} · ${entry.method} · ${entry.reason}`));
      row.append(element('code', `Request ${entry.requestReference}`)); rows.append(row);
    }
    query.cursor = page.nextCursor;
    more.hidden = !query.cursor;
  }
  formButton(form, 'View audit events', async () => {
    const query = { actionCode: filter.value, cursor: null };
    activeQuery = query;
    more.hidden = true;
    more.disabled = false;
    rows.replaceChildren();
    await load(query, null);
  });
  card.append(form, rows, more);
}
async function organizationAudit(team: Team, generation = pageGeneration) {
  const allowed = await api<{ allowed: boolean }>(`/v1/teams/${team.id}/permissions/check`, 'POST', { permission: 'iam.audit.read' });
  if (!allowed.allowed || generation !== pageGeneration) return;
  const card = element('section', '', 'card'); card.append(element('h2', 'IAM audit log'),
    element('p', 'Organization changes, newest first. Visible to current Owners and Admins.'));
  auditViewer(card, `/v1/teams/${team.id}/audit-log`); app.append(card);
}
async function loginHistory() {
  beginPage();
  app.replaceChildren(intro('Login history', 'Authentication events linked to your account. Other members’ login records are private.'));
  app.append(action('← All organizations', dashboard));
  const card = element('section', '', 'card'); card.append(element('h2', 'Your login events'));
  auditViewer(card, '/v1/me/login-events'); app.append(card);
}
async function boot() {
  let session: { user: User; csrfToken: string; expiresAt: string };
  const response = await fetch('/auth/session', { credentials: 'same-origin' });
  if (response.status === 401) { await signIn(); return; }
  if (!response.ok) throw new Error('Unable to load your session. Please retry.');
  session = await response.json(); user = session.user; csrf = session.csrfToken;
  const account = element('span', `@${user.username} · Account ${user.id}`); account.title = `${user.email} · Session expires ${session.expiresAt}`;
  identity.append(account, action('Login history', loginHistory), action('Sign out', async () => { await api('/auth/logout', 'POST', {}); location.assign('/'); }));
  const teamId = queryId(new URLSearchParams(location.search), 'organization');
  if (teamId) await organization(teamId);
  else await dashboard();
}
void boot().catch(error => { message(String(error), true); app.append(action('Back to organizations', () => dashboard())); });
