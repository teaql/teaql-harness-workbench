import { Q } from './generated/Q';
import { E } from './generated/E';
import { BillingService } from './billing-service';
import { BillingError } from './billing-contracts';
import { CancellationGateway, CancellationSnapshot } from './paddle-cancellation';
import { CancellationJournal } from './cancellation-journal';

/** Provider cancellation state is read on demand; a local plan is never cancellation authority. */
export class CancellationService {
  private readonly inFlight = new Set<string>();
  readonly journal: CancellationJournal;
  private readonly fault: (stage:string)=>void;
  constructor(readonly billing: BillingService, readonly provider: CancellationGateway, options:{fault?:(stage:string)=>void}={}) {
    this.fault=options.fault??(()=>{});this.journal=new CancellationJournal(billing.runtime,billing.now,this.fault);
  }
  private async binding(request: Request, organization: string, manage: boolean) {
    const actor = await this.billing.authorize(request, organization, manage ? 'billing.subscription.manage' : 'billing.transactions.read');
    return this.billing.runtime.context(actor.userId).transaction(async context => {
      const account = await this.billing.account(context, organization);
      if (!account) throw new BillingError(404, 'SUBSCRIPTION_NOT_FOUND');
      const subscription = await Q.subscriptionRecords().filterByOrganizationAccount(String(account.id)).limit(1)
        .comment('Read cancellation subscription binding').purpose('Derive provider resources from the authorized Organization').executeForOne(context);
      if (!subscription) throw new BillingError(404, 'SUBSCRIPTION_NOT_FOUND');
      const entitlement = await this.billing.entitlement(context, String(account.id));
      const paidAccessUntil = entitlement ? E.organizationEntitlement(entitlement).validUntil().eval() : null;
      if (entitlement && (typeof paidAccessUntil !== 'string' || !Number.isFinite(Date.parse(paidAccessUntil)))) throw new BillingError(503, 'INVALID_ENTITLEMENT_EXPIRY');
      return { accountId:String(account.id),subscriptionRecordId:String(subscription.id),actorSubject:actor.userId,
        subscriptionId: String(E.subscriptionRecord(subscription).providerSubscriptionKey().eval()),
        customerId: String(E.subscriptionRecord(subscription).providerCustomerKey().eval()),
        priceId: String(E.subscriptionRecord(subscription).priceKey().eval()), paidAccessUntil };
    });
  }
  private verify(snapshot: CancellationSnapshot, binding: { subscriptionId: string; customerId: string; priceId: string }) {
    if (snapshot.subscriptionId !== binding.subscriptionId || snapshot.customerId !== binding.customerId || snapshot.priceId !== binding.priceId) {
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
  async cancel(request: Request, organization: string, expectedPeriodEnd: string) {
    await this.billing.authorize(request, organization, 'billing.subscription.manage');
    if (this.inFlight.has(organization)) throw new BillingError(409, 'CANCELLATION_IN_PROGRESS');
    this.inFlight.add(organization);
    try {
      const binding = await this.binding(request, organization, true);
      const snapshot = await this.provider.cancellationState(binding.subscriptionId); this.verify(snapshot, binding);
      const fresh = await this.binding(request, organization, true); this.verify(snapshot, fresh);
      if (snapshot.status === 'canceled' || snapshot.scheduledCancelAt) {
        await this.journal.reconcile(fresh,snapshot);
        return { ...this.result(organization, snapshot, fresh.paidAccessUntil), outcome: 'already-confirmed' };
      }
      if (!snapshot.periodEndsAt || Date.parse(snapshot.periodEndsAt) !== Date.parse(expectedPeriodEnd)) throw new BillingError(409, 'CANCELLATION_PREVIEW_CHANGED');
      if (Date.parse(snapshot.periodEndsAt) <= this.billing.now()) throw new BillingError(409, 'CANCELLATION_PERIOD_ENDED');
      const commandKey=await this.journal.prepare(fresh,expectedPeriodEnd);
      this.fault('before-provider');
      let confirmed: CancellationSnapshot;
      try {
        confirmed = await this.provider.cancelAtPeriodEnd(binding.subscriptionId); this.verify(confirmed, fresh);
        if (confirmed.status !== 'active' || !confirmed.scheduledCancelAt ||
          Date.parse(confirmed.scheduledCancelAt) !== Date.parse(expectedPeriodEnd)) throw Error('Unconfirmed cancellation');
      } catch(error) {
        const rejected=error instanceof BillingError&&error.code==='PADDLE_CANCELLATION_REJECTED';
        try {await this.journal.finish(fresh,commandKey,rejected?'1004':'1003',rejected?'PROVIDER_REJECTED':'OUTCOME_UNCERTAIN');}catch{/* PREPARED stays durable if the result write failed. */}
        throw new BillingError(rejected?409:503,rejected?'PADDLE_CANCELLATION_REJECTED':'CANCELLATION_OUTCOME_UNCERTAIN');
      }
      this.fault('after-provider');
      try {await this.journal.finish(fresh,commandKey,'1002','PROVIDER_CONFIRMED');}
      catch {throw new BillingError(503,'CANCELLATION_OUTCOME_UNCERTAIN');}
      return { ...this.result(organization, confirmed, fresh.paidAccessUntil), outcome: 'scheduled' };
    } finally { this.inFlight.delete(organization); }
  }
}
