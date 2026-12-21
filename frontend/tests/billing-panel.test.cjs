const test=require('node:test');const assert=require('node:assert/strict');const {JSDOM}=require('jsdom');
const panel=import('../dist/billing-panel.js'),transport=import('../dist/billing-api.js'),state=import('../dist/billing-controller.js');
const tick=()=>new Promise(resolve=>setImmediate(resolve));
const config={mode:'local-fixture',sandboxVerified:false,prices:[{plan:'PLUS',interval:'month'}]};
const sub=org=>({organizationId:org,plan:'FREE',currentPlan:'FREE',validUntil:null,subscriptionId:null,checkout:null});
const ent=org=>({organizationId:org,plan:'FREE',validUntil:null,allowance:'not-configured'});
async function mount(permissions,overrides={}){
 const dom=new JSDOM('<main><section id="billing"></section></main>',{url:'http://127.0.0.1/?organization=A'});
 const api={permissions:async()=>permissions,config:async()=>config,subscription:async org=>sub(org),entitlement:async org=>ent(org),checkout:async org=>({organizationId:org,transactionId:'txn-local',checkoutUrl:'https://checkout.example.test/'}),...overrides};
 const root=dom.window.document.querySelector('#billing');const {mountBilling}=await panel;const view=mountBilling(root,'A',()=>'',{api,navigate:()=>{throw Error('Unexpected navigation');}});await tick();
 return{root,view,dom,close(){view.dispose();dom.window.close();}};
}
test('Finance DOM shows account billing and checkout controls, not a developer panel',async()=>{
 const f=await mount({readBilling:true,manageBilling:true,developer:false});try{
  assert(f.root.querySelector('[data-testid=billing-finance]'));assert(!f.root.querySelector('[data-testid=billing-developer]'));assert(f.root.querySelector('[data-testid=billing-checkout]'));assert.match(f.root.textContent,/Local demo/);
 }finally{f.close();}
});
test('Developer DOM shows entitlement only, with no financial reference or checkout control',async()=>{
 const f=await mount({readBilling:false,manageBilling:false,developer:true});try{
  assert(f.root.querySelector('[data-testid=billing-developer]'));assert(!f.root.querySelector('[data-testid=billing-finance]'));assert(!f.root.querySelector('[data-testid=billing-checkout]'));assert.match(f.root.textContent,/Owner or Finance/);
 }finally{f.close();}
});
test('switching Organization clears the old paid DOM before the new request completes',async()=>{
 let finish;const b=new Promise(resolve=>finish=resolve);const f=await mount({readBilling:true,manageBilling:true,developer:false},{subscription:async org=>org==='A'?{...sub(org),plan:'PLUS',currentPlan:'PLUS',subscriptionId:'sub-org-a'}:b});try{
  assert.match(f.root.textContent,/sub-org-a/);const pending=f.view.controller.selectOrganization('B');assert(!f.root.textContent.includes('sub-org-a'));assert.equal(f.root.dataset.organization,'B');assert.match(f.root.textContent,/Loading/);
  finish(sub('B'));await pending;assert(!f.root.textContent.includes('sub-org-a'));
 }finally{f.close();}
});
test('checkout error is visible, clears prior values and requires status refresh',async()=>{
 const {BillingHttpError}=await state;const f=await mount({readBilling:true,manageBilling:true,developer:false},{checkout:async()=>{throw new BillingHttpError(503,'UNAVAILABLE');}});try{
  f.root.querySelector('[data-testid=billing-checkout]').click();await tick();assert.match(f.root.textContent,/Refresh its status/);assert(!f.root.querySelector('[data-testid=billing-finance]'));assert(f.root.querySelector('[role=alert]'));
 }finally{f.close();}
});
test('Sandbox mode labels the checkout as a test payment',async()=>{
 const f=await mount({readBilling:true,manageBilling:true,developer:false},{config:async()=>({...config,mode:'sandbox-unverified'})});try{assert.match(f.root.textContent,/Paddle Sandbox · test payments/);assert.match(f.root.textContent,/Start sandbox checkout/);}finally{f.close();}
});
test('API client sends CSRF on permission/checkout POSTs and never browser actor or price IDs',async()=>{
 const {createBillingApi}=await transport;const calls=[];const fetcher=async(path,init)=>{calls.push({path,init});if(path.includes('/permissions/check'))return Response.json({allowed:true});return Response.json({organizationId:'A',transactionId:'txn-local',checkoutUrl:'https://checkout.example.test/'});};
 const api=createBillingApi(()=>'csrf-local',fetcher),signal=new AbortController().signal;await api.permissions('A',signal);await api.checkout('A','PLUS','month',signal);
 assert.equal(calls.length,4);for(const {init}of calls){assert.equal(init.credentials,'same-origin');assert.equal(init.headers['X-CSRF-Token'],'csrf-local');}
 assert.deepEqual(JSON.parse(calls[3].init.body),{plan:'PLUS',interval:'month'});
});
test('API client rejects a response scoped to another Organization',async()=>{
 const {createBillingApi}=await transport;const api=createBillingApi(()=>'',async()=>Response.json({...sub('B'),currentPlan:'MAX',plan:'MAX'}));await assert.rejects(api.subscription('A',new AbortController().signal),/scope/);
});
test('API client does not accept a claimed verified mode from an unexpected response',async()=>{
 const {createBillingApi}=await transport;const api=createBillingApi(()=>'',async()=>Response.json({...config,sandboxVerified:true}));await assert.rejects(api.config(new AbortController().signal),/mode/);
});

