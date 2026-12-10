import { Hono } from 'hono';
import { AuditLogService } from './audit-log-service';
import { registerAuditLogRoutes } from './audit-log-routes';
import { OrganizationDirectory } from './organization-directory';
import { IamService, Principal } from './iam-service';
import { IamError } from './iam-policy';
import { OwnerTransferService } from './owner-transfer-service';
import { registerOwnerTransferRoutes } from './owner-transfer-routes';

type Authenticator = (request: Request) => Promise<Principal | undefined>;
type Variables = { principal: Principal };
function inputObject(value: unknown, keys: readonly string[]): Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value) ||
    Object.keys(value).some(key => !keys.includes(key))) throw new IamError(400, 'INVALID_INPUT_FIELDS');
  return value as Record<string, unknown>;
}
function text(value: unknown): string {
  if (typeof value !== 'string' || !value.trim() || value.length > 200) throw new IamError(400, 'INVALID_INPUT');
  return value;
}
/** No header/body identity fallback. The host injects a verified session adapter. */
export function createIamApp(service: IamService, authenticate: Authenticator = async () => undefined,
  transfers = new OwnerTransferService(service.runtime), guard: (request: Request) => Promise<void> = async () => {}) {
  const app = new Hono<{ Variables: Variables }>();
  app.use('*', async (c, next) => {
    c.header('Cache-Control', 'no-store'); c.header('Referrer-Policy', 'no-referrer');
    c.header('X-Content-Type-Options', 'nosniff');
    c.header('Content-Security-Policy', "default-src 'self'; script-src 'self'; style-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'");
    await next();
  });
  app.get('/health', c => c.json({ status: 'UP' }));
  app.use('/v1/*', async (c, next) => {
    const principal = await authenticate(c.req.raw);
    if (!principal) return c.json({ error: 'UNAUTHENTICATED' }, 401);
    await guard(c.req.raw);
    c.set('principal', principal);
    await next();
  });
  const directory = new OrganizationDirectory(service.runtime);
  app.get('/v1/teams', async c => c.json(await directory.listTeams(c.get('principal'), c.req.query('cursor'))));
  app.get('/v1/teams/:teamId/members', async c => c.json(await directory.listMembers(c.get('principal'), c.req.param('teamId'), c.req.query('cursor'))));
  app.post('/v1/teams', async c => {
    const body = inputObject(await c.req.json(), ['name', 'slug']);
    const team = await service.createTeam(c.get('principal'), { name: text(body.name), slug: text(body.slug) });
    return c.json(team, 201);
  });
  app.get('/v1/teams/:teamId', async c => c.json(await service.getTeam(c.get('principal'), c.req.param('teamId'))));
  app.post('/v1/teams/:teamId/members', async c => {
    const body = inputObject(await c.req.json(), ['userId', 'roles']);
    return c.json(await service.addMember(c.get('principal'), c.req.param('teamId'), text(body.userId), body.roles), 201);
  });
  app.put('/v1/teams/:teamId/members/:memberId/roles', async c => {
    const body = inputObject(await c.req.json(), ['roles']);
    return c.json(await service.setMemberRoles(c.get('principal'), c.req.param('teamId'), c.req.param('memberId'), body.roles));
  });
  app.delete('/v1/teams/:teamId/members/:memberId', async c => {
    await service.removeMember(c.get('principal'), c.req.param('teamId'), c.req.param('memberId'));
    return c.body(null, 204);
  });
  app.post('/v1/teams/:teamId/permissions/check', async c => {
    const body = inputObject(await c.req.json(), ['permission']);
    return c.json({ allowed: await service.checkPermission(c.get('principal'), c.req.param('teamId'), text(body.permission)) });
  });
  registerOwnerTransferRoutes(app, transfers);
  registerAuditLogRoutes(app, new AuditLogService(service.runtime));
  app.onError((error, c) => {
    if (error instanceof IamError) return c.json({ error: error.code }, error.status);
    if (error instanceof SyntaxError) return c.json({ error: 'INVALID_JSON' }, 400);
    return c.json({ error: 'INTERNAL_ERROR' }, 500);
  });
  return app;
}
