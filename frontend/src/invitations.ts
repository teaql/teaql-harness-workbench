import { element, icon, link } from './workspace-ui.js';

type Role = 'DEVELOPER' | 'FINANCE' | 'ADMIN';
type RequestApi = <T>(path: string, method?: string, body?: unknown) => Promise<T>;
interface Invitation { id: string; email: string; role: Role; expiresAt: string }
interface Offer { teamId: string; organization: string; slug: string; inviter: string; role: Role; expiresAt: string }
interface Controls {
  api: RequestApi;
  current: () => boolean;
  error: (error: unknown) => string;
}
const roles = {
  DEVELOPER: ['Developer', 'Evaluate models and generate code. No billing access.'],
  FINANCE: ['Finance', 'Manage subscriptions and view transactions. No developer access.'],
  ADMIN: ['Admin', 'Manage developers, use developer tools and view audit logs. No billing access.'],
} as const;
const expiry = (iso: string) => 'Expires ' + new Date(iso).toLocaleString();
function button(text: string, style = '') {
  const control = element('button', text, style);
  control.type = 'button';
  return control;
}

export function invitationManager(card: HTMLElement, heading: HTMLElement, teamId: string, owner: boolean,
  { api, current, error }: Controls) {
  const base = '/v1/teams/' + teamId + '/invitations';
  const open = button('Invite member', 'primary');
  const pending = button('Pending invitations');
  heading.append(pending, open);
  const form = element('form', '', 'invite-form');
  const label = element('label', 'Email address');
  const email = element('input');
  email.id = label.htmlFor = 'invitation-email';
  email.type = 'email'; email.required = true; email.maxLength = 254;
  email.placeholder = 'teammate@example.com';
  const fields = element('fieldset');
  fields.append(element('legend', 'Role'));
  const send = button('Invite as Developer', 'primary');
  send.type = 'submit';
  const cancel = button('Cancel');
  let selected: Role = 'DEVELOPER';
  for (const code of Object.keys(roles) as Role[]) {
    if (!owner && code !== 'DEVELOPER') continue;
    const [title, description] = roles[code];
    const option = element('label', '', 'invite-role');
    const radio = element('input');
    radio.type = 'radio'; radio.name = 'invite-role'; radio.value = code;
    radio.checked = code === selected;
    radio.onchange = () => { selected = code; send.textContent = 'Invite as ' + title; };
    const copy = element('span', '', 'label-stack');
    copy.append(element('strong', title), element('small', description));
    option.append(icon(code === 'FINANCE' ? 'billing' : code === 'ADMIN' ? 'shield' : 'developer'), copy, radio);
    fields.append(option);
  }
  if (!owner) fields.append(element('small', 'Only the Owner can invite Finance or Admin members.'));
  const actions = element('div', '', 'row');
  actions.append(element('small', 'Expires in 7 days'), cancel, send);
  form.append(element('h2', 'Invite a member'), label, email,
    element('small', 'Use an address verified on their GitHub account. They can join TeaQL after receiving the email.'),
    fields, actions);
  const list = element('section', '', 'invitation-list');
  const status = element('p', '', 'invite-status');
  status.setAttribute('role', 'status');
  card.append(form, status, list);
  let request = 0;
  function show(panel?: HTMLElement) {
    form.hidden = panel !== form; list.hidden = panel !== list;
    open.setAttribute('aria-expanded', String(!form.hidden));
    pending.setAttribute('aria-expanded', String(!list.hidden));
    request++;
  }
  show();
  open.onclick = () => {
    status.textContent = '';
    show(form.hidden ? form : undefined);
    if (!form.hidden) email.focus();
  };
  cancel.onclick = () => { show(); status.textContent = ''; open.focus(); };

  function notice(text: string, failed = false) {
    status.classList.toggle('field-error', failed);
    status.textContent = text;
  }
  async function load(cursor?: string) {
    if (!cursor) {
      show(list);
      list.replaceChildren(element('h2', 'Pending invitations'));
    }
    const generation = ++request;
    const more = button('Load more invitations');
    const loading = element('p', 'Loading invitations…');
    list.append(loading);
    try {
      const data = await api<{ items: Invitation[]; nextCursor: string | null }>(
        base + (cursor ? '?cursor=' + encodeURIComponent(cursor) : ''));
      if (!current() || generation !== request) return;
      if (!data.items.length && !cursor) list.append(element('p', 'No pending invitations.'));
      for (const item of data.items) {
        const row = element('div', '', 'invite-row row');
        const info = element('div', '', 'label-stack');
        info.append(element('strong', item.email), element('small', roles[item.role][0] + ' · ' + expiry(item.expiresAt)));
        const resend = button('Resend');
        const revoke = button('Revoke', 'danger');
        resend.onclick = () => void change('resend', item);
        revoke.onclick = () => {
          if (confirm('Revoke the invitation to ' + item.email + '?')) void change('revoke', item);
        };
        row.append(info, resend, revoke);
        list.append(row);
      }
      if (data.nextCursor) {
        more.onclick = () => { more.remove(); void load(data.nextCursor!); };
        list.append(more);
      }
    } catch (err) {
      if (current() && generation === request) {
        const retry = button('Retry');
        retry.onclick = () => { retry.remove(); void load(cursor); };
        list.append(element('p', error(err), 'field-error'), retry);
      }
    } finally { loading.remove(); }
  }
  pending.onclick = () => {
    notice('');
    if (list.hidden) void load();
    else show();
  };
  async function change(op: 'create' | 'resend' | 'revoke', item?: Invitation) {
    if (!current() || send.disabled) return;
    const controls = [open, pending, email, fields, cancel, send, ...list.querySelectorAll('button')];
    controls.forEach(control => { control.disabled = true; });
    notice(op === 'revoke' ? 'Revoking…' : 'Sending…');
    try {
      const path = item ? base + '/' + item.id + '/' + op : base;
      await api(path, 'POST', item ? {} : { email: email.value.trim(), role: selected });
      if (!current()) return;
      notice(op === 'revoke' ? 'Invitation revoked.' : op === 'resend'
        ? 'Invitation resent. The previous link is no longer valid.' : 'Invitation sent. Access starts when they accept.');
      if (op === 'create') {
        email.value = '';
        selected = 'DEVELOPER';
        fields.querySelector<HTMLInputElement>('input[value=DEVELOPER]')!.checked = true;
        send.textContent = 'Invite as Developer';
      }
      await load();
    } catch (err) {
      if (!current()) return;
      notice(error(err), true);
      if (err instanceof Error && ['INVITATION PENDING', 'INVITATION DELIVERY FAILED', 'INVITATION UNAVAILABLE'].includes(err.message)) await load();
    } finally { controls.forEach(control => { control.disabled = false; }); }
  }
  form.onsubmit = event => { event.preventDefault(); void change('create'); };
}

