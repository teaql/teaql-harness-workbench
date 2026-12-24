import { mountBilling } from './billing-panel.js';
import { captureInvitation, invitationManager, invitationPath, onInvitationPage, reviewInvitation } from './invitations.js';
import { brand, element, icon, initials, landscape, link } from './workspace-ui.js';
import type { Icon } from './workspace-ui.js';
import { createBillingApi } from './billing-api.js';
import { BillingHttpError, type BillingApi, type Entitlement, type Permissions, type Subscription } from './billing-controller.js';
interface User { id: string; username: string; email: string }
interface Team { id: string; name: string; slug: string; ownerUserId: string; roles?: string[] }
interface Workspace extends Team { permissions: string[]; viewerUserId: string }
interface Member { id: string; userId: string; username: string; roles: string[] }
interface Page<T> { items: T[]; nextCursor: string | null }
const app = document.querySelector<HTMLElement>('#app')!;
const identity = document.querySelector<HTMLElement>('#identity')!;
const notice = document.querySelector<HTMLElement>('#notice')!;
let csrf = ''; let user: User;
let pageGeneration = 0; let disposeBilling: () => void = () => {};
// This single in-memory snapshot controls navigation only. APIs authorize each operation.
let workspace: Workspace | undefined;
let checkedAt = 0;
let refreshing: number | undefined;
let page = new AbortController();
const freshness = 60_000;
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
  csrf = ''; workspace = undefined;
  location.assign(onInvitationPage() ? invitationPath : currentTransferPath() ?? '/');
}
function loading(label: string) {
  const status = element('p', label, 'loading-panel');
  status.setAttribute('role', 'status');
  return status;
}
function beginPage(teamId?: string) {
  if (workspace?.id !== teamId) workspace = undefined;
  pageGeneration++; page.abort(); page = new AbortController();
  disposeBilling(); disposeBilling = () => {};
  message(''); app.replaceChildren();
  return pageGeneration;
}
function message(text: string, error = false) { notice.textContent = text; notice.className = error ? 'error' : ''; }
function action(label: string, callback: () => Promise<unknown>, className = '') {
  const button = element('button', label, className); button.type = 'button';
  button.onclick = async () => {
    const generation = pageGeneration;
    button.disabled = true;
    try { await callback(); }
    catch (error) { if (generation === pageGeneration) message(inlineError(error), true); }
    finally { button.disabled = false; }
  };
  return button;
}
async function api<T>(path: string, method = 'GET', body?: unknown): Promise<T> {
  const generation = pageGeneration;
  const response = await fetch(path, { method, signal: method === 'GET' ? page.signal : undefined, credentials: 'same-origin', headers: {
    ...(body === undefined ? {} : { 'Content-Type': 'application/json' }), ...(method === 'GET' ? {} : { 'X-CSRF-Token': csrf }),
  }, body: body === undefined ? undefined : JSON.stringify(body) });
  if (!response.ok) {
    const value = await response.json().catch(() => ({ error: 'REQUEST_FAILED' }));
    if (response.status === 401 && user && generation === pageGeneration) redirectToSignIn();
    if (response.status === 403 && workspace && path !== '/v1/teams/' + workspace.id) void refreshAccess(generation);
    throw new Error(String(value.error).replaceAll('_', ' '));
  }
  if (method !== 'GET' && workspace && path.startsWith('/v1/teams/' + workspace.id + '/')) {
    checkedAt = 0;
    if (generation !== pageGeneration) void refreshAccess(pageGeneration);
  }
  return response.status === 204 ? undefined as T : response.json();
}
function field(form: HTMLElement, title: string, name: string, placeholder = '') {
  const input = element('input'); input.name = name; input.id = name; input.required = true; input.placeholder = placeholder; input.maxLength = 80;
  const label = element('label', title); label.htmlFor = input.id; form.append(label, input); return input;
}
function formButton(form: HTMLFormElement, label: string, callback: () => Promise<unknown>) {
  const button = element('button', label, 'primary');
  button.type = 'submit';
  const errorNote = element('p', '', 'field-error');
  errorNote.setAttribute('role', 'alert');
  form.append(button, errorNote);
  form.onsubmit = async event => {
    event.preventDefault();
    errorNote.textContent = '';
    const generation = pageGeneration;
    button.disabled = true;
    try { await callback(); }
    catch (error) { if (generation === pageGeneration) errorNote.textContent = inlineError(error); }
    finally { button.disabled = false; }
  };
}
const docs = 'https://teaql.io/docs/core/getting-started';
const privacy = 'https://teaql.io/docs/compliance/privacy-notice';
const support = 'mailto:hello@teaql.io';
const sidebar = document.querySelector<HTMLElement>('#sidebar');
const breadcrumb = document.querySelector<HTMLElement>('#breadcrumb');
const sections = {
  overview: 'Overview', developer: 'Developer console', billing: 'Billing',
  members: 'Members', audit: 'Audit log', ownership: 'Ownership',
};
type Section = keyof typeof sections;
function readable(code: string) {
  return code.charAt(0) + code.slice(1).toLowerCase().replaceAll('_', ' ');
}
function organizationPath(team: Team, section: Section) {
  return '/?organization=' + team.id + (section === 'overview' ? '' : '&view=' + section);
}
function navigate(path: string) {
  history.pushState(null, '', path);
  return route();
}
function navButton(label: string, symbol: Icon, path: string) {
  const button = element('button', label, 'nav-item');
  button.type = 'button';
  button.onclick = () => { void navigate(path); };
  button.prepend(icon(symbol));
  return button;
}
function inlineError(error: unknown) {
  const detail = String(error).replace(/^Error: /, '');
  const friendly: Record<string,string> = {
    'MEMBER EXISTS': 'This account is already a member.',
    'MEMBER SUSPENDED': 'This membership is suspended. It must be restored separately.',
    'INVALID INVITATION EMAIL': 'Enter one valid email address.',
    'INVITATION PENDING': 'An invitation is already pending. To change the role, revoke it and invite again.',
    'INVITATION UNAVAILABLE': 'This invitation has expired, was replaced or is no longer available. Ask for a new invitation.',
    'INVITATION DELIVERY FAILED': 'Email delivery could not be confirmed. Resend the pending invitation to issue a new link.',
    'INVITATION MAIL NOT CONFIGURED': 'Invitation email is unavailable. Contact your Workbench operator.',
    'TEAM SLUG EXISTS': 'This URL slug is already taken. Try another one.',
    'PERMISSION DENIED': 'You need permission to view this organization. Contact its owner.',
    'NO TEAM ACCESS': 'You no longer have access to this organization.',
    'TRANSFER ALREADY PENDING': 'An ownership transfer is already waiting for a response.',
    'TRANSFER NOT FOUND': 'Check the transfer ID and organization.',
    'INVALID TEAM': 'Check the organization name and URL slug.',
  };
  return friendly[detail] ?? detail;
}

