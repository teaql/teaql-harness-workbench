const test=require('node:test');const assert=require('node:assert/strict');
const modulePromise=import('../dist/cancellation-controller.js'),errors=import('../dist/billing-controller.js');
const end='2026-12-28T10:00:00Z';
const view=(org='A',cancellation='NOT_SCHEDULED')=>({organizationId:org,cancellation,periodEndsAt:end,cancelAt:cancellation==='SCHEDULED'?end:null,paidAccessUntil:end,environment:'sandbox',source:'provider-readback',refund:'not-requested'});
const deferred=()=>{let resolve,reject;const promise=new Promise((a,b)=>{resolve=a;reject=b;});return{promise,resolve,reject};};
async function setup(overrides={}){const {CancellationController}=await modulePromise;const calls=[],states=[];let expired=0,changed=0;
 const api={cancellation:async org=>{calls.push('GET');return view(org);},cancelRenewal:async(org,date)=>{calls.push(['POST',org,date]);return view(org,'SCHEDULED');},...overrides};
 const controller=new CancellationController('A',api,{changed:s=>states.push(structuredClone(s)),expired:()=>expired++,accessChanged:()=>changed++});
 return{controller,calls,states,get expired(){return expired;},get changed(){return changed;}};
}
test('review is GET-only; explicit confirmation sends exactly the displayed date',async()=>{const f=await setup();try{
 await f.controller.review();assert.equal(f.controller.state.phase,'confirm');assert.deepEqual(f.calls,['GET']);await f.controller.confirm();
 assert.deepEqual(f.calls,['GET',['POST','A',end]]);assert.equal(f.controller.state.phase,'scheduled');assert.equal(f.controller.state.preview.paidAccessUntil,end);
}finally{f.controller.dispose();}});
test('confirm without a preview and dismissing a preview send no command',async()=>{const f=await setup();try{await f.controller.confirm();assert.equal(f.calls.length,0);await f.controller.review();f.controller.dismiss();await f.controller.confirm();assert.deepEqual(f.calls,['GET']);}finally{f.controller.dispose();}});
test('double confirmation clicks issue one POST',async()=>{const response=deferred();let posts=0;const f=await setup({cancelRenewal:async()=>{posts++;return response.promise;}});try{
 await f.controller.review();const first=f.controller.confirm();await f.controller.confirm();assert.equal(posts,1);response.resolve(view('A','SCHEDULED'));await first;assert.equal(f.controller.state.phase,'scheduled');
}finally{f.controller.dispose();}});
test('lost response performs one GET readback and never retries POST',async()=>{let reads=0,posts=0;const f=await setup({cancellation:async()=>{reads++;return view('A',reads===1?'NOT_SCHEDULED':'SCHEDULED');},cancelRenewal:async()=>{posts++;throw Error('lost response');}});try{
 await f.controller.review();await f.controller.confirm();assert.equal(reads,2);assert.equal(posts,1);assert.equal(f.controller.state.phase,'scheduled');assert(f.states.some(s=>s.phase==='uncertain'));
}finally{f.controller.dispose();}});
test('unavailable readback remains uncertain and manual status check is GET-only',async()=>{let reads=0,posts=0;const f=await setup({cancellation:async()=>{reads++;if(reads>1)throw Error('read outage');return view();},cancelRenewal:async()=>{posts++;throw Error('lost');}});try{
 await f.controller.review();await f.controller.confirm();assert.equal(f.controller.state.phase,'uncertain');await f.controller.confirm();await f.controller.checkStatus();assert.equal(reads,3);assert.equal(posts,1);assert.equal(f.controller.state.preview,undefined);
}finally{f.controller.dispose();}});
test('unscheduled readback requires a new review before another confirmation',async()=>{let posts=0;const f=await setup({cancelRenewal:async()=>{posts++;throw Error('lost');}});try{
 await f.controller.review();await f.controller.confirm();assert.equal(f.controller.state.phase,'idle');await f.controller.confirm();assert.equal(posts,1);await f.controller.review();assert.equal(f.controller.state.phase,'confirm');
}finally{f.controller.dispose();}});
test('period changed error clears the preview and cannot automatically submit again',async()=>{const {BillingHttpError}=await errors;let posts=0;const f=await setup({cancelRenewal:async()=>{posts++;throw new BillingHttpError(409,'CANCELLATION_PREVIEW_CHANGED');}});try{
 await f.controller.review();await f.controller.confirm();assert.equal(f.controller.state.phase,'error');assert.equal(f.controller.state.preview,undefined);await f.controller.confirm();assert.equal(posts,1);assert.match(f.controller.state.problem,/period changed/);
}finally{f.controller.dispose();}});
test('revoked access clears the preview and requests an Organization permission refresh',async()=>{const {BillingHttpError}=await errors;const f=await setup({cancelRenewal:async()=>{throw new BillingHttpError(403,'FORBIDDEN');}});try{
 await f.controller.review();await f.controller.confirm();assert.equal(f.changed,1);assert.equal(f.controller.state.preview,undefined);assert.equal(f.calls.length,1);
}finally{f.controller.dispose();}});
test('expired session returns to sign-in without a status retry',async()=>{const {BillingHttpError}=await errors;const f=await setup({cancellation:async()=>{throw new BillingHttpError(401,'UNAUTHENTICATED');}});try{await f.controller.review();assert.equal(f.expired,1);assert.equal(f.controller.state.phase,'error');}finally{f.controller.dispose();}});
test('responses scoped to another Organization never produce a confirmation',async()=>{const f=await setup({cancellation:async()=>view('B')});try{await f.controller.review();assert.equal(f.controller.state.phase,'error');assert.equal(f.controller.state.preview,undefined);}finally{f.controller.dispose();}});
test('a late response after disposal cannot update the old view',async()=>{const pending=deferred();const f=await setup({cancellation:()=>pending.promise});const first=f.controller.review();f.controller.dispose();const count=f.states.length;pending.resolve(view());await first;assert.equal(f.states.length,count);});
test('disposing during an uncertain POST prevents follow-up GET and late rendering',async()=>{const pending=deferred();const f=await setup({cancelRenewal:()=>pending.promise});await f.controller.review();const first=f.controller.confirm();f.controller.dispose();const count=f.states.length;pending.reject(Error('late timeout'));await first;assert.equal(f.states.length,count);assert.equal(f.calls.length,1);});

