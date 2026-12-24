import { serve } from '@hono/node-server';
import { IamRuntime } from './iam-runtime';
import { IamService } from './iam-service';
import { createBrowserApp } from './browser-app';
import { SessionService } from './session-service';
import { GitHubOAuth } from './github-oauth';
import { invitationDelivery } from './invitation-mail';
import { authConfig } from './auth-config';
import { BILLING_PERMISSIONS, DEVELOPER_PERMISSIONS } from './iam-policy';

async function main(): Promise<void> {
  const config = authConfig();
  const deliver = invitationDelivery(config.origin);
  const port = Number(process.env.PORT ?? (new URL(config.origin).port || 3000));
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('PORT must be between 1 and 65535');
  const runtime = new IamRuntime(process.env.IAM_DATABASE ?? './iam.sqlite');
  await runtime.initialize([...BILLING_PERMISSIONS, ...DEVELOPER_PERMISSIONS]);
  const app = createBrowserApp(new IamService(runtime), new SessionService(runtime), new GitHubOAuth(config), config, undefined,
    process.env.BILLING_ORIGIN ? { origin: process.env.BILLING_ORIGIN } : undefined, deliver);
  const server = serve({ fetch: app.fetch, hostname: '127.0.0.1', port });
  server.once('error', error => { console.error('IAM listener failed:', error.message); void runtime.close(); process.exitCode = 1; });
  const shutdown = () => server.close(() => { void runtime.close(); });
  process.once('SIGINT', shutdown);
  process.once('SIGTERM', shutdown);
}
void main().catch(error => { console.error('IAM startup failed:', error.message); process.exitCode = 1; });
