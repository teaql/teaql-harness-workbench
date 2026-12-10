// Test-owned runtime logs must not accumulate in the development workspace.
const { mkdtempSync, readdirSync, rmSync } = require('node:fs');
const { tmpdir } = require('node:os');
const { join, resolve } = require('node:path');
const { spawn } = require('node:child_process');
const workspace = resolve(__dirname, '..');
const scratch = mkdtempSync(join(tmpdir(), 'teaql-billing-test-logs-'));
const grouped = process.platform !== 'win32';
let cleaned = false;
function cleanup() {
  if (!cleaned) { rmSync(scratch, { recursive: true, force: true }); cleaned = true; }
}
const files = readdirSync(join(workspace, 'tests')).filter(name => name.endsWith('.test.ts'))
  .sort().map(name => join(workspace, 'tests', name));
let child;
try {
  child = spawn(process.execPath, ['-r', 'ts-node/register', '--test', ...files], {
    cwd: workspace, stdio: 'inherit', detached: grouped,
    env: { ...process.env, TEAQL_LOG_ENDPOINT: join(scratch, 'runtime.jsonl') },
  });
} catch (error) { cleanup(); throw error; }
const signals = ['SIGINT', 'SIGTERM'];
const forward = signal => {
  if (child.exitCode === null && child.signalCode === null) {
    try { grouped ? process.kill(-child.pid, signal) : child.kill(signal); }
    catch (error) { if (error.code !== 'ESRCH') throw error; }
  }
};
const handlers = new Map(signals.map(signal => [signal, () => forward(signal)]));
for (const [signal, handler] of handlers) process.on(signal, handler);
child.once('error', error => { console.error(error.message); process.exitCode = 1; });
child.once('close', (code, signal) => {
  for (const [name, handler] of handlers) process.off(name, handler);
  cleanup();
  process.exitCode = code ?? (signal === 'SIGINT' ? 130 : signal === 'SIGTERM' ? 143 : 1);
});
