import { BillingError, object, providerId } from './billing-contracts';
export interface CancellationSnapshot {
  subscriptionId: string; customerId: string; priceId: string;
  status: 'active' | 'canceled'; periodEndsAt: string | null;
  scheduledCancelAt: string | null;
}
export interface CancellationGateway {
  cancellationState(subscriptionId: string): Promise<CancellationSnapshot>;
  cancelAtPeriodEnd(subscriptionId: string): Promise<CancellationSnapshot>;
}
function date(value: unknown): string {
  if (typeof value !== 'string' || !Number.isFinite(Date.parse(value))) throw new BillingError(503, 'INVALID_CANCELLATION_RESPONSE');
  return value;
}
/** Allowlisted projection. Never return management URLs or the raw provider entity. */
function project(value: unknown): CancellationSnapshot {
  const data = object(object(value).data);
  if (!['active', 'canceled'].includes(String(data.status)) || data.currency_code !== 'USD' ||
    data.collection_mode !== 'automatic' || !Array.isArray(data.items) || data.items.length !== 1) {
    throw new BillingError(409, 'UNSUPPORTED_CANCELLATION_STATE');
  }
  const item = object(data.items[0]), price = object(item.price), cycle = object(price.billing_cycle);
  if (item.quantity !== 1 || !['month', 'year'].includes(String(cycle.interval)) || cycle.frequency !== 1 || price.trial_period != null) {
    throw new BillingError(409, 'UNSUPPORTED_CANCELLATION_STATE');
  }
  const period = data.current_billing_period == null ? null : object(data.current_billing_period);
  const periodEndsAt = period ? date(period.ends_at) : null;
  if (data.status === 'active' && !periodEndsAt) throw new BillingError(503, 'INVALID_CANCELLATION_RESPONSE');
  let scheduledCancelAt: string | null = null;
  if (data.scheduled_change != null) {
    const change = object(data.scheduled_change);
    if (change.action !== 'cancel') throw new BillingError(409, 'UNSUPPORTED_SCHEDULED_CHANGE');
    scheduledCancelAt = date(change.effective_at);
    if (!periodEndsAt || Date.parse(scheduledCancelAt) !== Date.parse(periodEndsAt)) throw new BillingError(409, 'UNSUPPORTED_SCHEDULED_CHANGE');
  }
  return { subscriptionId: providerId(data.id, 'sub'), customerId: providerId(data.customer_id, 'ctm'),
    priceId: providerId(price.id, 'pri'), status: data.status as 'active' | 'canceled', periodEndsAt, scheduledCancelAt };
}
export async function cancellationRequest(apiKey: string, transport: typeof fetch, subscriptionId: string, cancel: boolean) {
  providerId(subscriptionId, 'sub');
  const uncertain = () => new BillingError(503, cancel ? 'CANCELLATION_OUTCOME_UNCERTAIN' : 'CANCELLATION_STATUS_UNAVAILABLE');
  let response: Response;
  try {
    response = await transport('https://sandbox-api.paddle.com/subscriptions/' + subscriptionId + (cancel ? '/cancel' : ''), {
      method: cancel ? 'POST' : 'GET', redirect: 'error', signal: AbortSignal.timeout(2500),
      headers: { Authorization: 'Bearer ' + apiKey, ...(cancel ? { 'Content-Type': 'application/json' } : {}) },
      ...(cancel ? { body: JSON.stringify({ effective_from: 'next_billing_period' }) } : {}),
    });
  } catch { throw uncertain(); }
  if (!response.ok) throw cancel && response.status >= 400 && response.status < 500
    ? new BillingError(409, 'PADDLE_CANCELLATION_REJECTED') : uncertain();
  const reader = response.body?.getReader(); if (!reader) throw uncertain();
  const chunks: Uint8Array[] = []; let size = 0;
  try {
    for (;;) { const result = await reader.read(); if (result.done) break; size += result.value.byteLength;
      if (size > 65536) { await reader.cancel(); throw uncertain(); } chunks.push(result.value); }
    const snapshot = project(JSON.parse(Buffer.concat(chunks).toString('utf8')));
    if (snapshot.subscriptionId !== subscriptionId) throw uncertain();
    return snapshot;
  } catch (error) {
    if (!cancel && error instanceof BillingError && error.status === 409) throw error;
    throw uncertain();
  } finally { reader.releaseLock(); }
}