async function signIn() {
  const config = await api<{ githubConfigured: boolean }>('/auth/config');
  document.title = 'Sign in · TeaQL Workbench';
  document.body.classList.add('signed-out');
  const wrapper = element('div', '', 'login-layout');
  const panel = element('section', '', 'login-panel');
  const card = element('div', '', 'login-content');
  const label = element('label', '', 'age');
  const age = element('input');
  age.type = 'checkbox';
  label.append(age, document.createTextNode('I confirm that I am at least 18 years old.'));
  const error = element('p', '', 'field-error');
  error.id = 'sign-in-error';
  error.setAttribute('role', 'alert');
  age.setAttribute('aria-describedby', error.id);
  age.onchange = () => { error.textContent = ''; };
  const button = action('Continue with GitHub', async () => {
    if (!age.checked) {
      error.textContent = 'Confirm your age to continue.';
      age.focus();
      return;
    }
    try {
      const returnTo = onInvitationPage() ? invitationPath : currentTransferPath();
      const result = await api<{ authorizationUrl: string }>('/auth/github', 'POST',
        returnTo ? { ageConfirmed: true, returnTo } : { ageConfirmed: true });
      location.assign(result.authorizationUrl);
    } catch {
      error.textContent = 'GitHub sign-in failed. Please try again or contact support.';
    }
  }, 'github');
  button.append(icon('arrow'));
  button.disabled = !config.githubConfigured;
  if (!config.githubConfigured) error.textContent = 'GitHub sign-in is unavailable. Please contact support.';
  else if (new URLSearchParams(location.search).has('login')) error.textContent = 'GitHub sign-in was cancelled. You can try again.';
  const permissions = element('p', 'TeaQL requests your GitHub identity and verified email. Repository access isn’t requested.', 'login-permissions');
  permissions.prepend(icon('shield'));
  card.append(element('h1', onInvitationPage() ? 'Review your invitation' : 'Sign in to Workbench'),
    element('p', onInvitationPage() ? 'Use the GitHub account with the invited address verified. You decide whether to join after signing in.'
      : 'Manage your organizations, developer access and billing.'), label, error, button, permissions);
  const legal = element('footer');
  legal.append(link('Privacy & data', privacy), link('Request service terms', support + '?subject=TeaQL%20service%20terms'), link('Get help', support));
  panel.append(brand(), card, legal);
  const art = element('div', '', 'login-art');
  if (document.defaultView?.CanvasRenderingContext2D) art.append(landscape(true));
  wrapper.append(panel, art);
  app.replaceChildren(wrapper);
}

