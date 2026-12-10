import { createHash } from 'node:crypto';
import { Q } from './generated/Q';
import { E } from './generated/E';
import { BillingRuntime } from './billing-runtime';
import { BillingError, PriceSpec, object, providerId, PLAN_IDS } from './billing-contracts';

/** Called only after the HTTP adapter verifies the original body signature. */
export async function acceptRenewal(runtime: BillingRuntime, prices: readonly PriceSpec[],
  event: Record<string, unknown>, raw: string, now: () => number, fault: (stage: string) => void) {
  const data = object(event.data);
  const transactionId = providerId(data.id, 'txn');
  const subscriptionId = providerId(data.subscription_id, 'sub');
  const customerId = providerId(data.customer_id, 'ctm');
  if (data.origin !== 'subscription_recurring' || data.status !== 'completed' ||
    data.collection_mode !== 'automatic' || data.currency_code !== 'USD') {
    throw new BillingError(400, 'UNSUPPORTED_RENEWAL');
  }
  if (!Array.isArray(data.items) || data.items.length !== 1) throw new BillingError(400, 'INVALID_ITEMS');
  const item = object(data.items[0]), price = object(item.price);
  const catalog = prices.find(p => p.priceId === price.id);
  if (!catalog || item.quantity !== 1) throw new BillingError(400, 'PRICE_MISMATCH');
  const cycle = object(price.billing_cycle);
  if (cycle.interval !== catalog.interval || cycle.frequency !== 1 || price.trial_period != null) {
    throw new BillingError(400, 'UNSUPPORTED_BILLING_CYCLE');
  }
  if (typeof event.occurred_at !== 'string' || !Number.isFinite(Date.parse(event.occurred_at))) {
    throw new BillingError(400, 'INVALID_EVENT_TIME');
  }
  // A renewal must describe its paid period. Never substitute today's subscription period.
  if (data.billing_period == null) throw new BillingError(503, 'RENEWAL_PERIOD_REQUIRED');
  const period = object(data.billing_period);
  if (typeof period.starts_at !== 'string' || typeof period.ends_at !== 'string' ||
    !Number.isFinite(Date.parse(period.starts_at)) || !Number.isFinite(Date.parse(period.ends_at)) ||
    Date.parse(period.ends_at) <= Date.parse(period.starts_at)) throw new BillingError(400, 'INVALID_BILLING_PERIOD');
  const start = Date.parse(period.starts_at), end = Date.parse(period.ends_at);
  const eventId = providerId(event.event_id, 'evt');
  const digest = createHash('sha256').update(raw).digest('hex');
  return runtime.context().transaction(async context => {
    const previous = await Q.webhookReceipts().withEventKeyIs(eventId).limit(1)
      .comment('Read renewal event receipt').purpose('Deduplicate exact signed renewal deliveries').executeForOne(context);
    if (previous) {
      if (E.webhookReceipt(previous).payloadDigest().eval() !== digest) throw new BillingError(409, 'EVENT_PAYLOAD_CONFLICT');
      return { status: 'duplicate' };
    }
    const subscription = await Q.subscriptionRecords().withProviderSubscriptionKeyIs(subscriptionId).limit(1)
      .comment('Resolve existing renewal subscription').purpose('Derive Organization from a previously confirmed subscription').executeForOne(context);
    // A renewal can arrive before initial provisioning. Retry instead of silently losing it.
    if (!subscription) throw new BillingError(503, 'RENEWAL_BINDING_PENDING');
    const accountId = String(E.subscriptionRecord(subscription).organizationAccountId().eval());
    if (E.subscriptionRecord(subscription).providerCustomerKey().eval() !== customerId ||
      E.subscriptionRecord(subscription).priceKey().eval() !== catalog.priceId ||
      String(E.subscriptionRecord(subscription).planTierId().eval()) !== PLAN_IDS[catalog.plan]) {
      throw new BillingError(409, 'SUBSCRIPTION_BINDING_CONFLICT');
    }
    const paid = await Q.webhookReceipts().withTransactionKeyIs(transactionId).limit(1)
      .comment('Read renewal transaction receipt').purpose('Deduplicate different events describing one charge').executeForOne(context);
    if (paid) {
      if (String(E.webhookReceipt(paid).organizationAccountId().eval()) !== accountId) throw new BillingError(409, 'SUBSCRIPTION_BINDING_CONFLICT');
      return { status: 'duplicate-transaction' };
    }
    const entitlement = await Q.organizationEntitlements().filterByOrganizationAccount(accountId).limit(1)
      .comment('Read bound renewal entitlement').purpose('Extend only this subscription and never shorten paid access').executeForOne(context);
    if (!entitlement || String(E.organizationEntitlement(entitlement).subscriptionRecordId().eval()) !== String(subscription.id) ||
      String(E.organizationEntitlement(entitlement).planTierId().eval()) !== PLAN_IDS[catalog.plan] ||
      E.organizationEntitlement(entitlement).lastTransactionKey().eval() !== E.subscriptionRecord(subscription).lastTransactionKey().eval()) {
      throw new BillingError(409, 'ENTITLEMENT_BINDING_CONFLICT');
    }
    const validUntil = E.organizationEntitlement(entitlement).validUntil().eval();
    if (typeof validUntil !== 'string' || !Number.isFinite(Date.parse(validUntil))) throw new BillingError(503, 'INVALID_ENTITLEMENT_EXPIRY');
    const priorReceipt = await Q.webhookReceipts().withTransactionKeyIs(String(E.subscriptionRecord(subscription).lastTransactionKey().eval())).limit(1)
      .comment('Read paid subscription provenance').purpose('Retain the originating checkout relationship for renewal receipts').executeForOne(context);
    if (!priorReceipt || String(E.webhookReceipt(priorReceipt).organizationAccountId().eval()) !== accountId) {
      throw new BillingError(409, 'RENEWAL_PROVENANCE_MISSING');
    }
    const extendsAccess = end > Date.parse(validUntil);
    // One validUntil cannot represent a future entitlement gap. Retry at period start.
    if (extendsAccess && start > now()) throw new BillingError(503, 'RENEWAL_PERIOD_NOT_STARTED');
    if (extendsAccess && end <= now()) throw new BillingError(409, 'EXPIRED_BILLING_PERIOD');
    if (extendsAccess) {
      subscription.updateLastTransactionKey(transactionId);
      await subscription.auditAs('Record verified recurring Sandbox transaction').save(context);
      fault('renewal-subscription-saved');
      entitlement.updateLastTransactionKey(transactionId);
      entitlement.updateValidUntil(period.ends_at as string);
      await entitlement.auditAs('Extend paid Organization access from a verified renewal').save(context);
      fault('renewal-entitlement-saved');
    }
    const receipt = await Q.webhookReceipts().comment('Record renewal receipt')
      .purpose('Commit renewal deduplication atomically with entitlement extension').newEntity(context);
    receipt.updateOrganizationAccount(accountId);
    receipt.updateCheckoutIntent(String(E.webhookReceipt(priorReceipt).checkoutIntentId().eval()));
    receipt.updateEventKey(eventId); receipt.updateTransactionKey(transactionId); receipt.updatePayloadDigest(digest);
    receipt.updateEventKind('transaction.completed'); receipt.updateActorSubject('paddle-webhook');
    receipt.updateOccurredAt(event.occurred_at as string);
    await receipt.auditAs(extendsAccess ? 'Record applied recurring payment' : 'Record stale recurring payment without changing access').save(context);
    fault('renewal-receipt-saved');
    return { status: extendsAccess ? 'renewed' : 'stale' };
  });
}
