import { Hono } from 'hono';
import { createHash, timingSafeEqual } from 'node:crypto';
import { BillingService } from './billing-service';
import { WebhookService } from './webhook-service';
import { BillingError, object } from './billing-contracts';
import { verifySignature } from './paddle-sandbox';
import { CancellationService } from './cancellation-service';
import { PlanChanges } from './plan-changes';
import { Refunds } from './refunds';
import type { UsageService } from './usage-service';
import type { MeteredModels } from './metered-models';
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
  secret: string, now: () => number = Date.now, options: {
    mode?: 'local-fixture' | 'sandbox-unverified';
    cancellations?: CancellationService;
    usage?: UsageService;
    models?: MeteredModels;
    planChanges?: PlanChanges;
    offerPlanChanges?: boolean;
    refunds?: Refunds;
    operatorKey?: string;
  } = {}) {
  const app = new Hono();
  app.use('*', async (c, next) => { c.header('Cache-Control','no-store'); c.header('X-Content-Type-Options','nosniff'); await next(); });
  app.get('/health', c => c.json({ status: 'UP', environment: 'sandbox' }));
  app.get('/console-config', c => c.json({ mode: options.mode ?? 'sandbox-unverified', sandboxVerified: false,
    prices: service.prices.map(({plan,interval}) => ({plan,interval})),
    planChanges: Boolean(options.planChanges) && options.offerPlanChanges !== false, refunds: Boolean(options.refunds) }));
  app.post('/webhooks/paddle', async c => {
    const raw = await boundedBody(c.req.raw);
    verifySignature(raw, c.req.header('paddle-signature') ?? null, secret, now());
    const event = JSON.parse(raw);
    const adjustment = await options.refunds?.webhook(event);
    if (adjustment) return c.json(adjustment);
    const changedPlan = await options.planChanges?.webhook(event);
    if (changedPlan) return c.json(changedPlan);
    return c.json(await webhooks.accept(raw));
  });
  app.post('/v1/organizations/:organization/checkout', async c => {
    const input = object(JSON.parse(await boundedBody(c.req.raw, 4096)));
    if (Object.keys(input).some(k => !['plan','interval'].includes(k))) throw new BillingError(400, 'INVALID_INPUT_FIELDS');
    return c.json(await service.checkout(c.req.raw, c.req.param('organization'), input.plan, input.interval), 201);
  });
  app.post('/v1/organizations/:organization/checkout/resume', async c => {
    const input = object(JSON.parse(await boundedBody(c.req.raw, 4096)));
    if (Object.keys(input).length !== 0) throw new BillingError(400, 'INVALID_INPUT_FIELDS');
    return c.json(await service.resumeCheckout(c.req.raw, c.req.param('organization')));
  });
  app.get('/v1/organizations/:organization/payment-status', async c =>
    c.json(await service.paymentStatus(c.req.raw, c.req.param('organization'))));
  app.post('/v1/organizations/:organization/checkout/reconcile', async c => {
    const input = object(JSON.parse(await boundedBody(c.req.raw, 4096)));
    if (Object.keys(input).some(k => k !== 'transactionId') ||
      (input.transactionId !== undefined && typeof input.transactionId !== 'string')) {
      throw new BillingError(400, 'INVALID_INPUT_FIELDS');
    }
    return c.json(await service.reconcileCheckout(c.req.raw, c.req.param('organization'), input.transactionId));
  });
  app.post('/v1/organizations/:organization/plan-change/:action', async c => {
    const changes = options.planChanges;
    if (!changes || options.offerPlanChanges === false) throw new BillingError(404, 'PLAN_CHANGE_NOT_CONFIGURED');
    const action = c.req.param('action');
    if (action !== 'preview' && action !== 'confirm') throw new BillingError(404, 'NOT_FOUND');
    const input = object(JSON.parse(await boundedBody(c.req.raw, 4096)));
    const fields = action === 'preview' ? ['plan', 'interval'] : ['plan', 'interval', 'paidUntil', 'amountDueMinor'];
    if (Object.keys(input).some(key => !fields.includes(key))) throw new BillingError(400, 'INVALID_INPUT_FIELDS');
    const args = [c.req.raw, c.req.param('organization'), input.plan, input.interval] as const;
    if (action === 'preview') {
      const quote = await changes.preview(...args);
      const allowance = options.usage?.policy.plans[quote.plan];
      return c.json({ ...quote,
        targetAllowance: allowance ? { limitUnits: allowance.units, storageLimitBytes: allowance.storageBytes } : null });
    }
    if (typeof input.paidUntil !== 'string' || typeof input.amountDueMinor !== 'number' ||
      !Number.isSafeInteger(input.amountDueMinor) || input.amountDueMinor < 0) {
      throw new BillingError(400, 'PLAN_CHANGE_CONFIRMATION_REQUIRED');
    }
    return c.json(await changes.change(...args, input.paidUntil, input.amountDueMinor));
  });
  app.get('/v1/organizations/:organization/refunds', async c => {
    if (!options.refunds) throw new BillingError(404, 'REFUNDS_NOT_CONFIGURED');
    return c.json(await options.refunds.history(c.req.raw, c.req.param('organization')));
  });
  app.post('/v1/organizations/:organization/models/:operation', async c => {
    const operation = c.req.param('operation');
    const models = options.models;
    if (!models || (operation !== 'assess' && operation !== 'generate')) throw new BillingError(404, 'NOT_FOUND');
    const input = JSON.parse(await boundedBody(c.req.raw));
    const args = [c.req.raw, c.req.param('organization'), input] as const;
    return c.json(operation === 'assess' ? await models.assess(...args) : await models.generate(...args));
  });
  app.post('/internal/refunds/:organization/:action', async c => {
    const supplied = c.req.header('X-Billing-Operator-Key');
    const expected = options.operatorKey;
    if (!expected || !options.refunds) throw new BillingError(404, 'NOT_FOUND');
    const digest = (key: string) => createHash('sha256').update(key).digest();
    if (!supplied || supplied.length > 256 || !timingSafeEqual(digest(supplied), digest(expected))) {
      throw new BillingError(401, 'UNAUTHENTICATED');
    }
    const input = object(JSON.parse(await boundedBody(c.req.raw, 4096)));
    const requestKey = input.requestKey;
    if (typeof requestKey !== 'string' || !/^[a-zA-Z0-9_-]{8,80}$/.test(requestKey)) {
      throw new BillingError(400, 'INVALID_REFUND_REQUEST');
    }
    const organization = c.req.param('organization');
    if (c.req.param('action') === 'register' && typeof input.receivedAt === 'string' &&
      Object.keys(input).every(k => k === 'requestKey' || k === 'receivedAt')) {
      return c.json(await options.refunds.register('billing-support', organization, requestKey, input.receivedAt));
    }
    if (c.req.param('action') === 'terminate' && Object.keys(input).length === 1) {
      return c.json((await options.refunds.terminate('billing-support', organization, requestKey)).summary);
    }
    if (c.req.param('action') === 'link' && typeof input.adjustmentId === 'string' &&
      Object.keys(input).every(k => k === 'requestKey' || k === 'adjustmentId')) {
      return c.json(await options.refunds.link('billing-support', organization, requestKey, input.adjustmentId));
    }
    throw new BillingError(400, 'INVALID_REFUND_REQUEST');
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
  app.get('/v1/organizations/:organization/entitlement', async c => c.json(options.usage
    ? await options.usage.view(c.req.raw, c.req.param('organization'))
    : await service.view(c.req.raw, c.req.param('organization'), 'developer.requests.execute')));
  app.onError((error, c) => {
    if (error instanceof BillingError) return c.json({ error: error.code }, error.status);
    if (error instanceof SyntaxError) return c.json({ error: 'INVALID_JSON' }, 400);
    return c.json({ error: 'INTERNAL_ERROR' }, 500);
  });
  return app;
}
