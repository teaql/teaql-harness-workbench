import { BillingError, object, providerId } from './billing-contracts';
import { BillingService } from './billing-service';
import { commercialBinding, CommercialBinding, sameCommercialBinding } from './commercial-binding';
import { E } from './generated/E';
import { Q } from './generated/Q';
import { RefundRequest } from './generated/models/RefundRequest';
import { minorUnits, PaddleCommercial } from './paddle-commercial';
import { refundAmount } from './refund-policy';
import { UserContext } from './teaql-ts';

function refundByRequest(context: UserContext, organizationAccountId: string, requestKey: string) {
  return Q.refundRequests().filterByOrganizationAccount(organizationAccountId).withRequestKeyIs(requestKey)
    .limit(1).comment('Read support refund case').purpose('Reconcile only the intended Organization refund').executeForOne(context);
}

function summary(row: RefundRequest) {
  const refund = E.refundRequest(row);
  return {
    requestKey: refund.requestKey().eval(),
    receivedAt: refund.receivedAt().eval(),
    amountMinor: refund.amountMinor().eval(),
    currency: 'USD',
    state: refund.refundStatus().eval(),
  };
}

export async function hasTerminationRefund(context: UserContext, accountId: string, subscriptionRecordId: string) {
  return Boolean(await Q.refundRequests().filterByOrganizationAccount(accountId)
    .filterBySubscriptionRecord(subscriptionRecordId).withRefundStatusIn('TERMINATED', 'PENDING', 'APPROVED', 'REJECTED')
    .limit(1).comment('Read pending or resolved termination').purpose('Avoid provisioning renewal for a terminated subscription')
    .executeForOne(context));
}

export class Refunds {
  constructor(private readonly billing: BillingService,
    private readonly paddle: Pick<PaddleCommercial, 'paidTransaction' | 'changeBinding' | 'refundAdjustment'>) {}

  private async quote(binding: CommercialBinding, receivedAt: string) {
    const transaction = await this.paddle.paidTransaction(binding.transactionId);
    if (transaction.subscriptionId !== binding.subscriptionId || transaction.customerId !== binding.customerId ||
      transaction.transactionId !== binding.transactionId || transaction.priceId !== binding.price.priceId ||
      !['api', 'web', 'subscription_recurring'].includes(String(transaction.origin))) {
      throw new BillingError(409, 'REFUND_REQUIRES_REVIEW');
    }
    let start = transaction.period?.starts_at;
    let end = transaction.period?.ends_at;
    if (!transaction.period && ['api', 'web'].includes(String(transaction.origin))) {
      const subscription = await this.paddle.changeBinding(binding.subscriptionId);
      if (subscription.customerId !== binding.customerId || subscription.priceId !== binding.price.priceId) {
        throw new BillingError(409, 'REFUND_REQUIRES_REVIEW');
      }
      start = subscription.periodStartsAt;
      end = subscription.periodEndsAt;
    }
    if (typeof start !== 'string' || typeof end !== 'string' || Date.parse(end) !== Date.parse(binding.paidUntil)) {
      throw new BillingError(409, 'REFUND_REQUIRES_REVIEW');
    }
    return refundAmount({ interval: binding.price.interval, paidMinor: transaction.paidMinor, startsAt: start, endsAt: end, receivedAt });
  }

  async history(request: Request, organization: string) {
    const actor = await this.billing.authorize(request, organization, 'billing.transactions.read');
    return this.billing.runtime.context(actor.userId).transaction(async context => {
      const account = await this.billing.account(context, organization);
      const rows = account ? await Q.refundRequests().filterByOrganizationAccount(String(account.id))
        .orderByIdDescending().limit(20).comment('Read refund history').purpose('Show the Organization its recorded support refunds')
        .executeForList(context) : [];
      return { organizationId: organization, refunds: rows.map(summary) };
    });
  }

