import { PriceSpec, providerId } from './billing-contracts';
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
  return { apiKey, webhookSecret, prices, port, database: env.BILLING_DATABASE ?? './billing.sqlite',
    iamOrigin: env.IAM_ORIGIN ?? 'http://127.0.0.1:3000' };
}
