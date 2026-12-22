import type { CommandHistory, CommandRecord } from './command-history-controller.js';
import type { CancellationView } from './cancellation-controller.js';
import { BillingApi, BillingHttpError, ConsoleConfig, Subscription, Entitlement, Checkout, Permissions, Plan, UsageAllowance, CheckoutReconciliation, PaymentStatus, PlanChangeQuote, PlanChangeResult, RefundRecord } from './billing-controller.js';
const record=(v:unknown):Record<string,unknown>=>{if(!v||typeof v!=='object'||Array.isArray(v))throw new Error('Invalid billing response');return v as Record<string,unknown>;};
const oneOf = <Value extends string>(value: unknown, choices: readonly Value[]): value is Value =>
  typeof value === 'string' && choices.some(choice => choice === value);
const plan = (value: unknown): value is Plan => oneOf(value, ['FREE','PLUS','PRO','MAX']);
const checkoutState = (value: unknown) => oneOf(value, ['PENDING','READY','COMPLETED','CLOSED']);
const validDate = (value: unknown): value is string =>
  typeof value === 'string' && value.length <= 64 && Number.isFinite(Date.parse(value));
const safeAmount = (value: unknown): value is number =>
  typeof value === 'number' && Number.isSafeInteger(value) && value >= 0;

function usageAllowance(value: unknown): UsageAllowance | 'not-configured' {
  if (value === 'not-configured') return value;
  const data = record(value);
  const {revision,limitUnits,usedUnits,reservedUnits,remainingUnits,resetsAt,storageLimitBytes,storageUsedBytes,storageOverLimit} = data;
  if (typeof revision !== 'string' || !/^[A-Za-z0-9._-]{1,64}$/.test(revision) ||
    !safeAmount(limitUnits) || !safeAmount(usedUnits) || !safeAmount(reservedUnits) || !safeAmount(remainingUnits) ||
    !validDate(resetsAt) || !safeAmount(storageLimitBytes) || !safeAmount(storageUsedBytes) ||
    typeof storageOverLimit !== 'boolean' || remainingUnits !== Math.max(0, limitUnits - usedUnits - reservedUnits) ||
    storageOverLimit !== (storageUsedBytes > storageLimitBytes)) throw new Error('Invalid usage allowance');
  return {revision,limitUnits,usedUnits,reservedUnits,remainingUnits,resetsAt,storageLimitBytes,storageUsedBytes,storageOverLimit};
}

