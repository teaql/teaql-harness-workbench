import { BillingError, object, providerId } from './billing-contracts';
import { projectLifecycle, readSandboxData, sandboxRequest } from './paddle-billing-transport';

export type ChangeMode = 'prorated_immediately' | 'do_not_bill';

export function minorUnits(value: unknown): number {
  if (typeof value !== 'string' || !/^\d{1,9}$/.test(value)) throw new BillingError(502, 'INVALID_PROVIDER_AMOUNT');
  return Number(value);
}

function changeBody(priceId: string, mode: ChangeMode) {
  return {
    items: [{ price_id: providerId(priceId, 'pri'), quantity: 1 }],
    proration_billing_mode: mode,
    on_payment_failure: 'prevent_change',
  };
}

export class PaddleCommercial {
  constructor(private readonly key: string, private readonly transport: typeof fetch = fetch) {
    if (!key || key.includes('live')) throw new BillingError(503, 'SANDBOX_API_KEY_REQUIRED');
  }

  private read(path: string, code: string) {
    return sandboxRequest(this.key, this.transport, path, code);
  }

  async changeBinding(subscriptionId: string) {
    const key = providerId(subscriptionId, 'sub');
    const data = await this.read('/subscriptions/' + key, 'PADDLE_SUBSCRIPTION_UNAVAILABLE');
    const period = data.current_billing_period == null ? null : object(data.current_billing_period);
    return { ...projectLifecycle(data, key),
      periodStartsAt: typeof period?.starts_at === 'string' ? period.starts_at : null,
      scheduledChange: data.scheduled_change != null };
  }

  async previewChange(subscriptionId: string, priceId: string, mode: ChangeMode) {
    const key = providerId(subscriptionId, 'sub');
    const data = await sandboxRequest(this.key, this.transport, '/subscriptions/' + key + '/preview',
      'PLAN_CHANGE_PREVIEW_UNAVAILABLE', { method: 'PATCH', body: changeBody(priceId, mode) });
    const binding = projectLifecycle(data, key);
    if (binding.priceId !== priceId || binding.status !== 'active' || data.scheduled_change != null) {
      throw new BillingError(409, 'PLAN_CHANGE_PREVIEW_MISMATCH');
    }
    const immediate = data.immediate_transaction;
    const totals = immediate == null ? null : object(object(object(immediate).details).totals);
    if ((mode === 'prorated_immediately') !== Boolean(totals)) {
      throw new BillingError(409, 'PLAN_CHANGE_PREVIEW_MISMATCH');
    }
    return { ...binding, amountDueMinor: totals ? minorUnits(totals.grand_total) : 0 };
  }

  async applyChange(subscriptionId: string, priceId: string, mode: ChangeMode) {
    const key = providerId(subscriptionId, 'sub');
    const data = await sandboxRequest(this.key, this.transport, '/subscriptions/' + key,
      'PLAN_CHANGE_OUTCOME_UNCERTAIN', { method: 'PATCH', body: changeBody(priceId, mode), timeout: 12_000 });
    return projectLifecycle(data, key);
  }

  async paidTransaction(transactionId: string) {
    const key = providerId(transactionId, 'txn');
    const data = await this.read('/transactions/' + key, 'PADDLE_TRANSACTION_UNAVAILABLE');
    if (data.id !== key || data.status !== 'completed' || data.currency_code !== 'USD' ||
      data.collection_mode !== 'automatic' || !Array.isArray(data.items) || data.items.length !== 1) {
      throw new BillingError(409, 'REFUND_REQUIRES_REVIEW');
    }
    const item = object(data.items[0]);
    const totals = object(object(data.details).totals);
    if (item.quantity !== 1 || minorUnits(totals.credit) !== 0) {
      throw new BillingError(409, 'REFUND_REQUIRES_REVIEW');
    }
    return {
      transactionId: key,
      subscriptionId: providerId(data.subscription_id, 'sub'),
      customerId: providerId(data.customer_id, 'ctm'),
      priceId: providerId(object(item.price).id, 'pri'),
      paidMinor: minorUnits(totals.total) - minorUnits(totals.tax),
      origin: data.origin,
      period: data.billing_period == null ? null : object(data.billing_period),
    };
  }

  async refundAdjustment(transactionId: string, adjustmentId: string) {
    const key = providerId(transactionId, 'txn');
    const refund = providerId(adjustmentId, 'adj');
    const filters = new URLSearchParams({ transaction_id: key, id: refund });
    const data = await readSandboxData(this.key, this.transport, '/adjustments?' + filters,
      'PADDLE_ADJUSTMENT_UNAVAILABLE');
    if (!Array.isArray(data) || data.length !== 1) throw new BillingError(409, 'REFUND_ADJUSTMENT_UNCONFIRMED');
    const adjustment = object(data[0]);
    if (adjustment.id !== refund || adjustment.transaction_id !== key) {
      throw new BillingError(409, 'REFUND_ADJUSTMENT_UNCONFIRMED');
    }
    return adjustment;
  }
}