  /** Only call from the loopback operator route after verifying the email request and claimed Organization. */
  async register(operator: string, organization: string, requestKey: string, receivedAt: string) {
    const now = this.billing.now();
    if (!/^[1-9][0-9]{0,29}$/.test(organization) || !/^[a-zA-Z0-9_-]{8,80}$/.test(requestKey) ||
      !Number.isFinite(Date.parse(receivedAt)) || Date.parse(receivedAt) > now) {
      throw new BillingError(400, 'INVALID_REFUND_REQUEST');
    }
    const context = this.billing.runtime.context(operator);
    const binding = await context.transaction(context => commercialBinding(this.billing, context, organization));
    const previous = await refundByRequest(context, binding.accountId, requestKey);
    if (previous) {
      const saved = E.refundRequest(previous);
      if (Date.parse(String(saved.receivedAt().eval())) !== Date.parse(receivedAt)) {
        throw new BillingError(409, 'REFUND_REQUEST_CONFLICT');
      }
      return summary(previous);
    }
    const quote = await this.quote(binding, receivedAt);
    return context.transaction(async context => {
      const retry = await refundByRequest(context, binding.accountId, requestKey);
      if (retry) {
        if (Date.parse(String(E.refundRequest(retry).receivedAt().eval())) !== Date.parse(receivedAt)) {
          throw new BillingError(409, 'REFUND_REQUEST_CONFLICT');
        }
        return summary(retry);
      }
      const current = await commercialBinding(this.billing, context, organization);
      const existing = await Q.refundRequests().filterByOrganizationAccount(current.accountId)
        .withTransactionKeyIs(current.transactionId).limit(1).comment('Check current transaction refund')
        .purpose('Keep one commercial refund case per paid transaction').executeForOne(context);
      if (!sameCommercialBinding(binding, current) || existing) {
        throw new BillingError(409, 'REFUND_REQUEST_CONFLICT');
      }
      const row = await Q.refundRequests().comment('Record verified refund request')
        .purpose('Preserve the support receipt time and prevent duplicate commercial refunds').newEntity(context);
      row.updateOrganizationAccount(current.accountId);
      row.updateSubscriptionRecord(String(current.subscription.id));
      row.updateTransactionKey(current.transactionId);
      row.updateRequestKey(requestKey);
      row.updateReceivedAt(new Date(Date.parse(receivedAt)).toISOString());
      row.updateAmountMinor(quote.amountMinor);
      row.updateCurrencyCode('USD');
      row.updateRefundStatus('REQUESTED');
      row.updateLastTransitionAt(new Date(now).toISOString());
      await row.auditAs('Register verified early-termination request').save(context);
      return { ...summary(row), subscriptionId: current.subscriptionId, transactionId: current.transactionId };
    });
  }

  async link(operator: string, organization: string, requestKey: string, adjustmentId: string) {
    const { accountId, transactionId } = await this.terminate(operator, organization, requestKey);
    const adjustment = await this.paddle.refundAdjustment(transactionId, adjustmentId);
    return this.updateAdjustment(operator, adjustment, { accountId, requestKey });
  }

