import { randomUUID } from 'node:crypto';
import { BillingError, object, PLAN_IDS, PriceSpec, providerId } from './billing-contracts';
import { BillingService } from './billing-service';
import { CommercialBinding, commercialBinding, sameCommercialBinding } from './commercial-binding';
import { E } from './generated/E';
import { Q } from './generated/Q';
import { ChangeMode, minorUnits, PaddleCommercial } from './paddle-commercial';
import type { RenewalPlanChangeResolver } from './renewal-webhook';
import { UserContext } from './teaql-ts';

function pending(context: UserContext, binding: CommercialBinding) {
  return Q.planChangeCommands().filterByOrganizationAccount(binding.accountId)
    .filterBySubscriptionRecord(String(binding.subscription.id))
    .withChangeStatusIn('PREPARED', 'SCHEDULED')
    .limit(1).comment('Check unresolved plan change').purpose('Avoid repeating a paid change while its outcome is pending')
    .executeForOne(context);
}

function samePeriod(a: string | null, b: string) {
  return a != null && Date.parse(a) === Date.parse(b);
}

function pendingCancellation(context: UserContext, binding: CommercialBinding) {
  return Q.cancellationCommands().filterByOrganizationAccount(binding.accountId)
    .filterBySubscriptionRecord(String(binding.subscription.id)).filterByCommandStateIn('1001', '1003')
    .limit(1).comment('Read pending cancellation before plan changes').purpose('Avoid concurrent conflicting provider writes')
    .executeForOne(context);
}

export class PlanChanges {
  constructor(private readonly billing: BillingService,
    private readonly paddle: Pick<PaddleCommercial, 'changeBinding' | 'previewChange' | 'applyChange'>) {}

  private async prepare(request: Request, organization: string, plan: unknown, interval: unknown) {
    const actor = await this.billing.authorize(request, organization, 'billing.subscription.manage');
    const target = this.billing.prices.find(p => p.plan === plan && p.interval === interval);
    if (!target) throw new BillingError(400, 'PRICE_NOT_CONFIGURED');
    const binding = await this.billing.runtime.context(actor.userId).transaction(async context => {
      const saved = await commercialBinding(this.billing, context, organization);
      if (Date.parse(saved.paidUntil) - this.billing.now() <= 31 * 60_000) {
        throw new BillingError(409, 'PLAN_CHANGE_NEAR_RENEWAL');
      }
      if (await pending(context, saved) || await pendingCancellation(context, saved)) {
        throw new BillingError(409, 'PLAN_CHANGE_RECONCILIATION_REQUIRED');
      }
      return saved;
    });
    if (target.priceId === binding.price.priceId) throw new BillingError(409, 'NO_PLAN_CHANGE');
    // A change that may move the provider's billing anchor needs a separately verified policy.
    if (target.interval !== binding.price.interval) throw new BillingError(409, 'BILLING_INTERVAL_CHANGE_REQUIRES_SUPPORT');
    const mode: ChangeMode = Number(PLAN_IDS[target.plan]) > Number(PLAN_IDS[binding.price.plan])
      ? 'prorated_immediately' : 'do_not_bill';
    const actual = await this.paddle.changeBinding(binding.subscriptionId);
    if (actual.customerId !== binding.customerId || actual.priceId !== binding.price.priceId ||
      actual.status !== 'active' || actual.scheduledChange || !samePeriod(actual.periodEndsAt, binding.paidUntil)) {
      throw new BillingError(409, 'PLAN_CHANGE_PROVIDER_STATE_CHANGED');
    }
    const quote = await this.paddle.previewChange(binding.subscriptionId, target.priceId, mode);
    if (quote.customerId !== binding.customerId || quote.priceId !== target.priceId ||
      !samePeriod(quote.periodEndsAt, binding.paidUntil)) {
      throw new BillingError(409, 'PLAN_CHANGE_PROVIDER_STATE_CHANGED');
    }
    if (mode === 'prorated_immediately' && quote.amountDueMinor === 0) {
      throw new BillingError(409, 'PLAN_CHANGE_REQUIRES_SUPPORT');
    }
    return { actor, binding, target, mode, amountDueMinor: quote.amountDueMinor };
  }

  async preview(request: Request, organization: string, plan: unknown, interval: unknown) {
    const quote = await this.prepare(request, organization, plan, interval);
    const actor = await this.billing.authorize(request, organization, 'billing.subscription.manage');
    if (actor.userId !== quote.actor.userId) throw new BillingError(403, 'FORBIDDEN');
    return {
      organizationId: organization, plan: quote.target.plan, interval: quote.target.interval,
      amountDueMinor: quote.amountDueMinor, currency: 'USD', paidUntil: quote.binding.paidUntil,
      effective: quote.mode === 'prorated_immediately' ? 'after-payment' : 'at-renewal',
    };
  }

