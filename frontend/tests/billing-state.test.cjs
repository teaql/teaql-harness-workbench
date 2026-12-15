const test=require('node:test');const assert=require('node:assert/strict');
const load=import('../dist/billing-controller.js');
const tick=()=>new Promise(resolve=>setImmediate(resolve));
const deferred=()=>{let resolve,reject;const promise=new Promise((a,b)=>{resolve=a;reject=b;});return{promise,resolve,reject};};
const config={mode:'local-fixture',sandboxVerified:false,prices:[{plan:'PLUS',interval:'month'}]};
const subscription=(org,plan='FREE',checkout=null)=>({organizationId:org,plan,currentPlan:plan,validUntil:plan==='FREE'?null:'2026-12-29T00:00:00Z',subscriptionId:plan==='FREE'?null:'sub-local',checkout});
const entitlement=(org,plan='FREE')=>({organizationId:org,plan,validUntil:null,allowance:'not-configured'});
async function setup(overrides={}){
 const {BillingController}=await load;const states=[],tasks=new Map(),navigation=[];let next=0,expired=0;
 const api={permissions:async()=>({readBilling:true,manageBilling:true,developer:true}),config:async()=>config,
  subscription:async org=>subscription(org),entitlement:async org=>entitlement(org),
  checkout:async org=>({organizationId:org,transactionId:'txn-local',checkoutUrl:'https://checkout.example.test/'}),...overrides};
 const controller=new BillingController(api,{changed:s=>states.push(structuredClone(s)),navigate:u=>navigation.push(u),expired:()=>expired++,schedule:f=>{const key=++next;tasks.set(key,f);return key;},cancel:key=>tasks.delete(key)});
 return{controller,api,states,tasks,navigation,get expired(){return expired;},async poll(){const [key,f]=tasks.entries().next().value??[];assert(f,'Expected a scheduled poll');tasks.delete(key);f();await tick();}};
}
test('selection immediately clears previous Organization data and discards old responses even when abort is ignored',async()=>{
 const a=deferred(),b=deferred();const f=await setup({subscription:org=>org==='A'?a.promise:b.promise});
 const first=f.controller.selectOrganization('A');await tick();const second=f.controller.selectOrganization('B');
 assert.equal(f.controller.state.organizationId,'B');assert.equal(f.controller.state.subscription,undefined);assert.equal(f.controller.state.entitlement,undefined);
 b.resolve(subscription('B','MAX'));await second;a.resolve(subscription('A','PLUS'));await first;
 assert.equal(f.controller.state.subscription.organizationId,'B');assert.equal(f.controller.state.subscription.currentPlan,'MAX');
 f.controller.dispose();
});
test('developer-only view never requests financial subscription details',async()=>{
 let billing=0;const f=await setup({permissions:async()=>({readBilling:false,manageBilling:false,developer:true}),subscription:async()=>{billing++;throw Error('must not call');}});
 await f.controller.selectOrganization('A');assert.equal(billing,0);assert.equal(f.controller.state.entitlement.plan,'FREE');assert.equal(f.controller.state.subscription,undefined);f.controller.dispose();
});
test('Finance view never requests the developer entitlement endpoint',async()=>{
 let content=0;const f=await setup({permissions:async()=>({readBilling:true,manageBilling:true,developer:false}),entitlement:async()=>{content++;throw Error('must not call');}});
 await f.controller.selectOrganization('A');assert.equal(content,0);assert.equal(f.controller.state.entitlement,undefined);f.controller.dispose();
});
test('checkout return is only a read/poll hint; it cannot grant a plan or create a transaction',async()=>{
 let creates=0;const f=await setup({checkout:async()=>{creates++;throw Error('must not call');}});
 await f.controller.selectOrganization('A',true);assert.equal(f.controller.state.subscription.currentPlan,'FREE');assert.equal(f.controller.state.payment,'waiting');assert.equal(creates,0);
 for(let i=0;i<4;i++)await f.poll();assert.equal(f.controller.state.payment,'delayed');assert.equal(f.tasks.size,0);assert.equal(creates,0);f.controller.dispose();
});
test('polling stops only after backend completion and active access are observed',async()=>{
 let paid=false;const f=await setup({subscription:async org=>paid?subscription(org,'PLUS',{state:'COMPLETED',transactionId:'txn-local'}):subscription(org,'FREE',{state:'READY',transactionId:'txn-local'})});
 await f.controller.selectOrganization('A',true);assert.equal(f.controller.state.payment,'waiting');paid=true;await f.poll();
 assert.equal(f.controller.state.payment,'confirmed');assert.equal(f.controller.state.subscription.currentPlan,'PLUS');assert.equal(f.tasks.size,0);f.controller.dispose();
});
test('network failure clears prior paid data instead of displaying an invented Free plan',async()=>{
 const {BillingHttpError}=await load;let broken=false;
 const f=await setup({subscription:async org=>{if(broken)throw new BillingHttpError(503,'OUTAGE');return subscription(org,'PLUS');}});
 await f.controller.selectOrganization('A');assert.equal(f.controller.state.subscription.currentPlan,'PLUS');broken=true;await f.controller.refresh();
 assert.equal(f.controller.state.phase,'error');assert.equal(f.controller.state.subscription,undefined);assert.equal(f.controller.state.entitlement,undefined);assert.match(f.controller.state.problem,/unavailable/);f.controller.dispose();
});
test('late error from an old Organization cannot replace the current view',async()=>{
 const a=deferred();const f=await setup({subscription:org=>org==='A'?a.promise:Promise.resolve(subscription(org,'MAX'))});
 const old=f.controller.selectOrganization('A');await tick();await f.controller.selectOrganization('B');a.reject(Error('A failed'));await old;
 assert.equal(f.controller.state.phase,'ready');assert.equal(f.controller.state.subscription.organizationId,'B');f.controller.dispose();
});
test('a double checkout click creates only one request; a late response cannot redirect after switching Organization',async()=>{
 const pending=deferred();let count=0;const f=await setup({config:async()=>({...config,mode:'sandbox-unverified'}),checkout:async()=>{count++;return pending.promise;}});
 await f.controller.selectOrganization('A');const first=f.controller.startCheckout('PLUS','month');await f.controller.startCheckout('PLUS','month');assert.equal(count,1);
 await f.controller.selectOrganization('B');pending.resolve({organizationId:'A',transactionId:'txn-local',checkoutUrl:'https://checkout.example.test/'});await first;
 assert.equal(f.navigation.length,0);assert.equal(f.controller.state.organizationId,'B');f.controller.dispose();
});
test('local fixture checkout never navigates to a real payment page',async()=>{
 let ready=false;const f=await setup({subscription:async org=>subscription(org,'FREE',ready?{state:'READY',transactionId:'txn-local'}:null),checkout:async org=>{ready=true;return{organizationId:org,transactionId:'txn-local',checkoutUrl:'https://checkout.example.test/'};}});
 await f.controller.selectOrganization('A');await f.controller.startCheckout('PLUS','month');assert.equal(f.navigation.length,0);assert.equal(f.controller.state.payment,'waiting');assert.equal(f.controller.state.checkoutBlocked,true);f.controller.dispose();
});
test('configured Sandbox mode navigates only to the server-returned HTTPS checkout URL',async()=>{
 const f=await setup({config:async()=>({...config,mode:'sandbox-unverified'})});await f.controller.selectOrganization('A');await f.controller.startCheckout('PLUS','month');assert.deepEqual(f.navigation,['https://checkout.example.test/']);f.controller.dispose();
});
test('permission loss clears all previously loaded billing data',async()=>{
 const {BillingHttpError}=await load;let revoked=false;const f=await setup({subscription:async org=>{if(revoked)throw new BillingHttpError(403,'FORBIDDEN');return subscription(org,'PLUS');}});
 await f.controller.selectOrganization('A');revoked=true;await f.controller.refresh();assert.equal(f.controller.state.phase,'error');assert.equal(f.controller.state.subscription,undefined);assert.equal(f.controller.state.permissions,undefined);f.controller.dispose();
});
test('disposal aborts requests and cancels polling',async()=>{
 let signal;const f=await setup({subscription:async(org,s)=>{signal=s;return subscription(org,'FREE',{state:'READY',transactionId:'txn-local'});}});
 await f.controller.selectOrganization('A');assert.equal(f.tasks.size,1);f.controller.dispose();assert.equal(signal.aborted,true);assert.equal(f.tasks.size,0);
});
test('session expiry clears data and invokes the sign-in boundary',async()=>{
 const {BillingHttpError}=await load;const f=await setup({permissions:async()=>{throw new BillingHttpError(401,'UNAUTHENTICATED');}});
 await f.controller.selectOrganization('A');assert.equal(f.expired,1);assert.equal(f.controller.state.phase,'error');assert.equal(f.controller.state.entitlement,undefined);f.controller.dispose();
});
test('a server response for another Organization is never displayed',async()=>{
 const f=await setup({subscription:async()=>subscription('B','MAX')});await f.controller.selectOrganization('A');assert.equal(f.controller.state.phase,'error');assert.equal(f.controller.state.subscription,undefined);f.controller.dispose();
});
test('A → B → A keeps the latest A view even when the first A request resolves last',async()=>{
 const oldA=deferred(),newA=deferred();let calls=0;
 const f=await setup({subscription:org=>org==='A'?(++calls===1?oldA.promise:newA.promise):Promise.resolve(subscription(org,'MAX'))});
 const first=f.controller.selectOrganization('A');await tick();await f.controller.selectOrganization('B');
 const latest=f.controller.selectOrganization('A');await tick();newA.resolve(subscription('A','FREE'));await latest;
 oldA.resolve(subscription('A','PLUS'));await first;assert.equal(f.controller.state.organizationId,'A');assert.equal(f.controller.state.subscription.currentPlan,'FREE');f.controller.dispose();
});


