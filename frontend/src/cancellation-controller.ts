import { BillingHttpError } from './billing-controller.js';
export interface CancellationView {
  organizationId: string; cancellation: 'NOT_SCHEDULED' | 'SCHEDULED' | 'CANCELED';
  periodEndsAt: string | null; cancelAt: string | null; paidAccessUntil: string | null;
  environment: 'sandbox'; source: 'provider-readback'; refund: 'not-requested';
}
export interface CancellationApi {
  cancellation(org: string, signal: AbortSignal): Promise<CancellationView>;
  cancelRenewal(org: string, expectedPeriodEnd: string, signal: AbortSignal): Promise<CancellationView>;
}
export interface CancellationState {
  phase: 'idle' | 'loading' | 'confirm' | 'submitting' | 'scheduled' | 'canceled' | 'uncertain' | 'error' | 'blocked';
  preview?: CancellationView; problem?: string;
}
export class CancellationController {
  state: CancellationState = { phase: 'idle' };
  private generation = 0;
  private active = new AbortController();
  private disposed = false;
  private blockedPeriodEnd: string | null = null;
  constructor(readonly organization: string, readonly api: CancellationApi, readonly ports: {
    changed(state: Readonly<CancellationState>): void; expired(): void; accessChanged(): void;
  }) {}
  get busy() { return this.state.phase === 'loading' || this.state.phase === 'submitting'; }
  private current(generation: number) { return !this.disposed && generation === this.generation; }
  private notify() { this.ports.changed(this.state); }
  private scope(view: CancellationView) { if(view.organizationId !== this.organization) throw Error('Cancellation scope mismatch'); }
  private denied(error: unknown): boolean {
    if(!(error instanceof BillingHttpError) || ![401,403].includes(error.status))return false;
    this.state={phase:'error',problem:error.status===401?'Your session has expired. Sign in again.':'Your billing access has changed. Refresh the Organization.'};
    this.notify();if(error.status===401)this.ports.expired();else this.ports.accessChanged();return true;
  }
  async review(): Promise<void> { if(!this.disposed&&!this.busy)await this.read(this.blockedPeriodEnd!==null); }
  async checkStatus(): Promise<void> { if(!this.disposed&&!this.busy)await this.read(true); }
  private async read(reconcile: boolean): Promise<void> {
    const generation=++this.generation;
    this.active.abort();this.active=new AbortController();
    this.state={phase:'loading',problem:reconcile?'Checking provider status; no cancellation request is being sent.':undefined};this.notify();
    try {
      const result=await this.api.cancellation(this.organization,this.active.signal);
      if(!this.current(generation))return;this.scope(result);
      if(result.cancellation==='SCHEDULED')this.state={phase:'scheduled',preview:result};
      else if(result.cancellation==='CANCELED')this.state={phase:'canceled',preview:result};
      else if(this.blockedPeriodEnd&&result.periodEndsAt&&Date.parse(this.blockedPeriodEnd)===Date.parse(result.periodEndsAt)){
        this.state={phase:'blocked',problem:'An existing request still needs reconciliation. Check status or contact support; this screen cannot resend or resolve it.'};
      }else{this.blockedPeriodEnd=null;this.state=reconcile?{phase:'idle',problem:'No scheduled cancellation was confirmed. Review the current date again before submitting another request.'}:{phase:'confirm',preview:result};}
      this.notify();
    } catch(error) {
      if(!this.current(generation)||this.denied(error))return;
      this.state={phase:this.blockedPeriodEnd?'blocked':reconcile?'uncertain':'error',problem:reconcile?'Cancellation is still unconfirmed. Check status again; no request will be retried automatically.':'Unable to read cancellation status. Review again when billing is available.'};this.notify();
    }
  }
  dismiss(): void {
    if(this.disposed||this.busy||this.blockedPeriodEnd)return;this.generation++;this.active.abort();this.state={phase:'idle'};this.notify();
  }
  async confirm(): Promise<void> {
    if(this.disposed||this.state.phase!=='confirm'||!this.state.preview?.periodEndsAt)return;
    const generation=++this.generation, expected=this.state.preview.periodEndsAt;
    this.state={...this.state,phase:'submitting'};this.notify();
    try {
      const result=await this.api.cancelRenewal(this.organization,expected,this.active.signal);
      if(!this.current(generation))return;this.scope(result);
      if(!['SCHEDULED','CANCELED'].includes(result.cancellation))throw Error('Unconfirmed cancellation');
      this.state={phase:result.cancellation==='SCHEDULED'?'scheduled':'canceled',preview:result};this.notify();
    } catch(error) {
      if(!this.current(generation)||this.denied(error))return;
      if(error instanceof BillingHttpError&&error.code==='CANCELLATION_RECONCILIATION_REQUIRED'){
        this.blockedPeriodEnd=expected;this.state={phase:'blocked',problem:'An existing request needs reconciliation. Checking status without sending another cancellation.'};this.notify();await this.read(true);return;
      }
      if (error instanceof BillingHttpError &&
        ['CANCELLATION_PREVIEW_CHANGED', 'CANCELLATION_PERIOD_ENDED', 'CANCELLATION_RENEWAL_WINDOW'].includes(error.code)) {
        this.state = { phase: 'error', problem: error.code === 'CANCELLATION_RENEWAL_WINDOW'
          ? 'Renewal is too close to confirm this date. Review cancellation again after the provider updates the billing period.'
          : 'The billing period changed or the cancellation status was updated. Review the current status before confirming.' };
        this.notify();
        return;
      }
      this.state={phase:'uncertain',problem:'The cancellation outcome is uncertain. Checking status without retrying the request.'};this.notify();
      await this.read(true);
    }
  }
  dispose(): void { this.disposed=true;this.generation++;this.active.abort(); }
}
