import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { MeteredModels, MeteredModelOptions, ModelProcessor } from '../src/metered-models';
import { UsageService } from '../src/usage-service';
import { parseUsagePolicy } from '../src/usage-policy';
import { fixture, now } from './fixtures';

type Fixture = Awaited<ReturnType<typeof fixture>>;
const policy = parseUsagePolicy(JSON.stringify({
  revision: 'synthetic-model-test-policy',
  plans: { FREE: { units: 50_000, inputWeight: 2, outputWeight: 3, storageBytes: 1024 } },
}))!;
const developer = (role = 'developer') => new Request('http://local.test/models', {
  headers: { authorization: role },
});
const options: MeteredModelOptions = {
  revision: 'test-model-engine',
  proofKey: Buffer.alloc(32, 7),
  maxInputBytes: 1024,
  maxAssessmentOutputBytes: 256,
  maxGenerationOutputBytes: 128,
  timeoutMs: 10_000,
  clock: now,
};
const model = '<root name="设备管理"><cart weight="2"/></root>';
const report = 'KSML 评估完成';
const artifact = Uint8Array.from([0, 1, 192, 255]);
const charge = (input: string, outputBytes: number) => Buffer.byteLength(input, 'utf8') * 2 + outputBytes * 3;

const check = (name: string, run: (f: Fixture) => Promise<void>) => test(name, async () => {
  const f = await fixture();
  try { await run(f); } finally { await f.cleanup(); }
});

check('assessment and generation charge measured bytes while a matching proof reuses validation', async f => {
  const usage = new UsageService(f.service, policy);
  let assessed = 0, generated = 0;
  const processor: ModelProcessor = {
    async assess(input, budget) {
      assessed++;
      assert.equal(input, model);
      assert.equal(budget.maxOutputBytes, options.maxAssessmentOutputBytes);
      return { outcome: 'COMPLETED', report, canGenerate: true };
    },
    async generate(input, budget) {
      generated++;
      assert.equal(input, model);
      assert.equal(budget.maxOutputBytes, options.maxGenerationOutputBytes);
      return { outcome: 'COMPLETED', artifact };
    },
  };
  const models = new MeteredModels(usage, processor, options);
  const request = developer();
  const assessment = await models.assess(request, f.orgA, { model, operationKey: 'assess-1' });
  assert.equal(assessment.receipt.chargedUnits, charge(model, Buffer.byteLength(report)));
  assert.equal(assessment.result?.report, report);
  const assessmentProof = assessment.result?.assessmentProof;
  assert(assessmentProof);

  const generation = await models.generate(request, f.orgA, { model, assessmentProof, operationKey: 'generate-1' });
  assert.equal(generation.receipt.chargedUnits, charge(model, artifact.byteLength));
  assert.deepEqual(generation.result, { artifact: Buffer.from(artifact).toString('base64'), encoding: 'base64' });
  const replay = await models.generate(request, f.orgA, { model, assessmentProof, operationKey: 'generate-1' });
  assert.deepEqual(replay, { processed: false, receipt: generation.receipt });
  assert.equal(assessed, 1);
  assert.equal(generated, 1);
  const usageView = await usage.view(request, f.orgA);
  assert.equal(usageView.allowance.usedUnits, assessment.receipt.chargedUnits + generation.receipt.chargedUnits);
  const saved = readFileSync(f.runtime.filename);
  assert(!saved.includes(Buffer.from(model)) && !saved.includes(Buffer.from(report)) && !saved.includes(Buffer.from(assessmentProof)));
});

