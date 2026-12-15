import { createHash } from 'node:crypto';
import { Q } from './generated/Q';
import { E } from './generated/E';
import { BillingRuntime } from './billing-runtime';
import { UserContext } from './teaql-ts';
import { hasTerminationRefund } from './refunds';
import { BillingError, PriceSpec, object, providerId, PLAN_IDS } from './billing-contracts';

/** A separately authorized plan change can be applied atomically with its verified renewal. */
export type RenewalPlanChangeResolver = (input: {
  context: UserContext; accountId: string; subscriptionRecordId: string; fromPriceId: string; fromPlanId: string;
  target: PriceSpec; paidUntil: string; periodStart: string; periodEnd: string;
}) => Promise<(() => Promise<void>) | undefined>;

/** Called only after the HTTP adapter verifies the original body signature. */
export async function acceptRenewal(runtime: BillingRuntime, prices: readonly PriceSpec[],
  event: Record<string, unknown>, raw: string, now: () => number, fault: (stage: string) => void,
  resolvePlanChange?: RenewalPlanChangeResolver) {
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
    const binding = E.subscriptionRecord(subscription);
    const accountId = String(binding.organizationAccountId().eval());
    const subscriptionRecordId = String(subscription.id);
    const fromPriceId = providerId(binding.priceKey().eval(), 'pri');
    const fromPlanId = String(binding.planTierId().eval());
    const previousTransaction = String(binding.lastTransactionKey().eval());
    const closed = binding.providerClosedFlag().eval() === true;
    if (binding.providerCustomerKey().eval() !== customerId) throw new BillingError(409, 'SUBSCRIPTION_BINDING_CONFLICT');

    const priorReceipt = await Q.webhookReceipts().withTransactionKeyIs(previousTransaction).limit(1)
      .comment('Read paid subscription provenance').purpose('Retain the originating checkout relationship for renewal receipts').executeForOne(context);
    if (!priorReceipt || String(E.webhookReceipt(priorReceipt).organizationAccountId().eval()) !== accountId) {
      throw new BillingError(409, 'RENEWAL_PROVENANCE_MISSING');
    }
    const checkoutIntentId = String(E.webhookReceipt(priorReceipt).checkoutIntentId().eval());
    const paid = await Q.webhookReceipts().withTransactionKeyIs(transactionId).limit(1)
      .comment('Read renewal transaction receipt').purpose('Deduplicate distinct events only within the same paid subscription lineage').executeForOne(context);
    if (paid) {
      const receipt = E.webhookReceipt(paid);
      if (String(receipt.organizationAccountId().eval()) !== accountId || String(receipt.checkoutIntentId().eval()) !== checkoutIntentId) {
        throw new BillingError(409, 'SUBSCRIPTION_BINDING_CONFLICT');
      }
      return { status: 'duplicate-transaction' };
    }

    const entitlement = await Q.organizationEntitlements().filterByOrganizationAccount(accountId).limit(1)
      .comment('Read current renewal entitlement').purpose('Extend only the current live subscription and retain old payment receipts').executeForOne(context);
    if (!entitlement) throw new BillingError(409, 'ENTITLEMENT_BINDING_CONFLICT');
    const access = E.organizationEntitlement(entitlement);
    if (!closed && (String(access.subscriptionRecordId().eval()) !== subscriptionRecordId ||
      String(access.planTierId().eval()) !== fromPlanId || access.lastTransactionKey().eval() !== previousTransaction)) {
      throw new BillingError(409, 'ENTITLEMENT_BINDING_CONFLICT');
    }
    const validUntil = access.validUntil().eval();
    if (typeof validUntil !== 'string' || !Number.isFinite(Date.parse(validUntil))) {
      throw new BillingError(503, 'INVALID_ENTITLEMENT_EXPIRY');
    }
    const extendsAccess = !closed && end > Date.parse(validUntil);
    if (extendsAccess && await hasTerminationRefund(context, accountId, subscriptionRecordId)) {
      throw new BillingError(409, 'RENEWAL_BLOCKED_BY_TERMINATION');
    }
    // One validUntil cannot represent a future entitlement gap. Retry at period start.
    if (extendsAccess && start > now()) throw new BillingError(503, 'RENEWAL_PERIOD_NOT_STARTED');
    if (extendsAccess && end <= now()) throw new BillingError(409, 'EXPIRED_BILLING_PERIOD');

    let applyPlanChange: (() => Promise<void>) | undefined;
    const targetPlanId = PLAN_IDS[catalog.plan];
    if (fromPriceId !== catalog.priceId || fromPlanId !== targetPlanId) {
      if (extendsAccess && start === Date.parse(validUntil) && resolvePlanChange) {
        applyPlanChange = await resolvePlanChange({ context, accountId, subscriptionRecordId, fromPriceId, fromPlanId,
          target: catalog, paidUntil: validUntil, periodStart: period.starts_at as string, periodEnd: period.ends_at as string });
      }
      if (!applyPlanChange) throw new BillingError(409, 'SUBSCRIPTION_BINDING_CONFLICT');
    }
    if (extendsAccess) {
      subscription.updateLastTransactionKey(transactionId);
      if (applyPlanChange) {
        subscription.updatePriceKey(catalog.priceId);
        subscription.updatePlanTier(targetPlanId);
      }
      await subscription.auditAs('Record verified recurring Sandbox transaction').save(context);
      fault('renewal-subscription-saved');
      entitlement.updateLastTransactionKey(transactionId);
      entitlement.updateValidUntil(period.ends_at as string);
      if (applyPlanChange) entitlement.updatePlanTier(targetPlanId);
      await entitlement.auditAs('Extend paid Organization access from a verified renewal').save(context);
      fault('renewal-entitlement-saved');
      if (applyPlanChange) await applyPlanChange();
    }
    const receipt = await Q.webhookReceipts().comment('Record renewal receipt')
      .purpose('Commit renewal deduplication atomically with entitlement extension').newEntity(context);
    receipt.updateOrganizationAccount(accountId);
    receipt.updateCheckoutIntent(checkoutIntentId);
    receipt.updateEventKey(eventId); receipt.updateTransactionKey(transactionId); receipt.updatePayloadDigest(digest);
    receipt.updateEventKind('transaction.completed'); receipt.updateActorSubject('paddle-webhook');
    receipt.updateOccurredAt(event.occurred_at as string);
    await receipt.auditAs(extendsAccess ? 'Record applied recurring payment' : 'Record stale recurring payment without changing access').save(context);
    fault('renewal-receipt-saved');
    return { status: extendsAccess ? 'renewed' : 'stale' };
  });
}
