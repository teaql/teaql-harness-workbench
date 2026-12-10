import { mountBilling } from './billing-panel.js';
interface User { id: string; username: string; email: string }
interface Team { id: string; name: string; slug: string; ownerUserId: string }
interface Member { id: string; userId: string; username: string; roles: string[] }
interface Page<T> { items: T[]; nextCursor: string | null }
const app = document.querySelector<HTMLElement>('#app')!;
const identity = document.querySelector<HTMLElement>('#identity')!;
const notice = document.querySelector<HTMLElement>('#notice')!;
let csrf = ''; let user: User; let activeTeam: Team | undefined;
let pageGeneration = 0; let disposeBilling: () => void = () => {};
function beginPage() {
  pageGeneration++; disposeBilling(); disposeBilling = () => {}; activeTeam = undefined;
  message(''); app.replaceChildren(element('p', 'Loading organization…')); return pageGeneration;
}
function element<K extends keyof HTMLElementTagNameMap>(tag: K, text = '', className = '') {
  const node = document.createElement(tag); node.textContent = text; node.className = className; return node;
}
function message(text: string, error = false) { notice.textContent = text; notice.className = error ? 'error' : ''; }
function action(label: string, callback: () => Promise<unknown>, className = '') {
  const button = element('button', label, className); button.type = 'button';
  button.onclick = async () => { button.disabled = true; try { await callback(); } catch (error) { message(String(error), true); } finally { button.disabled = false; } };
  return button;
}
async function api<T>(path: string, method = 'GET', body?: unknown): Promise<T> {
  const response = await fetch(path, { method, credentials: 'same-origin', headers: {
    ...(body === undefined ? {} : { 'Content-Type': 'application/json' }), ...(method === 'GET' ? {} : { 'X-CSRF-Token': csrf }),
  }, body: body === undefined ? undefined : JSON.stringify(body) });
  if (!response.ok) {
    const value = await response.json().catch(() => ({ error: 'REQUEST_FAILED' }));
    if (response.status === 401 && user) { csrf = ''; location.assign('/'); }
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
  form.onsubmit = async event => { event.preventDefault(); button.disabled = true;
    try { await callback(); } catch (error) { message(String(error), true); } finally { button.disabled = false; }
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
    const result = await api<{ authorizationUrl: string }>('/auth/github', 'POST', { ageConfirmed: true });
    location.assign(result.authorizationUrl);
  }, 'primary');
  button.disabled = !config.githubConfigured; card.append(button);
  if (!config.githubConfigured) card.append(element('p', 'Local setup: configure your GitHub OAuth App credentials in the IAM service environment to enable sign-in.', 'muted'));
  card.append(element('p', 'We request your GitHub identity and a verified email. Repository access is not requested.', 'muted'));
  app.replaceChildren(card);
  if (new URLSearchParams(location.search).has('login')) message('GitHub sign-in was cancelled. You can try again.');
}
async function dashboard() {
  beginPage(); history.replaceState(null, '', '/');
  app.replaceChildren(intro('Organizations', 'Each organization has its own owner, members, and permissions.'));
  const grid = element('div', '', 'grid'); const list = element('section', '', 'card'); list.append(element('h2', 'Your workspaces'));
  let cursor: string | null | undefined;
  const more = action('Load more organizations', async () => load());
  async function load() {
    const page = await api<Page<Team>>(`/v1/teams${cursor ? `?cursor=${encodeURIComponent(cursor)}` : ''}`);
    for (const team of page.items) {
      const row = element('div', '', 'org'); row.append(action(team.name, () => organization(team)), element('p', `/${team.slug}`, 'muted'));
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
    message('Organization created. You are its owner.'); await organization(team);
  });
  card.append(form, element('p', 'You can own more than one organization.', 'muted')); grid.append(list, card); app.append(grid); await load();
}
function roleInputs(container: HTMLElement, selected: string[] = ['DEVELOPER']) {
  const checks = ['ADMIN', 'DEVELOPER', 'FINANCE'].map(role => {
    const label = element('label'); const input = element('input'); input.type = 'checkbox'; input.checked = selected.includes(role);
    label.append(input, document.createTextNode(role)); container.append(label); return { role, input };
  });
  return () => checks.filter(item => item.input.checked).map(item => item.role);
}
async function organization(team: Team) {
  const generation = beginPage();
  app.append(action('← All organizations', dashboard));
  const params = new URLSearchParams(location.search);
  const returned = params.get('organization') === team.id && params.get('checkout') === 'return';
  team = await api<Team>(`/v1/teams/${encodeURIComponent(team.id)}`);
  if (generation !== pageGeneration) return;
  activeTeam = team;
  history.replaceState(null, '', `/?organization=${encodeURIComponent(team.id)}${returned ? '&checkout=return' : ''}`);
  app.replaceChildren(intro(team.name, `/${team.slug} · Organization ${team.id}`));
  app.append(action('← All organizations', dashboard));
  const billingRoot = element('section', '', 'billing-area'); app.append(billingRoot);
  disposeBilling = mountBilling(billingRoot, team.id, () => csrf, { returned }).dispose;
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
      for (const member of page.items) {
        const row = element('div', '', 'member'); row.append(element('strong', member.username), element('p', `Account ID: ${member.userId}`, 'muted'));
        const roles = element('div', '', 'row'); member.roles.forEach(role => roles.append(element('span', role, 'badge'))); row.append(roles);
        if (member.userId !== team.ownerUserId) {
          const editable = team.ownerUserId === user.id || member.roles.every(role => role === 'DEVELOPER');
          if (editable) {
            const controls = element('div', '', 'row'); const getRoles = roleInputs(controls, member.roles);
            if (team.ownerUserId !== user.id) controls.querySelectorAll<HTMLInputElement>('input').forEach((input, i) => { if (i !== 1) input.disabled = true; });
            controls.append(action('Save roles', async () => {
              await api(`/v1/teams/${team.id}/members/${member.id}/roles`, 'PUT', { roles: getRoles() }); message('Member roles updated.'); await organization(team);
            }), action('Remove', async () => {
              if (!confirm(`Remove ${member.username} from this organization?`)) return;
              await api(`/v1/teams/${team.id}/members/${member.id}`, 'DELETE'); message('Member removed.'); await organization(team);
            }, 'danger')); row.append(controls);
          }
        }
        card.insertBefore(row, more);
      }
      cursor = page.nextCursor; more.hidden = !cursor;
    }
    await load();
    const add = element('form'); add.append(element('h3', 'Add an existing TeaQL account'));
    const id = field(add, 'Account ID', 'member-account-id'); id.pattern = '[0-9]+';
    add.append(element('p', 'The person must first sign in to TeaQL and give you their Account ID.', 'muted'));
    const controls = element('div', '', 'row'); const roles = roleInputs(controls); add.append(controls);
    if (team.ownerUserId !== user.id) controls.querySelectorAll<HTMLInputElement>('input').forEach((input, i) => { if (i !== 1) input.disabled = true; });
    formButton(add, 'Add member', async () => {
      await api(`/v1/teams/${team.id}/members`, 'POST', { userId: id.value, roles: roles() }); message('Member added.'); await organization(team);
    }); card.append(add);
  }
  if (generation !== pageGeneration) return;
  transferPanel(team);
  await organizationAudit(team, generation);
}
function transferPanel(team: Team) {
  const card = element('section', '', 'card'); card.append(element('h2', 'Ownership transfer'));
  card.append(element('p', 'The recipient must already be an active member and accept the transfer. The previous Owner becomes an Admin.'));
  const base = `/v1/teams/${team.id}/owner-transfers`;
  if (team.ownerUserId === user.id) {
    const form = element('form'); const recipient = field(form, 'Recipient account ID', 'transfer-recipient'); recipient.pattern = '[0-9]+';
    formButton(form, 'Offer ownership', async () => {
      const transfer = await api<{ id: string }>(base, 'POST', { recipientUserId: recipient.value });
      requestId.value = transfer.id;
      message(`Transfer created. Send this link to the recipient: ${location.origin}/?organization=${encodeURIComponent(team.id)}&transfer=${encodeURIComponent(transfer.id)}`);
    }); card.append(form);
  }
  const form = element('form'); const requestId = field(form, 'Transfer request ID', 'transfer-id'); requestId.pattern = '[0-9]+';
  requestId.value = new URLSearchParams(location.search).get('transfer') ?? '';
  const result = element('div');
  formButton(form, 'View transfer', async () => {
    const transfer = await api<{ state: string; expired: boolean; expiresAt: string; recipientUserId: string }>(`${base}/${encodeURIComponent(requestId.value)}`);
    result.replaceChildren(element('p', `${transfer.state}${transfer.expired ? ' · EXPIRED' : ''} · Expires ${transfer.expiresAt}`));
    if (transfer.state !== 'PENDING' || transfer.expired) return;
    const controls = element('div', '', 'row');
    for (const verb of transfer.recipientUserId === user.id ? ['accept', 'decline'] : ['cancel']) {
      controls.append(action(`${verb[0].toUpperCase()}${verb.slice(1)} transfer`, async () => {
        if (verb === 'accept' && !confirm('Accept ownership of this organization?')) return;
        await api(`${base}/${encodeURIComponent(requestId.value)}/${verb}`, 'POST', {});
        message(`Ownership transfer ${verb} completed.`); await organization(team);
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
  const rows = element('div'); let cursor: string | null | undefined;
  const more = action('Load older events', load); more.hidden = true;
  async function load() {
    const params = new URLSearchParams();
    if (cursor) params.set('cursor', cursor);
    if (filter.value) params.set('action', filter.value);
    const page = await api<Page<AuditEntry>>(`${path}?${params}`);
    if (!cursor && !page.items.length) rows.append(element('p', 'No events in this scope.'));
    for (const entry of page.items) {
      const row = element('div', '', 'member'); row.append(element('strong', entry.action),
        element('p', `${new Date(entry.createdAt).toLocaleString()} · Event ${entry.id}`, 'muted'));
      if (entry.actorId) row.append(element('p', `Actor ${entry.actorId} · ${entry.resourceKind} ${entry.resourceId}`, 'muted'));
      if (entry.before !== undefined) row.append(element('p', `${entry.before} → ${entry.after}`));
      if (entry.outcome) row.append(element('p', `${entry.outcome} · ${entry.method} · ${entry.reason}`));
      row.append(element('code', `Request ${entry.requestReference}`)); rows.append(row);
    }
    cursor = page.nextCursor; more.hidden = !cursor;
  }
  formButton(form, 'View audit events', async () => { cursor = undefined; rows.replaceChildren(); await load(); });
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
  const teamId = new URLSearchParams(location.search).get('organization');
  if (teamId && /^[0-9]+$/.test(teamId)) await organization(await api<Team>(`/v1/teams/${teamId}`));
  else await dashboard();
}
void boot().catch(error => { message(String(error), true); app.append(action('Back to organizations', () => dashboard())); });