check('a new model, Organization, configuration or expired proof uses internal assessment without a separate charge', async f => {
  const usage = new UsageService(f.service, policy);
  let assessed = 0, generated = 0;
  let time = now();
  const processor: ModelProcessor = {
    async assess() { assessed++; return { outcome: 'COMPLETED', report, canGenerate: true }; },
    async generate() { generated++; return { outcome: 'COMPLETED', artifact }; },
  };
  const models = new MeteredModels(usage, processor, { ...options, clock: () => time });
  const request = developer();
  const first = await models.assess(request, f.orgA, { model, operationKey: 'assess' });
  const assessmentProof = first.result?.assessmentProof;
  assert(assessmentProof);
  const changedModel = model.replace('weight="2"', 'weight="3"');
  const changed = await models.generate(request, f.orgA, { model: changedModel, assessmentProof, operationKey: 'changed-model' });
  assert.equal(changed.receipt.chargedUnits, charge(changedModel, artifact.byteLength));
  const otherOrg = await models.generate(developer('outsider'), f.orgB, { model, assessmentProof, operationKey: 'same-model' });
  assert.equal(otherOrg.receipt.chargedUnits, charge(model, artifact.byteLength));

  const upgraded = new MeteredModels(usage, processor, { ...options, revision: 'test-model-engine-v2' });
  const changedConfig = await upgraded.generate(request, f.orgA, { model, assessmentProof, operationKey: 'changed-processor' });
  assert.equal(changedConfig.receipt.chargedUnits, charge(model, artifact.byteLength));
  time += 10 * 60_000;
  const expired = await models.generate(request, f.orgA, { model, assessmentProof, operationKey: 'expired-proof' });
  assert.equal(expired.receipt.chargedUnits, charge(model, artifact.byteLength));

  assert.equal(assessed, 5);
  assert.equal(generated, 4);
  assert.equal((await usage.view(developer('outsider'), f.orgB)).allowance.usedUnits, otherOrg.receipt.chargedUnits);
  assert.equal((await usage.view(request, f.orgA)).allowance.usedUnits,
    first.receipt.chargedUnits + changed.receipt.chargedUnits + changedConfig.receipt.chargedUnits + expired.receipt.chargedUnits);
});

check('assessment findings are billable and invalid inputs, blocked generation and oversized output are released', async f => {
  const usage = new UsageService(f.service, policy);
  const diagnostics = 'Test model violates a field constraint';
  const request = developer();
  let outputBytes = 0;
  let mode: 'invalid' | 'findings' | 'valid' = 'findings';
  let generateCalls = 0;
  const processor: ModelProcessor = {
    async assess() {
      return mode === 'invalid'
        ? { outcome: 'REJECTED_INPUT' }
        : { outcome: 'COMPLETED', report: diagnostics, canGenerate: mode === 'valid' };
    },
    async generate() {
      generateCalls++;
      return { outcome: 'COMPLETED', artifact: new Uint8Array(outputBytes) };
    },
  };
  const models = new MeteredModels(usage, processor, options);
  const findings = await models.assess(request, f.orgA, { model, operationKey: 'findings' });
  assert.equal(findings.receipt.chargedUnits, charge(model, Buffer.byteLength(diagnostics)));
  assert.equal(findings.result?.assessmentProof, undefined);
  const blocked = await models.generate(request, f.orgA, { model, operationKey: 'blocked' });
  assert.equal(blocked.receipt.resultCode, 'REJECTED_INPUT');
  assert.equal(blocked.receipt.chargedUnits, 0);
  assert.equal(generateCalls, 0);

  mode = 'invalid';
  const rejected = await models.assess(request, f.orgA, { model, operationKey: 'invalid' });
  assert.equal(rejected.receipt.chargedUnits, 0);
  assert.equal(rejected.receipt.resultCode, 'REJECTED_INPUT');
  mode = 'valid';
  outputBytes = options.maxGenerationOutputBytes + 1;
  const oversized = await models.generate(request, f.orgA, { model, operationKey: 'oversized-output' });
  assert.equal(oversized.receipt.resultCode, 'FAILED');
  assert.equal(oversized.receipt.chargedUnits, 0);
  assert.equal(oversized.result, undefined);
  assert.equal(generateCalls, 1);
  await assert.rejects(models.generate(request, f.orgA, { model, operationKey: 'client-units', outputUnits: 0 }),
    { code: 'INVALID_MODEL_OPERATION' });
  await assert.rejects(models.assess(request, f.orgA, { model: '世'.repeat(350), operationKey: 'oversized-input' }),
    { code: 'MODEL_INPUT_TOO_LARGE' });
  const used = (await usage.view(request, f.orgA)).allowance;
  assert.equal(used.usedUnits, findings.receipt.chargedUnits);
  assert.equal(used.reservedUnits, 0);
});
