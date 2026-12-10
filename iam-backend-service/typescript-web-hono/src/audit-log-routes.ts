import { Hono } from 'hono';
import { AuditLogService, AuditPageInput } from './audit-log-service';
import { Principal } from './iam-service';
import { IamError } from './iam-policy';
function input(url: string): AuditPageInput {
  const params = new URL(url).searchParams;
  if ([...params.keys()].some(key => !['cursor', 'action'].includes(key)) ||
      ['cursor', 'action'].some(key => params.getAll(key).length > 1)) throw new IamError(400, 'INVALID_AUDIT_QUERY');
  return { cursor: params.get('cursor') ?? undefined, action: params.get('action') ?? undefined };
}
export function registerAuditLogRoutes(app: Hono<{ Variables: { principal: Principal } }>, service: AuditLogService) {
  app.get('/v1/teams/:teamId/audit-log', async c => c.json(await service.business(c.get('principal'), c.req.param('teamId'), input(c.req.url))));
  app.get('/v1/me/login-events', async c => c.json(await service.ownAuthentication(c.get('principal'), input(c.req.url))));
}
