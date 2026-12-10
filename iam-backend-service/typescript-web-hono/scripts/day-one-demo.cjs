// Local synthetic demo only. Production startup never imports this entry point.
const { serve } = require('@hono/node-server');
const { mkdtemp, rm } = require('node:fs/promises');
const { tmpdir } = require('node:os');
const { join } = require('node:path');
const { once } = require('node:events');
(async () => {
  const port = Number(process.env.DEMO_PORT ?? 3101);
  if (!Number.isInteger(port) || port < 1024 || port > 65535) throw new Error('Invalid DEMO_PORT');
  const scratch = await mkdtemp(join(tmpdir(), 'teaql-day-one-demo-'));
  process.env.TEAQL_LOG_ENDPOINT = join(scratch, 'runtime.jsonl');
  const { IamRuntime } = require('../src/iam-runtime');
  const { IamService } = require('../src/iam-service');
  const { SessionService } = require('../src/session-service');
  const { authConfig } = require('../src/auth-config');
  const { GitHubOAuth } = require('../src/github-oauth');
  const { createBrowserApp } = require('../src/browser-app');
  const runtime = new IamRuntime(join(scratch, 'demo.sqlite'));
  let server; let closing = false;
  async function cleanup() {
    if (closing) return; closing = true;
    if (server?.listening) await new Promise(resolve => server.close(resolve));
    await runtime.close(); await rm(scratch, { recursive: true, force: true });
  }
  try {
    await runtime.initialize();
    const service = new IamService(runtime); const sessions = new SessionService(runtime);
    const owner = await service.provisionUser('github-user-9201', 'alex-builder', 'alex@example.com');
    const finance = await service.provisionUser('github-user-9202', 'sam-finance', 'sam@example.com');
    const developer = await service.provisionUser('github-user-9203', 'morgan-dev', 'morgan@example.com');
    const studio = await service.createTeam({ userId: owner }, { name: 'Acme Developer Studio', slug: 'acme-studio' });
    await service.createTeam({ userId: owner }, { name: 'Side Project Lab', slug: 'side-project-lab' });
    await service.addMember({ userId: owner }, studio.id, finance, ['FINANCE']);
    await service.addMember({ userId: owner }, studio.id, developer, ['DEVELOPER']);
    const config = authConfig({ IAM_ORIGIN: `http://127.0.0.1:${port}` });
    const app = createBrowserApp(service, sessions, new GitHubOAuth(config), config);
    // Synthetic sessions are deliberately isolated from real databases and OAuth credentials.
    app.get('/demo/sign-in', async c => {
      const session = await sessions.issue(owner, 3600, undefined, 'LOCAL_DEMO');
      c.header('Set-Cookie', `teaql_session=${session.token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=3600`);
      return c.redirect('/');
    });
    server = serve({ fetch: app.fetch, hostname: '127.0.0.1', port });
    await once(server, 'listening');
    console.log(`DAY_ONE_DEMO http://127.0.0.1:${port}/demo/sign-in`);
    console.log('Synthetic accounts only; GitHub OAuth is not being exercised. Ctrl+C cleans demo data.');
    for (const signal of ['SIGINT', 'SIGTERM']) process.once(signal, () => {
      void cleanup().catch(() => { process.exitCode = 1; });
    });
  } catch (error) { await cleanup(); throw error; }
})().catch(error => { console.error(error.message); process.exitCode = 1; });