function shell(title: string, team?: Team) {
  document.title = title + (team ? ' · ' + team.name : '') + ' · TeaQL Workbench';
  if (!sidebar || !breadcrumb) return;
  document.body.classList.remove('menu-open');
  if (team && sidebar.dataset.team === team.id && sidebar.dataset.name === team.name) {
    breadcrumb.querySelector('.mobile-menu')?.setAttribute('aria-expanded', 'false');
    breadcrumb.querySelector('strong')!.textContent = title;
    return sidebar.querySelector('nav')!;
  }
  sidebar.dataset.team = team?.id ?? '';
  sidebar.dataset.name = team?.name ?? '';
  const menu = element('button', '', 'mobile-menu');
  menu.setAttribute('aria-label', 'Toggle navigation');
  menu.setAttribute('aria-controls', 'sidebar');
  menu.setAttribute('aria-expanded', 'false');
  menu.append(icon('menu'));
  menu.onclick = () => menu.setAttribute('aria-expanded', String(document.body.classList.toggle('menu-open')));
  const parent = team ? link(team.name, '/') : element('span', 'Account');
  breadcrumb.replaceChildren(menu, parent, icon('right'), element('strong', title));
  sidebar.hidden = false;
  const navigation = element('nav');
  navigation.setAttribute('aria-label', 'Workspace');
  const resources = element('nav', '', 'resources');
  resources.setAttribute('aria-label', 'Resources');
  const guide = link('Documentation', docs, 'book');
  guide.append(icon('arrowUp'));
  resources.append(guide, link('Contact support', support, 'help'));
  const demo = document.querySelector('.demo-toolbar');
  sidebar.replaceChildren(brand(), navigation, resources);
  if (demo) {
    sidebar.append(demo);
    const control = demo.querySelector<HTMLAnchorElement>('a[href^="/demo/control"]');
    if (control) {
      control.hidden = !team;
      if (team) control.href = '/demo/control?organization=' + team.id;
    }
  }
  if (team) {
    const switcher = action('', () => navigate('/'), 'switcher');
    switcher.setAttribute('aria-label', 'Switch organization');
    switcher.append(initials(team.name,'org-avatar'), element('strong', team.name), icon('chevrons'));
    navigation.append(switcher);
  } else {
    navigation.append(element('p', 'Account', 'caption'), navButton('Organizations', 'org', '/'),
      navButton('Login history', 'audit', '/?view=history'));
    navigation.querySelectorAll('button').forEach(button => {
      if (button.textContent === title) button.setAttribute('aria-current', 'page');
    });
  }
  return navigation;
}

function roleBadges(roles: string[]) {
  const badges = element('div', '', 'badges');
  for (const role of roles) {
    const badge = element('span', readable(role), 'badge');
    badge.dataset.role = role;
    badges.append(badge);
  }
  return badges;
}

function intro(title: string, description: string) {
  const section = element('section', '', 'intro');
  section.append(element('h1', title), element('p', description));
  return section;
}

async function dashboard() {
  const generation = beginPage();
  shell('Organizations');
  app.replaceChildren(intro('Organizations', 'Choose a workspace or create one for a new project.'));
  const grid = element('div', '', 'grid');
  const list = element('section', '', 'card');
  list.append(element('h2', 'Your workspaces'));
  let cursor: string | null | undefined;
  const more = action('Load more organizations', async () => load());
  async function load() {
    const page = await api<Page<Team>>(`/v1/teams${cursor ? `?cursor=${encodeURIComponent(cursor)}` : ''}`);
    if (generation !== pageGeneration) return;
    for (const team of page.items) {
      const row = element('div', '', 'org');
      const label = element('div', '', 'label-stack');
      const roles = team.roles ?? (team.ownerUserId === user.id ? ['OWNER'] : []);
      const disabled = team.roles?.length === 0;
      const open = action(team.name, () => navigate(organizationPath(team, 'overview')), 'org-name');
      open.disabled = disabled;
      label.append(open, element('small', disabled ? 'No role assigned. Contact the owner.' : '/' + team.slug));
      row.append(initials(team.name, 'org-avatar'), label, roleBadges(roles));
      if (!disabled) row.append(icon('right'));
      list.insertBefore(row, more);
    }
    if (!cursor && !page.items.length) list.insertBefore(element('p', 'No organizations yet. Create your first workspace.'), more);
    cursor = page.nextCursor; more.hidden = !cursor;
  }
  list.append(more);
  const card = element('section', '', 'card'); card.append(element('h2', 'Create an organization'));
  const form = element('form'); const name = field(form, 'Organization name', 'organization-name', 'Acme Studio');
  const slug = field(form, 'URL slug', 'organization-slug', 'acme-studio'); slug.pattern = '[a-z0-9]+(-[a-z0-9]+)*';
  let manualSlug = false;
  slug.oninput = () => { manualSlug = !!slug.value; };
  name.oninput = () => {
    if (!manualSlug) slug.value = name.value.normalize('NFKD').toLowerCase()
      .replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').slice(0, 80).replace(/^-|-$/g, '');
  };
  form.append(element('small', 'Use lowercase letters, numbers and hyphens.'));
  formButton(form, 'Create organization', async () => {
    const team = await api<Team>('/v1/teams', 'POST', { name: name.value, slug: slug.value });
    if (generation !== pageGeneration) return;
    await navigate(organizationPath(team, 'overview'));
    if (queryId(new URLSearchParams(location.search), 'organization') === team.id) message('Organization created. You are its owner.');
  });
  card.append(form);
  grid.append(list, card);
  app.append(grid);
  try { await load(); }
  catch (error) { if (generation === pageGeneration) message(String(error), true); }
}
function roleInputs(container: HTMLElement, selected: string[] = ['DEVELOPER']) {
  const checks = ['ADMIN', 'DEVELOPER', 'FINANCE'].map(role => {
    const label = element('label'); const input = element('input'); input.type = 'checkbox'; input.checked = selected.includes(role);
    label.append(input, document.createTextNode(readable(role))); container.append(label); return { role, input };
  });
  return () => {
    const roles = checks.filter(item => item.input.checked).map(item => item.role);
    if (!roles.length) throw new Error('Choose at least one role so this member can open the organization.');
    return roles;
  };
}
async function readWorkspace(teamId: string) {
  const result = await api<Workspace>('/v1/teams/' + teamId);
  if (result.id !== teamId || result.viewerUserId !== user.id || !Array.isArray(result.permissions)) {
    throw new Error('Unable to verify workspace access. Reload to refresh your session.');
  }
  return result;
}

