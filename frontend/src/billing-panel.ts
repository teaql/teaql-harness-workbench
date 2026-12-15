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
  const units = (value: number) => new Intl.NumberFormat('en').format(value);
  const usd = (cents: number) => new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(cents / 100);
  const checkoutLabel = {PENDING:'Preparing',READY:'Awaiting confirmation',COMPLETED:'Confirmed',CLOSED:'Closed'};
  const providerStatus = {active:'Active',past_due:'Payment overdue',paused:'Paused',trialing:'Trialing',canceled:'Canceled'};
  const details=(card:HTMLElement,values:[string,string][])=>{
    const list=node('dl','','billing-summary');for(const [key,value]of values)list.append(node('dt',key),node('dd',value));card.append(list);
  };
  const render=(state:Readonly<BillingState>)=>{
    cancellation?.dispose();cancellation=undefined;history?.dispose();history=undefined;
    root.replaceChildren();root.dataset.organization=state.organizationId;
    const title=node('div','','row between');title.append(node('h2','Billing & developer access'));
    const refresh=button('Refresh status',()=>controller.refresh());refresh.dataset.testid='billing-refresh';refresh.disabled=state.checkoutBusy;title.append(refresh);root.append(title);
    if(state.config){
      root.append(node('p',state.config.mode==='local-fixture'?'Local demo · simulated payment events · no real charge':'Paddle Sandbox · test payments','billing-preview'));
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
      const checkout = subscription.checkout;
      const active = subscription.currentPlan !== 'FREE';
      if (checkout) card.append(node('p','Checkout status: '+checkoutLabel[checkout.state],'muted'));
      if (state.actionNote || state.actionProblem) {
        const note = node('p',state.actionProblem ?? state.actionNote,state.actionProblem?'billing-error':'billing-status');
        note.setAttribute('role',state.actionProblem?'alert':'status');
        card.append(note);
      }
      if (api.paymentStatus) {
        const status = button('Check payment status',() => controller.readPaymentStatus());
        status.disabled = state.checkoutBusy;
        card.append(status);
        if (state.paymentStatus) {
          const value = state.paymentStatus;
          details(card,[
            ['Provider subscription status',value.providerStatus ? providerStatus[value.providerStatus] : 'No subscription'],
            ['Checkout status',value.checkoutState ? checkoutLabel[value.checkoutState] : 'No checkout'],
            ['Paid access until',date(value.paidAccessUntil)],
          ]);
        }
      }
      if(state.permissions.manageBilling){
        const prices = state.config?.prices ?? [];
        const alternatives = prices.filter(price => price.plan !== subscription.currentPlan);
        const canChange = active && alternatives.length > 0 && state.config?.planChanges === true &&
          !!api.previewPlanChange && !!api.confirmPlanChange;
        const choices = canChange ? alternatives : prices;
        const label = node('label','Plan and billing interval');
        const select = node('select');
        select.id = 'billing-plan';
        select.dataset.testid = 'billing-plan';
        label.htmlFor = select.id;
        choices.forEach((price,index) => {
          const option = node('option',price.plan+' · '+(price.interval==='month'?'Monthly':'Annual'));
          option.value = String(index);
          select.append(option);
        });
        const quote = state.planQuote;
        const local = state.config?.mode === 'local-fixture';
        const start = button(
          canChange ? 'Review plan change' : local ? 'Prepare local checkout' : 'Start sandbox checkout',
          async () => {
            const choice = choices[Number(select.value)];
            if (!choice) return;
            if (canChange) await controller.previewPlanChange(choice.plan,choice.interval);
            else await controller.startCheckout(choice.plan,choice.interval);
          },
        );
        start.dataset.testid = canChange ? 'billing-plan-review' : 'billing-checkout';
        start.className = 'primary';
        start.disabled = state.checkoutBusy || !choices.length || !!quote || (!canChange && state.checkoutBlocked);
        select.disabled = start.disabled;
        card.append(label,select,start);
        if (quote) {
          select.value = String(choices.findIndex(price => price.plan===quote.plan && price.interval===quote.interval));
          details(card,[
            ['New plan',quote.plan],
            ['Billing interval',quote.interval==='month'?'Monthly':'Annual'],
            ['Amount due now',usd(quote.amountDueMinor)],
            ['Current paid period ends',date(quote.paidUntil)],
            ['Effective',quote.effective==='after-payment'?'After confirmed payment':'At renewal'],
          ]);
          if (quote.targetAllowance) details(card,[
            ['New usage limit',units(quote.targetAllowance.limitUnits)+' units'],
            ['New storage limit',units(quote.targetAllowance.storageLimitBytes)+' bytes'],
          ]);
          const confirm = button('Confirm plan change',() => controller.confirmPlanChange());
          confirm.dataset.testid = 'billing-plan-confirm';
          confirm.disabled = state.checkoutBusy;
          const discard = button('Discard review',async () => controller.discardPlanQuote());
          discard.disabled = state.checkoutBusy;
          card.append(confirm,discard);
        }
        if (!active && checkout?.state === 'READY' && checkout.transactionId && api.resumeCheckout) {
          const resume = button('Continue checkout',() => controller.resumeCheckout());
          resume.dataset.testid = 'billing-resume-checkout';
          resume.disabled = state.checkoutBusy;
          card.append(resume);
        }
        if (!active && (checkout?.state === 'READY' || checkout?.state === 'PENDING') && api.reconcileCheckout) {
          const reference = node('input');
          const reconcile = button('Reconcile existing checkout',() => controller.reconcileCheckout(
            checkout.state === 'PENDING' ? reference.value.trim() : undefined,
          ));
          reconcile.disabled = state.checkoutBusy || checkout.state === 'PENDING';
          if (checkout.state === 'PENDING') {
            const caption = node('label','Original Paddle transaction reference');
            reference.id = 'billing-original-transaction';
            caption.htmlFor = reference.id;
            reference.maxLength = 30;
            reference.disabled = state.checkoutBusy;
            reference.addEventListener('input',() => {
              reconcile.disabled = state.checkoutBusy || !/^txn_[a-z0-9]{26}$/.test(reference.value.trim());
            });
            card.append(caption,reference);
          }
          card.append(reconcile);
        }
        if (!prices.length) card.append(node('p','Checkout is not configured.','muted'));
        else if (active && !canChange) card.append(node('p','This Organization already has paid access.','muted'));
      }
      if (api.refundHistory && state.config?.refunds === true) {
        const historyButton = button('Show refund history',() => controller.readRefundHistory());
        historyButton.disabled = state.checkoutBusy;
        card.append(historyButton);
        if (state.refunds) {
          const list = node('section');
          list.append(node('h4','Refund history'));
          if (!state.refunds.length) list.append(node('p','No refund requests recorded.','muted'));
          for (const refund of state.refunds) {
            details(list,[
              ['Request',refund.requestKey],['Received',date(refund.receivedAt)],
              ['Amount',usd(refund.amountMinor)],['Status',refund.state],
            ]);
          }
          card.append(list);
        }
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
      const allowance = state.entitlement.allowance;
      if (allowance === 'not-configured') card.append(node('p','Usage allowances are not configured.','muted'));
      else {
        details(card,[
          ['Usage charged',units(allowance.usedUnits)+' of '+units(allowance.limitUnits)+' units'],
          ['Usage reserved',units(allowance.reservedUnits)+' units'],
          ['Usage remaining',units(allowance.remainingUnits)+' units'],
          ['Usage resets',date(allowance.resetsAt)],
          ['Storage occupied',units(allowance.storageUsedBytes)+' of '+units(allowance.storageLimitBytes)+' bytes'],
        ]);
        if (allowance.storageOverLimit) card.append(node('p','Storage is over the plan limit.','muted'));
      }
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
