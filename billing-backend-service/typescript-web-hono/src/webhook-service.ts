import { createHash } from 'node:crypto';
import { Q } from './generated/Q';
import { E } from './generated/E';
import { BillingRuntime } from './billing-runtime';
import { resolvePeriod } from './period-resolver';
import { acceptRenewal } from './renewal-webhook';
import { BillingError, PriceSpec, SubscriptionSource, object, providerId, PLAN_IDS } from './billing-contracts';
export class WebhookService {
  constructor(readonly runtime: BillingRuntime, readonly prices: readonly PriceSpec[],
    readonly fault: (stage: string) => void = () => {}, readonly now: () => number = Date.now, readonly paddle?: SubscriptionSource) {}
  async accept(raw: string) {
    const event = object(JSON.parse(raw));
    providerId(event.event_id, 'evt');
    if (event.event_type !== 'transaction.completed') return { status: 'ignored' };
    const data = object(event.data);
    if (data.origin === 'subscription_recurring') return acceptRenewal(this.runtime, this.prices, event, raw, this.now, this.fault);
    const custom = data.custom_data == null ? {} : object(data.custom_data);
    if (custom.checkout_key === undefined) return { status: 'ignored' };
    if (typeof custom.checkout_key !== 'string' || !/^[0-9a-f-]{36}$/.test(custom.checkout_key)) throw new BillingError(400, 'INVALID_CHECKOUT_KEY');
    const transactionId = providerId(data.id, 'txn');
    const subscriptionId = providerId(data.subscription_id, 'sub');
    const customerId = providerId(data.customer_id, 'ctm');
    if (data.status !== 'completed' || data.collection_mode !== 'automatic' || data.currency_code !== 'USD' ||
      !['api','web'].includes(String(data.origin))) throw new BillingError(400, 'UNSUPPORTED_TRANSACTION');
    if (!Array.isArray(data.items) || data.items.length !== 1) throw new BillingError(400, 'INVALID_ITEMS');
    const item = object(data.items[0]); const price = object(item.price);
    const catalog = this.prices.find(p => p.priceId === price.id);
    if (!catalog || item.quantity !== 1) throw new BillingError(400, 'PRICE_MISMATCH');
    const cycle = object(price.billing_cycle);
    if (cycle.interval !== catalog.interval || cycle.frequency !== 1 || price.trial_period != null) throw new BillingError(400, 'UNSUPPORTED_BILLING_CYCLE');
    if (typeof event.occurred_at !== 'string' || !Number.isFinite(Date.parse(event.occurred_at))) throw new BillingError(400, 'INVALID_EVENT_TIME');
    const digest = createHash('sha256').update(raw).digest('hex');
    if (data.billing_period == null) {
      const seen = await Q.webhookReceipts().withEventKeyIs(String(event.event_id)).limit(1)
        .comment('Read durable receipt before reconciliation').purpose('Acknowledge exact replay without another provider request').executeForOne(this.runtime.context());
      if (seen) {
        if (E.webhookReceipt(seen).payloadDigest().eval() !== digest) throw new BillingError(409,'EVENT_PAYLOAD_CONFLICT');
        return { status: 'duplicate' };
      }
    }
    const period = await resolvePeriod(this.runtime, this.paddle, data, custom.checkout_key,
      transactionId, subscriptionId, customerId, catalog.priceId);
    if (typeof period.starts_at !== 'string' || typeof period.ends_at !== 'string' ||
      !Number.isFinite(Date.parse(period.starts_at)) || !Number.isFinite(Date.parse(period.ends_at)) ||
      Date.parse(period.ends_at) <= Date.parse(period.starts_at)) throw new BillingError(400, 'INVALID_BILLING_PERIOD');
    return this.runtime.context().transaction(async context => {
      const previous = await Q.webhookReceipts().withEventKeyIs(String(event.event_id)).limit(1)
        .comment('Locate provider event receipt').purpose('Make provider event delivery idempotent').executeForOne(context);
      if (previous) {
        if (E.webhookReceipt(previous).payloadDigest().eval() !== digest) throw new BillingError(409, 'EVENT_PAYLOAD_CONFLICT');
        return { status: 'duplicate' };
      }
      const intent = await Q.checkoutIntents().withCorrelationKeyIs(custom.checkout_key as string).limit(1)
        .comment('Resolve checkout correlation').purpose('Bind signed event to server-created checkout intent').executeForOne(context);
      if (!intent) throw new BillingError(409, 'UNKNOWN_CHECKOUT');
      if (String(E.checkoutIntent(intent).checkoutStateId().eval()) === '1001') throw new BillingError(503, 'CHECKOUT_BINDING_PENDING');
      if (E.checkoutIntent(intent).providerTransactionKey().eval() !== transactionId ||
        E.checkoutIntent(intent).priceKey().eval() !== catalog.priceId ||
        String(E.checkoutIntent(intent).planTierId().eval()) !== PLAN_IDS[catalog.plan]) throw new BillingError(409, 'CHECKOUT_MISMATCH');
      const accountId = String(E.checkoutIntent(intent).organizationAccountId().eval());
      const paid = await Q.webhookReceipts().withTransactionKeyIs(transactionId).limit(1)
        .comment('Locate completed transaction receipt').purpose('Deduplicate distinct events for one purchase').executeForOne(context);
      if (paid) {
        const bound = await Q.subscriptionRecords().withProviderSubscriptionKeyIs(subscriptionId).limit(1)
          .comment('Check repeated transaction binding').purpose('Reject inconsistent duplicate subscription data').executeForOne(context);
        if (!bound || String(E.subscriptionRecord(bound).organizationAccountId().eval()) !== accountId ||
          E.subscriptionRecord(bound).providerCustomerKey().eval() !== customerId) throw new BillingError(409, 'SUBSCRIPTION_BINDING_CONFLICT');
        return { status: 'duplicate-transaction' };
      }
      if (Date.parse(period.ends_at as string) <= this.now()) throw new BillingError(409, 'EXPIRED_BILLING_PERIOD');
      if (String(E.checkoutIntent(intent).checkoutStateId().eval()) !== '1002') throw new BillingError(409, 'CHECKOUT_STATE_CONFLICT');
      const existing = await Q.subscriptionRecords().filterByOrganizationAccount(accountId).limit(1)
        .comment('Check existing Organization subscription').purpose('Reject unsupported replacement and stale initial events').executeForOne(context);
      const foreign = await Q.subscriptionRecords().withProviderSubscriptionKeyIs(subscriptionId).limit(1)
        .comment('Check provider subscription binding').purpose('Prevent one provider subscription crossing Organizations').executeForOne(context);
      if (existing || foreign) throw new BillingError(409, 'SUBSCRIPTION_BINDING_CONFLICT');
      const subscription = await Q.subscriptionRecords().comment('Create confirmed subscription').purpose('Mirror completed initial Sandbox payment').newEntity(context);
      subscription.updateOrganizationAccount(accountId); subscription.updateProviderSubscriptionKey(subscriptionId);
      subscription.updateProviderCustomerKey(customerId); subscription.updatePriceKey(catalog.priceId);
      subscription.updatePlanTier(PLAN_IDS[catalog.plan]); subscription.updateLastTransactionKey(transactionId);
      await subscription.auditAs('Record verified initial Sandbox subscription').save(context);
      this.fault('subscription-saved');
      const entitlement = await Q.organizationEntitlements().comment('Grant Organization plan').purpose('Make paid access visible only after confirmed payment').newEntity(context);
      entitlement.updateOrganizationAccount(accountId); entitlement.updateSubscriptionRecord(subscription.id!);
      entitlement.updatePlanTier(PLAN_IDS[catalog.plan]); entitlement.updateLastTransactionKey(transactionId);
      entitlement.updateValidUntil(period.ends_at as string);
      await entitlement.auditAs('Activate Organization entitlement from verified transaction').save(context);
      intent.updateCheckoutStateToCompleted();
      await intent.auditAs('Consume verified checkout once').save(context);
      const receipt = await Q.webhookReceipts().comment('Record processed provider event').purpose('Commit deduplication with subscription and entitlement').newEntity(context);
      receipt.updateOrganizationAccount(accountId); receipt.updateCheckoutIntent(intent.id!);
      receipt.updateEventKey(String(event.event_id)); receipt.updateTransactionKey(transactionId);
      receipt.updatePayloadDigest(digest); receipt.updateEventKind('transaction.completed');
      receipt.updateActorSubject('paddle-webhook'); receipt.updateOccurredAt(event.occurred_at as string);
      await receipt.auditAs('Record minimal verified Paddle event receipt').save(context);
      this.fault('receipt-saved');
      return { status: 'applied' };
    });
  }
}
