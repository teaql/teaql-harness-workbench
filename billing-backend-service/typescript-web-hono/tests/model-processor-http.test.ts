import assert from 'node:assert/strict';
import test from 'node:test';
import { createBillingApp } from '../src/billing-app';
import { MeteredModels } from '../src/metered-models';
import { TeaQLModelProcessor } from '../src/teaql-model-processor';
import { UsageService } from '../src/usage-service';
import { fixture, now, secret } from './fixtures';

test('configured model routes apply Organization permission and actual measured usage', async () => {
  const f = await fixture();
  try {
    const calls: string[] = [];
    const markdown = '# KSML Evaluation Report\n## 📊 Summary\n- **Errors**: 0\n- **Warnings**: 0\n- **Suggestions**: 0\n- **Solids**: 1\n';
    const xml = '<root name="fixture-service" />';
    const engine = new TeaQLModelProcessor('http://127.0.0.1:2999/', async (url, init) => {
      const path = new URL(String(url)).pathname;
      calls.push(path);
      assert.equal(init?.method, 'POST');
      assert.equal(init?.redirect, 'error');
      const content = (init?.body as FormData).get('file');
      assert(content instanceof Blob);
      assert.equal(await content.text(), xml);
      return path === '/evaluate'
        ? new Response(markdown, { headers: { 'Content-Type': 'text/markdown;charset=UTF-8' } })
        : new Response(Uint8Array.from([0x50, 0x4b, 3, 4, 5]), { headers: { 'Content-Type': 'application/octet-stream' } });
    });
    const usage = new UsageService(f.service, { revision: 'http-fixture', plans: {
      FREE: { units: 4096, storageBytes: 4096, inputWeight: 1, outputWeight: 1 },
    } });
    const models = new MeteredModels(usage, engine, {
      revision: 'typescript-http-fixture', proofKey: Buffer.alloc(32, 9), maxInputBytes: 512,
      maxAssessmentOutputBytes: 512, maxGenerationOutputBytes: 512, timeoutMs: 1000, clock: now,
    });
    const app = createBillingApp(f.service, f.webhooks, secret, now, { usage, models });
    const post = (org: string, role: string, action: string, body: object) => app.request(
      '/v1/organizations/' + org + '/models/' + action, {
        method: 'POST', headers: { authorization: role, 'content-type': 'application/json' }, body: JSON.stringify(body),
      });
    const assessment = { operationKey: 'fixture_assess_01', model: xml };
    assert.equal((await post(f.orgA, 'finance', 'assess', assessment)).status, 403);
    assert.equal((await post(f.orgB, 'developer', 'assess', assessment)).status, 403);
    assert.equal(calls.length, 0);
    const evaluated = await post(f.orgA, 'developer', 'assess', assessment);
    assert.equal(evaluated.status, 200);
    const report = await evaluated.json();
    assert.equal(report.receipt.chargedUnits, Buffer.byteLength(xml) + Buffer.byteLength(markdown));
    const generation = { operationKey: 'fixture_generate_01', model: xml, assessmentProof: report.result.assessmentProof };
    const result = await post(f.orgA, 'developer', 'generate', generation);
    assert.equal(result.status, 200);
    assert.equal((await result.json()).receipt.chargedUnits, Buffer.byteLength(xml) + 5);
    assert.equal((await (await post(f.orgA, 'developer', 'generate', generation)).json()).processed, false);
    assert.deepEqual(calls, ['/evaluate', '/typescript-lib-core']);
  } finally {
    await f.cleanup();
  }
});

test('provider reports distinguish XML rejection, platform failure and billable model diagnostics', async () => {
  let code = 'KSML-XML-001';
  const engine = new TeaQLModelProcessor('http://127.0.0.1:2999/', async () => new Response(
    '# KSML Evaluation Report\n## 📊 Summary\n- **Errors**: 1\n- **Warnings**: 0\n- **Suggestions**: 0\n' +
    '\n| `' + code + '` | fixture | issue |\n', { headers: { 'Content-Type': 'text/markdown' } }));
  const budget = { maxOutputBytes: 512, signal: AbortSignal.timeout(5000) };
  assert.equal((await engine.assess('<root>', budget)).outcome, 'REJECTED_INPUT');
  code = 'KSML-SYSTEM-001';
  assert.equal((await engine.assess('<root/>', budget)).outcome, 'FAILED');
  code = 'KSML-XML-004';
  const diagnostics = await engine.assess('<root/>', budget);
  assert.equal(diagnostics.outcome, 'COMPLETED');
  if (diagnostics.outcome === 'COMPLETED') assert.equal(diagnostics.canGenerate, false);
});