export const invitationPath = '/?view=invitation';
const storageKey = 'teaql:invitation';
export function onInvitationPage() {
  return new URLSearchParams(location.search).get('view') === 'invitation';
}

// Carry the secret through GitHub in this tab only. Never put it in a query, OAuth state or returnTo.
export function captureInvitation() {
  const view = document.defaultView!;
  if (!onInvitationPage()) {
    try { view.sessionStorage.removeItem(storageKey); } catch { /* storage may be disabled */ }
    return;
  }
  const fragment = view.location.hash;
  if (!fragment) return;
  history.replaceState(null, '', invitationPath);
  view.sessionStorage.removeItem(storageKey);
  if (/^#[\w-]{43}$/.test(fragment)) view.sessionStorage.setItem(storageKey, fragment.slice(1));
}

export async function reviewInvitation(app: HTMLElement, username: string, { api, current, error }: Controls) {
  const storage = document.defaultView!.sessionStorage;
  const token = storage.getItem(storageKey);
  const panel = element('section', '', 'card invite-review');
  const note = element('p', 'Opening invitation…');
  note.setAttribute('role', 'status');
  panel.append(element('h1', 'Organization invitation'), note);
  app.append(panel);
  const exit = link('My organizations', '/');
  if (!token) {
    note.textContent = 'Open the full link in your most recent invitation email in this browser.';
    panel.append(exit);
    return;
  }
  const root = '/v1/me/invitations/';
  const active = () => current() && storage.getItem(storageKey) === token;
  const login = button('Sign in with GitHub again');
  login.onclick = async () => {
    login.disabled = true;
    try {
      await api('/auth/logout', 'POST', {});
      if (active()) location.assign(invitationPath);
    } catch (err) { if (active()) { note.textContent = error(err); login.disabled = false; } }
  };
  function failed(err: unknown) {
    if (!active()) return;
    const mismatch = err instanceof Error && err.message === 'INVITATION ACCOUNT MISMATCH';
    note.textContent = mismatch
      ? 'Signed in as @' + username + '. Sign in again using a GitHub account with the invited address verified, or ask for a new invitation.'
      : error(err);
    if (mismatch) panel.append(login);
    panel.append(exit);
  }
  try {
    const offer = await api<Offer>(root + 'review', 'POST', { token });
    if (!active()) return;
    const [role, detail] = roles[offer.role];
    const join = button('Join as ' + role, 'primary');
    const decline = button('Decline');
    const actions = element('div', '', 'row');
    actions.append(decline, join);
    note.textContent = '';
    panel.replaceChildren(element('small', 'Signed in as @' + username),
      element('h1', 'Join ' + offer.organization + '?'),
      element('p', '@' + offer.inviter + ' invited you to ' + offer.slug + ' as ' + role + '.'),
      element('p', detail, 'invite-access'), element('small', expiry(offer.expiresAt)), actions, note);
    async function respond(op: 'accept' | 'decline') {
      if (!active() || join.disabled) return;
      join.disabled = decline.disabled = true;
      try {
        const result = await api<{ state: string; teamId?: string }>(root + op, 'POST', { token });
        if (!active()) return;
        if (op === 'accept' && (result.state !== 'ACCEPTED' || result.teamId !== offer.teamId)) throw new Error('Unexpected invitation response.');
        storage.removeItem(storageKey);
        if (op === 'accept') location.assign('/?organization=' + encodeURIComponent(offer.teamId));
        else panel.replaceChildren(element('h1', 'Invitation declined'), element('p', 'You have not joined this organization.'), exit);
      } catch (err) { actions.remove(); failed(err); }
    }
    join.onclick = () => void respond('accept');
    decline.onclick = () => void respond('decline');
  } catch (err) { failed(err); }
}