function workspaceError(error: unknown) {
  workspace = undefined;
  beginPage();
  shell('Organizations');
  app.append(action('← All organizations', () => navigate('/')));
  message(inlineError(error), true);
}

async function refreshAccess(generation: number) {
  const previous = workspace;
  if (!previous || generation !== pageGeneration || refreshing === generation) return;
  refreshing = generation;
  checkedAt = 0;
  try {
    const result = await readWorkspace(previous.id);
    if (generation !== pageGeneration) return;
    checkedAt = Date.now();
    workspace = result;
    if (JSON.stringify(previous) !== JSON.stringify(result)) await route();
  } catch (error) {
    if (generation === pageGeneration) workspaceError(error);
  } finally {
    if (refreshing === generation) refreshing = undefined;
  }
}

async function organization(teamId: string, successMessage?: string) {
  const generation = beginPage(teamId);
  try {
    if (!workspace || successMessage) {
      if (!workspace) shell('Organizations');
      app.append(loading('Loading organization…'));
      const result = await readWorkspace(teamId);
      if (generation !== pageGeneration) return;
      workspace = result;
      checkedAt = Date.now();
    }
    if (Date.now() - checkedAt >= freshness) void refreshAccess(generation);
    renderSection(workspace, generation);
    if (successMessage) message(successMessage);
  } catch (error) {
    if (generation === pageGeneration) workspaceError(error);
  }
}

function summary(label: string, symbol: Icon, target: string) {
  const tile = link('', target);
  tile.className = 'metric';
  const heading = element('div');
  const caption = element('span', label);
  heading.append(icon(symbol), caption, icon('right'));
  const value = element('strong', '…');
  const hint = element('small');
  tile.append(heading, value, hint);
  return { tile, value, hint, caption };
}

let heroArt: HTMLCanvasElement | undefined;
function overview(team: Team, access: Permissions, billing: BillingApi, generation: number) {
  const panel = element('section', '', 'overview');
  const hero = element('div', '', 'hero');
  const title = element('div', '', 'hero-copy');
  const meta = element('div', '', 'hero-meta');
  meta.append(element('span', '/' + team.slug), roleBadges(team.roles ?? (team.ownerUserId === user.id ? ['OWNER'] : [])));
  title.append(element('p', 'Organization', 'caption'), element('h1', team.name), meta);
  if (document.defaultView?.CanvasRenderingContext2D) {
    if (heroArt) hero.append(heroArt);
    else document.defaultView.requestAnimationFrame(() => {
      if (generation === pageGeneration) hero.prepend(heroArt ??= landscape());
    });
  }
  hero.append(title);
  const metrics = element('div', '', 'metrics');
  const plan = summary('Current plan', 'stack', organizationPath(team, 'billing'));
  const usage = summary('Developer usage', 'usage', organizationPath(team, 'developer'));
  const members = summary('Members', 'members', organizationPath(team, 'members'));
  metrics.append(plan.tile, usage.tile, members.tile);
  const details = element('div', '', 'overview-grid');
  panel.append(hero, metrics, details);
  plan.tile.hidden = !access.readBilling && !access.developer;
  usage.tile.hidden = !access.developer;
  if (!access.readBilling) plan.tile.href = organizationPath(team, 'developer');
  function showPlan(value: Subscription | Entitlement) {
    const current = 'currentPlan' in value ? value.currentPlan : value.plan;
    plan.value.textContent = readable(current);
    if ('checkout' in value && (value.checkout?.state === 'READY' || value.checkout?.state === 'PENDING')) {
      plan.hint.textContent = 'Review open checkout';
    } else if (current !== 'FREE' && value.validUntil) {
      plan.hint.textContent = 'Paid through ' + dateLabel(value.validUntil);
    } else {
      plan.hint.textContent = access.readBilling ? 'Manage subscription' : 'View developer access';
    }
  }
  function unavailable(error: unknown, ...tiles: ReturnType<typeof summary>[]) {
    if (generation !== pageGeneration) return;
    if (error instanceof BillingHttpError && error.status === 401) { redirectToSignIn(); return; }
    for (const tile of tiles) {
      tile.value.textContent = 'Unavailable';
      tile.hint.textContent = 'Retry loading access';
      tile.tile.href = organizationPath(team, 'overview');
    }
  }
  // Each tile settles independently. A slow usage read cannot hold up the plan.
  if (access.readBilling) void billing.subscription(team.id, page.signal).then(showPlan, error => unavailable(error, plan));
  if (access.developer) void billing.entitlement(team.id, page.signal).then(value => {
    if (!access.readBilling) showPlan(value);
    const quota = value.allowance;
    if (quota !== 'not-configured') {
      usage.value.textContent = quota.remainingUnits.toLocaleString('en-US') + ' units left';
      usage.hint.textContent = 'Resets ' + dateLabel(quota.resetsAt);
    } else {
      usage.caption.textContent = 'Developer access';
      usage.value.textContent = 'Enabled';
      usage.hint.textContent = 'Open developer console';
    }
  }, error => access.readBilling ? unavailable(error, usage) : unavailable(error, usage, plan));
  return { panel, details, members };
}

