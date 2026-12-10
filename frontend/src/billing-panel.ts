import { mountCommandHistory } from './command-history-panel.js';
import { mountCancellation } from './cancellation-panel.js';
import { BillingApi, BillingController, BillingState } from './billing-controller.js';
import { createBillingApi } from './billing-api.js';
export function mountBilling(root:HTMLElement, organizationId:string, csrf:()=>string,
  options:{returned?:boolean;api?:BillingApi;navigate?:(url:string)=>void;expired?:()=>void}={}) {
  const document=root.ownerDocument,window=document.defaultView!;
  const node=<K extends keyof HTMLElementTagNameMap>(tag:K,text='',className='')=>{
    const n=document.createElement(tag);n.textContent=text;n.className=className;return n;
  };
  let controller:BillingController;
  let cancellation:ReturnType<typeof mountCancellation>|undefined;
  let history:ReturnType<typeof mountCommandHistory>|undefined;
  const api=options.api??createBillingApi(csrf);
  const button=(text:string,run:()=>Promise<void>)=>{const b=node('button',text);b.type='button';b.onclick=()=>{void run();};return b;};
  const date=(value:string|null)=>value?new Intl.DateTimeFormat('en',{dateStyle:'medium',timeStyle:'short',timeZone:'UTC'}).format(new Date(value))+' UTC':'No paid validity period';
  const details=(card:HTMLElement,values:[string,string][])=>{
    const list=node('dl','','billing-summary');for(const [key,value]of values)list.append(node('dt',key),node('dd',value));card.append(list);
  };
  const render=(state:Readonly<BillingState>)=>{
    cancellation?.dispose();cancellation=undefined;history?.dispose();history=undefined;
    root.replaceChildren();root.dataset.organization=state.organizationId;
    const title=node('div','','row between');title.append(node('h2','Billing & developer access'));
    const refresh=button('Refresh status',()=>controller.refresh());refresh.dataset.testid='billing-refresh';refresh.disabled=state.checkoutBusy;title.append(refresh);root.append(title);
    if(state.config){
      root.append(node('p',state.config.mode==='local-fixture'?'Local demo · simulated payment events · no real charge':'Paddle Sandbox · real checkout has not yet been verified','billing-preview'));
    }
    if(state.phase==='idle'||state.phase==='loading'){const p=node('p','Loading current access for this organization…');p.setAttribute('role','status');root.append(p);return;}
    if(state.phase==='error'){const p=node('p',state.problem??'Unable to load current status.','billing-error');p.setAttribute('role','alert');root.append(p);return;}
    const columns=node('div','','billing-grid');
    if(state.permissions?.readBilling&&state.subscription){
      const subscription=state.subscription,card=node('section','','card');card.dataset.testid='billing-finance';card.append(node('h3','Account & billing'));
      details(card,[['Purchased plan',subscription.plan],['Current access',subscription.currentPlan],['Paid access until',date(subscription.validUntil)]]);
      if(subscription.subscriptionId)card.append(node('p','Subscription reference','muted'),node('code',subscription.subscriptionId));
      const messages={none:'',waiting:'Waiting for payment confirmation. Access changes only after backend confirmation.',confirmed:'Payment confirmed by the backend. Organization access is updated.',delayed:'Confirmation is taking longer than expected. Refresh later; do not start a second checkout.'};
      if(messages[state.payment]){const p=node('p',messages[state.payment],'billing-status');p.setAttribute('role','status');p.dataset.testid='payment-status';card.append(p);}
      if(subscription.checkout)card.append(node('p','Checkout status: '+({PENDING:'Preparing',READY:'Awaiting confirmation',COMPLETED:'Confirmed'}[subscription.checkout.state]??'Unavailable'),'muted'));
      if(state.permissions.manageBilling){
        const label=node('label','Plan and billing interval');const select=node('select');select.id='billing-plan';label.htmlFor=select.id;select.dataset.testid='billing-plan';
        state.config?.prices.forEach((p,i)=>{const option=node('option',`${p.plan} · ${p.interval==='month'?'Monthly':'Annual'}`);option.value=String(i);select.append(option);});
        const local=state.config?.mode==='local-fixture';
        const start=button(state.checkoutBusy?'Preparing checkout…':local?'Prepare local checkout':'Start sandbox checkout',async()=>{
          const price=state.config?.prices[Number(select.value)];if(price)await controller.startCheckout(price.plan,price.interval);
        });start.dataset.testid='billing-checkout';start.className='primary';
        start.disabled=state.checkoutBusy||state.checkoutBlocked||!state.config?.prices.length;
        select.disabled=start.disabled;card.append(label,select,start);
        if(state.checkoutBlocked)card.append(node('p',subscription.subscriptionId?'An existing subscription is already recorded. Plan changes are not available in this preview.':'A checkout is already in progress. Refresh its status before trying again.','muted'));
        if(!state.config?.prices.length)card.append(node('p','Checkout is not configured.','muted'));
      }
      if(state.permissions.manageBilling&&subscription.subscriptionId&&api.cancellation&&api.cancelRenewal){
        const target=node('section');card.append(target);
        cancellation=mountCancellation(target,state.organizationId,{cancellation:(org,signal)=>api.cancellation!(org,signal),cancelRenewal:(org,end,signal)=>api.cancelRenewal!(org,end,signal)},
          {local:state.config?.mode==='local-fixture',expired:options.expired??(()=>window.location.assign('/')),accessChanged:()=>{void controller.refresh();},busy:value=>{refresh.disabled=state.checkoutBusy||value;},settled:()=>history?.controller.refreshIfLoaded()});
      }
      if(api.cancellationCommands&&subscription.subscriptionId){
        const target=node('section');card.append(target);history=mountCommandHistory(target,state.organizationId,{cancellationCommands:(org,signal)=>api.cancellationCommands!(org,signal)},
          {expired:options.expired??(()=>window.location.assign('/')),accessChanged:()=>{void controller.refresh();}});
      }
      columns.append(card);
    }
    if(state.permissions?.developer&&state.entitlement){
      const card=node('section','','card');card.dataset.testid='billing-developer';card.append(node('h3','Developer access'));
      details(card,[['Current plan',state.entitlement.plan],['Paid access until',date(state.entitlement.validUntil)]]);
      card.append(node('p','Usage allowances are not configured in this preview. This screen does not enable metered model processing.','muted'));
      if(!state.permissions.readBilling)card.append(node('p','Billing is managed by your Organization Owner or Finance team.','muted'));
      columns.append(card);
    }
    if(!columns.childElementCount)columns.append(node('p','You do not have billing or developer access in this organization.'));
    root.append(columns);
  };
  controller=new BillingController(api,{changed:render,
    navigate:options.navigate??(url=>window.location.assign(url)),expired:options.expired??(()=>window.location.assign('/')),
    schedule:(run,delay)=>window.setTimeout(run,delay),cancel:handle=>window.clearTimeout(handle as number)});
  void controller.selectOrganization(organizationId,options.returned??false);
  return {controller,dispose:()=>{cancellation?.dispose();history?.dispose();controller.dispose();}};
}
