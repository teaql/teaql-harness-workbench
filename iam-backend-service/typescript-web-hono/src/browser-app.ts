import { getCookie, setCookie, deleteCookie } from 'hono/cookie';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { createIamApp } from './app';
import { AuditLogService } from './audit-log-service';
import { AuthConfig } from './auth-config';
import { GitHubOAuth } from './github-oauth';
import { SessionService, csrfToken, equal } from './session-service';
import { IamError } from './iam-policy';
import { IamService } from './iam-service';
import { DeliverInvitation, InvitationService } from './invitation-service';
import { OwnerTransferService } from './owner-transfer-service';
import { BillingProxyOptions, registerBillingProxy } from './billing-proxy';
export function createBrowserApp(service: IamService, sessions: SessionService, github: GitHubOAuth,
  config: AuthConfig, assets = resolve(__dirname, '../../../frontend/dist'), billing?: BillingProxyOptions,
  deliver?: DeliverInvitation) {
  const token = (request: Request) => {
    const cookie = request.headers.get('cookie') ?? '';
    const values = cookie.split(';').map(item => item.trim()).filter(item => item.startsWith(`${config.sessionCookie}=`));
    return values.length === 1 ? values[0].slice(config.sessionCookie.length + 1) : undefined;
  };
  const origin = (request: Request) => {
    if (request.headers.get('origin') !== config.origin) throw new IamError(403, 'INVALID_ORIGIN');
  };
  const guard = async (request: Request) => {
    if (['GET', 'HEAD', 'OPTIONS'].includes(request.method)) return;
    origin(request);
    const raw = token(request);
    if (!raw || !equal(request.headers.get('x-csrf-token') ?? '', csrfToken(raw))) throw new IamError(403, 'INVALID_CSRF');
  };
  const app = createIamApp(service, request => sessions.authenticate(token(request)), new OwnerTransferService(service.runtime),
    guard, new InvitationService(service.runtime, deliver));
  registerBillingProxy(app, billing, request => sessions.authenticate(token(request)), guard);
  const cookieOptions = { httpOnly: true, secure: config.secure, sameSite: 'Lax' as const, path: '/' };
  app.get('/auth/config', c => c.json({ githubConfigured: !!config.clientId }));
  app.post('/auth/github', async c => {
    origin(c.req.raw);
    if (!config.clientId) throw new IamError(503, 'GITHUB_NOT_CONFIGURED');
    const input = await c.req.json();
    if (!input || typeof input !== 'object' || Array.isArray(input) || input.ageConfirmed !== true ||
      Object.keys(input).some(key => key !== 'ageConfirmed' && key !== 'returnTo')) {
      throw new IamError(400, 'AGE_CONFIRMATION_REQUIRED');
    }
    const flow = await sessions.beginFlow(input.returnTo);
    setCookie(c, config.flowCookie, flow.browser, { ...cookieOptions, maxAge: 600 });
    return c.json({ authorizationUrl: github.authorizationUrl(flow.state, flow.challenge) });
  });
  app.get('/auth/github/callback', async c => {
    const audit = new AuditLogService(service.runtime);
    try {
      const url = new URL(c.req.url);
      const browser = getCookie(c, config.flowCookie) ?? '';
      deleteCookie(c, config.flowCookie, cookieOptions);
      if (url.searchParams.getAll('state').length !== 1) throw new IamError(400, 'INVALID_OAUTH_FLOW');
      const { verifier, returnTo } = await sessions.consumeFlow(url.searchParams.get('state')!, browser);
      if (url.searchParams.has('error')) {
        await audit.loginRejected(undefined, true);
        return c.redirect(returnTo ? returnTo + '&login=cancelled' : '/?login=cancelled');
      }
      const codes = url.searchParams.getAll('code');
      if (codes.length !== 1 || !codes[0] || codes[0].length > 512) throw new IamError(400, 'INVALID_OAUTH_CODE');
      const identity = await github.identity(codes[0], verifier);
      const userId = await service.provisionUser(identity.subject, identity.username, identity.email);
      const session = await sessions.issue(userId, config.sessionSeconds, token(c.req.raw), 'GITHUB',
        returnTo === '/?view=invitation' ? identity.verifiedAliases : []);
      setCookie(c, config.sessionCookie, session.token, { ...cookieOptions, maxAge: config.sessionSeconds });
      return c.redirect(returnTo ?? '/');
    } catch (error) { await audit.loginRejected(error); throw error; }
  });
  app.get('/auth/session', async c => {
    const raw = token(c.req.raw); const session = await sessions.authenticate(raw);
    if (!session) throw new IamError(401, 'UNAUTHENTICATED');
    return c.json({ user: session.user, expiresAt: session.expiresAt, csrfToken: csrfToken(raw!) });
  });
  app.post('/auth/logout', async c => {
    if (!await sessions.authenticate(token(c.req.raw))) throw new IamError(401, 'UNAUTHENTICATED');
    await guard(c.req.raw); await sessions.revoke(token(c.req.raw));
    deleteCookie(c, config.sessionCookie, cookieOptions);
    return c.body(null, 204);
  });
  const files: Record<string, [string, string]> = {
    '/': ['index.html', 'text/html; charset=utf-8'],
    '/assets/teaql.svg': ['teaql.svg', 'image/svg+xml'],
    '/assets/console.js': ['console.js', 'text/javascript; charset=utf-8'],
    '/assets/invitations.js': ['invitations.js', 'text/javascript; charset=utf-8'],
    '/assets/workspace-ui.js': ['workspace-ui.js', 'text/javascript; charset=utf-8'],
    '/assets/console.css': ['console.css', 'text/css; charset=utf-8'],
    '/assets/billing-controller.js': ['billing-controller.js', 'text/javascript; charset=utf-8'],
    '/assets/billing-panel.js': ['billing-panel.js', 'text/javascript; charset=utf-8'],
    '/assets/billing-api.js': ['billing-api.js', 'text/javascript; charset=utf-8'],
    '/assets/cancellation-controller.js': ['cancellation-controller.js', 'text/javascript; charset=utf-8'],
    '/assets/cancellation-panel.js': ['cancellation-panel.js', 'text/javascript; charset=utf-8'],
    '/assets/command-history-controller.js': ['command-history-controller.js', 'text/javascript; charset=utf-8'],
    '/assets/command-history-panel.js': ['command-history-panel.js', 'text/javascript; charset=utf-8'],
  };
  for (const [route, [file, contentType]] of Object.entries(files)) {
    app.get(route, async c => {
      try { return c.body(await readFile(resolve(assets, file)), 200, { 'Content-Type': contentType }); }
      catch { return c.text('Build the shared frontend first: npm --prefix ../frontend run build', 503); }
    });
  }
  return app;
}
