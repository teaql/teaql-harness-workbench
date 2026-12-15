import { Q } from './generated/Q';
import { E } from './generated/E';
import { BillingRuntime } from './billing-runtime';
import { BillingError, SubscriptionSource, object } from './billing-contracts';
/** Provider I/O occurs before the write transaction; the handler rechecks binding in it. */
export async function resolvePeriod(runtime: BillingRuntime, source: SubscriptionSource | undefined,
  data: Record<string,unknown>, correlation: string, transactionId: string,
  subscriptionId: string, customerId: string, priceId: string, occurredAt: string) {
  if (data.billing_period != null) return object(data.billing_period);
  const intent = await Q.checkoutIntents().withCorrelationKeyIs(correlation).limit(1)
    .comment('Verify checkout before provider reconciliation').purpose('Avoid fetching subscription data for unbound payment events').executeForOne(runtime.context());
  if (!intent || E.checkoutIntent(intent).priceKey().eval() !== priceId) {
    throw new BillingError(409, 'CHECKOUT_MISMATCH');
  }
  const checkout = E.checkoutIntent(intent);
  const state = String(checkout.checkoutStateId().eval());
  if (state === '1001') throw new BillingError(503, 'CHECKOUT_BINDING_PENDING');
  if (!['1002', '1003'].includes(state) || checkout.providerTransactionKey().eval() !== transactionId) {
    throw new BillingError(409, 'CHECKOUT_MISMATCH');
  }
  if (!source) throw new BillingError(503,'BILLING_PERIOD_RECONCILIATION_REQUIRED');
  const period = await source.subscription(subscriptionId);
  if (period.subscriptionId !== subscriptionId || period.customerId !== customerId || period.priceId !== priceId) {
    throw new BillingError(409,'SUBSCRIPTION_BINDING_CONFLICT');
  }
  const paidAt = Date.parse(occurredAt);
  if (!(Date.parse(period.startsAt) <= paidAt && paidAt < Date.parse(period.endsAt))) {
    // A subscription read only shows its current period, which may have advanced
    // since the signed initial payment. Do not attach that later period to it.
    throw new BillingError(503, 'BILLING_PERIOD_RECONCILIATION_REQUIRED');
  }
  return { starts_at: period.startsAt, ends_at: period.endsAt };
}
