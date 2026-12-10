const test=require('node:test');const assert=require('node:assert/strict');const {JSDOM}=require('jsdom');
const panel=import('../dist/billing-panel.js'),transport=import('../dist/billing-api.js');const tick=()=>new Promise(r=>setImmediate(r));
const date='2027-01-07T10:00:00Z';const item=(state='UNCERTAIN')=>({commandKey:'command-local',actorSubject:'42',state,expectedPeriodEnd:date,requestedAt:'2026-12-07T10:00:00Z',resultCode:state==='OBSERVED'?'SCHEDULE_OBSERVED':'OUTCOME_UNCERTAIN'});
const history=(org='A',commands=[item()])=>({organizationId:org,commands,limit:20});
async function setup(permissions={readBilling:true,manageBilling:true,developer:true},overrides={}){
 const dom=new JSDOM('<main><section id="root"></section></main>',{url:'http://127.0.0.1/'}),root=dom.window.document.querySelector('#root');let reads=0,posts=0;
 const api={permissions:async()=>permissions,config:async()=>({mode:'local-fixture',sandboxVerified:false,prices:[]}),
  subscription:async org=>({organizationId:org,plan:'PLUS',currentPlan:'PLUS',validUntil:date,subscriptionId:'sub-'+org,checkout:null}),entitlement:async org=>({organizationId:org,plan:'PLUS',validUntil:date,allowance:'not-configured'}),checkout:async()=>{throw Error('Unexpected checkout');},
  cancellation:async org=>({organizationId:org,cancellation:'NOT_SCHEDULED',periodEndsAt:date,cancelAt:null,paidAccessUntil:date,environment:'sandbox',source:'provider-readback',refund:'not-requested'}),
  cancelRenewal:async org=>{posts++;return{organizationId:org,cancellation:'SCHEDULED',periodEndsAt:date,cancelAt:date,paidAccessUntil:date,environment:'sandbox',source:'provider-readback',refund:'not-requested'};},
  cancellationCommands:async org=>{reads++;return history(org);},...overrides};
 const {mountBilling}=await panel;const view=mountBilling(root,'A',()=>'',{api,navigate:()=>{throw Error('Unexpected navigation');}});await tick();
 return{root,view,dom,get reads(){return reads;},get posts(){return posts;},close(){view.dispose();dom.window.close();}};
}
const click=(f,id)=>{const b=f.root.querySelector(`[data-testid=${id}]`);assert(b,id);b.click();};
test('Finance sees request states, account reference, UTC dates and the latest-state/twenty-record limitations',async()=>{const f=await setup({readBilling:true,manageBilling:true,developer:false},{cancellationCommands:async org=>history(org,['PREPARED','CONFIRMED','UNCERTAIN','REJECTED','OBSERVED'].map(item))});try{
 click(f,'history-refresh');await tick();assert.equal(f.root.querySelectorAll('[data-testid=history-record]').length,5);assert.match(f.root.textContent,/Requester \(account reference\)/);assert.match(f.root.textContent,/Latest 20/);assert.match(f.root.textContent,/not a full timeline/);assert.match(f.root.textContent,/Matching schedule seen later/);assert.match(f.root.textContent,/does not prove which request/);assert.match(f.root.textContent,/UTC/);assert.equal(f.posts,0);
}finally{f.close();}});
test('read-only financial access can load history without cancellation controls; Developer never fetches history',async()=>{
 for(const permissions of [{readBilling:true,manageBilling:false,developer:false},{readBilling:false,manageBilling:false,developer:true}]){const f=await setup(permissions);try{
  assert.equal(!!f.root.querySelector('[data-testid=command-history]'),permissions.readBilling);assert(!f.root.querySelector('[data-testid=cancellation-panel]'));
  if(permissions.readBilling){click(f,'history-refresh');await tick();assert.equal(f.reads,1);}else assert.equal(f.reads,0);assert.equal(f.posts,0);
 }finally{f.close();}}
});
test('empty history is displayed only after a successful empty response',async()=>{let down=false;const f=await setup(undefined,{cancellationCommands:async org=>{if(down)throw Error('unavailable');return history(org,[]);}});try{
 assert(!f.root.querySelector('[data-testid=history-empty]'));click(f,'history-refresh');await tick();assert(f.root.querySelector('[data-testid=history-empty]'));down=true;click(f,'history-refresh');await tick();assert(!f.root.querySelector('[data-testid=history-empty]'));assert(f.root.querySelector('[role=alert]'));assert.equal(f.posts,0);
}finally{f.close();}});
test('history renders an untrusted actor reference as text rather than HTML',async()=>{const f=await setup(undefined,{cancellationCommands:async org=>history(org,[{...item(),actorSubject:'<img src=x onerror=alert(1)>'}])});try{click(f,'history-refresh');await tick();assert.match(f.root.textContent,/<img src=x/);assert(!f.root.querySelector('[data-testid=command-history] img'));}finally{f.close();}});
test('A → B → A navigation discards the original history response',async()=>{
 let finish;const old=new Promise(r=>finish=r);const f=await setup(undefined,{cancellationCommands:()=>old});try{
 click(f,'history-refresh');await f.view.controller.selectOrganization('B');assert(!f.root.querySelector('[data-testid=history-record]'));await f.view.controller.selectOrganization('A');finish(history('A'));await tick();assert(!f.root.querySelector('[data-testid=history-record]'));assert.match(f.root.querySelector('[data-testid=history-refresh]').textContent,/Show/);
}finally{f.close();}});
test('a settled cancellation refreshes an opened history view without another cancellation command',async()=>{
 let state='UNCERTAIN',reads=0,posts=0;const f=await setup(undefined,{cancellationCommands:async org=>{reads++;return history(org,[item(state)]);},cancelRenewal:async org=>{posts++;state='CONFIRMED';return{organizationId:org,cancellation:'SCHEDULED',periodEndsAt:date,cancelAt:date,paidAccessUntil:date,environment:'sandbox',source:'provider-readback',refund:'not-requested'};}});try{
 click(f,'history-refresh');await tick();click(f,'cancellation-review');await tick();click(f,'cancellation-confirm');await tick();assert.equal(posts,1);assert.equal(reads,2);assert(f.root.querySelector('[data-state=CONFIRMED]'));
}finally{f.close();}});
test('history API uses GET with same-origin credentials and does not send identity or cancellation input',async()=>{
 const {createBillingApi}=await transport;let call;const api=createBillingApi(()=>{throw Error('No CSRF needed on history GET');},async(path,init)=>{call={path,init};return Response.json(history('A'));});
 await api.cancellationCommands('A',new AbortController().signal);assert.equal(call.path,'/billing/v1/organizations/A/cancellation-commands');assert.equal(call.init.method,'GET');assert.equal(call.init.credentials,'same-origin');assert.equal(call.init.body,undefined);
});
test('history API rejects wrong scope, too many rows, unknown states, invalid dates and wrong limit',async()=>{
 const {createBillingApi}=await transport;for(const value of [history('B'),history('A',Array(21).fill(item())),history('A',[{...item(),state:'SUCCESS'}]),history('A',[{...item(),requestedAt:'invalid'}]),{...history(),limit:200}]){
 const api=createBillingApi(()=>'',async()=>Response.json(value));await assert.rejects(api.cancellationCommands('A',new AbortController().signal));}
});
test('history API projects only the public command DTO fields',async()=>{
 const {createBillingApi}=await transport;const api=createBillingApi(()=>'',async()=>Response.json(history('A',[{...item(),providerCustomerId:'ctm-private',rawBody:'should-not-escape'}])));
 const result=await api.cancellationCommands('A',new AbortController().signal);assert(!JSON.stringify(result).includes('ctm-private'));assert(!JSON.stringify(result).includes('rawBody'));
});