function dateLabel(value: string | number, time = false) {
  const date = new Date(value);
  if (!Number.isFinite(date.getTime())) return 'Date unavailable';
  return new Intl.DateTimeFormat('en', { dateStyle: 'medium', timeStyle: time ? 'short' : undefined, timeZone: 'UTC' }).format(date)
    + (time ? ' UTC' : '');
}

function renderSection(team: Workspace, generation: number) {
  const params = new URLSearchParams(location.search);
  const returned = params.get('checkout') === 'return';
  const transferId = queryId(params, 'transfer');
  const requested = params.get('view') ?? '';
  const section: Section = transferId ? 'ownership' : returned ? 'billing'
    : Object.hasOwn(sections, requested) ? requested as Section : 'overview';
  const navigation = shell(sections[section], team);
  const has = (code: string) => team.permissions.includes(code);
  const access = {
    readBilling: has('billing.transactions.read'), manageBilling: has('billing.subscription.manage'),
    developer: has('developer.requests.execute'),
  };
  const visible: Record<Section, boolean> = {
    overview: true, billing: access.readBilling, developer: access.developer,
    members: has('iam.members.read'), audit: has('iam.audit.read'),
    ownership: (team.ownerUserId === user.id && has('iam.owner.transfer')) || !!transferId,
  };
  if (navigation) {
    const menu = navigation.querySelector<HTMLElement>('.view-links') ?? element('div', '', 'view-links');
    const links = (Object.keys(sections) as Section[]).filter(name => visible[name]);
    const key = links.join(',') + ':' + (transferId ?? '');
    if (menu.dataset.menu !== key) {
      menu.dataset.menu = key;
      menu.replaceChildren(...links.map(name => {
        const path = name === 'ownership' && transferId ? transferPath(team.id, transferId) : organizationPath(team, name);
        const button = navButton(sections[name], name === 'ownership' ? 'shield' : name, path);
        button.dataset.section = name;
        return button;
      }));
      if (!menu.parentNode) navigation.append(menu);
    }
    for (const button of menu.querySelectorAll('button')) {
      if (button.dataset.section === section) button.setAttribute('aria-current', 'page');
      else button.removeAttribute('aria-current');
    }
  }
  app.replaceChildren();
  if (!visible[section]) {
    app.append(element('p', 'This section is unavailable for your current role.', 'card'));
    return;
  }
  const billing = createBillingApi(() => csrf, fetch, () => void refreshAccess(generation));
  if (section === 'billing' || section === 'developer') {
    const root = element('section', '', 'billing-area');
    root.dataset.view = section;
    app.append(root);
    disposeBilling = mountBilling(root, team.id, () => csrf, {
      api: billing, scope: {organizationId: team.id, view: section, permissions: access},
      returned, expired: redirectToSignIn,
    }).dispose;
    return;
  }
  if (section === 'members' || section === 'ownership') {
    const pending = loading(section === 'members' ? 'Loading members…' : 'Loading ownership…');
    const members = memberPanel(team, section, transferId, generation);
    app.querySelector('section')?.append(pending);
    void members.catch(error => {
      if (generation === pageGeneration) message(inlineError(error), true);
    }).finally(() => pending.remove());
    return;
  }

  const home = section === 'overview' ? overview(team, access, billing, generation) : undefined;
  if (home) {
    app.append(home.panel);
    home.members.tile.hidden = !visible.members;
  }
  const people = element('section', '', 'card people');
  if (home && visible.members) {
    const heading = element('div', '', 'row between');
    heading.append(element('h2', 'Members'), link('Manage', organizationPath(team, 'members'), 'right'));
    people.append(heading, loading('Loading members…'));
    home.details.append(people);
  }
  const names = new Map<string, string>();
  const namesReady = visible.members ? api<Page<Member>>('/v1/teams/' + team.id + '/members').then(page => {
    if (generation !== pageGeneration) return;
    for (const member of page.items) names.set(member.userId, member.username);
    if (!home) return;
    people.querySelector('.loading-panel')?.remove();
    home.members.value.textContent = String(page.items.length) + (page.nextCursor ? '+' : '');
    home.members.hint.textContent = 'Manage access';
    for (const member of page.items.slice(0, 5)) people.append(memberInfo(member));
  }).catch(() => {
    if (!home || generation !== pageGeneration) return;
    home.members.value.textContent = 'Unavailable';
    people.querySelector('.loading-panel')?.replaceWith(element('p', 'Unable to load members.'));
  }) : Promise.resolve();
  if (visible.audit) {
    const audit = element('section', '', 'card activity');
    const heading = element('div', '', 'row between');
    heading.append(element(home ? 'h2' : 'h1', home ? 'Recent activity' : 'Audit log'));
    if (home) {
      heading.append(link('View all', organizationPath(team, 'audit'), 'right'));
      home.details.prepend(audit);
    } else app.append(audit);
    audit.append(heading);
    auditViewer(audit, '/v1/teams/' + team.id + '/audit-log', names, !!home, namesReady);
  }
  if (home && !visible.members && !visible.audit) {
    const guide = element('section', '', 'card');
    guide.append(element('h2', 'Workspace access'), roleBadges(team.roles ?? []),
      element('p', 'Your organization owner can update your roles and access.'),
      link('TeaQL documentation', docs, 'book'));
    home.details.append(guide);
  }
}

