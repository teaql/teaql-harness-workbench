import { PriceSpec, providerId } from './billing-contracts';
import { parseUsagePolicy } from './usage-policy';
export function billingConfig(env: NodeJS.ProcessEnv = process.env) {
  if (env.PADDLE_ENVIRONMENT && env.PADDLE_ENVIRONMENT !== 'sandbox') throw new Error('Only Paddle Sandbox is supported');
  const apiKey = env.PADDLE_SANDBOX_API_KEY;
  const webhookSecret = env.PADDLE_SANDBOX_WEBHOOK_SECRET;
  if (!apiKey || !webhookSecret) throw new Error('Configure Sandbox API key and webhook secret locally');
  const prices: PriceSpec[] = [];
  for (const plan of ['PLUS','PRO','MAX'] as const) for (const interval of ['month','year'] as const) {
    const priceId = env[`PADDLE_SANDBOX_${plan}_${interval.toUpperCase()}_PRICE_ID`];
    if (priceId) prices.push({ priceId: providerId(priceId,'pri'), plan, interval });
  }
  if (!prices.length) throw new Error('Configure at least one Sandbox price');
  const port = Number(env.BILLING_PORT ?? 3002);
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('Invalid Billing port');
  const operatorKey = env.BILLING_OPERATOR_KEY || undefined;
  if (operatorKey && (operatorKey.length < 32 || operatorKey.length > 256)) {
    throw new Error('BILLING_OPERATOR_KEY must have between 32 and 256 characters');
  }
  const usagePolicy = parseUsagePolicy(env.BILLING_USAGE_POLICY_JSON);
  if (usagePolicy && prices.some(price => !usagePolicy.plans[price.plan])) {
    throw new Error('Configure an allowance for each offered plan');
  }
  const processorUrl = env.BILLING_MODEL_PROCESSOR_URL || undefined;
  const processorRevision = env.BILLING_MODEL_PROCESSOR_REVISION || undefined;
  const proofSecret = env.BILLING_MODEL_PROOF_KEY || undefined;
  if (processorUrl && (!usagePolicy || !processorRevision || !proofSecret || !/^[A-Za-z0-9_-]{43,128}$/.test(proofSecret))) {
    throw new Error('Configure the usage policy, processor revision and strong assessment proof key');
  }
  const legacyNotifications = new Map<string, string>();
  for (const pair of (env.PADDLE_SANDBOX_LEGACY_NOTIFICATIONS || '').split(',').filter(Boolean)) {
    const [event, notification, ...extra] = pair.split(':');
    if (extra.length || legacyNotifications.has(event)) throw new Error('Invalid legacy notification mapping');
    legacyNotifications.set(providerId(event, 'evt'), providerId(notification, 'ntf'));
  }
  return { apiKey, webhookSecret, prices, port, legacyNotifications, database: env.BILLING_DATABASE ?? './billing.sqlite',
    iamOrigin: env.IAM_ORIGIN ?? 'http://127.0.0.1:3000', usagePolicy, operatorKey,
    planChanges: env.BILLING_SANDBOX_PLAN_CHANGES === 'enabled',
    modelProcessor: processorUrl && processorRevision && proofSecret ? {
      endpoint: processorUrl, revision: processorRevision, proofKey: Buffer.from(proofSecret, 'base64url'),
      maxInputBytes: 128 * 1024,
      maxAssessmentOutputBytes: 128 * 1024,
      maxGenerationOutputBytes: 512 * 1024,
      timeoutMs: 20_000,
    } : undefined };
}
