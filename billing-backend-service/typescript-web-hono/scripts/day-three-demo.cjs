// Explicit loopback-only fixture demo. Production startup never imports this file.
const {serve}=require('@hono/node-server');const {once}=require('node:events');
const {mkdtemp,rm}=require('node:fs/promises');const {tmpdir}=require('node:os');const {join}=require('node:path');
const {createHmac}=require('node:crypto');
(async()=>{
 const cancellationDemo=process.env.DEMO_CANCELLATION==='1';
 const readbackDelay=Number(process.env.DEMO_CANCEL_READBACK_DELAY_MS??0);if(!Number.isInteger(readbackDelay)||readbackDelay<0||readbackDelay>10000)throw Error('Invalid local readback delay');
 const port=Number(process.env.DEMO_PORT??3130),billingPort=Number(process.env.BILLING_DEMO_PORT??3131);
 if(![port,billingPort].every(p=>Number.isInteger(p)&&p>=1024&&p<=65535)||port===billingPort)throw Error('Invalid demo ports');
 const origin=`http://127.0.0.1:${port}`,billingOrigin=`http://127.0.0.1:${billingPort}`;
 const scratch=await mkdtemp(join(tmpdir(),cancellationDemo?'teaql-day-six-demo-':'teaql-day-three-demo-'));process.env.TEAQL_LOG_ENDPOINT=join(scratch,'runtime.jsonl');
 const {IamRuntime}=require('../../../iam-backend-service/typescript-web-hono/src/iam-runtime');
 const {IamService}=require('../../../iam-backend-service/typescript-web-hono/src/iam-service');
 const {SessionService,csrfToken,equal}=require('../../../iam-backend-service/typescript-web-hono/src/session-service');
 const {authConfig}=require('../../../iam-backend-service/typescript-web-hono/src/auth-config');
 const {GitHubOAuth}=require('../../../iam-backend-service/typescript-web-hono/src/github-oauth');
 const {createBrowserApp}=require('../../../iam-backend-service/typescript-web-hono/src/browser-app');
 const {BILLING_PERMISSIONS,DEVELOPER_PERMISSIONS}=require('../../../iam-backend-service/typescript-web-hono/src/iam-policy');
 const {BillingRuntime}=require('../src/billing-runtime');const {BillingService}=require('../src/billing-service');
 const {HttpIamGateway}=require('../src/iam-gateway');const {WebhookService}=require('../src/webhook-service');const {createBillingApp}=require('../src/billing-app');
 const iamRuntime=new IamRuntime(join(scratch,'iam.sqlite')),runtime=new BillingRuntime(join(scratch,'billing.sqlite'));
 let iamServer,billingServer,closing=false;const pending=new Set();
 async function cleanup(){if(closing)return;closing=true;for(const h of pending)clearTimeout(h);pending.clear();
  for(const server of [iamServer,billingServer])if(server?.listening)await new Promise(resolve=>server.close(resolve));
  await runtime.close();await iamRuntime.close();await rm(scratch,{recursive:true,force:true});}
 try{
  await iamRuntime.initialize([...BILLING_PERMISSIONS,...DEVELOPER_PERMISSIONS]);await runtime.initialize();
  const iamService=new IamService(iamRuntime),sessions=new SessionService(iamRuntime);
  const users={};for(const [i,name]of ['owner','finance','developer'].entries())users[name]=await iamService.provisionUser(`github-user-${9301+i}`,{owner:'alex-builder',finance:'sam-finance',developer:'morgan-dev'}[name],name+'@example.test');
  const actor={userId:users.owner};const acme=await iamService.createTeam(actor,{name:'Acme Developer Studio',slug:'acme-studio'}),lab=await iamService.createTeam(actor,{name:'Side Project Lab',slug:'side-project-lab'});
  await iamService.addMember(actor,acme.id,users.finance,['FINANCE']);await iamService.addMember(actor,acme.id,users.developer,['DEVELOPER']);await iamService.addMember(actor,lab.id,users.developer,['DEVELOPER']);
  const id=(prefix,n)=>prefix+'_'+String(n).padStart(26,'0');const prices=[{plan:'PLUS',interval:'month',priceId:id('pri',1)}];
  const transactions=[];const paddle={async create(price,correlation){const transactionId=id('txn',transactions.length+1);transactions.push({transactionId,price,correlation});return{transactionId,checkoutUrl:'https://checkout.example.test/local-fixture'};},
    async resume(transactionId, priceId, correlationKey) {
      const found = transactions.find(t => t.transactionId === transactionId &&
        t.price.priceId === priceId && t.correlation === correlationKey);
      if (!found) throw Error('Fixture checkout unavailable');
      return {transactionId, checkoutUrl:'https://checkout.example.test/local-fixture'};
    }
  };
  const service=new BillingService(runtime,new HttpIamGateway(origin),paddle,prices),webhooks=new WebhookService(runtime,prices);
  const secret='day-three-local-fixture-signing-key-not-a-paddle-secret';
  const scheduled=new Set();let cancelCalls=0,lost=false,readbackUnavailableUntil=0;
  const cancellationProvider={
    async cancellationState(subscriptionId){
      if(Date.now()<readbackUnavailableUntil){const {BillingError}=require('../src/billing-contracts');throw new BillingError(503,'LOCAL_FIXTURE_READBACK_UNAVAILABLE');}
      const event=[...events.values()].find(e=>e.data.subscription_id===subscriptionId);if(!event)throw Error('No local paid subscription');
      return{subscriptionId,customerId:event.data.customer_id,priceId:event.data.items[0].price.id,status:'active',
        periodEndsAt:event.data.billing_period.ends_at,scheduledCancelAt:scheduled.has(subscriptionId)?event.data.billing_period.ends_at:null};
    },
    async cancelAtPeriodEnd(subscriptionId){cancelCalls++;scheduled.add(subscriptionId);
      const lose=process.env.DEMO_LOSE_CANCEL_RESPONSE==='1'&&!lost;lost=lost||lose;if(lose)readbackUnavailableUntil=Date.now()+readbackDelay;
      console.log('DAY_SIX_LOCAL_CANCELLATION '+JSON.stringify({cancelCalls,scheduled:true,responseLost:lose}));
      if(lose)throw Error('Local fixture: response lost after provider acceptance');return this.cancellationState(subscriptionId);
    },
  };
  const {CancellationService}=require('../src/cancellation-service');
  const billingApp=createBillingApp(service,webhooks,secret,Date.now,{mode:'local-fixture',
    ...(cancellationDemo?{cancellations:new CancellationService(service,cancellationProvider)}:{})});
  const config=authConfig({IAM_ORIGIN:origin});const iamApp=createBrowserApp(iamService,sessions,new GitHubOAuth(config),config,undefined,{origin:billingOrigin});
  const token=request=>{const matches=(request.headers.get('cookie')??'').split(';').map(s=>s.trim()).filter(s=>s.startsWith('teaql_session='));return matches.length===1?matches[0].slice('teaql_session='.length):undefined;};
  const events=new Map();const deliveries=[];
  const jobs=new Set();
  const escape=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  iamApp.get('/demo/sign-in',async c=>{
    const role=c.req.query('role')??'owner';if(!Object.hasOwn(users,role))return c.json({error:'UNKNOWN_DEMO_ROLE'},400);
    const session=await sessions.issue(users[role],3600,undefined,'LOCAL_DEMO');
    c.header('Set-Cookie',`teaql_session=${session.token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=3600`);
    return c.redirect('/?organization='+acme.id);
  });
  iamApp.get('/demo/control.js',c=>c.body(`document.querySelector('form').addEventListener('submit',async event=>{
    event.preventDefault();const form=event.currentTarget,button=form.querySelector('button');button.disabled=true;
    try{const response=await fetch(form.action,{method:'POST',credentials:'same-origin',body:new URLSearchParams(new FormData(form))});
      if(!response.ok)throw new Error('Local fixture submission was rejected');window.location.assign(response.url);
    }catch(error){document.querySelector('#local-control-status').textContent=error.message;button.disabled=false;}
  });`,200,{'Content-Type':'text/javascript; charset=utf-8'}));
  iamApp.get('/demo/control',async c=>{
    const session=await sessions.authenticate(token(c.req.raw));if(!session)return c.json({error:'UNAUTHENTICATED'},401);
    const org=c.req.query('organization')??String(acme.id);
    if(!await iamService.checkPermission(session,org,'billing.subscription.manage'))return c.json({error:'FORBIDDEN'},403);
    const overview=await service.subscription(c.req.raw,org);
    if(!overview.checkout?.transactionId)return c.html('<p>Prepare a local checkout first. <a href="/?organization='+escape(org)+'">Back</a></p>');
    return c.html(`<!doctype html><html><head><title>Local signed event control</title><script defer src="/demo/control.js"></script><link rel="stylesheet" href="/assets/console.css"></head><body><main><section class="card signin"><h1>Local signed event</h1><p>Fixture only. This does not contact Paddle or charge money.</p><p>Organization ${escape(org)} · ${escape(overview.checkout.state)}</p><p id="local-control-status" role="status"></p><form action="/demo/confirm" method="post"><input type="hidden" name="organization" value="${escape(org)}"><input type="hidden" name="csrf" value="${escape(csrfToken(token(c.req.raw)))}"><label for="delivery-delay">Delivery timing</label><select id="delivery-delay" name="delay"><option value="2500">After 2.5 seconds</option><option value="0">Immediately</option></select><button class="primary" type="submit">Deliver signed success fixture</button></form><p><a href="/?organization=${escape(org)}">Back to organization</a></p></section></main></body></html>`);
  });
  iamApp.post('/demo/confirm',async c=>{
    const session=await sessions.authenticate(token(c.req.raw));if(!session)return c.json({error:'UNAUTHENTICATED'},401);
    const raw=await c.req.text();if(raw.length>2048)return c.json({error:'INVALID_DEMO_INPUT'},400);const input=new URLSearchParams(raw);
    if(c.req.header('origin')!==origin||!equal(input.get('csrf')??'',csrfToken(token(c.req.raw))))return c.json({error:'INVALID_CSRF'},403);
    const org=input.get('organization')??'';if(!await iamService.checkPermission(session,org,'billing.subscription.manage'))return c.json({error:'FORBIDDEN'},403);
    const request=new Request(origin+'/demo/control',{headers:{cookie:c.req.header('cookie')??''}});
    const overview=await service.subscription(request,org),transaction=transactions.find(t=>t.transactionId===overview.checkout?.transactionId);
    if(!transaction)return c.json({error:'NO_LOCAL_CHECKOUT'},409);
    let event=events.get(transaction.transactionId);
    if(!event){const start=new Date(),end=new Date(start);end.setUTCMonth(end.getUTCMonth()+1);const n=transactions.indexOf(transaction)+1;
      event={event_id:id('evt',n),notification_id:id('ntf',n),event_type:'transaction.completed',occurred_at:start.toISOString(),data:{
        id:transaction.transactionId,customer_id:id('ctm',n),subscription_id:id('sub',n),status:'completed',collection_mode:'automatic',currency_code:'USD',origin:'api',
        billing_period:{starts_at:start.toISOString(),ends_at:end.toISOString()},custom_data:{checkout_key:transaction.correlation},items:[{quantity:1,price:{id:transaction.price.priceId,billing_cycle:{interval:'month',frequency:1},trial_period:null}}]}};
      events.set(transaction.transactionId,event);
    }
    const delay=input.get('delay')==='0'?0:2500;
    const timer=setTimeout(()=>{pending.delete(timer);const job=(async()=>{
      try{const body=JSON.stringify(event),ts=Math.floor(Date.now()/1000),signature='ts='+ts+';h1='+createHmac('sha256',secret).update(ts+':'+body).digest('hex');
        const response=await fetch(billingOrigin+'/webhooks/paddle',{method:'POST',headers:{'content-type':'application/json','paddle-signature':signature},body});
        deliveries.push({organizationId:org,httpStatus:response.status,result:await response.json()});console.log('DAY_THREE_LOCAL_DELIVERY '+JSON.stringify(deliveries.at(-1)));
      }catch{deliveries.push({organizationId:org,httpStatus:503,result:{error:'LOCAL_DELIVERY_FAILED'}});}
    })();jobs.add(job);void job.finally(()=>jobs.delete(job));},delay);pending.add(timer);
    return c.redirect('/?organization='+encodeURIComponent(org)+'&checkout=return',303);
  });
  billingServer=serve({fetch:billingApp.fetch,hostname:'127.0.0.1',port:billingPort});await once(billingServer,'listening');
  iamServer=serve({fetch:async request=>{
    const response=await iamApp.fetch(request);if(new URL(request.url).pathname!=='/'||!response.headers.get('content-type')?.includes('text/html'))return response;
    const session=await sessions.authenticate(token(request));const org=new URL(request.url).searchParams.get('organization')??String(acme.id);
    const controls=session&&[users.owner,users.finance].includes(session.userId)
      ? `<a href="/demo/control?organization=${escape(org)}">Payment simulator</a>` : '';
    const roles=Object.entries(users).map(([role,id])=>{
      const selected=session?.userId===id?' aria-current="true"':'';
      return `<a href="/demo/sign-in?role=${role}"${selected}>${role[0].toUpperCase()+role.slice(1)}</a>`;
    });
    const bar=`<div class="demo-toolbar"><strong>Local demo</strong><div>${roles.join('')}</div>${controls}</div>`;
    const html=(await response.text()).replace('<main>','<main>'+bar);const headers=new Headers(response.headers);headers.delete('content-length');return new Response(html,{status:response.status,headers});
  },hostname:'127.0.0.1',port});await once(iamServer,'listening');
  console.log((cancellationDemo?'DAY_SIX_DEMO ':'DAY_THREE_DEMO ')+origin+'/demo/sign-in?role=owner');console.log('DEMO_FIXTURE_DIRECTORY '+scratch);
  for(const signal of ['SIGINT','SIGTERM'])process.once(signal,()=>{void(async()=>{for(const h of pending)clearTimeout(h);pending.clear();await Promise.allSettled(jobs);await cleanup();})().catch(()=>{process.exitCode=1;});});
 }catch(error){await cleanup();throw error;}
})().catch(error=>{console.error(error.message);process.exitCode=1;});
