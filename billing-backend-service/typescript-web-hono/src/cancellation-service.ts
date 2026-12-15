import { subscriptionForEntitlement } from './billing-overview';
import { E } from './generated/E';
import { BillingService } from './billing-service';
import { BillingError } from './billing-contracts';
import { CancellationGateway, CancellationSnapshot } from './paddle-cancellation';
import { CancellationJournal, CommandBinding } from './cancellation-journal';
import { compatibleSubscriptionPrice, DeferredSubscriptionPrice, deferredSubscriptionPrice, readActivePlanChange } from './deferred-subscription-price';

// Paddle evaluates next_billing_period at dispatch and rejects requests within 30
// minutes of renewal. Reserve a further minute for clock skew and network latency.
const renewalWindowMs = 31 * 60_000;
const sameDate = (left: string | null, right: string) => left !== null && Date.parse(left) === Date.parse(right);

interface CancellationBinding extends CommandBinding {
  customerId: string;
  priceId: string;
  paidAccessUntil: string | null | undefined;
  deferredPrice?: DeferredSubscriptionPrice;
}

/** Provider cancellation state is read on demand; a local plan is never cancellation authority. */
export class CancellationService {
  private readonly inFlight = new Set<string>();
  readonly journal: CancellationJournal;
  private readonly fault: (stage:string)=>void;
  constructor(readonly billing: BillingService, readonly provider: CancellationGateway, options:{fault?:(stage:string)=>void}={}) {
    this.fault=options.fault??(()=>{});this.journal=new CancellationJournal(billing.runtime,billing.now,this.fault);
  }
  private async binding(request: Request, organization: string, manage: boolean): Promise<CancellationBinding> {
    const actor = await this.billing.authorize(request, organization, manage ? 'billing.subscription.manage' : 'billing.transactions.read');
    return this.billing.runtime.context(actor.userId).transaction(async context => {
      const account = await this.billing.account(context, organization);
      if (!account) throw new BillingError(404, 'SUBSCRIPTION_NOT_FOUND');
      const entitlement = await this.billing.entitlement(context, String(account.id));
      const subscription = await subscriptionForEntitlement(context, String(account.id), entitlement);
      if (!subscription) throw new BillingError(404, 'SUBSCRIPTION_NOT_FOUND');
      const paidAccessUntil = entitlement ? E.organizationEntitlement(entitlement).validUntil().eval() : null;
      if (entitlement && (typeof paidAccessUntil !== 'string' || !Number.isFinite(Date.parse(paidAccessUntil)))) throw new BillingError(503, 'INVALID_ENTITLEMENT_EXPIRY');
      const accountId = String(account.id), subscriptionRecordId = String(subscription.id);
      const priceId = String(E.subscriptionRecord(subscription).priceKey().eval());
      const pending = await readActivePlanChange(context, accountId, subscriptionRecordId);
      if (manage && pending && E.planChangeCommand(pending).changeStatus().eval() === 'PREPARED') {
        throw new BillingError(409, 'PLAN_CHANGE_RECONCILIATION_REQUIRED');
      }
      const deferredPrice = deferredSubscriptionPrice(pending, this.billing.prices, priceId, paidAccessUntil);
      return { accountId, subscriptionRecordId, actorSubject: actor.userId,
        subscriptionId: String(E.subscriptionRecord(subscription).providerSubscriptionKey().eval()),
        customerId: String(E.subscriptionRecord(subscription).providerCustomerKey().eval()),
        priceId, paidAccessUntil, deferredPrice };
    });
  }
  private verify(snapshot: CancellationSnapshot, binding: CancellationBinding) {
    if (snapshot.subscriptionId !== binding.subscriptionId || snapshot.customerId !== binding.customerId ||
        !compatibleSubscriptionPrice(snapshot, binding)) {
      throw new BillingError(409, 'CANCELLATION_BINDING_CONFLICT');
    }
  }
  private result(organizationId: string, snapshot: CancellationSnapshot, paidAccessUntil: string | null | undefined) {
    return { organizationId, cancellation: snapshot.status === 'canceled' ? 'CANCELED' : snapshot.scheduledCancelAt ? 'SCHEDULED' : 'NOT_SCHEDULED',
      periodEndsAt: snapshot.periodEndsAt, cancelAt: snapshot.scheduledCancelAt, paidAccessUntil,
      environment: 'sandbox', source: 'provider-readback', refund: 'not-requested' };
  }
  async status(request: Request, organization: string) {
    const binding = await this.binding(request, organization, false);
    const snapshot = await this.provider.cancellationState(binding.subscriptionId); this.verify(snapshot, binding);
    // Do not return provider data after membership was revoked during I/O.
    const fresh = await this.binding(request, organization, false); this.verify(snapshot, fresh);
    await this.journal.reconcile(fresh,snapshot);
    return this.result(organization, snapshot, fresh.paidAccessUntil);
  }
  async history(request:Request, organization:string) {
    const binding=await this.binding(request,organization,false);
    return {organizationId:organization,commands:await this.journal.history(binding),limit:20};
  }
  private checkPreview(snapshot: CancellationSnapshot, expected: string): void {
    if (!sameDate(snapshot.periodEndsAt, expected)) throw new BillingError(409, 'CANCELLATION_PREVIEW_CHANGED');
    const untilRenewal = Date.parse(expected) - this.billing.now();
    if (untilRenewal <= 0) throw new BillingError(409, 'CANCELLATION_PERIOD_ENDED');
    if (untilRenewal <= renewalWindowMs) {
      throw new BillingError(409, 'CANCELLATION_RENEWAL_WINDOW');
    }
  }

