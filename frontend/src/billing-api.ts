import type { CommandHistory, CommandRecord } from './command-history-controller.js';
import type { CancellationView } from './cancellation-controller.js';
import { BillingApi, BillingHttpError, ConsoleConfig, Subscription, Entitlement, Checkout, Permissions } from './billing-controller.js';
const record=(v:unknown):Record<string,unknown>=>{if(!v||typeof v!=='object'||Array.isArray(v))throw new Error('Invalid billing response');return v as Record<string,unknown>;};
const plan=(v:unknown)=>typeof v==='string'&&['FREE','PLUS','PRO','MAX'].includes(v);
export function createBillingApi(csrf:()=>string, fetcher:typeof fetch=fetch):BillingApi {
  async function request(path:string,signal:AbortSignal,body?:unknown):Promise<Record<string,unknown>>{
    const timeout=new AbortController();const abort=()=>timeout.abort();signal.addEventListener('abort',abort,{once:true});
    if(signal.aborted)abort();const clock=setTimeout(abort,10000);
    try{
      const response=await fetcher(path,{method:body===undefined?'GET':'POST',credentials:'same-origin',signal:timeout.signal,
        headers:body===undefined?{}:{'Content-Type':'application/json','X-CSRF-Token':csrf()},body:body===undefined?undefined:JSON.stringify(body)});
      const value=record(await response.json());
      if(!response.ok)throw new BillingHttpError(response.status,typeof value.error==='string'?value.error:'REQUEST_FAILED');
      return value;
    }finally{clearTimeout(clock);signal.removeEventListener('abort',abort);}
  }
  const base=(org:string)=>'/billing/v1/organizations/'+encodeURIComponent(org);
  const validUntil=(v:unknown)=>v===null||(typeof v==='string'&&Number.isFinite(Date.parse(v)));
  const cancellationView=(v:Record<string,unknown>,org:string,command=false):CancellationView=>{
    if(v.organizationId!==org||!['NOT_SCHEDULED','SCHEDULED','CANCELED'].includes(String(v.cancellation))||
      !validUntil(v.periodEndsAt)||!validUntil(v.cancelAt)||!validUntil(v.paidAccessUntil)||
      v.environment!=='sandbox'||v.source!=='provider-readback'||v.refund!=='not-requested')throw new Error('Invalid cancellation scope or status');
    if(v.cancellation==='NOT_SCHEDULED'&&(v.cancelAt!==null||v.periodEndsAt===null))throw new Error('Invalid cancellation preview');
    if(v.cancellation==='SCHEDULED'&&(!v.cancelAt||!v.periodEndsAt||Date.parse(String(v.cancelAt))!==Date.parse(String(v.periodEndsAt))))throw new Error('Invalid cancellation schedule');
    if(command&&!['scheduled','already-confirmed'].includes(String(v.outcome)))throw new Error('Invalid cancellation outcome');
    return v as unknown as CancellationView;
  };
  return {
    async permissions(org,signal){
      const codes=['billing.transactions.read','billing.subscription.manage','developer.requests.execute'];
      const results=await Promise.all(codes.map(permission=>request('/v1/teams/'+encodeURIComponent(org)+'/permissions/check',signal,{permission})));
      return {readBilling:results[0].allowed===true,manageBilling:results[1].allowed===true,developer:results[2].allowed===true} satisfies Permissions;
    },
    async config(signal){
      const v=await request('/billing/config',signal);
      if(!['local-fixture','sandbox-unverified'].includes(String(v.mode))||v.sandboxVerified!==false||!Array.isArray(v.prices))throw new Error('Invalid console mode');
      for(const entry of v.prices){const p=record(entry);if(!['PLUS','PRO','MAX'].includes(String(p.plan))||!['month','year'].includes(String(p.interval)))throw new Error('Invalid plan option');}
      return v as unknown as ConsoleConfig;
    },
    async subscription(org,signal){
      const v=await request(base(org)+'/subscription',signal);
      if(v.organizationId!==org||!plan(v.plan)||!plan(v.currentPlan)||!validUntil(v.validUntil)||!(v.subscriptionId===null||typeof v.subscriptionId==='string'))throw new Error('Invalid subscription scope');
      if(v.checkout!==null){const c=record(v.checkout);if(!['PENDING','READY','COMPLETED'].includes(String(c.state)))throw new Error('Invalid checkout state');}
      return v as unknown as Subscription;
    },
    async entitlement(org,signal){
      const v=await request(base(org)+'/entitlement',signal);
      if(v.organizationId!==org||!plan(v.plan)||!validUntil(v.validUntil)||typeof v.allowance!=='string')throw new Error('Invalid entitlement scope');
      return v as unknown as Entitlement;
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
    async cancelRenewal(org,expectedPeriodEnd,signal){return cancellationView(await request(base(org)+'/cancellation',signal,{confirm:true,expectedPeriodEnd}),org,true);},
    async checkout(org,selectedPlan,interval,signal){
      const v=await request(base(org)+'/checkout',signal,{plan:selectedPlan,interval});
      if(v.organizationId!==org||typeof v.checkoutUrl!=='string'||typeof v.transactionId!=='string')throw new Error('Invalid checkout scope');
      return v as unknown as Checkout;
    },
  };
}
