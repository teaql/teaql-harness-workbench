import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import { BillingError, object } from './billing-contracts';
import { stableUsageKey } from './usage-accounting';
import { units } from './usage-policy';
import { UsageService } from './usage-service';

type ProcessorFailure = { outcome: 'REJECTED_INPUT' | 'FAILED' };
export type Assessment = ProcessorFailure | { outcome: 'COMPLETED'; report: string; canGenerate: boolean };
export type Generation = ProcessorFailure | { outcome: 'COMPLETED'; artifact: Uint8Array };
export type ModelProcessorBudget = Readonly<{ maxOutputBytes: number; signal: AbortSignal }>;

/** A configured server-side engine. Accepted assessments include domain diagnostics. */
export interface ModelProcessor {
  assess(ksml: string, budget: ModelProcessorBudget): Promise<Assessment>;
  generate(ksml: string, budget: ModelProcessorBudget): Promise<Generation>;
}

export interface MeteredModelOptions {
  /** Stable, trusted identity of both engine behavior and selected generation configuration. */
  revision: string;
  proofKey: Uint8Array;
  maxInputBytes: number;
  maxAssessmentOutputBytes: number;
  maxGenerationOutputBytes: number;
  timeoutMs: number;
  clock?: () => number;
}

export type MeteredModelResult<T> = Pick<Awaited<ReturnType<UsageService['execute']>>, 'receipt' | 'processed'> & {
  result?: T;
};
export type MeteredAssessment = { report: string; assessmentProof?: string };
export type MeteredGeneration = { artifact: string; encoding: 'base64' };

const proofLifetimeMs = 10 * 60_000;
const byteLimits = { input: 4 * 1024 * 1024, assessment: 4 * 1024 * 1024, generation: 64 * 1024 * 1024 };

function boundedBytes(value: unknown, limit: number, error: string): number {
  if (!units(value, 1) || value > limit) throw new Error(error);
  return value;
}

export class MeteredModels {
  private readonly proofKey: Buffer;
  private readonly revision: string;
  private readonly maxInputBytes: number;
  private readonly maxAssessmentOutputBytes: number;
  private readonly maxGenerationOutputBytes: number;
  private readonly timeoutMs: number;
  private readonly now: () => number;

  constructor(private readonly usage: UsageService, private readonly processor: ModelProcessor, options: MeteredModelOptions) {
    if (!/^[A-Za-z0-9._:-]{1,128}$/.test(options.revision) || !(options.proofKey instanceof Uint8Array) || options.proofKey.length < 32) {
      throw new Error('Specify a stable model processor revision and a strong assessment proof key');
    }
    this.proofKey = Buffer.from(options.proofKey);
    this.revision = options.revision;
    this.maxInputBytes = boundedBytes(options.maxInputBytes, byteLimits.input, 'Invalid processor input limit');
    this.maxAssessmentOutputBytes = boundedBytes(options.maxAssessmentOutputBytes, byteLimits.assessment, 'Invalid assessment output limit');
    this.maxGenerationOutputBytes = boundedBytes(options.maxGenerationOutputBytes, byteLimits.generation, 'Invalid generation output limit');
    this.timeoutMs = boundedBytes(options.timeoutMs, 120_000, 'Invalid processor timeout');
    this.now = options.clock ?? Date.now;
  }

  private input(value: unknown, kind: 'ASSESS' | 'GENERATE') {
    const input = object(value);
    const keys = kind === 'ASSESS' ? ['operationKey', 'model'] : ['operationKey', 'model', 'assessmentProof'];
    if (Object.keys(input).some(key => !keys.includes(key)) || typeof input.operationKey !== 'string' ||
      !stableUsageKey(input.operationKey) || typeof input.model !== 'string' || !input.model.trim() ||
      (input.assessmentProof !== undefined && (typeof input.assessmentProof !== 'string' || input.assessmentProof.length > 96))) {
      throw new BillingError(400, 'INVALID_MODEL_OPERATION');
    }
    const inputUnits = Buffer.byteLength(input.model, 'utf8');
    if (inputUnits > this.maxInputBytes) throw new BillingError(413, 'MODEL_INPUT_TOO_LARGE');
    if (Buffer.from(input.model, 'utf8').toString('utf8') !== input.model) throw new BillingError(400, 'INVALID_MODEL_ENCODING');
    const workFingerprint = createHash('sha256').update(this.revision).update('\0').update(input.model, 'utf8').digest('hex');
    return { operationKey: input.operationKey, kind, workFingerprint, inputUnits,
      maxOutputUnits: kind === 'ASSESS' ? this.maxAssessmentOutputBytes : this.maxGenerationOutputBytes,
      model: input.model, assessmentProof: input.assessmentProof as string | undefined };
  }

