import { BillingError, object, providerId, SubscriptionLifecycle } from './billing-contracts';

export async function sandboxRequest(
  apiKey: string, transport: typeof fetch, path: string, errorCode: string,
  options: { method?: 'POST' | 'PATCH'; body?: object; timeout?: number } = {},
): Promise<Record<string, unknown>> {
  return object(await readSandboxData(apiKey, transport, path, errorCode, options));
}

export async function readSandboxData(
  apiKey: string, transport: typeof fetch, path: string, errorCode: string,
  options: { method?: 'POST' | 'PATCH'; body?: object; timeout?: number } = {},
): Promise<unknown> {
  try {
    const response = await transport('https://sandbox-api.paddle.com' + path, {
      method: options.method ?? 'GET',
      headers: {
        Authorization: 'Bearer ' + apiKey,
        ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      },
      body: options.body ? JSON.stringify(options.body) : undefined,
      signal: AbortSignal.timeout(options.timeout ?? 2500),
      redirect: 'error',
    });
    if (!response.ok || !response.body) throw new BillingError(502, errorCode);
    const reader = response.body.getReader();
    try {
      const chunks: Uint8Array[] = [];
      let length = 0;
      for (;;) {
        const result = await reader.read();
        if (result.done) break;
        length += result.value.length;
        if (length > 131072) {
          await reader.cancel();
          throw new BillingError(502, errorCode);
        }
        chunks.push(result.value);
      }
      return object(JSON.parse(Buffer.concat(chunks).toString('utf8'))).data;
    } finally {
      reader.releaseLock();
    }
  } catch {
    throw new BillingError(502, errorCode);
  }
}

export function projectLifecycle(data: Record<string, unknown>, subscriptionId: string): SubscriptionLifecycle {
  const status = data.status as SubscriptionLifecycle['status'];
  if (data.id !== subscriptionId || !['trialing', 'active', 'past_due', 'paused', 'canceled'].includes(status) ||
      data.collection_mode !== 'automatic' || data.currency_code !== 'USD' ||
      !Array.isArray(data.items) || data.items.length !== 1) {
    throw new BillingError(502, 'INVALID_PADDLE_SUBSCRIPTION');
  }
  const item = object(data.items[0]);
  const periodEndsAt = data.current_billing_period == null ? null : object(data.current_billing_period).ends_at;
  if (item.quantity !== 1 ||
      (periodEndsAt == null ? status === 'active' : typeof periodEndsAt !== 'string' || !Number.isFinite(Date.parse(periodEndsAt)))) {
    throw new BillingError(502, 'INVALID_PADDLE_SUBSCRIPTION');
  }
  return {
    subscriptionId,
    customerId: providerId(data.customer_id, 'ctm'),
    priceId: providerId(object(item.price).id, 'pri'),
    status,
    periodEndsAt: periodEndsAt as string | null,
  };
}