test('a reconciliation-required response keeps the same-period request blocked after negative readback',async()=>{
 const {BillingHttpError}=await errors;let posts=0;const f=await setup({cancelRenewal:async()=>{posts++;throw new BillingHttpError(409,'CANCELLATION_RECONCILIATION_REQUIRED');}});try{
  await f.controller.review();await f.controller.confirm();assert.equal(f.controller.state.phase,'blocked');assert.equal(f.controller.state.preview,undefined);
  await f.controller.confirm();await f.controller.review();f.controller.dismiss();assert.equal(f.controller.state.phase,'blocked');assert.equal(posts,1);
 }finally{f.controller.dispose();}
});
test('provider read outage cannot re-arm a reconciliation-blocked request',async()=>{
 const {BillingHttpError}=await errors;let reads=0;const f=await setup({cancellation:async()=>{if(++reads>1)throw Error('outage');return view();},cancelRenewal:async()=>{throw new BillingHttpError(409,'CANCELLATION_RECONCILIATION_REQUIRED');}});try{await f.controller.review();await f.controller.confirm();assert.equal(f.controller.state.phase,'blocked');await f.controller.confirm();assert.equal(reads,2);}finally{f.controller.dispose();}
});
test('a changed period clears the old UI block but still requires a fresh explicit review',async()=>{
 const {BillingHttpError}=await errors;let changed=false,posts=0;const f=await setup({cancellation:async()=>({...view(),periodEndsAt:changed?'2027-01-28T10:00:00Z':end}),cancelRenewal:async()=>{posts++;throw new BillingHttpError(409,'CANCELLATION_RECONCILIATION_REQUIRED');}});try{
  await f.controller.review();await f.controller.confirm();changed=true;await f.controller.checkStatus();assert.equal(f.controller.state.phase,'idle');await f.controller.confirm();assert.equal(posts,1);await f.controller.review();assert.equal(f.controller.state.phase,'confirm');
 }finally{f.controller.dispose();}
});


test('renewal-window refusal requires a fresh review and does not start automatic polling',async()=>{
 const {BillingHttpError}=await errors;
 const f=await setup({cancelRenewal:async()=>{throw new BillingHttpError(409,'CANCELLATION_RENEWAL_WINDOW');}});
 try{
  await f.controller.review();await f.controller.confirm();
  assert.equal(f.controller.state.phase,'error');
  assert.match(f.controller.state.problem,/Renewal is too close/);
  assert.deepEqual(f.calls,['GET']);
 }finally{f.controller.dispose();}
});