function memberInfo(member: Member) {
  const info = element('div', '', 'person');
  const name = element('div', '', 'label-stack');
  name.append(element('strong', member.username), element('small', 'Account ' + member.userId));
  info.append(initials(member.username), name, roleBadges(member.roles));
  return info;
}

async function memberPanel(team: Workspace, section: 'ownership' | 'members', transferId: string | undefined, generation: number) {
  const card = element('section', '', 'card members');
  const canEdit = team.permissions.includes('iam.members.manage') && team.permissions.includes('iam.roles.assign');
  const recipient = element('select');
  recipient.id = 'transfer-recipient';
  recipient.required = true;
  const placeholder = element('option', 'Select an active member');
  placeholder.value = '';
  recipient.append(placeholder);
  const loadChoices = element('button', 'Load more members');
  loadChoices.type = 'button';
  loadChoices.hidden = true;
  if (section === 'ownership') {
    transferPanel(team, transferId, generation, recipient, loadChoices);
    if (team.ownerUserId !== user.id || !team.permissions.includes('iam.members.read') || !team.permissions.includes('iam.owner.transfer')) return;
  } else {
    const heading = element('div', '', 'row members-heading');
    heading.append(element('h1', 'Members'));
    card.append(heading);
    if (canEdit) invitationManager(card, heading, team.id, team.ownerUserId === user.id,
      { api, current: () => generation === pageGeneration, error: inlineError });
    card.append(element('h2', 'Active members', 'active-members'));
    app.append(card);
  }
  let cursor: string | null | undefined;
  const more = action('Load more members', async () => load());
  loadChoices.onclick = () => more.click();
  more.hidden = true;
  card.append(more);
  let loading = false;
  async function load() {
    if (loading) return;
    loading = true;
    try { await loadPage(); }
    finally { loading = false; }
  }
  async function loadPage() {
    const page = await api<Page<Member>>(`/v1/teams/${team.id}/members${cursor ? `?cursor=${encodeURIComponent(cursor)}` : ''}`);
    if (generation !== pageGeneration) return;
    for (const member of page.items) {
      if (section === 'ownership') {
        if (member.userId !== team.ownerUserId) {
          const option = element('option', member.username + ' · Account ' + member.userId);
          option.value = member.userId;
          recipient.append(option);
        }
        continue;
      }
      const row = element('div', '', 'member');
      row.append(memberInfo(member));
      const editable = team.ownerUserId === user.id || member.roles.every(role => role === 'DEVELOPER');
      if (canEdit && member.userId !== team.ownerUserId && editable) {
        const controls = element('div', '', 'row'); const getRoles = roleInputs(controls, member.roles);
        if (team.ownerUserId !== user.id) controls.querySelectorAll<HTMLInputElement>('input').forEach((input, i) => { if (i !== 1) input.disabled = true; });
        const note = element('small', '', 'field-error');
        note.setAttribute('role', 'alert');
        controls.append(action('Save roles', async () => {
          if (!controls.querySelector('input:checked')) {
            note.textContent = 'Choose at least one role, or remove this member.';
            return;
          }
          await api(`/v1/teams/${team.id}/members/${member.id}/roles`, 'PUT', { roles: getRoles() });
          if (generation === pageGeneration) await organization(team.id, 'Member roles updated.');
        }), action('Remove', async () => {
          if (!confirm(`Remove ${member.username} from this organization?`)) return;
          await api(`/v1/teams/${team.id}/members/${member.id}`, 'DELETE');
          if (generation === pageGeneration) await organization(team.id, 'Member removed.');
        }, 'danger')); row.append(controls, note);
      }
      card.insertBefore(row, more);
    }
    cursor = page.nextCursor;
    more.hidden = loadChoices.hidden = !cursor;
  }
  await load();
}