  private proofSignature(organization: string, fingerprint: string, expiry: number) {
    return createHmac('sha256', this.proofKey)
      .update(JSON.stringify(['model-assessment-proof-v1', organization, fingerprint, expiry]))
      .digest();
  }

  private issueProof(organization: string, fingerprint: string) {
    const expiry = this.now() + proofLifetimeMs;
    if (!Number.isSafeInteger(expiry) || expiry <= 0) throw new BillingError(503, 'INVALID_ASSESSMENT_CLOCK');
    return 'v1.' + expiry + '.' + this.proofSignature(organization, fingerprint, expiry).toString('base64url');
  }

  private acceptsProof(proof: string | undefined, organization: string, fingerprint: string) {
    if (!proof) return false;
    const match = /^v1\.([0-9]{1,16})\.([A-Za-z0-9_-]{43})$/.exec(proof);
    if (!match) return false;
    const expiry = Number(match[1]);
    const now = this.now();
    if (!Number.isSafeInteger(expiry) || !Number.isSafeInteger(now) || expiry <= now || expiry > now + proofLifetimeMs) {
      return false;
    }
    const actual = Buffer.from(match[2], 'base64url');
    const expected = this.proofSignature(organization, fingerprint, expiry);
    return actual.length === expected.length && timingSafeEqual(expected, actual);
  }

  private signal(request: Request) {
    return AbortSignal.any([request.signal, AbortSignal.timeout(this.timeoutMs)]);
  }

  private measureReport(report: unknown, limit: number) {
    if (typeof report !== 'string') return null;
    const bytes = Buffer.byteLength(report, 'utf8');
    return bytes <= limit ? bytes : null;
  }

  async assess(request: Request, organization: string, body: unknown): Promise<MeteredModelResult<MeteredAssessment>> {
    const { model, assessmentProof: _proof, ...command } = this.input(body, 'ASSESS');
    return this.usage.execute<MeteredAssessment>(request, organization, command, async budget => {
      const signal = this.signal(request);
      if (signal.aborted) return { outcome: 'FAILED' };
      const assessment = await this.processor.assess(model, { maxOutputBytes: budget.maxOutputUnits, signal });
      if (signal.aborted) return { outcome: 'FAILED' };
      if (assessment.outcome !== 'COMPLETED') return assessment;
      const outputUnits = this.measureReport(assessment.report, budget.maxOutputUnits);
      if (outputUnits === null || typeof assessment.canGenerate !== 'boolean') return { outcome: 'FAILED' };
      const result = assessment.canGenerate ? { report: assessment.report,
        assessmentProof: this.issueProof(organization, command.workFingerprint) } : { report: assessment.report };
      return { outcome: 'COMPLETED', result, outputUnits };
    });
  }

  async generate(request: Request, organization: string, body: unknown): Promise<MeteredModelResult<MeteredGeneration>> {
    const { model, assessmentProof, ...command } = this.input(body, 'GENERATE');
    return this.usage.execute<MeteredGeneration>(request, organization, command, async budget => {
      const signal = this.signal(request);
      if (signal.aborted) return { outcome: 'FAILED' };
      if (!this.acceptsProof(assessmentProof, organization, command.workFingerprint)) {
        const assessment = await this.processor.assess(model, { maxOutputBytes: this.maxAssessmentOutputBytes, signal });
        if (signal.aborted) return { outcome: 'FAILED' };
        if (assessment.outcome !== 'COMPLETED') return assessment;
        if (this.measureReport(assessment.report, this.maxAssessmentOutputBytes) === null ||
            typeof assessment.canGenerate !== 'boolean') return { outcome: 'FAILED' };
        if (!assessment.canGenerate) return { outcome: 'REJECTED_INPUT' };
      }
      const generation = await this.processor.generate(model, { maxOutputBytes: budget.maxOutputUnits, signal });
      if (signal.aborted) return { outcome: 'FAILED' };
      if (generation.outcome !== 'COMPLETED') return generation;
      const artifact = generation.artifact;
      if (!(artifact instanceof Uint8Array) || artifact.byteLength === 0 || artifact.byteLength > budget.maxOutputUnits) {
        return { outcome: 'FAILED' };
      }
      return { outcome: 'COMPLETED', result: { encoding: 'base64', artifact: Buffer.from(artifact).toString('base64') },
        outputUnits: artifact.byteLength };
    });
  }
}