  async change(request: Request, organization: string, plan: unknown, interval: unknown,
    expectedPaidUntil: string, expectedAmountMinor: number) {
    const quote = await this.prepare(request, organization, plan, interval);
    if (!samePeriod(expectedPaidUntil, quote.binding.paidUntil) || quote.amountDueMinor !== expectedAmountMinor) {
      throw new BillingError(409, 'PLAN_CHANGE_QUOTE_CHANGED');
    }
    const actor = await this.billing.authorize(request, organization, 'billing.subscription.manage');
    if (actor.userId !== quote.actor.userId) throw new BillingError(403, 'FORBIDDEN');
    const key = randomUUID();
    const immediate = quote.mode === 'prorated_immediately';
    const context = this.billing.runtime.context(actor.userId);
    await context.transaction(async context => {
      const saved = await commercialBinding(this.billing, context, organization);
      if (!sameCommercialBinding(saved, quote.binding) || await pending(context, saved) ||
        await pendingCancellation(context, saved)) {
        throw new BillingError(409, 'PLAN_CHANGE_RECONCILIATION_REQUIRED');
      }
      const command = await Q.planChangeCommands().comment('Reserve verified plan change')
        .purpose('Record consent and provider price before submitting a charge or deferred change').newEntity(context);
      command.updateOrganizationAccount(saved.accountId);
      command.updateSubscriptionRecord(String(saved.subscription.id));
      command.updateActorSubject(actor.userId);
      command.updateCommandKey(key);
      command.updateFromPriceKey(saved.price.priceId);
      command.updateTargetPriceKey(quote.target.priceId);
      command.updateEffectiveAt(immediate ? new Date(this.billing.now()).toISOString() : saved.paidUntil);
      command.updateChangeStatus('PREPARED');
      command.updatePaidUntil(saved.paidUntil);
      command.updateExpectedUntil(saved.paidUntil);
      command.updateExpectedAmountMinor(quote.amountDueMinor);
      await command.auditAs('Reserve customer-confirmed Sandbox plan change').save(context);
    });
    let actual;
    try {
      actual = await this.paddle.applyChange(quote.binding.subscriptionId, quote.target.priceId, quote.mode);
    } catch {
      // The persisted intent blocks submitting a second potentially billable change.
      throw new BillingError(503, 'PLAN_CHANGE_OUTCOME_UNCERTAIN');
    }
    if (actual.status !== 'active' || actual.priceId !== quote.target.priceId ||
      actual.customerId !== quote.binding.customerId || !samePeriod(actual.periodEndsAt, quote.binding.paidUntil)) {
      throw new BillingError(503, 'PLAN_CHANGE_OUTCOME_UNCERTAIN');
    }
    const state = await context.transaction(async context => {
      const current = await commercialBinding(this.billing, context, organization);
      // A successful signed payment can arrive while the provider's PATCH is still returning.
      const command = await Q.planChangeCommands().filterByOrganizationAccount(current.accountId)
        .withCommandKeyIs(key).limit(1).comment('Read confirmed plan change')
        .purpose('Finalize the recorded operation without overwriting a signed confirmation').executeForOne(context);
      if (command && immediate && current.price.priceId === quote.target.priceId &&
        E.planChangeCommand(command).changeStatus().eval() === 'APPLIED') return 'APPLIED';
      if (!sameCommercialBinding(current, quote.binding) || !command ||
        E.planChangeCommand(command).changeStatus().eval() !== 'PREPARED') {
        throw new BillingError(503, 'PLAN_CHANGE_OUTCOME_UNCERTAIN');
      }
      if (immediate) return 'AWAITING_PAYMENT';
      command.updateChangeStatus('SCHEDULED');
      await command.auditAs('Record provider-confirmed Sandbox plan change').save(context);
      return 'SCHEDULED';
    });
    await this.billing.authorize(request, organization, 'billing.subscription.manage');
    return { organizationId: organization, commandKey: key, state };
  }

