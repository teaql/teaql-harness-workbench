import type { CommandHistoryApi } from './command-history-controller.js';
import type { CancellationApi } from './cancellation-controller.js';
export type Plan = 'FREE' | 'PLUS' | 'PRO' | 'MAX';
export interface Permissions { readBilling: boolean; manageBilling: boolean; developer: boolean }
export interface ConsoleConfig { mode: 'local-fixture' | 'sandbox-unverified'; sandboxVerified: false; prices: {plan: string; interval: string}[] }
export interface Subscription { organizationId: string; plan: Plan; currentPlan: Plan; validUntil: string | null; subscriptionId: string | null; checkout: {state: string; transactionId: string | null} | null }
export interface Entitlement { organizationId: string; plan: Plan; validUntil: string | null; allowance: string }
export interface Checkout { organizationId: string; checkoutUrl: string; transactionId: string }
export interface BillingApi extends Partial<CancellationApi>, Partial<CommandHistoryApi> {
  permissions(org: string, signal: AbortSignal): Promise<Permissions>;
  config(signal: AbortSignal): Promise<ConsoleConfig>;
  subscription(org: string, signal: AbortSignal): Promise<Subscription>;
  entitlement(org: string, signal: AbortSignal): Promise<Entitlement>;
  checkout(org: string, plan: string, interval: string, signal: AbortSignal): Promise<Checkout>;
}
export interface BillingState {
  organizationId: string; phase: 'idle' | 'loading' | 'ready' | 'error';
  permissions?: Permissions; config?: ConsoleConfig; subscription?: Subscription; entitlement?: Entitlement;
  payment: 'none' | 'waiting' | 'confirmed' | 'delayed'; checkoutBusy: boolean; checkoutBlocked: boolean; problem?: string;
}
export class BillingHttpError extends Error {
  constructor(readonly status: number, readonly code: string) { super(code); }
}
export interface BillingPorts {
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
      const [permissions,config]=await Promise.all([this.api.permissions(org,signal),this.api.config(signal)]);
      if(!this.current(generation,org))return;
      const [subscription,entitlement]=await Promise.all([
        permissions.readBilling?this.api.subscription(org,signal):undefined,
        permissions.developer?this.api.entitlement(org,signal):undefined,
      ]);
      if(!this.current(generation,org))return;
      if((subscription&&subscription.organizationId!==org)||(entitlement&&entitlement.organizationId!==org))throw new Error('Organization response mismatch');
      const pending=!!subscription&&(['PENDING','READY'].includes(subscription.checkout?.state??'')||this.waiting);
      const confirmed=!!subscription&&subscription.checkout?.state==='COMPLETED'&&subscription.currentPlan!=='FREE';
      this.waiting=pending&&!confirmed;
      this.state={organizationId:org,phase:'ready',permissions,config,subscription,entitlement,
        payment:pending?(confirmed?'confirmed':this.polls>=this.maximumPolls?'delayed':'waiting'):'none',
        checkoutBusy:false,checkoutBlocked:!!subscription&&(['PENDING','READY'].includes(subscription.checkout?.state??'')||!!subscription.subscriptionId)};
      this.notify();
      if(this.waiting&&this.polls<this.maximumPolls){
        this.timer=this.ports.schedule(()=>{this.timer=undefined;if(this.current(generation,org)){this.polls++;void this.load(generation,org,signal);}},2000);
      }
    } catch(error) { this.failed(error,generation,org); }
  }
  private failed(error: unknown, generation: number, org: string): void {
    if(!this.current(generation,org))return;
    this.stopTimer();
    let problem='Unable to load current billing status. Refresh to try again.';
    if(error instanceof BillingHttpError){
      if(error.status===401){problem='Your session has expired. Sign in again.';this.ports.expired();}
      else if(error.status===403)problem='Your access has changed. Refresh or ask your Organization Owner.';
      else if(error.status===503)problem='Billing is unavailable or not configured. No payment status has been assumed.';
    }
    this.state={organizationId:org,phase:'error',payment:'none',checkoutBusy:false,checkoutBlocked:true,problem};this.notify();
  }
  async refresh(): Promise<void> {
    if(!this.disposed&&!this.state.checkoutBusy)await this.selectOrganization(this.state.organizationId,this.waiting);
  }
  async startCheckout(plan: string, interval: string): Promise<void> {
    if(this.disposed||this.state.phase!=='ready'||!this.state.permissions?.manageBilling||this.state.checkoutBusy||this.state.checkoutBlocked)return;
    if(!this.state.config?.prices.some(p=>p.plan===plan&&p.interval===interval))return;
    const org=this.state.organizationId,generation=this.generation,signal=this.active.signal;
    const mode=this.state.config.mode;
    this.stopTimer();this.state={...this.state,checkoutBusy:true};this.notify();
    try {
      const result=await this.api.checkout(org,plan,interval,signal);
      if(!this.current(generation,org))return;
      if(result.organizationId!==org||new URL(result.checkoutUrl).protocol!=='https:')throw new Error('Invalid checkout response');
      this.waiting=true;this.state={...this.state,checkoutBusy:false,checkoutBlocked:true,payment:'waiting'};this.notify();
      if(mode==='local-fixture')await this.selectOrganization(org,true);
      else this.ports.navigate(result.checkoutUrl);
    } catch(error) {
      if(this.current(generation,org)){
        this.failed(error,generation,org);
        if(!(error instanceof BillingHttpError&&[401,403].includes(error.status))){
          this.state={...this.state,problem:'Checkout could not be confirmed. Refresh its status before trying again.'};this.notify();
        }
      }
    }
  }
  dispose(): void {this.disposed=true;this.generation++;this.active.abort();this.stopTimer();}
}