function transferPanel(team: Workspace, transferId: string | undefined, generation: number,
  recipient: HTMLSelectElement, loadChoices: HTMLButtonElement) {
  const card = element('section', '', 'card'); card.append(element('h1', 'Ownership transfer'));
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

  if (team.ownerUserId === user.id && team.permissions.includes('iam.owner.transfer')) {
    const offer = element('form');
    const label = element('label', 'New owner');
    label.htmlFor = recipient.id;
    offer.append(label, recipient, loadChoices);
    formButton(offer, 'Offer ownership', async () => {
      const transfer = await api<{ id: string }>(base, 'POST', { recipientUserId: recipient.value });
      if (generation !== pageGeneration) return;
      if (!isId.test(transfer.id)) throw new Error('The transfer response has an invalid request ID.');
      clearReview();
      requestId.value = transfer.id;
      const url = location.origin + transferPath(team.id, transfer.id);
      const share = element('input');
      share.readOnly = true;
      share.setAttribute('aria-label', 'Transfer link');
      share.value = url;
      share.onclick = () => share.select();
      offer.querySelector('.transfer-share')?.remove();
      const shareBlock = element('div', '', 'transfer-share');
      shareBlock.append(element('p', 'Send this link to the recipient to accept the transfer.'), share);
      offer.append(shareBlock);
      form.requestSubmit();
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
    result.append(element('p', 'Transfer ' + transfer.id + ' · ' + (transfer.expired ? 'Expired' : readable(transfer.state))));
    if (transfer.state === 'PENDING' && !transfer.expired) {
      result.append(element('small', 'Expires ' + dateLabel(transfer.expiresAt, true)));
    }
    if (transfer.state !== 'PENDING' || transfer.expired) return;
    const controls = element('div', '', 'row');
    let submitting = false;
    for (const verb of transfer.recipientUserId === user.id ? ['accept', 'decline'] as const : ['cancel'] as const) {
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
        const result = { accept: 'Ownership transferred. You are now the owner.', decline: 'Ownership transfer declined.', cancel: 'Ownership transfer canceled.' };
        await organization(team.id, result[verb]);
      }));
    }
    result.append(controls);
  });
  card.append(form, result); app.append(card);
  if (transferId) form.requestSubmit();
}
interface AuditEntry {
  id: string; action: string; createdAt: string | number; requestReference: string;
  actorId?: string; subjectId?: string; resourceKind?: string; resourceId?: string;
  before?: string; after?: string; outcome?: string; reason?: string; method?: string;
}
const auditLabels: Record<string, string> = {
  INVITATION_CREATED:'Invitation created', INVITATION_RESENT:'Invitation reissued', INVITATION_REVOKED:'Invitation revoked',
  INVITATION_ACCEPTED:'Invitation accepted', INVITATION_DECLINED:'Invitation declined', INVITATION_EXPIRED:'Invitation expired',
  TEAM_CREATED:'Organization created', MEMBER_ADDED:'Member added', MEMBER_REMOVED:'Member removed',
  MEMBER_ROLES_CHANGED:'Member roles changed', OWNERSHIP_TRANSFER_INITIATED:'Ownership transfer offered',
  OWNERSHIP_TRANSFER_ACCEPTED:'Ownership transferred', OWNERSHIP_TRANSFER_DECLINED:'Ownership transfer declined',
  OWNERSHIP_TRANSFER_CANCELLED:'Ownership transfer canceled',
  LOGIN_STARTED:'Sign-in started', LOGIN_SUCCEEDED:'Signed in', LOGIN_FAILED:'Sign-in failed',
  LOGIN_CANCELLED:'Sign-in canceled', LOGOUT:'Signed out',
};
function roleSummary(value: string) {
  const labels: Record<string, string> = { '1002':'Admin', '1003':'Developer', '1004':'Finance' };
  return value.split(',').map(code => labels[code] ?? readable(code)).join(', ');
}