  async terminate(operator: string, organization: string, requestKey: string) {
    const context = this.billing.runtime.context(operator);
    const account = await this.billing.account(context, organization);
    if (!account) throw new BillingError(404, 'REFUND_REQUEST_NOT_FOUND');
    const accountId = String(account.id);
    const row = await refundByRequest(context, accountId, requestKey);
    if (!row) throw new BillingError(404, 'REFUND_REQUEST_NOT_FOUND');
    const saved = E.refundRequest(row);
    const transactionId = providerId(saved.transactionKey().eval(), 'txn');
    const subscription = await Q.subscriptionRecords().filterByOrganizationAccount(accountId)
      .withIdIs(String(saved.subscriptionRecordId().eval())).limit(1).comment('Read refunded subscription')
      .purpose('Ensure a refund cannot complete while the subscription can still renew').executeForOne(context);
    if (!subscription) throw new BillingError(409, 'REFUND_SUBSCRIPTION_UNCONFIRMED');
    const binding = E.subscriptionRecord(subscription);
    const subscriptionId = providerId(binding.providerSubscriptionKey().eval(), 'sub');
    const provider = await this.paddle.changeBinding(subscriptionId);
    if (provider.status !== 'canceled' || provider.customerId !== binding.providerCustomerKey().eval()) {
      throw new BillingError(409, 'REFUND_SUBSCRIPTION_STILL_OPEN');
    }
    return context.transaction(async context => {
      const current = await refundByRequest(context, accountId, requestKey);
      if (!current) throw new BillingError(404, 'REFUND_REQUEST_NOT_FOUND');
      if (E.refundRequest(current).refundStatus().eval() === 'REQUESTED') {
        const entitlement = await this.billing.entitlement(context, accountId);
        if (!entitlement) throw new BillingError(409, 'REFUND_SUBSCRIPTION_UNCONFIRMED');
        const access = E.organizationEntitlement(entitlement);
        if (String(access.subscriptionRecordId().eval()) !== String(subscription.id) ||
          access.lastTransactionKey().eval() !== transactionId) throw new BillingError(409, 'REFUND_REQUIRES_REVIEW');
        const paidUntil = Date.parse(String(access.validUntil().eval()));
        if (!Number.isFinite(paidUntil)) throw new BillingError(409, 'REFUND_REQUIRES_REVIEW');
        entitlement.updateValidUntil(new Date(Math.min(this.billing.now(), paidUntil)).toISOString());
        await entitlement.auditAs('End paid access after confirming provider cancellation').save(context);
        current.updateRefundStatus('TERMINATED');
        current.updateLastTransitionAt(new Date(this.billing.now()).toISOString());
        await current.auditAs('Verify provider cancellation before processing refund').save(context);
      }
      return { accountId, transactionId, summary: summary(current) };
    });
  }

  async webhook(rawEvent: unknown) {
    const event = object(rawEvent);
    if (event.event_type !== 'adjustment.updated' && event.event_type !== 'adjustment.created') return undefined;
    providerId(event.event_id, 'evt');
    return this.updateAdjustment('paddle-webhook', object(event.data));
  }

  private async updateAdjustment(actor: string, adjustment: Record<string, unknown>,
    linked?: { accountId: string; requestKey: string }) {
    if (adjustment.action !== 'refund') return { status: 'ignored' };
    const id = providerId(adjustment.id, 'adj');
    const state = ({ pending_approval: 'PENDING', approved: 'APPROVED', rejected: 'REJECTED' } as const)
      [String(adjustment.status) as 'pending_approval' | 'approved' | 'rejected'];
    if (!state) return { status: 'ignored' };
    return this.billing.runtime.context(actor).transaction(async context => {
      const row = linked ? await refundByRequest(context, linked.accountId, linked.requestKey) : await Q.refundRequests()
        .withProviderAdjustmentKeyIs(id).limit(1).comment('Find registered adjustment')
        .purpose('Apply signed status only to a verified support case').executeForOne(context);
      if (!row) return { status: 'ignored' };
      const saved = E.refundRequest(row);
      const existingId = saved.providerAdjustmentKey().eval();
      const totals = object(adjustment.totals);
      if ((existingId && existingId !== id) || saved.transactionKey().eval() !== adjustment.transaction_id ||
        adjustment.currency_code !== 'USD' || minorUnits(totals.total) - minorUnits(totals.tax) !== saved.amountMinor().eval()) {
        throw new BillingError(409, 'REFUND_ADJUSTMENT_MISMATCH');
      }
      const previous = saved.refundStatus().eval();
      if (previous === state || previous === 'APPROVED' || previous === 'REJECTED') return { status: 'duplicate', ...summary(row) };
      row.updateProviderAdjustmentKey(id);
      row.updateRefundStatus(state);
      row.updateLastTransitionAt(new Date(this.billing.now()).toISOString());
      await row.auditAs('Reconcile verified Paddle refund adjustment').save(context);
      return { status: 'applied', ...summary(row) };
    });
  }
}