test('continuing an open checkout navigates to the existing transaction without calling create',async()=>{
 const checkout={state:'READY',transactionId:'txn-local'};
 const f=await setup({subscription:async org=>subscription(org,'FREE',checkout),
  config:async()=>({...config,mode:'sandbox-unverified'}),
  checkout:async()=>{assert.fail('Resume must use the recorded transaction');},
  resumeCheckout:async org=>({organizationId:org,transactionId:checkout.transactionId,checkoutUrl:'https://checkout.example.test/continued'})});
 try{
  await f.controller.selectOrganization('A');
  await f.controller.resumeCheckout();
  assert.deepEqual(f.navigation,['https://checkout.example.test/continued']);
 }finally{f.controller.dispose();}
});

test('continuing checkout keeps navigation scoped to the current Organization and saved transaction',async()=>{
 const pending=deferred();const checkout={state:'READY',transactionId:'txn-local'};
 const f=await setup({subscription:async org=>subscription(org,'FREE',checkout),
  config:async()=>({...config,mode:'sandbox-unverified'}),resumeCheckout:async()=>pending.promise});
 try{
  await f.controller.selectOrganization('A');
  const open=f.controller.resumeCheckout();
  await f.controller.selectOrganization('B');
  pending.resolve({organizationId:'A',transactionId:checkout.transactionId,checkoutUrl:'https://checkout.example.test/continued'});
  await open;
  assert.deepEqual(f.navigation,[]);
  assert.equal(f.controller.state.organizationId,'B');
 }finally{f.controller.dispose();}
});

