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
test('real Sandbox mode is labeled unverified rather than successful',async()=>{
 const f=await mount({readBilling:true,manageBilling:true,developer:false},{config:async()=>({...config,mode:'sandbox-unverified'})});try{assert.match(f.root.textContent,/real checkout has not yet been verified/);assert.match(f.root.textContent,/Start sandbox checkout/);}finally{f.close();}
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
