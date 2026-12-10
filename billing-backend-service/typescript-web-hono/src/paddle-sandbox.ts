import { createHmac, timingSafeEqual } from 'node:crypto';
import { cancellationRequest } from './paddle-cancellation';
import { BillingError, PaddleGateway, PriceSpec, object, providerId } from './billing-contracts';
/** Real Sandbox transport, never a live endpoint. Test adapters are injected separately. */
export class PaddleSandbox implements PaddleGateway {
  constructor(private readonly apiKey: string, private readonly transport: typeof fetch = fetch) {
    if (!apiKey || apiKey.includes('live')) throw new BillingError(503, 'SANDBOX_API_KEY_REQUIRED');
  }
  async cancellationState(subscriptionId: string) { return cancellationRequest(this.apiKey, this.transport, subscriptionId, false); }
  async cancelAtPeriodEnd(subscriptionId: string) { return cancellationRequest(this.apiKey, this.transport, subscriptionId, true); }
  async subscription(subscriptionId: string) {
    providerId(subscriptionId, 'sub');
    let response: Response;
    try {
      response = await this.transport('https://sandbox-api.paddle.com/subscriptions/' + subscriptionId, {
        headers: { Authorization: 'Bearer ' + this.apiKey }, signal: AbortSignal.timeout(2000), redirect: 'error',
      });
    } catch { throw new BillingError(503, 'PADDLE_SUBSCRIPTION_UNAVAILABLE'); }
    if (!response.ok) throw new BillingError(503, 'PADDLE_SUBSCRIPTION_UNAVAILABLE');
    const data = object(object(await response.json()).data);
    if (data.id !== subscriptionId || data.status !== 'active' || data.currency_code !== 'USD' ||
      data.collection_mode !== 'automatic' || !Array.isArray(data.items) || data.items.length !== 1) {
      throw new BillingError(503, 'PADDLE_SUBSCRIPTION_NOT_ACTIVE');
    }
    const item = object(data.items[0]); const price = object(item.price); const period = object(data.current_billing_period);
    if (item.quantity !== 1 || typeof period.starts_at !== 'string' || typeof period.ends_at !== 'string') {
      throw new BillingError(503, 'INVALID_SUBSCRIPTION_PERIOD');
    }
    return { subscriptionId, customerId: providerId(data.customer_id,'ctm'),
      priceId: providerId(price.id,'pri'), startsAt: period.starts_at, endsAt: period.ends_at };
  }
  async create(price: PriceSpec, correlationKey: string) {
    let response: Response;
    try {
      response = await this.transport('https://sandbox-api.paddle.com/transactions', {
        method: 'POST', signal: AbortSignal.timeout(10_000),
        headers: { Authorization: 'Bearer ' + this.apiKey, 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: [{ price_id: price.priceId, quantity: 1 }],
          collection_mode: 'automatic', custom_data: { checkout_key: correlationKey } }),
      });
    } catch { throw new BillingError(502, 'PADDLE_CREATE_UNCERTAIN'); }
    if (!response.ok) throw new BillingError(502, 'PADDLE_CREATE_REJECTED');
    const data = object(object(await response.json()).data);
    const transactionId = providerId(data.id, 'txn');
    const checkoutUrl = object(data.checkout).url;
    if (typeof checkoutUrl !== 'string' || new URL(checkoutUrl).protocol !== 'https:') {
      throw new BillingError(502, 'PADDLE_CHECKOUT_URL_MISSING');
    }
    return { transactionId, checkoutUrl };
  }
}
export function verifySignature(raw: string, header: string | null, secret: string, nowMs = Date.now()): void {
  if (!secret) throw new BillingError(503, 'WEBHOOK_SECRET_REQUIRED');
  if (!header || header.length > 1024) throw new BillingError(401, 'INVALID_SIGNATURE');
  const parts = header.split(';').map(p => p.trim().split('='));
  const timestamps = parts.filter(([name]) => name === 'ts');
  const signatures = parts.filter(([name]) => name === 'h1').map(([, value]) => value);
  const ts = timestamps[0]?.[1];
  if (timestamps.length !== 1 || !ts || !/^\d{10}$/.test(ts) || signatures.length < 1 || signatures.length > 3 ||
    Math.abs(Math.floor(nowMs / 1000) - Number(ts)) > 5) throw new BillingError(401, 'INVALID_SIGNATURE');
  const expected = createHmac('sha256', secret).update(ts + ':' + raw).digest();
  if (!signatures.some(h => /^[a-f0-9]{64}$/.test(h ?? '') && timingSafeEqual(expected, Buffer.from(h, 'hex')))) {
    throw new BillingError(401, 'INVALID_SIGNATURE');
  }
}