test('an expired historical subscription does not hide a new checkout', async () => {
  let created = 0;
  const f = await setup({
    config: async () => ({ ...config, mode: 'sandbox-unverified' }),
    subscription: async org => ({
      ...subscription(org, 'PLUS', { state: 'CLOSED', transactionId: 'txn-old' }),
      currentPlan: 'FREE',
    }),
    checkout: async org => {
      created++;
      return { organizationId: org, transactionId: 'txn-new', checkoutUrl: 'https://checkout.example.test/new' };
    },
  });
  try {
    await f.controller.selectOrganization('A', true);
    assert.equal(f.controller.state.payment, 'none');
    assert.equal(f.controller.state.checkoutBlocked, false);
    await f.controller.startCheckout('PLUS', 'month');
    assert.equal(created, 1);
    assert.deepEqual(f.navigation, ['https://checkout.example.test/new']);
  } finally {
    f.controller.dispose();
  }
});

test('an expired historical subscription can resume a new ready checkout', async () => {
  const checkout = { state: 'READY', transactionId: 'txn-new' };
  const f = await setup({
    config: async () => ({ ...config, mode: 'sandbox-unverified' }),
    subscription: async org => ({ ...subscription(org, 'PLUS', checkout), currentPlan: 'FREE' }),
    checkout: async () => assert.fail('Continuing must use the saved new checkout'),
    resumeCheckout: async org => ({
      organizationId: org, transactionId: checkout.transactionId, checkoutUrl: 'https://checkout.example.test/resume',
    }),
  });
  try {
    await f.controller.selectOrganization('A');
    assert.equal(f.controller.state.checkoutBlocked, true);
    await f.controller.resumeCheckout();
    assert.deepEqual(f.navigation, ['https://checkout.example.test/resume']);
  } finally {
    f.controller.dispose();
  }
});

test('a plan quote from a previous Organization cannot be confirmed', async () => {
  const pending = deferred();
  let confirmations = 0;
  const f = await setup({
    config: async () => ({ ...config, planChanges: true, prices: [{ plan: 'PRO', interval: 'month' }] }),
    subscription: async org => subscription(org, 'PLUS'),
    previewPlanChange: async () => pending.promise,
    confirmPlanChange: async () => { confirmations++; },
  });
  try {
    await f.controller.selectOrganization('A');
    const review = f.controller.previewPlanChange('PRO', 'month');
    await f.controller.selectOrganization('B');
    pending.resolve({
      organizationId: 'A', plan: 'PRO', interval: 'month', currency: 'USD',
      amountDueMinor: 500, paidUntil: '2026-12-29T00:00:00Z', effective: 'after-payment',
    });
    await review;
    await f.controller.confirmPlanChange();
    assert.equal(f.controller.state.organizationId, 'B');
    assert.equal(f.controller.state.planQuote, undefined);
    assert.equal(confirmations, 0);
  } finally {
    f.controller.dispose();
  }
});