const allowance = {
  revision: 'test-plan', limitUnits: 1000, usedUnits: 200, reservedUnits: 50,
  remainingUnits: 750, resetsAt: '2027-01-01T00:00:00Z',
  storageLimitBytes: 1000, storageUsedBytes: 1100, storageOverLimit: true,
};

test('Developer access displays the scoped usage summary from Billing', async () => {
  const f = await mount({ readBilling: false, manageBilling: false, developer: true }, {
    entitlement: async org => ({ ...ent(org), allowance }),
  });
  try {
    assert.match(f.root.textContent, /200 of 1,000 units/);
    assert.match(f.root.textContent, /750 units/);
    assert.match(f.root.textContent, /1,100 of 1,000 bytes/);
    assert.match(f.root.textContent, /over the plan limit/);
  } finally {
    f.close();
  }
});

test('the Billing transport rejects unsafe or inconsistent allowance totals', async () => {
  const { createBillingApi } = await transport;
  const signal = new AbortController().signal;
  const fetchAllowance = value => createBillingApi(
    () => '', async () => Response.json({ ...ent('A'), allowance: value }),
  ).entitlement('A', signal);
  assert.deepEqual((await fetchAllowance(allowance)).allowance, allowance);
  await assert.rejects(fetchAllowance({ ...allowance, usedUnits: Number.MAX_SAFE_INTEGER + 1 }), /allowance/);
  await assert.rejects(fetchAllowance({ ...allowance, remainingUnits: '750' }), /allowance/);
  await assert.rejects(fetchAllowance({ ...allowance, remainingUnits: 800 }), /allowance/);
  await assert.rejects(fetchAllowance({ ...allowance, storageOverLimit: false }), /allowance/);
});

test('a plan change shows price and effective date and waits for explicit confirmation', async () => {
  const confirmed = [];
  const paidUntil = '2027-01-01T00:00:00Z';
  const f = await mount({ readBilling: true, manageBilling: true, developer: false }, {
    config: async () => ({ ...config, planChanges: true, prices: [...config.prices, { plan: 'PRO', interval: 'month' }] }),
    subscription: async org => ({ ...sub(org), plan: 'PLUS', currentPlan: 'PLUS', subscriptionId: 'sub-A', validUntil: paidUntil }),
    previewPlanChange: async (org, plan, interval) => ({
      organizationId: org, plan, interval, paidUntil, amountDueMinor: 500, currency: 'USD', effective: 'after-payment',
      targetAllowance: { limitUnits: 2000, storageLimitBytes: 4000 },
    }),
    confirmPlanChange: async (org, quote) => {
      confirmed.push([org, quote.plan, quote.interval, quote.paidUntil, quote.amountDueMinor]);
      return { organizationId: org, state: 'APPLIED' };
    },
  });
  try {
    assert.equal(f.root.querySelector('[data-testid=billing-plan-confirm]'), null);
    f.root.querySelector('[data-testid=billing-plan-review]').click();
    await tick();
    assert.match(f.root.textContent, /\$5\.00/);
    assert.match(f.root.textContent, /After confirmed payment/);
    assert.match(f.root.textContent, /2,000 units/);
    assert.deepEqual(confirmed, []);
    f.root.querySelector('[data-testid=billing-plan-confirm]').click();
    await tick();
    assert.deepEqual(confirmed, [['A', 'PRO', 'month', paidUntil, 500]]);
    assert.match(f.root.textContent, /Plan change applied/);
    assert.equal(f.root.querySelector('[data-testid=billing-plan-confirm]'), null);
  } finally {
    f.close();
  }
});

test('first purchase displays the USD billing interval, renewal terms and annual price', async () => {
  const f = await mount({ readBilling:true, manageBilling:true, developer:false }, {
    config: async () => ({ ...config, prices:[...config.prices, { plan:'PLUS', interval:'year' }] }),
  });
  try {
    const select = f.root.querySelector('#billing-plan');
    const price = () => f.root.querySelector('.price-label').textContent;
    assert.match(price(), /\$20USD \/ month/);
    assert.match(f.root.textContent, /Renews automatically/);
    select.value = '1';
    select.dispatchEvent(new f.dom.window.Event('change'));
    assert.match(price(), /\$200USD \/ year/);
    assert.match(price(), /2 months free/);
  } finally { f.close(); }
});

test('an open checkout is resumable and a pending reference survives polling only within its organization', async () => {
  let state = 'READY';
  const f = await mount({ readBilling:true, manageBilling:true, developer:false }, {
    subscription: async org => ({ ...sub(org), checkout: { state, transactionId: state === 'READY' ? 'txn-local' : null } }),
    reconcileCheckout: async () => assert.fail('Refreshing must not reconcile'),
    resumeCheckout: async () => assert.fail('Refreshing must not start checkout'),
  });
  try {
    assert.match(f.root.textContent, /Checkout is open/);
    assert.ok(f.root.querySelector('[data-testid=billing-resume-checkout]'));
    state = 'PENDING';
    let nextPoll;
    f.dom.window.setTimeout = callback => { nextPoll = callback; return 1; };
    await f.view.controller.refresh();
    const input = () => f.root.querySelector('#billing-original-transaction');
    input().value = 'txn_12345';
    input().dispatchEvent(new f.dom.window.Event('input'));
    input().focus();
    input().setSelectionRange(6, 6);
    nextPoll();
    await tick();
    assert.equal(input().value, 'txn_12345');
    assert.equal(input(), f.dom.window.document.activeElement);
    assert.equal(input().selectionStart, 6);
    await f.view.controller.selectOrganization('B');
    assert.equal(input().value, '');
  } finally { f.close(); }
});
