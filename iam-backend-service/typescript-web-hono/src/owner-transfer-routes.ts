import { Hono } from 'hono';
import { Principal } from './iam-service';
import { IamError } from './iam-policy';
import { OwnerTransferService } from './owner-transfer-service';

type IamApp = Hono<{ Variables: { principal: Principal } }>;
function pathId(value: string | undefined): string {
  if (!value) throw new IamError(400, 'INVALID_TRANSFER_PATH');
  return value;
}
function recipient(value: unknown): string {
  if (!value || typeof value !== 'object' || Array.isArray(value) ||
    Object.keys(value).length !== 1 || !('recipientUserId' in value) ||
    typeof value.recipientUserId !== 'string' || !value.recipientUserId.trim() || value.recipientUserId.length > 200) {
    throw new IamError(400, 'INVALID_TRANSFER_INPUT');
  }
  return value.recipientUserId;
}
function emptyAction(text: string): void {
  if (!text.trim()) return;
  const value: unknown = JSON.parse(text);
  if (!value || typeof value !== 'object' || Array.isArray(value) || Object.keys(value).length !== 0) {
    throw new IamError(400, 'INVALID_TRANSFER_INPUT');
  }
}
export function registerOwnerTransferRoutes(app: IamApp, transfers: OwnerTransferService): void {
  const base = '/v1/teams/:teamId/owner-transfers';
  app.post(base, async c => c.json(await transfers.initiate(c.get('principal'), pathId(c.req.param('teamId')),
    recipient(await c.req.json())), 201));
  app.get(base + '/:transferId', async c => c.json(await transfers.getTransfer(c.get('principal'),
    pathId(c.req.param('teamId')), pathId(c.req.param('transferId')))));
  app.post(base + '/:transferId/accept', async c => {
    emptyAction(await c.req.text());
    return c.json(await transfers.accept(c.get('principal'), pathId(c.req.param('teamId')), pathId(c.req.param('transferId'))));
  });
  app.post(base + '/:transferId/cancel', async c => {
    emptyAction(await c.req.text());
    return c.json(await transfers.cancel(c.get('principal'), pathId(c.req.param('teamId')), pathId(c.req.param('transferId'))));
  });
  app.post(base + '/:transferId/decline', async c => {
    emptyAction(await c.req.text());
    return c.json(await transfers.decline(c.get('principal'), pathId(c.req.param('teamId')), pathId(c.req.param('transferId'))));
  });
}
