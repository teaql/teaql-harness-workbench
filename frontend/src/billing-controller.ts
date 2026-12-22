import type { CommandHistoryApi } from './command-history-controller.js';
import type { CancellationApi } from './cancellation-controller.js';
export type Plan = 'FREE' | 'PLUS' | 'PRO' | 'MAX';
export type PaidPlan = Exclude<Plan, 'FREE'>;
export type BillingInterval = 'month' | 'year';
export type CheckoutState = 'PENDING' | 'READY' | 'COMPLETED' | 'CLOSED';
export interface Permissions { readBilling: boolean; manageBilling: boolean; developer: boolean }
export interface ConsoleConfig { mode: 'local-fixture' | 'sandbox-unverified'; sandboxVerified: false; prices: {plan: PaidPlan; interval: BillingInterval}[]; planChanges?: boolean; refunds?: boolean }
export interface Subscription { organizationId: string; plan: Plan; currentPlan: Plan; validUntil: string | null; subscriptionId: string | null; checkout: {state: CheckoutState; transactionId: string | null} | null }
export interface UsageAllowance {
  revision: string; limitUnits: number; usedUnits: number; reservedUnits: number; remainingUnits: number;
  resetsAt: string; storageLimitBytes: number; storageUsedBytes: number; storageOverLimit: boolean;
}
export interface Entitlement { organizationId: string; plan: Plan; validUntil: string | null; allowance: 'not-configured' | UsageAllowance }
export interface Checkout { organizationId: string; checkoutUrl: string; transactionId: string }
export interface CheckoutReconciliation { organizationId: string; state: 'READY' | 'CLOSED' | 'PAYMENT_PENDING'; transactionId: string }
export interface PaymentStatus {
  organizationId: string; providerStatus: 'active' | 'past_due' | 'paused' | 'trialing' | 'canceled' | null;
  checkoutState: CheckoutState | null; paidAccessUntil: string | null;
}
export interface PlanChangeQuote {
  organizationId: string; plan: PaidPlan; interval: BillingInterval; paidUntil: string;
  currency: 'USD'; amountDueMinor: number; effective: 'after-payment' | 'at-renewal';
  targetAllowance?: { limitUnits: number; storageLimitBytes: number };
}
export interface PlanChangeResult { organizationId: string; state: 'APPLIED' | 'SCHEDULED' | 'AWAITING_PAYMENT' }
export interface RefundRecord {
  requestKey: string; receivedAt: string; amountMinor: number; currency: 'USD';
  state: 'REQUESTED' | 'PENDING' | 'APPROVED' | 'REJECTED';
}
export interface RefundHistory { organizationId: string; refunds: RefundRecord[] }
export interface BillingApi extends Partial<CancellationApi>, Partial<CommandHistoryApi> {
  permissions(org: string, signal: AbortSignal): Promise<Permissions>;
  config(signal: AbortSignal): Promise<ConsoleConfig>;
  subscription(org: string, signal: AbortSignal): Promise<Subscription>;
  entitlement(org: string, signal: AbortSignal): Promise<Entitlement>;
  checkout(org: string, plan: string, interval: string, signal: AbortSignal): Promise<Checkout>;
  resumeCheckout?(org: string, signal: AbortSignal): Promise<Checkout>;
  reconcileCheckout?(org: string, transactionId: string | undefined, signal: AbortSignal): Promise<CheckoutReconciliation>;
  paymentStatus?(org: string, signal: AbortSignal): Promise<PaymentStatus>;
  previewPlanChange?(org: string, plan: PaidPlan, interval: BillingInterval, signal: AbortSignal): Promise<PlanChangeQuote>;
  confirmPlanChange?(org: string, quote: PlanChangeQuote, signal: AbortSignal): Promise<PlanChangeResult>;
  refundHistory?(org: string, signal: AbortSignal): Promise<RefundHistory>;
}
export interface BillingState {
  organizationId: string; phase: 'idle' | 'loading' | 'ready' | 'error';
  permissions?: Permissions; config?: ConsoleConfig; subscription?: Subscription; entitlement?: Entitlement;
  payment: 'none' | 'waiting' | 'confirmed' | 'delayed'; checkoutBusy: boolean; checkoutBlocked: boolean; problem?: string;
  planQuote?: PlanChangeQuote; paymentStatus?: PaymentStatus; refunds?: RefundRecord[]; actionNote?: string; actionProblem?: string;
}
export class BillingHttpError extends Error {
  constructor(readonly status: number, readonly code: string) { super(code); }
}
export interface BillingScope {
  organizationId: string;
  view: 'billing' | 'developer';
  permissions: Permissions;
}
export interface BillingPorts {
  scope?: BillingScope;
  changed(state: Readonly<BillingState>): void;
  navigate(url: string): void;
  expired(): void;
  schedule(callback: () => void, delay: number): unknown;
  cancel(handle: unknown): void;
}
/** Organization identity plus generation guards every continuation, even if abort is ignored. */
export class BillingController {
  state: BillingState = {organizationId:'',phase:'idle',payment:'none',checkoutBusy:false,checkoutBlocked:false};
  private generation = 0;
  private active = new AbortController();
  private timer: unknown;
  private disposed = false;
  private waiting = false;
  private polls = 0;
  readonly maximumPolls = 4;
  constructor(readonly api: BillingApi, readonly ports: BillingPorts) {}
  private current(generation: number, org: string) { return !this.disposed && generation === this.generation && org === this.state.organizationId; }
  private notify() { this.ports.changed(this.state); }
  private stopTimer() { if(this.timer !== undefined){this.ports.cancel(this.timer);this.timer=undefined;} }
  async selectOrganization(org: string, returnedFromCheckout = false): Promise<void> {
    if(this.disposed)return;
    this.generation++;this.active.abort();this.stopTimer();this.active=new AbortController();
    this.waiting=returnedFromCheckout;this.polls=0;
    this.state={organizationId:org,phase:'loading',payment:returnedFromCheckout?'waiting':'none',checkoutBusy:false,checkoutBlocked:false};
    this.notify();await this.load(this.generation,org,this.active.signal);
  }
  private async load(generation: number, org: string, signal: AbortSignal): Promise<void> {
    try {
      const { scope } = this.ports;
      if (scope && scope.organizationId !== org) throw new Error('Organization access mismatch');
      const permissions = scope?.permissions ?? await this.api.permissions(org, signal);
      if (!this.current(generation, org)) return;
      const billing = scope?.view !== 'developer' && permissions.readBilling;
      const developer = scope?.view !== 'billing' && permissions.developer;
      const [config, subscription, entitlement] = await Promise.all([
        billing || !scope ? this.api.config(signal) : undefined,
        billing ? this.api.subscription(org, signal) : undefined,
        developer ? this.api.entitlement(org, signal) : undefined,
      ]);
      if(!this.current(generation,org))return;
      if((subscription&&subscription.organizationId!==org)||(entitlement&&entitlement.organizationId!==org))throw new Error('Organization response mismatch');
      const checkoutState = subscription?.checkout?.state;
      const outstanding = checkoutState === 'PENDING' || checkoutState === 'READY';
      const confirmed = checkoutState === 'COMPLETED' && subscription?.currentPlan !== 'FREE';
      const pending = !!subscription && (outstanding ||
        (this.waiting && checkoutState !== 'CLOSED' && (checkoutState !== 'COMPLETED' || confirmed)));
      this.waiting=pending&&!confirmed;
      this.state={organizationId:org,phase:'ready',permissions,config,subscription,entitlement,
        payment:pending?(confirmed?'confirmed':this.polls>=this.maximumPolls?'delayed':'waiting'):'none',
        checkoutBusy:false,checkoutBlocked:!!subscription&&(outstanding||subscription.currentPlan!=='FREE')};
      this.notify();
      if(this.waiting&&this.polls<this.maximumPolls){
        this.timer=this.ports.schedule(()=>{this.timer=undefined;if(this.current(generation,org)){this.polls++;void this.load(generation,org,signal);}},2000);
      }
    } catch(error) { this.failed(error,generation,org); }
  }
  private failed(error: unknown, generation: number, org: string): void {
    if(!this.current(generation,org))return;
    this.stopTimer();
    const developer = this.ports.scope?.view === 'developer';
    let problem = developer ? 'Unable to load developer access. Refresh to try again.'
      : 'Unable to load current billing status. Refresh to try again.';
    if(error instanceof BillingHttpError){
      if(error.status===401){problem='Your session has expired. Sign in again.';this.ports.expired();}
      else if(error.status===403)problem='Your access has changed. Refresh or ask your Organization Owner.';
      else if(error.status===503 && !developer)problem='Billing is unavailable or not configured. No payment status has been assumed.';
    }
    this.state={organizationId:org,phase:'error',payment:'none',checkoutBusy:false,checkoutBlocked:true,problem};this.notify();
  }
  async refresh(): Promise<void> {
    if(!this.disposed&&!this.state.checkoutBusy)await this.selectOrganization(this.state.organizationId,this.waiting);
  }
  async startCheckout(plan: string, interval: string): Promise<void> {
    if(this.disposed||this.state.phase!=='ready'||!this.state.permissions?.manageBilling||this.state.checkoutBusy||this.state.checkoutBlocked)return;
    if(!this.state.config?.prices.some(p=>p.plan===plan&&p.interval===interval))return;
    await this.openCheckout((org, signal) => this.api.checkout(org, plan, interval, signal));
  }
  async resumeCheckout(): Promise<void> {
    const resume = this.api.resumeCheckout;
    const checkout = this.state.subscription?.checkout;
    if (this.disposed || this.state.phase !== 'ready' || !this.state.permissions?.manageBilling ||
      this.state.checkoutBusy || this.state.subscription?.currentPlan !== 'FREE' ||
      !resume || checkout?.state !== 'READY' || !checkout.transactionId) return;
    await this.openCheckout((org, signal) => resume.call(this.api, org, signal), checkout.transactionId);
  }
  private canAct(permission: keyof Permissions): boolean {
    return !this.disposed && this.state.phase === 'ready' && this.state.permissions?.[permission] === true &&
      !this.state.checkoutBusy;
  }
  discardPlanQuote(): void {
    if (this.state.checkoutBusy || !this.state.planQuote) return;
    this.state = {...this.state,planQuote:undefined};
    this.notify();
  }
  async previewPlanChange(plan: PaidPlan, interval: BillingInterval): Promise<void> {
    const preview = this.api.previewPlanChange;
    if (!preview || !this.canAct('manageBilling') || this.state.config?.planChanges !== true ||
      this.state.subscription?.currentPlan === 'FREE' || !this.state.subscription?.subscriptionId ||
      !this.state.config.prices.some(price => price.plan === plan && price.interval === interval)) return;
    await this.billingAction((org, signal) => preview.call(this.api, org, plan, interval, signal), quote => {
      if (quote.plan !== plan || quote.interval !== interval) throw new Error('Plan quote mismatch');
      return {planQuote:quote};
    }, 'The plan change could not be quoted. Review the subscription before trying again.');
  }
  async confirmPlanChange(): Promise<void> {
    const confirm = this.api.confirmPlanChange;
    const quote = this.state.planQuote;
    if (!confirm || !quote || quote.organizationId !== this.state.organizationId ||
      !this.canAct('manageBilling') || this.state.config?.planChanges !== true) return;
    await this.billingAction((org, signal) => confirm.call(this.api, org, quote, signal), result => ({
      actionNote: {
        APPLIED: 'Plan change applied. Refresh to see the current plan and allowance.',
        SCHEDULED: 'Plan change scheduled for renewal. Current access follows the existing paid period.',
        AWAITING_PAYMENT: 'Awaiting confirmed payment. Refresh to check the current plan and allowance.',
      }[result.state],
    }), 'The plan change could not be confirmed. Refresh payment status or contact support before submitting again.');
  }
  async reconcileCheckout(transactionId?: string): Promise<void> {
    const reconcile = this.api.reconcileCheckout;
    const checkout = this.state.subscription?.checkout;
    if (!reconcile || !this.canAct('manageBilling') || !checkout || !['PENDING','READY'].includes(checkout.state)) return;
    if (checkout.state === 'PENDING' && (!transactionId || !/^txn_[a-z0-9]{26}$/.test(transactionId))) return;
    await this.billingAction((org, signal) => reconcile.call(this.api, org, transactionId, signal), result => {
      if (transactionId && result.transactionId !== transactionId) throw new Error('Checkout reconciliation mismatch');
      const note = result.state === 'CLOSED'
        ? 'The provider closed this checkout. Refresh to see whether you can start a new checkout.'
        : result.state === 'READY' ? 'Checkout recovered. Refresh to see the Continue checkout action.'
          : 'The provider reports payment is processing. Access updates after payment confirmation.';
      return {actionNote:note};
    }, 'Could not verify this checkout. Check the original transaction before trying again.');
  }
  async readPaymentStatus(): Promise<void> {
    const read = this.api.paymentStatus;
    if (!read || !this.canAct('readBilling')) return;
    await this.billingAction((org, signal) => read.call(this.api, org, signal), paymentStatus => ({
      paymentStatus,
    }), 'Could not read payment status. The paid access date has not changed here.');
  }
  async readRefundHistory(): Promise<void> {
    const read = this.api.refundHistory;
    if (!read || !this.canAct('readBilling')) return;
    await this.billingAction((org, signal) => read.call(this.api, org, signal), result => ({
      refunds:result.refunds,
    }), 'Could not read refund history. Refresh before trying again.');
  }
  private async billingAction<T extends {organizationId: string}>(
    send: (org: string, signal: AbortSignal) => Promise<T>, result: (response: T) => Partial<BillingState>, failure: string,
  ) {
    const org = this.state.organizationId, generation = ++this.generation;
    this.stopTimer();
    this.active.abort();
    this.active = new AbortController();
    this.state = {...this.state,checkoutBusy:true,planQuote:undefined,paymentStatus:undefined,refunds:undefined,
      actionNote:undefined,actionProblem:undefined};
    this.notify();
    try {
      const response = await send(org, this.active.signal);
      if (!this.current(generation,org)) return;
      if (response.organizationId !== org) throw new Error('Organization response mismatch');
      this.state = {...this.state,...result(response),checkoutBusy:false};
      this.notify();
    } catch (error) {
      if (!this.current(generation,org)) return;
      if (error instanceof BillingHttpError && [401,403].includes(error.status)) {
        this.failed(error,generation,org);
        return;
      }
      this.state = {...this.state,checkoutBusy:false,actionProblem:failure};
      this.notify();
    }
  }
  private async openCheckout(open: (org: string, signal: AbortSignal) => Promise<Checkout>, transactionId?: string) {
    const org = this.state.organizationId, generation = ++this.generation;
    this.stopTimer();
    this.active.abort();
    this.active = new AbortController();
    const mode = this.state.config?.mode;
    this.state = { ...this.state, checkoutBusy: true };
    this.notify();
    try {
      const result = await open(org, this.active.signal);
      if (!this.current(generation, org)) return;
      const url = new URL(result.checkoutUrl);
      if (result.organizationId !== org || url.protocol !== 'https:' || url.username || url.password ||
        (transactionId && result.transactionId !== transactionId)) throw new Error('Invalid checkout response');
      this.waiting = true;
      this.state = { ...this.state, checkoutBusy: false, checkoutBlocked: true, payment: 'waiting' };
      this.notify();
      if (mode === 'local-fixture') await this.selectOrganization(org, true);
      else this.ports.navigate(url.href);
    } catch (error) {
      if (!this.current(generation, org)) return;
      this.failed(error, generation, org);
      if (!(error instanceof BillingHttpError && [401, 403].includes(error.status))) {
        this.state = { ...this.state, problem: transactionId
          ? 'Checkout could not be reopened. Refresh its status before continuing.'
          : 'Checkout could not be confirmed. Refresh its status before trying again.' };
        this.notify();
      }
    }
  }
  dispose(): void {this.disposed=true;this.generation++;this.active.abort();this.stopTimer();}
}