  private async alreadyScheduled(request: Request, organization: string, expected: string,
    binding: CommandBinding & { paidAccessUntil?: string | null }, snapshot: CancellationSnapshot) {
    if (!sameDate(snapshot.scheduledCancelAt, expected)) throw new BillingError(409, 'CANCELLATION_PREVIEW_CHANGED');
    await this.journal.reconcile(binding, snapshot);
    await this.billing.authorize(request, organization, 'billing.subscription.manage');
    return { ...this.result(organization, snapshot, binding.paidAccessUntil), outcome: 'already-confirmed' };
  }

  async cancel(request: Request, organization: string, expectedPeriodEnd: string) {
    await this.billing.authorize(request, organization, 'billing.subscription.manage');
    if (this.inFlight.has(organization)) throw new BillingError(409, 'CANCELLATION_IN_PROGRESS');
    this.inFlight.add(organization);
    try {
      const binding = await this.binding(request, organization, true);
      const snapshot = await this.provider.cancellationState(binding.subscriptionId);
      this.verify(snapshot, binding);
      const fresh = await this.binding(request, organization, true);
      this.verify(snapshot, fresh);
      if (snapshot.status === 'canceled' || snapshot.scheduledCancelAt) {
        return await this.alreadyScheduled(request, organization, expectedPeriodEnd, fresh, snapshot);
      }
      this.checkPreview(snapshot, expectedPeriodEnd);
      const commandKey = await this.journal.prepare(fresh, expectedPeriodEnd, async context => {
        const pending = await readActivePlanChange(context, fresh.accountId, fresh.subscriptionRecordId);
        if (pending && E.planChangeCommand(pending).changeStatus().eval() === 'PREPARED') {
          throw new BillingError(409, 'PLAN_CHANGE_RECONCILIATION_REQUIRED');
        }
      });

      // The durable write may take time. Fetch current provider state again and
      // reauthorize before dispatching the relative period-end command.
      let latest: CancellationSnapshot;
      let dispatch: typeof fresh;
      try {
        latest = await this.provider.cancellationState(fresh.subscriptionId);
        this.verify(latest, fresh);
        dispatch = await this.binding(request, organization, true);
        this.verify(latest, dispatch);
        if (dispatch.accountId !== fresh.accountId || dispatch.subscriptionRecordId !== fresh.subscriptionRecordId ||
          dispatch.actorSubject !== fresh.actorSubject) throw new BillingError(409, 'CANCELLATION_BINDING_CONFLICT');
        if (latest.status === 'canceled' || latest.scheduledCancelAt) {
          if (!sameDate(latest.scheduledCancelAt, expectedPeriodEnd)) {
            throw new BillingError(409, 'CANCELLATION_PREVIEW_CHANGED');
          }
        } else {
          this.checkPreview(latest, expectedPeriodEnd);
        }
      } catch (error) {
        await this.journal.finish(fresh, commandKey, '1004', 'NOT_DISPATCHED');
        throw error;
      }
      if (latest.status === 'canceled' || latest.scheduledCancelAt) {
        return await this.alreadyScheduled(request, organization, expectedPeriodEnd, dispatch, latest);
      }

      this.fault('before-provider');
      let confirmed: CancellationSnapshot;
      try {
        confirmed = await this.provider.cancelAtPeriodEnd(dispatch.subscriptionId);
        this.verify(confirmed, dispatch);
        if (confirmed.status !== 'active' || !sameDate(confirmed.scheduledCancelAt, expectedPeriodEnd)) {
          throw Error('Unconfirmed cancellation');
        }
      } catch (error) {
        const rejected = error instanceof BillingError && error.code === 'PADDLE_CANCELLATION_REJECTED';
        try {
          await this.journal.finish(fresh, commandKey, rejected ? '1004' : '1003',
            rejected ? 'PROVIDER_REJECTED' : 'OUTCOME_UNCERTAIN');
        } catch { /* PREPARED stays durable if recording the result failed. */ }
        throw new BillingError(rejected ? 409 : 503, rejected ? 'PADDLE_CANCELLATION_REJECTED' : 'CANCELLATION_OUTCOME_UNCERTAIN');
      }
      this.fault('after-provider');
      try { await this.journal.finish(fresh, commandKey, '1002', 'PROVIDER_CONFIRMED'); }
      catch { throw new BillingError(503, 'CANCELLATION_OUTCOME_UNCERTAIN'); }
      await this.billing.authorize(request, organization, 'billing.subscription.manage');
      return { ...this.result(organization, confirmed, dispatch.paidAccessUntil), outcome: 'scheduled' };
    } finally {
      this.inFlight.delete(organization);
    }
  }
}