export function createBillingApi(csrf:()=>string, fetcher:typeof fetch=fetch, onDenied?:()=>void):BillingApi {
  async function request(path:string,signal:AbortSignal,body?:unknown,timeoutMs=14_000):Promise<Record<string,unknown>>{
    const timeout=new AbortController();const abort=()=>timeout.abort();signal.addEventListener('abort',abort,{once:true});
    if(signal.aborted)abort();const clock=setTimeout(abort,timeoutMs);
    try{
      const response=await fetcher(path,{method:body===undefined?'GET':'POST',credentials:'same-origin',signal:timeout.signal,
        headers:body===undefined?{}:{'Content-Type':'application/json','X-CSRF-Token':csrf()},body:body===undefined?undefined:JSON.stringify(body)});
      if (response.status === 403 && !timeout.signal.aborted) onDenied?.();
      const value=record(await response.json());
      if(!response.ok)throw new BillingHttpError(response.status,typeof value.error==='string'?value.error:'REQUEST_FAILED');
      return value;
    }finally{clearTimeout(clock);signal.removeEventListener('abort',abort);}
  }
  const base=(org:string)=>'/billing/v1/organizations/'+encodeURIComponent(org);
  const validUntil=(v:unknown):v is string | null=>v===null||validDate(v);
  const cancellationView=(v:Record<string,unknown>,org:string,command=false):CancellationView=>{
    if(v.organizationId!==org||!['NOT_SCHEDULED','SCHEDULED','CANCELED'].includes(String(v.cancellation))||
      !validUntil(v.periodEndsAt)||!validUntil(v.cancelAt)||!validUntil(v.paidAccessUntil)||
      v.environment!=='sandbox'||v.source!=='provider-readback'||v.refund!=='not-requested')throw new Error('Invalid cancellation scope or status');
    if(v.cancellation==='NOT_SCHEDULED'&&(v.cancelAt!==null||v.periodEndsAt===null))throw new Error('Invalid cancellation preview');
    if(v.cancellation==='SCHEDULED'&&(!v.cancelAt||!v.periodEndsAt||Date.parse(String(v.cancelAt))!==Date.parse(String(v.periodEndsAt))))throw new Error('Invalid cancellation schedule');
    if(command&&!['scheduled','already-confirmed'].includes(String(v.outcome)))throw new Error('Invalid cancellation outcome');
    return v as unknown as CancellationView;
  };
  const checkoutView = (v: Record<string, unknown>, org: string): Checkout => {
    if (v.organizationId !== org || typeof v.checkoutUrl !== 'string' ||
      typeof v.transactionId !== 'string' || !v.transactionId) throw new Error('Invalid checkout scope');
    return { organizationId: org, checkoutUrl: v.checkoutUrl, transactionId: v.transactionId };
  };
  return {
    async permissions(org,signal){
      const codes=['billing.transactions.read','billing.subscription.manage','developer.requests.execute'];
      const results=await Promise.all(codes.map(permission=>request('/v1/teams/'+encodeURIComponent(org)+'/permissions/check',signal,{permission})));
      return {readBilling:results[0].allowed===true,manageBilling:results[1].allowed===true,developer:results[2].allowed===true} satisfies Permissions;
    },
    async config(signal){
      const v=await request('/billing/config',signal);
      if(!['local-fixture','sandbox-unverified'].includes(String(v.mode))||v.sandboxVerified!==false||!Array.isArray(v.prices)||
        (v.planChanges!==undefined&&typeof v.planChanges!=='boolean')||(v.refunds!==undefined&&typeof v.refunds!=='boolean'))throw new Error('Invalid console mode');
      for(const entry of v.prices){const p=record(entry);if(!['PLUS','PRO','MAX'].includes(String(p.plan))||!['month','year'].includes(String(p.interval)))throw new Error('Invalid plan option');}
      return v as unknown as ConsoleConfig;
    },
    async subscription(org,signal){
      const v=await request(base(org)+'/subscription',signal);
      if(v.organizationId!==org||!plan(v.plan)||!plan(v.currentPlan)||!validUntil(v.validUntil)||!(v.subscriptionId===null||typeof v.subscriptionId==='string'))throw new Error('Invalid subscription scope');
      if(v.checkout!==null){
        const c=record(v.checkout);
        if(!checkoutState(c.state)||(c.state==='PENDING'?c.transactionId!==null:
          typeof c.transactionId!=='string'||!c.transactionId))throw new Error('Invalid checkout state');
      }
      return v as unknown as Subscription;
    },
    async entitlement(org,signal){
      const v=await request(base(org)+'/entitlement',signal);
      if(v.organizationId!==org||!plan(v.plan)||!validUntil(v.validUntil))throw new Error('Invalid entitlement scope');
      return {organizationId:org,plan:v.plan,validUntil:v.validUntil,allowance:usageAllowance(v.allowance)} satisfies Entitlement;
    },
    async cancellationCommands(org,signal){
      const v=await request(base(org)+'/cancellation-commands',signal);
      if(v.organizationId!==org||v.limit!==20||!Array.isArray(v.commands)||v.commands.length>20)throw new Error('Invalid command history scope');
      const commands=v.commands.map((value):CommandRecord=>{
        const row=record(value);
        if(typeof row.commandKey!=='string'||!row.commandKey.length||row.commandKey.length>128||typeof row.actorSubject!=='string'||!row.actorSubject.length||row.actorSubject.length>128||
          !['PREPARED','CONFIRMED','UNCERTAIN','REJECTED','OBSERVED'].includes(String(row.state))||typeof row.resultCode!=='string'||!/^[-A-Z0-9_]{1,80}$/.test(row.resultCode)||
          typeof row.expectedPeriodEnd!=='string'||row.expectedPeriodEnd.length>64||!validUntil(row.expectedPeriodEnd)||typeof row.requestedAt!=='string'||row.requestedAt.length>64||!validUntil(row.requestedAt))throw new Error('Invalid command history record');
        return{commandKey:row.commandKey,actorSubject:row.actorSubject,state:row.state as CommandRecord['state'],resultCode:row.resultCode,expectedPeriodEnd:row.expectedPeriodEnd,requestedAt:row.requestedAt};
      });
      return{organizationId:org,commands,limit:20} satisfies CommandHistory;
    },
    async cancellation(org,signal){return cancellationView(await request(base(org)+'/cancellation',signal),org);},
    async cancelRenewal(org,expectedPeriodEnd,signal){return cancellationView(await request(base(org)+'/cancellation',signal,{confirm:true,expectedPeriodEnd},32_000),org,true);},
    async checkout(org,selectedPlan,interval,signal){
      return checkoutView(await request(base(org)+'/checkout', signal, {plan:selectedPlan,interval}, 22_000), org);
    },
    async resumeCheckout(org, signal) {
      return checkoutView(await request(base(org)+'/checkout/resume', signal, {}, 22_000), org);
    },
    async reconcileCheckout(org,transactionId,signal){
      const value=await request(base(org)+'/checkout/reconcile',signal,transactionId ? {transactionId} : {},22_000);
      if(value.organizationId!==org||!oneOf(value.state,['READY','CLOSED','PAYMENT_PENDING'])||
        typeof value.transactionId!=='string'||!/^txn_[a-z0-9]{26}$/.test(value.transactionId))throw new Error('Invalid checkout reconciliation');
      return {organizationId:org,state:value.state,transactionId:value.transactionId} satisfies CheckoutReconciliation;
    },
    async paymentStatus(org,signal){
      const value=await request(base(org)+'/payment-status',signal);
      if(value.organizationId!==org||(value.providerStatus!==null&&!oneOf(value.providerStatus,['active','past_due','paused','trialing','canceled']))||
        (value.checkoutState!==null&&!checkoutState(value.checkoutState))||!validUntil(value.paidAccessUntil))throw new Error('Invalid payment status');
      return {organizationId:org,providerStatus:value.providerStatus,checkoutState:value.checkoutState,
        paidAccessUntil:value.paidAccessUntil} satisfies PaymentStatus;
    },
    async previewPlanChange(org,plan,interval,signal){
      const quote=await request(base(org)+'/plan-change/preview',signal,{plan,interval},32_000);
      if(quote.organizationId!==org||quote.plan!==plan||quote.interval!==interval||
        quote.currency!=='USD'||!safeAmount(quote.amountDueMinor)||!validDate(quote.paidUntil)||
        !oneOf(quote.effective,['after-payment','at-renewal']))throw new Error('Invalid plan change quote');
      const allowance = quote.targetAllowance == null ? undefined : record(quote.targetAllowance);
      const limitUnits = allowance?.limitUnits, storageLimitBytes = allowance?.storageLimitBytes;
      if (allowance && (!safeAmount(limitUnits) || !safeAmount(storageLimitBytes))) throw new Error('Invalid quoted allowance');
      const targetAllowance = safeAmount(limitUnits) && safeAmount(storageLimitBytes) ? {limitUnits,storageLimitBytes} : undefined;
      return {organizationId:org,plan,interval,currency:'USD',amountDueMinor:quote.amountDueMinor,
        paidUntil:quote.paidUntil,effective:quote.effective,targetAllowance} satisfies PlanChangeQuote;
    },
    async confirmPlanChange(org,quote,signal){
      if(quote.organizationId!==org)throw new Error('Plan quote belongs to a different Organization');
      const {plan,interval,paidUntil,amountDueMinor}=quote;
      const result=await request(base(org)+'/plan-change/confirm',signal,{plan,interval,paidUntil,amountDueMinor},32_000);
      if(result.organizationId!==org||!oneOf(result.state,['APPLIED','SCHEDULED','AWAITING_PAYMENT']))throw new Error('Invalid plan change result');
      return {organizationId:org,state:result.state} satisfies PlanChangeResult;
    },
    async refundHistory(org,signal){
      const value=await request(base(org)+'/refunds',signal);
      if(value.organizationId!==org||!Array.isArray(value.refunds)||value.refunds.length>20)throw new Error('Invalid refund history scope');
      const refunds=value.refunds.map((item):RefundRecord=>{
        const row=record(item);
        if(typeof row.requestKey!=='string'||!/^[-a-zA-Z0-9_]{8,80}$/.test(row.requestKey)||!validDate(row.receivedAt)||
          !safeAmount(row.amountMinor)||row.currency!=='USD'||!oneOf(row.state,['REQUESTED','PENDING','APPROVED','REJECTED']))throw new Error('Invalid refund record');
        return {requestKey:row.requestKey,receivedAt:row.receivedAt,amountMinor:row.amountMinor,currency:'USD',state:row.state};
      });
      return {organizationId:org,refunds};
    },
  };
}