function auditViewer(card: HTMLElement, path: string, names = new Map<string, string>(), compact = false, namesReady = Promise.resolve()) {
  const account = path.includes('/me/');
  const form = element('form', '', 'audit-filter');
  const filter = element('select');
  filter.id = 'audit-filter-' + (account ? 'account' : 'team');
  filter.setAttribute('aria-label', 'Filter by event');
  const all = element('option', 'All events');
  all.value = '';
  filter.append(all);
  for (const [code, label] of Object.entries(auditLabels)) {
    if (code.startsWith('LOG') !== account) continue;
    const option = element('option', label);
    option.value = code;
    filter.append(option);
  }
  form.append(filter);
  const rows = element('div', '', 'events');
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
    const username = (id: string) => names.get(id) ?? 'Account ' + id;
    for (const entry of compact ? page.items.slice(0, 4) : page.items) {
      const row = element('div', '', 'event');
      const marker = element('div', '', 'event-icon');
      marker.append(icon(entry.action === 'TEAM_CREATED' ? 'org' : entry.action.startsWith('MEMBER') ? 'person' : 'shield'));
      const content = element('div', '', 'label-stack');
      content.append(element('strong', auditLabels[entry.action] ?? readable(entry.action)));
      if (entry.actorId) {
        const actor = entry.actorId;
        const label = element('small');
        const update = () => {
          const subject = entry.subjectId && entry.subjectId !== actor ? ' → ' + username(entry.subjectId) : '';
          label.textContent = username(actor) + subject;
        };
        update();
        void namesReady.then(update);
        content.append(label);
      }
      if (entry.method) content.append(element('small', entry.method === 'GITHUB' ? 'GitHub' : readable(entry.method)));
      if (entry.action === 'MEMBER_ROLES_CHANGED' && entry.before && entry.after) {
        content.append(element('small', roleSummary(entry.before) + ' → ' + roleSummary(entry.after)));
      }
      const time = element('time', dateLabel(entry.createdAt, !compact));
      time.title = dateLabel(entry.createdAt, true);
      row.append(marker, content, time);
      if (!compact) {
        const details = element('details');
        details.append(element('summary', 'Event ' + entry.id));
        if (entry.before !== undefined) details.append(element('p', entry.before + ' → ' + entry.after));
        if (entry.outcome) details.append(element('p', [entry.outcome, entry.reason].filter(Boolean).join(' · ')));
        if (entry.resourceKind) details.append(element('p', readable(entry.resourceKind) + ' ' + entry.resourceId));
        details.append(element('code', 'Request ' + entry.requestReference));
        content.append(details);
      }
      rows.append(row);
    }
    query.cursor = page.nextCursor;
    more.hidden = !query.cursor;
  }
  async function search() {
    const query = { actionCode: filter.value, cursor: null };
    activeQuery = query;
    more.hidden = true;
    more.disabled = false;
    rows.replaceChildren();
    await load(query, null);
  }
  formButton(form, 'View audit events', search);
  if (compact) card.append(rows);
  else card.append(form, rows, more);
  if (!account) void search().catch(() => rows.replaceChildren(element('p', 'Recent activity is unavailable. Try again in a moment.')));
}
async function loginHistory() {
  beginPage();
  shell('Login history');
  app.replaceChildren(intro('Login history', 'Authentication events linked to your account. Other members’ login records are private.'));
  app.append(action('← All organizations', () => navigate('/')));
  const card = element('section', '', 'card'); card.append(element('h2', 'Your login events'));
  auditViewer(card, '/v1/me/login-events'); app.append(card);
}
async function boot() {
  captureInvitation();
  let session: { user: User; csrfToken: string; expiresAt: string };
  const response = await fetch('/auth/session', { credentials: 'same-origin' });
  if (response.status === 401) { await signIn(); return; }
  if (!response.ok) throw new Error('Unable to load your session. Please retry.');
  session = await response.json(); user = session.user; csrf = session.csrfToken;
  const profile = element('details', '', 'profile');
  const account = element('summary');
  account.append(initials(user.username), element('span', user.username), icon('down'));
  account.setAttribute('aria-label', 'Account menu for ' + user.username);
  const panel = element('div', '', 'account-panel');
  panel.append(element('strong', user.username), element('small', 'Account ' + user.id),
    action('Login history', () => navigate('/?view=history')),
    action('Sign out', async () => { await api('/auth/logout', 'POST', {}); location.assign('/'); }));
  profile.append(account, panel);
  identity.replaceChildren(profile);
  document.querySelector('header')?.removeAttribute('hidden');
  document.addEventListener('click', event => {
    const target = event.target as HTMLElement;
    if (!profile.contains(target)) profile.open = false;
    const anchor = target.closest<HTMLAnchorElement>('a[href]');
    const path = anchor?.getAttribute('href');
    if (anchor && !event.defaultPrevented && !event.button && !event.ctrlKey && !event.metaKey && !event.altKey &&
        !event.shiftKey && !anchor.target && !anchor.hasAttribute('download') &&
        (path === '/' || path?.startsWith('/?organization='))) {
      event.preventDefault();
      void navigate(path);
      return;
    }
    if (!target.closest('#sidebar, .mobile-menu')) {
      document.body.classList.remove('menu-open');
      document.querySelector('.mobile-menu')?.setAttribute('aria-expanded', 'false');
    }
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    profile.open = false;
    document.body.classList.remove('menu-open');
    document.querySelector('.mobile-menu')?.setAttribute('aria-expanded', 'false');
  });
  document.defaultView?.addEventListener('popstate', () => void route());
  document.defaultView?.addEventListener('focus', () => {
    if (workspace && Date.now() - checkedAt >= freshness) void refreshAccess(pageGeneration);
  });
  await route();
}

async function route() {
  identity.querySelector('details')?.removeAttribute('open');
  const params = new URLSearchParams(location.search);
  const teamId = queryId(params, 'organization');
  document.documentElement.scrollTop = 0;
  if (onInvitationPage()) {
    const generation = beginPage();
    shell('Organization invitation');
    await reviewInvitation(app, user.username, { api, current: () => generation === pageGeneration, error: inlineError });
  } else if (teamId) await organization(teamId);
  else if (params.get('view') === 'history') await loginHistory();
  else await dashboard();
}
void boot().catch(() => {
  message('Your workspace could not load. Check your connection and try again.', true);
  app.replaceChildren(link('Retry sign-in', '/'));
});
