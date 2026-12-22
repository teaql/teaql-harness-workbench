import { mountCommandHistory } from './command-history-panel.js';
import { mountCancellation } from './cancellation-panel.js';
import { BillingApi, BillingController, BillingScope, BillingState } from './billing-controller.js';
import { createBillingApi } from './billing-api.js';

// Public USD list prices. Paddle calculates the final total, including applicable tax.
const monthlyUsd = { PLUS: 20, PRO: 200, MAX: 1000 };
const planDescriptions = {
  PLUS: 'For individual projects and regular code generation.',
  PRO: 'For larger models and more frequent generation.',
  MAX: 'For high-volume evaluation and generation.',
};
export function mountBilling(root:HTMLElement, organizationId:string, csrf:()=>string,
  options:{scope?:BillingScope;onState?:(state:Readonly<BillingState>)=>void;returned?:boolean;api?:BillingApi;navigate?:(url:string)=>void;expired?:()=>void}={}) {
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
  const checkoutLabel = {PENDING:'Preparing',READY:'Checkout open',COMPLETED:'Confirmed',CLOSED:'Closed'};
  const providerStatus = {active:'Active',past_due:'Payment overdue',paused:'Paused',trialing:'Trialing',canceled:'Canceled'};
  const details=(card:HTMLElement,values:[string,string][])=>{
    const list=node('dl','','billing-summary');for(const [key,value]of values)list.append(node('dt',key),node('dd',value));card.append(list);
  };
  let selectedPrice = '';
  let draftReference = '';
  let renderedOrg = organizationId;
  let lastCheckout: string | undefined;
  const render=(state:Readonly<BillingState>)=>{
    const checkoutState = state.subscription?.checkout?.state;
    if (renderedOrg !== state.organizationId) {
      renderedOrg = state.organizationId;
      selectedPrice = '';
      draftReference = '';
    }
    if (state.phase === 'ready' && checkoutState !== 'PENDING') draftReference = '';
    const previous = root.querySelector<HTMLInputElement>('#billing-original-transaction');
    const restoreFocus = previous && document.activeElement === previous && lastCheckout === checkoutState;
    const selection = previous ? [previous.selectionStart, previous.selectionEnd] as const : undefined;
    lastCheckout = checkoutState;
    options.onState?.(state);
    cancellation?.dispose();cancellation=undefined;history?.dispose();history=undefined;
    root.replaceChildren();root.dataset.organization=state.organizationId;
    const section = root.dataset.view;
    const title=node('div','','row between');
    title.append(node('h1',section === 'developer' ? 'Developer console' : 'Billing'));
    const refresh=button('Refresh status',()=>controller.refresh());refresh.dataset.testid='billing-refresh';refresh.disabled=state.checkoutBusy;title.append(refresh);root.append(title);
    if(state.config && section !== 'developer'){
      root.append(node('p',state.config.mode==='local-fixture'?'Local demo · simulated payment events · no real charge':'Paddle Sandbox · test payments','billing-preview'));
    }
    if(state.phase==='idle'||state.phase==='loading'){const p=node('p',section==='developer'?'Loading developer access…':'Loading billing…','loading-panel');p.setAttribute('role','status');root.append(p);return;}
    if(state.phase==='error'){const p=node('p',state.problem??'Unable to load current status.','billing-error');p.setAttribute('role','alert');root.append(p);return;}
    const columns=node('div','','billing-grid');
    if(section !== 'developer' && state.permissions?.readBilling&&state.subscription){
      const subscription=state.subscription,card=node('section','','card');card.dataset.testid='billing-finance';card.append(node('h3','Account & billing'));
      const checkout = subscription.checkout;
      const active = subscription.currentPlan !== 'FREE';
      const summary = node('div', '', 'plan-summary');
      summary.append(node('span', 'Current plan'), node('strong', subscription.currentPlan));
      if (active && subscription.validUntil) summary.append(node('span','Paid through ' + date(subscription.validUntil)));
      if (!active && !checkout) summary.append(node('span','No automatic charges'));
      card.append(summary);
      if (subscription.plan !== subscription.currentPlan) details(card,[['Purchased plan',subscription.plan]]);
      if (subscription.subscriptionId) {
        const reference = node('details');
        reference.append(node('summary','Subscription reference'),node('code',subscription.subscriptionId));
        card.append(reference);
      }
      const messages = {
        none:'', waiting:'Checking for payment confirmation…',
        confirmed:'Payment confirmed. Your organization now has ' + subscription.currentPlan + ' access.',
        delayed:'Payment confirmation is still pending. Refresh later to check access.',
      };
      let message = messages[state.payment];
      if (checkout?.state === 'PENDING') message = 'Preparing checkout. If interrupted, recover it with the original transaction reference.';
      else if (checkout?.state === 'READY' && !options.returned) message = 'Checkout is open. Continue the existing checkout or refresh to check payment.';
      else if (checkout?.state === 'CLOSED') message = 'Checkout closed. You can start a new checkout.';
      if (message) {
        const status = node('p',message,'billing-status');
        status.setAttribute('role','status');
        status.dataset.testid='payment-status';
        card.append(status);
      }
      if (state.actionNote || state.actionProblem) {
        const note = node('p',state.actionProblem ?? state.actionNote,state.actionProblem?'billing-error':'billing-status');
        note.setAttribute('role',state.actionProblem?'alert':'status');
        card.append(note);
      }
      const tools = node('div', '', 'billing-tools');
      if (api.paymentStatus && (checkout || subscription.subscriptionId)) {
        const status = button('Check payment status',() => controller.readPaymentStatus());
        status.disabled = state.checkoutBusy;
        tools.append(status);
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
        const picker = node('div', '', 'plan-picker');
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
        const priceLabel = node('div', '', 'price-label');
        priceLabel.setAttribute('aria-live','polite');
        const pitch = node('p');
        const savedIndex = choices.findIndex(choice => choice.plan + choice.interval === selectedPrice);
        if (savedIndex >= 0) select.selectedIndex = savedIndex;
        function showPrice() {
          const choice = choices[select.selectedIndex];
          if (!choice) return;
          selectedPrice = choice.plan + choice.interval;
          const annual = choice.interval === 'year';
          const amount = monthlyUsd[choice.plan] * (annual ? 10 : 1);
          priceLabel.replaceChildren(node('strong', '$' + amount.toLocaleString('en-US')),
            node('span', 'USD / ' + choice.interval));
          if (annual) priceLabel.append(node('span', '2 months free', 'badge'));
          pitch.textContent = planDescriptions[choice.plan];
        }
        select.onchange = showPrice;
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
        if (choices.length && (canChange || !state.checkoutBlocked)) {
          const terms = node('small', 'Renews automatically. Cancel future renewals at any time. Paddle shows the final total with applicable tax at checkout.');
          picker.append(label,select,priceLabel,pitch,start,terms);
          card.append(picker);
        }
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
        showPrice();
        if (!active && checkout?.state === 'READY' && checkout.transactionId && api.resumeCheckout) {
          const resume = button('Continue checkout',() => controller.resumeCheckout());
          resume.className = 'primary';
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
            reference.value = draftReference;
            reconcile.disabled = state.checkoutBusy || !/^txn_[a-z0-9]{26}$/.test(draftReference);
            reference.addEventListener('input',() => {
              draftReference = reference.value;
              reconcile.disabled = state.checkoutBusy || !/^txn_[a-z0-9]{26}$/.test(reference.value.trim());
            });
            card.append(caption,reference);
          }
          tools.append(reconcile);
        }
        if (!prices.length && !active) card.append(node('p','Checkout is unavailable. Contact support for help.','muted'));
      }
      if (api.refundHistory && state.config?.refunds === true) {
        const historyButton = button('Show refund history',() => controller.readRefundHistory());
        historyButton.disabled = state.checkoutBusy;
        tools.append(historyButton);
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
      if (tools.childElementCount) card.append(tools);
      columns.append(card);
    }
    if (section !== 'billing' && state.permissions?.developer && state.entitlement) {
      const card=node('section','','card');card.dataset.testid='billing-developer';card.append(node('h3','Developer access'));
      const access: [string,string][] = [['Current plan',state.entitlement.plan]];
      if (state.entitlement.validUntil) access.push(['Paid access until',date(state.entitlement.validUntil)]);
      details(card,access);
      const allowance = state.entitlement.allowance;
      if (allowance === 'not-configured') card.append(node('p','Usage and storage limits have not been set for this workspace.','muted'));
      else {
        const usage = node('progress');
        usage.max = Math.max(1, allowance.limitUnits);
        usage.value = allowance.usedUnits + allowance.reservedUnits;
        usage.setAttribute('aria-label','Usage charged and reserved');
        card.append(usage);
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
    if (section === 'developer' && state.permissions?.developer) {
      const guides = node('section', '', 'card guides');
      guides.append(node('h3', 'Developer guides'));
      for (const [title, path] of [['Prepare a model', 'prepare-model'], ['Run your first query', 'first-query'], ['Regenerate and review changes', 'regenerate-and-review']]) {
        const guide = node('a', title);
        guide.href = 'https://teaql.io/docs/core/getting-started/' + path;
        guides.append(guide);
      }
      columns.append(guides);
    }
    if(!columns.childElementCount && !section)columns.append(node('p','You do not have billing or developer access in this organization.'));
    root.append(columns);
    if (restoreFocus && selection) {
      const input = root.querySelector<HTMLInputElement>('#billing-original-transaction');
      input?.focus({preventScroll:true});
      input?.setSelectionRange(...selection);
    }
  };
  controller=new BillingController(api,{changed:render,scope:options.scope,
    navigate:options.navigate??(url=>{
      const target = new URL(url);
      const transaction = target.searchParams.get('_ptxn');
      if (target.origin === window.location.origin && target.pathname === '/sandbox-checkout'
        && transaction && /^txn_[a-z0-9]{26}$/.test(transaction)) {
        try { window.sessionStorage.setItem('teaql.checkout.' + transaction, controller.state.organizationId); }
        catch { /* The checkout page also provides a link to the organization directory. */ }
      }
      window.location.assign(url);
    }),expired:options.expired??(()=>window.location.assign('/')),
    schedule:(run,delay)=>window.setTimeout(run,delay),cancel:handle=>window.clearTimeout(handle as number)});
  void controller.selectOrganization(organizationId,options.returned??false);
  return {controller,dispose:()=>{cancellation?.dispose();history?.dispose();controller.dispose();}};
}