  async webhook(raw: unknown) {
    const event = object(raw);
    if (event.event_type !== 'transaction.completed') return undefined;
    const data = object(event.data);
    if (data.origin !== 'subscription_update') return undefined;
    providerId(event.event_id, 'evt');
    const subscriptionId = providerId(data.subscription_id, 'sub');
    const transactionId = providerId(data.id, 'txn');
    const customerId = providerId(data.customer_id, 'ctm');
    if (data.status !== 'completed' || data.currency_code !== 'USD' || data.collection_mode !== 'automatic') {
      return { status: 'ignored' };
    }
    const context = this.billing.runtime.context('paddle-webhook');
    const subscription = await Q.subscriptionRecords().withProviderSubscriptionKeyIs(subscriptionId).limit(1)
      .comment('Read paid subscription change').purpose('Bind a signed change payment to the existing subscription')
      .executeForOne(context);
    if (!subscription) return { status: 'ignored' };
    const subscriptionRecordId = String(subscription.id);
    const saved = E.subscriptionRecord(subscription);
    const accountId = String(saved.organizationAccountId().eval());
    const command = await this.paidChangeCommand(context, accountId, subscriptionRecordId);
    if (!command || saved.providerCustomerKey().eval() !== customerId) return { status: 'ignored' };
    const operation = E.planChangeCommand(command);
    const target = this.billing.prices.find(p => p.priceId === operation.targetPriceKey().eval());
    const original = this.billing.prices.find(p => p.priceId === operation.fromPriceKey().eval());
    if (!target || !original || Number(PLAN_IDS[target.plan]) <= Number(PLAN_IDS[original.plan])) return { status: 'ignored' };
    const expected = operation.expectedAmountMinor().eval();
    const amount = minorUnits(object(object(data.details).totals).grand_total);
    const paidUntil = operation.paidUntil().eval();
    const effectiveAt = operation.effectiveAt().eval();
    if (!paidUntil || !effectiveAt || typeof event.occurred_at !== 'string' || !Number.isFinite(Date.parse(event.occurred_at)) ||
      Date.parse(event.occurred_at) < Date.parse(effectiveAt) - 5000 || Date.parse(event.occurred_at) >= Date.parse(paidUntil) ||
      expected !== amount || !Array.isArray(data.items) ||
      !data.items.some(entry => object(entry).quantity === 1 && object(object(entry).price).id === target.priceId)) {
      throw new BillingError(409, 'PLAN_CHANGE_PAYMENT_MISMATCH');
    }
    const provider = await this.paddle.changeBinding(subscriptionId);
    if (provider.status !== 'active' || provider.customerId !== customerId || provider.priceId !== target.priceId ||
      !samePeriod(provider.periodEndsAt, paidUntil)) throw new BillingError(503, 'PLAN_CHANGE_PAYMENT_UNCONFIRMED');
    return context.transaction(async context => {
      const current = await this.paidChangeCommand(context, accountId, subscriptionRecordId);
      if (!current || current.id !== command.id) return { status: 'ignored' };
      const entitlement = await this.billing.entitlement(context, accountId);
      if (!entitlement || String(E.organizationEntitlement(entitlement).subscriptionRecordId().eval()) !== subscriptionRecordId ||
        !samePeriod(E.organizationEntitlement(entitlement).validUntil().eval() ?? null, paidUntil)) {
        throw new BillingError(409, 'PLAN_CHANGE_PAYMENT_MISMATCH');
      }
      const account = await Q.organizationAccounts().withIdIs(accountId).limit(1)
        .comment('Read Organization for verified plan payment').purpose('Resolve the current local billing binding')
        .executeForOne(context);
      if (!account) throw new BillingError(409, 'PLAN_CHANGE_PAYMENT_MISMATCH');
      const organization = E.organizationAccount(account).iamTeamKey().eval();
      if (typeof organization !== 'string') throw new BillingError(409, 'PLAN_CHANGE_PAYMENT_MISMATCH');
      const binding = await commercialBinding(this.billing, context, organization);
      await applyTier(context, binding, target);
      current.updateProviderTransactionKey(transactionId);
      current.updateChangeStatus('APPLIED');
      await current.auditAs('Reconcile signed paid plan change after uncertain response').save(context);
      return { status: 'applied' };
    });
  }

  private paidChangeCommand(context: UserContext, accountId: string, subscriptionRecordId: string) {
    return Q.planChangeCommands().filterByOrganizationAccount(accountId).filterBySubscriptionRecord(subscriptionRecordId)
      .withChangeStatusIs('PREPARED').limit(1).comment('Read outstanding plan payment')
      .purpose('Resolve an interrupted operation only after the associated charge is confirmed').executeForOne(context);
  }
}

async function applyTier(context: UserContext, binding: CommercialBinding, target: PriceSpec) {
  // An authenticated completed payment and the confirmed provider binding authorize the tier change.
  binding.subscription.updatePriceKey(target.priceId);
  binding.subscription.updatePlanTier(PLAN_IDS[target.plan]);
  binding.entitlement.updatePlanTier(PLAN_IDS[target.plan]);
  await binding.subscription.auditAs('Apply verified provider upgrade to current subscription').save(context);
  await binding.entitlement.auditAs('Apply upgraded allowance without restarting its service month').save(context);
}

export const scheduledPlanChange: RenewalPlanChangeResolver = async input => {
  const command = await Q.planChangeCommands().filterByOrganizationAccount(input.accountId)
    .filterBySubscriptionRecord(input.subscriptionRecordId).withChangeStatusIn('SCHEDULED', 'PREPARED')
    .limit(1).comment('Read scheduled downgrade').purpose('Reconcile the exact previously approved renewal price')
    .executeForOne(input.context);
  if (!command) return undefined;
  const saved = E.planChangeCommand(command);
  if (Number(PLAN_IDS[input.target.plan]) >= Number(input.fromPlanId)) return undefined;
  if (saved.fromPriceKey().eval() !== input.fromPriceId || saved.targetPriceKey().eval() !== input.target.priceId ||
    saved.paidUntil().eval() !== input.paidUntil || saved.effectiveAt().eval() !== input.paidUntil) return undefined;
  return async () => {
    command.updateChangeStatus('APPLIED');
    await command.auditAs('Apply scheduled downgrade after paid renewal').save(input.context);
  };
};
