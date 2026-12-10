import { serve } from '@hono/node-server';
import { billingConfig } from './billing-config';
import { BillingRuntime } from './billing-runtime';
import { BillingService } from './billing-service';
import { HttpIamGateway } from './iam-gateway';
import { PaddleSandbox } from './paddle-sandbox';
import { WebhookService } from './webhook-service';
import { createBillingApp } from './billing-app';
import { CancellationService } from './cancellation-service';
async function main() {
  const config = billingConfig();
  const runtime = new BillingRuntime(config.database);
  await runtime.initialize();
  const paddle = new PaddleSandbox(config.apiKey);
  const service = new BillingService(runtime, new HttpIamGateway(config.iamOrigin), paddle, config.prices);
  const app = createBillingApp(service, new WebhookService(runtime, config.prices, undefined, undefined, paddle), config.webhookSecret, undefined,
    { cancellations: new CancellationService(service, paddle) });
  const server = serve({ fetch: app.fetch, hostname: '127.0.0.1', port: config.port });
  server.once('error', () => { console.error('Billing listener failed'); void runtime.close(); process.exitCode = 1; });
  const stop = () => server.close(() => { void runtime.close(); });
  process.once('SIGINT', stop); process.once('SIGTERM', stop);
}
void main().catch(() => { console.error('Billing startup failed; check local Sandbox and IAM configuration'); process.exitCode = 1; });
