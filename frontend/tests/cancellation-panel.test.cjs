const test=require('node:test');const assert=require('node:assert/strict');const {JSDOM}=require('jsdom');
const panel=import('../dist/billing-panel.js'),client=import('../dist/billing-api.js');const tick=()=>new Promise(r=>setImmediate(r));
const end='2026-12-28T10:00:00Z';
const status=(org='A',cancellation='NOT_SCHEDULED')=>({organizationId:org,cancellation,periodEndsAt:end,cancelAt:cancellation==='SCHEDULED'?end:null,paidAccessUntil:end,environment:'sandbox',source:'provider-readback',refund:'not-requested'});
async function setup(permissions={readBilling:true,manageBilling:true,developer:true},overrides={}){
 const dom=new JSDOM('<main><section id="root"></section></main>',{url:'http://127.0.0.1/'}),root=dom.window.document.querySelector('#root');let reads=0,posts=0;
 const api={permissions:async()=>permissions,config:async()=>({mode:'local-fixture',sandboxVerified:false,prices:[]}),
  subscription:async org=>({organizationId:org,plan:'PLUS',currentPlan:'PLUS',validUntil:end,subscriptionId:'sub-'+org,checkout:null}),
  entitlement:async org=>({organizationId:org,plan:'PLUS',validUntil:end,allowance:'not-configured'}),checkout:async()=>{throw Error('Unexpected checkout');},
  cancellation:async org=>{reads++;return status(org);},cancelRenewal:async org=>{posts++;return status(org,'SCHEDULED');},...overrides};
 const {mountBilling}=await panel,view=mountBilling(root,'A',()=>'',{api,navigate:()=>{throw Error('Unexpected navigation');}});await tick();
 return{root,view,dom,get reads(){return reads;},get posts(){return posts;},close(){view.dispose();dom.window.close();}};
}
const click=(f,id)=>{const b=f.root.querySelector(`[data-testid=${id}]`);assert(b,id);b.click();};
test('Owner review displays date and refund distinction; confirmation retains paid access panels',async()=>{const f=await setup();try{
 assert.equal(f.reads,0);click(f,'cancellation-review');await tick();assert.equal(f.posts,0);assert.match(f.root.textContent,/Dec 28, 2026/);assert.match(f.root.textContent,/does not request a refund/);
 click(f,'cancellation-confirm');await tick();assert.equal(f.posts,1);assert.match(f.root.textContent,/scheduled to stop/);assert(f.root.querySelector('[data-testid=billing-developer]'));assert.match(f.root.textContent,/PLUS/);assert(!f.root.querySelector('[data-testid=cancellation-confirm]'));
}finally{f.close();}});
test('Finance has cancellation controls while Developer and read-only billing users do not',async()=>{
 for(const permissions of [{readBilling:true,manageBilling:true,developer:false},{readBilling:false,manageBilling:false,developer:true},{readBilling:true,manageBilling:false,developer:false}]){
 const f=await setup(permissions);try{assert.equal(!!f.root.querySelector('[data-testid=cancellation-panel]'),permissions.manageBilling);assert.equal(f.reads,0);}finally{f.close();}}
});
test('keeping renewal unchanged dismisses the preview without POST',async()=>{const f=await setup();try{click(f,'cancellation-review');await tick();click(f,'cancellation-dismiss');assert.equal(f.posts,0);assert(!f.root.querySelector('[data-testid=cancellation-confirm]'));assert(f.root.querySelector('[data-testid=cancellation-review]'));}finally{f.close();}});
test('Organization A → B → A discards a late cancellation preview from the original A view',async()=>{
 let finish,reads=0;const old=new Promise(r=>finish=r);const f=await setup(undefined,{cancellation:org=>{reads++;return reads===1?old:Promise.resolve(status(org));}});try{
 click(f,'cancellation-review');await f.view.controller.selectOrganization('B');assert.equal(f.root.dataset.organization,'B');await f.view.controller.selectOrganization('A');
 finish(status('A'));await tick();assert(!f.root.querySelector('[data-testid=cancellation-confirm]'));assert(f.root.querySelector('[data-testid=cancellation-review]'));
}finally{f.close();}});
test('a pending cancellation disables main refresh and stale completion cannot render after an Organization switch',async()=>{
 let finish,reads=0;const pending=new Promise(r=>finish=r);const f=await setup(undefined,{cancelRenewal:()=>pending,cancellation:async org=>{reads++;return status(org);}});try{
 click(f,'cancellation-review');await tick();click(f,'cancellation-confirm');assert(f.root.querySelector('[data-testid=billing-refresh]').disabled);
 await f.view.controller.selectOrganization('B');finish(status('A','SCHEDULED'));await tick();assert.equal(f.root.dataset.organization,'B');assert(!f.root.textContent.includes('scheduled to stop'));assert.equal(reads,1);
}finally{f.close();}});
test('an uncertain cancellation with unavailable readback shows a status-check action, never a repeat confirm button',async()=>{
 let reads=0,posts=0;const f=await setup(undefined,{cancellation:async org=>{reads++;if(reads>1)throw Error('down');return status(org);},cancelRenewal:async()=>{posts++;throw Error('lost');}});try{
 click(f,'cancellation-review');await tick();click(f,'cancellation-confirm');await tick();assert.equal(posts,1);assert.equal(reads,2);assert(f.root.querySelector('[data-testid=cancellation-check]'));assert(!f.root.querySelector('[data-testid=cancellation-confirm]'));
 click(f,'cancellation-check');await tick();assert.equal(posts,1);assert.equal(reads,3);
}finally{f.close();}});
test('cancellation API uses same-origin credentials and sends only confirmation/date with CSRF on POST',async()=>{
 const {createBillingApi}=await client,calls=[];const api=createBillingApi(()=>'csrf-local',async(path,init)=>{calls.push({path,init});return Response.json({...status(),...(init.method==='POST'?{cancellation:'SCHEDULED',cancelAt:end,outcome:'scheduled'}:{})});});
 const signal=new AbortController().signal;await api.cancellation('A',signal);await api.cancelRenewal('A',end,signal);
 assert.equal(calls[0].init.method,'GET');assert.equal(calls[1].init.method,'POST');assert.equal(calls[1].init.credentials,'same-origin');assert.equal(calls[1].init.headers['X-CSRF-Token'],'csrf-local');assert.deepEqual(JSON.parse(calls[1].init.body),{confirm:true,expectedPeriodEnd:end});
});
test('cancellation API rejects cross-Organization and contradictory schedule payloads',async()=>{
 const {createBillingApi}=await client;for(const value of [status('B'),{...status('A','SCHEDULED'),cancelAt:null},{...status(),refund:'issued'},{...status(),source:'browser-return'}]){
 const api=createBillingApi(()=>'',async()=>Response.json(value));await assert.rejects(api.cancellation('A',new AbortController().signal));}
});
test('cancellation API requires a recognized command outcome rather than trusting an arbitrary success body',async()=>{
 const {createBillingApi}=await client;const api=createBillingApi(()=>'',async()=>Response.json({...status('A','SCHEDULED'),outcome:'assumed'}));await assert.rejects(api.cancelRenewal('A',end,new AbortController().signal),/outcome/);
});

test('Sandbox shows the provider schedule without an outdated verification warning', async () => {
  const f = await setup(undefined, {
    config: async () => ({ mode: 'sandbox-unverified', sandboxVerified: false, prices: [] }),
    cancellation: async org => status(org, 'SCHEDULED'),
  });
  try {
    click(f, 'cancellation-review');
    await tick();
    assert.match(f.root.textContent, /only to this test subscription/);
    assert.match(f.root.textContent, /Renewal is scheduled to stop on Dec 28, 2026/);
    assert.doesNotMatch(f.root.textContent, /not yet been verified/);
    assert.equal(f.posts, 0);
  } finally { f.close(); }
});
