import { Hono } from 'hono';
import { BillingService } from './billing-service';
import { WebhookService } from './webhook-service';
import { BillingError, object } from './billing-contracts';
import { verifySignature } from './paddle-sandbox';
import { CancellationService } from './cancellation-service';
async function boundedBody(request: Request, limit = 262144): Promise<string> {
  const reader = request.body?.getReader(); if (!reader) return '';
  const chunks: Uint8Array[] = []; let bytes = 0;
  try {
    for (;;) {
      const result = await reader.read(); if (result.done) break;
      bytes += result.value.byteLength;
      if (bytes > limit) { await reader.cancel(); throw new BillingError(413, 'BODY_TOO_LARGE'); }
      chunks.push(result.value);
    }
  } finally { reader.releaseLock(); }
  return Buffer.concat(chunks).toString('utf8');
}
export function createBillingApp(service: BillingService, webhooks: WebhookService,
  secret: string, now: () => number = Date.now, options: { mode?: 'local-fixture' | 'sandbox-unverified'; cancellations?: CancellationService } = {}) {
  const app = new Hono();
  app.use('*', async (c, next) => { c.header('Cache-Control','no-store'); c.header('X-Content-Type-Options','nosniff'); await next(); });
  app.get('/health', c => c.json({ status: 'UP', environment: 'sandbox' }));
  app.get('/console-config', c => c.json({ mode: options.mode ?? 'sandbox-unverified', sandboxVerified: false,
    prices: service.prices.map(({plan,interval}) => ({plan,interval})) }));
  app.post('/webhooks/paddle', async c => {
    const raw = await boundedBody(c.req.raw);
    verifySignature(raw, c.req.header('paddle-signature') ?? null, secret, now());
    return c.json(await webhooks.accept(raw));
  });
  app.post('/v1/organizations/:organization/checkout', async c => {
    const input = object(JSON.parse(await boundedBody(c.req.raw, 4096)));
    if (Object.keys(input).some(k => !['plan','interval'].includes(k))) throw new BillingError(400, 'INVALID_INPUT_FIELDS');
    return c.json(await service.checkout(c.req.raw, c.req.param('organization'), input.plan, input.interval), 201);
  });
  app.get('/v1/organizations/:organization/cancellation-commands', async c => {
    if(!options.cancellations){await service.authorize(c.req.raw,c.req.param('organization'),'billing.transactions.read');throw new BillingError(503,'CANCELLATION_NOT_CONFIGURED');}
    return c.json(await options.cancellations.history(c.req.raw,c.req.param('organization')));
  });
  app.get('/v1/organizations/:organization/cancellation', async c => {
    if (!options.cancellations) {
      await service.authorize(c.req.raw, c.req.param('organization'), 'billing.transactions.read');
      throw new BillingError(503, 'CANCELLATION_NOT_CONFIGURED');
    }
    return c.json(await options.cancellations.status(c.req.raw, c.req.param('organization')));
  });
  app.post('/v1/organizations/:organization/cancellation', async c => {
    const input = object(JSON.parse(await boundedBody(c.req.raw, 4096)));
    if (Object.keys(input).some(k => !['confirm', 'expectedPeriodEnd'].includes(k)) || input.confirm !== true ||
      typeof input.expectedPeriodEnd !== 'string' || input.expectedPeriodEnd.length > 64 || !Number.isFinite(Date.parse(input.expectedPeriodEnd))) {
      throw new BillingError(400, 'CANCELLATION_CONFIRMATION_REQUIRED');
    }
    if (!options.cancellations) {
      await service.authorize(c.req.raw, c.req.param('organization'), 'billing.subscription.manage');
      throw new BillingError(503, 'CANCELLATION_NOT_CONFIGURED');
    }
    return c.json(await options.cancellations.cancel(c.req.raw, c.req.param('organization'), input.expectedPeriodEnd));
  });
  app.get('/v1/organizations/:organization/subscription', async c =>
    c.json(await service.subscription(c.req.raw, c.req.param('organization'))));
  app.get('/v1/organizations/:organization/entitlement', async c =>
    c.json(await service.view(c.req.raw, c.req.param('organization'), 'developer.requests.execute')));
  app.onError((error, c) => {
    if (error instanceof BillingError) return c.json({ error: error.code }, error.status);
    if (error instanceof SyntaxError) return c.json({ error: 'INVALID_JSON' }, 400);
    return c.json({ error: 'INTERNAL_ERROR' }, 500);
  });
  return app;
}
