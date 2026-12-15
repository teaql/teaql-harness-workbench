import type { Assessment, Generation, ModelProcessor, ModelProcessorBudget } from './metered-models';

/** The first product sends the single supplied model to TeaQL's own code generation service. */
export class TeaQLModelProcessor implements ModelProcessor {
  private readonly endpoint: URL;

  constructor(endpoint: string, private readonly transport: typeof fetch = fetch) {
    const url = new URL(endpoint);
    if (url.href !== 'https://api.teaql.io/latest/' &&
      !(url.protocol === 'http:' && url.hostname === '127.0.0.1' && !!url.port && url.pathname.endsWith('/') &&
      !url.username && !url.password && !url.hash && !url.search)) {
      throw new Error('Use the official TeaQL endpoint or an explicitly configured loopback engine');
    }
    this.endpoint = url;
  }

  async assess(model: string, budget: ModelProcessorBudget): Promise<Assessment> {
    const response = await this.process('evaluate', model, budget);
    if (response.outcome !== 'COMPLETED') return response;
    if (!response.type.startsWith('text/markdown')) return { outcome: 'FAILED' };
    try {
      const report = new TextDecoder('utf-8', { fatal: true }).decode(response.bytes);
      const summary = /^(?:<!-- ephemeral -->\r?\n)?# KSML Evaluation Report\r?\n[^\r\n]*Summary\r?\n- \*\*Errors\*\*: (\d+)\r?\n- \*\*Warnings\*\*: (\d+)\r?\n- \*\*Suggestions\*\*: (\d+)/.exec(report);
      if (!summary) return { outcome: 'FAILED' };
      if (/^\| `KSML-SYSTEM-\d+` \|/m.test(report)) return { outcome: 'FAILED' };
      if (/^\| `KSML-XML-00[13]` \|/m.test(report)) return { outcome: 'REJECTED_INPUT' };
      return { outcome: 'COMPLETED', report, canGenerate: summary.slice(1).every(value => value === '0') };
    } catch {
      return { outcome: 'FAILED' };
    }
  }

  async generate(model: string, budget: ModelProcessorBudget): Promise<Generation> {
    const response = await this.process('typescript-lib-core', model, budget);
    if (response.outcome !== 'COMPLETED') return response;
    const magic = Buffer.from(response.bytes.subarray(0, 4));
    return (response.type.startsWith('application/zip') || response.type.startsWith('application/octet-stream')) &&
      magic.equals(Buffer.from([0x50, 0x4b, 0x03, 0x04]))
      ? { outcome: 'COMPLETED', artifact: response.bytes } : { outcome: 'FAILED' };
  }

  private async process(operation: 'evaluate' | 'typescript-lib-core', model: string, budget: ModelProcessorBudget) {
    if (!model.trimStart().startsWith('<') || /<!DOCTYPE\b|<!ENTITY\b/i.test(model)) {
      return { outcome: 'REJECTED_INPUT' as const };
    }
    const data = new FormData();
    data.set('file', new Blob([model], { type: 'application/xml' }), 'model.xml');
    const response = await this.transport(new URL(operation, this.endpoint), {
      method: 'POST', body: data, redirect: 'error', signal: budget.signal,
    });
    if (!response.ok || !response.body) {
      await response.body?.cancel();
      return { outcome: response.status === 400 || response.status === 422 ? 'REJECTED_INPUT' as const : 'FAILED' as const };
    }
    const reader = response.body.getReader();
    const chunks: Uint8Array[] = [];
    let total = 0;
    try {
      for (;;) {
        const result = await reader.read();
        if (result.done) break;
        total += result.value.byteLength;
        if (total > budget.maxOutputBytes) {
          await reader.cancel();
          return { outcome: 'FAILED' as const };
        }
        chunks.push(result.value);
      }
      return { outcome: 'COMPLETED' as const, bytes: Buffer.concat(chunks, total), type: response.headers.get('content-type') ?? '' };
    } finally {
      reader.releaseLock();
    }
  }
}
