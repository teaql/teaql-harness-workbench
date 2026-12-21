import test from 'node:test';
import assert from 'node:assert/strict';
import { PaddleSandbox } from '../src/paddle-sandbox';
import { HttpIamGateway } from '../src/iam-gateway';
import { billingConfig } from '../src/billing-config';
import { BillingService } from '../src/billing-service';
import { createBillingApp } from '../src/billing-app';
import { serve } from '@hono/node-server';
import { AddressInfo } from 'node:net';
import { fixture, prices, id } from './fixtures';
test('real Paddle transport fixes the Sandbox endpoint and sends only server-selected items and correlation',async()=>{
  let calls=0;
  const transport: typeof fetch=async(input,init)=>{
    calls++;assert.equal(input,'https://sandbox-api.paddle.com/transactions');
    assert.equal((init?.headers as Record<string,string>).Authorization,'Bearer local-test-api-key');
    assert.deepEqual(JSON.parse(String(init?.body)),{items:[{price_id:prices[0].priceId,quantity:1}],collection_mode:'automatic',custom_data:{checkout_key:'test-correlation'}});
    return new Response(JSON.stringify({data:{id:id('txn',10),checkout:{url:'https://checkout.example.test/sandbox'}}}),{status:201});
  };
  assert.equal((await new PaddleSandbox('local-test-api-key',transport).create(prices[0],'test-correlation')).transactionId,id('txn',10));assert.equal(calls,1);
  assert.throws(()=>new PaddleSandbox('pdl_live_secret'));
  assert.throws(()=>billingConfig({PADDLE_ENVIRONMENT:'live'}));
  assert.throws(()=>billingConfig({}));
});
test('uncertain provider creation stays pending and cannot automatically create a second transaction',async()=>{
  const f=await fixture();try {
    let calls=0;const paddle={async create(){calls++;throw new Error('timeout');}};
    const service=new BillingService(f.runtime,f.gateway,paddle,prices);
    const app=createBillingApp(service,f.webhooks,'test');
    const request=()=>app.request(`/v1/organizations/${f.orgA}/checkout`,{method:'POST',headers:{authorization:'owner','content-type':'application/json'},body:JSON.stringify({plan:'PLUS',interval:'month'})});
    assert.equal((await request()).status,500);assert.equal((await request()).status,409);assert.equal(calls,1);
  } finally {await f.cleanup();}
});
test('validation rejection clears the unbound checkout before an explicit retry', async () => {
  const f = await fixture();
  try {
    let calls = 0;
    const transport: typeof fetch = async () => ++calls === 1
      ? Response.json({ error: { type: 'request_error', code: 'invalid_field' } }, { status: 400 })
      : Response.json({ data: { id: id('txn', 10), checkout: { url: 'https://checkout.example.test/sandbox' } } }, { status: 201 });
    const target = createBillingApp(new BillingService(f.runtime, f.gateway, new PaddleSandbox('local-test-api-key', transport), prices), f.webhooks, 'test');
    const base = `/v1/organizations/${f.orgA}`;
    const request = () => target.request(base + '/checkout', {
      method: 'POST', headers: { authorization: 'owner', 'content-type': 'application/json' },
      body: JSON.stringify({ plan: 'PLUS', interval: 'month' }),
    });
    const rejected = await request();
    assert.equal(rejected.status, 502);
    assert.deepEqual(await rejected.json(), { error: 'PADDLE_CREATE_REJECTED' });
    const billing = await target.request(base + '/subscription', { headers: { authorization: 'owner' } });
    assert.equal((await billing.json() as { checkout: unknown }).checkout, null);
    assert.equal(calls, 1);
    assert.equal((await request()).status, 201);
    assert.equal(calls, 2);
  } finally { await f.cleanup(); }
});
test('Sandbox resume reads the bound transaction while it is open', async () => {
  const transactionId = id('txn', 10);
  const priceId = prices[0].priceId;
  const correlation = 'checkout-reference';
  let status = 'draft';
  const transport: typeof fetch = async (input, init) => {
    assert.equal(input, 'https://sandbox-api.paddle.com/transactions/' + transactionId);
    assert.equal(init?.method ?? 'GET', 'GET');
    assert.equal(init?.body, undefined);
    return Response.json({ data: { id: transactionId, status,
      collection_mode: 'automatic', currency_code: 'USD',
      custom_data: { checkout_key: correlation }, items: [{ price: { id: priceId }, quantity: 1 }],
      checkout: { url: 'https://checkout.example.test/sandbox' },
    } });
  };
  const paddle = new PaddleSandbox('local-test-api-key', transport);
  assert.deepEqual(await paddle.resume(transactionId, priceId, correlation),
    { transactionId, checkoutUrl: 'https://checkout.example.test/sandbox' });
  status = 'completed';
  await assert.rejects(() => paddle.resume(transactionId, priceId, correlation), /PADDLE_CHECKOUT_NOT_OPEN/);
});
test('HTTP IAM boundary uses verified session, handles denial and rejects forged identity and CSRF',async()=>{
  const calls:string[]=[];
  const transport:typeof fetch=async(input,init)=>{
    calls.push(String(input));const headers=new Headers(init?.headers);
    if(String(input).endsWith('/auth/session')) {
      if(headers.get('cookie')!=='session=verified')return new Response('{}',{status:401});
      return Response.json({user:{id:'owner-id'},csrfToken:'verified-csrf'});
    }
    assert.equal(headers.get('origin'),'http://127.0.0.1:3000');
    assert.equal(headers.get('x-csrf-token'),'verified-csrf');
    return Response.json({allowed:JSON.parse(String(init?.body)).permission==='billing.subscription.manage'});
  };
  const gateway=new HttpIamGateway('http://127.0.0.1:3000',transport);
  assert.equal(await gateway.authenticate(new Request('http://billing/',{headers:{'x-user-id':'owner-id'}})),undefined);
  const request=new Request('http://billing/',{method:'POST',headers:{cookie:'session=verified',origin:'http://127.0.0.1:3000','x-csrf-token':'verified-csrf'}});
  const actor=await gateway.authenticate(request);assert.deepEqual(actor,{userId:'owner-id'});
  assert.equal(await gateway.allowed(request,actor!,'team-a','billing.subscription.manage'),true);
  assert.equal(await gateway.allowed(request,actor!,'team-a','developer.requests.execute'),false);
  const forged=new Request('http://billing/',{method:'POST',headers:{cookie:'session=verified',origin:'https://attacker.example'}});
  await assert.rejects(gateway.allowed(forged,actor!,'team-a','billing.subscription.manage'));
  assert(calls.every(url=>url.startsWith('http://127.0.0.1:3000/')));
});
test('Billing service serves an actual loopback HTTP health check',async()=>{
  const f=await fixture();const server=serve({fetch:f.app.fetch,hostname:'127.0.0.1',port:0});
  try {
    if(!server.listening)await new Promise<void>(resolve=>server.once('listening',resolve));
    const port=(server.address() as AddressInfo).port;
    assert.deepEqual(await (await fetch(`http://127.0.0.1:${port}/health`)).json(),{status:'UP',environment:'sandbox'});
    assert.equal((await fetch(`http://127.0.0.1:${port}/v1/organizations/${f.orgA}/subscription`)).status,401);
  } finally {await new Promise<void>((resolve,reject)=>server.close(e=>e?reject(e):resolve()));await f.cleanup();}
});
test('missing initial billing period is reconciled through the Sandbox subscription API before granting',async()=>{
  const f=await fixture();try {
    await f.checkout();let calls=0;
    const transport:typeof fetch=async(input,init)=>{
      calls++;assert.equal(input,'https://sandbox-api.paddle.com/subscriptions/'+id('sub',1));
      assert.equal(new Headers(init?.headers).get('authorization'),'Bearer local-test-api-key');
      return Response.json({data:{id:id('sub',1),customer_id:id('ctm',1),status:'active',currency_code:'USD',collection_mode:'automatic',
        items:[{quantity:1,price:{id:prices[0].priceId}}],current_billing_period:{starts_at:'2026-11-28T10:00:00Z',ends_at:'2026-12-28T10:00:00Z'}}});
    };
    const {WebhookService}=await import('../src/webhook-service');const {now,secret}=await import('./fixtures');
    const paddle=new PaddleSandbox('local-test-api-key',transport);
    const app=createBillingApp(f.service,new WebhookService(f.runtime,prices,undefined,now,paddle),secret,now);
    const event=f.event();event.data.billing_period=null;
    assert.deepEqual(await(await f.post(event,app)).json(),{status:'applied'});assert.equal(calls,1);
    assert.deepEqual(await(await f.post(event,app)).json(),{status:'duplicate'});assert.equal(calls,1);
    assert.deepEqual(await (await f.post({ ...event, notification_id: id('ntf', 92) }, app)).json(), { status: 'duplicate' });
    assert.equal(calls, 1);
    assert.equal((await(await f.request(`/v1/organizations/${f.orgA}/entitlement`)).json()).plan,'PLUS');
  } finally {await f.cleanup();}
});
test('subscription reconciliation rejects conflicting customer or price without granting',async()=>{
  const f=await fixture();try {
    await f.checkout();const {WebhookService}=await import('../src/webhook-service');const {now,secret}=await import('./fixtures');
    for(const conflict of [{customerId:id('ctm',99),priceId:prices[0].priceId},{customerId:id('ctm',1),priceId:prices[1].priceId}]) {
      const source={async subscription(subscriptionId:string){return {subscriptionId,...conflict,startsAt:'2026-11-28T10:00:00Z',endsAt:'2026-12-28T10:00:00Z'};}};
      const app=createBillingApp(f.service,new WebhookService(f.runtime,prices,undefined,now,source),secret,now);
      const event=f.event();event.data.billing_period=null;assert.equal((await f.post(event,app)).status,409);
    }
    assert.equal((await(await f.request(`/v1/organizations/${f.orgA}/entitlement`)).json()).plan,'FREE');
  } finally {await f.cleanup();}
});
test('unbound events cannot trigger subscription lookup; inactive provider subscriptions remain retryable',async()=>{
  const f=await fixture();try {
    await f.checkout();const {WebhookService}=await import('../src/webhook-service');const {now,secret}=await import('./fixtures');let calls=0;
    const transport:typeof fetch=async()=>{calls++;return Response.json({data:{id:id('sub',1),status:'canceled'}});};
    const app=createBillingApp(f.service,new WebhookService(f.runtime,prices,undefined,now,new PaddleSandbox('local-test-api-key',transport)),secret,now);
    const unknown=f.event();unknown.data.billing_period=null;unknown.data.custom_data.checkout_key='11111111-1111-4111-8111-111111111111';
    assert.equal((await f.post(unknown,app)).status,409);assert.equal(calls,0);
    const inactive=f.event();inactive.data.billing_period=null;assert.equal((await f.post(inactive,app)).status,503);assert.equal(calls,1);
    assert.equal((await(await f.request(`/v1/organizations/${f.orgA}/entitlement`)).json()).plan,'FREE');
  } finally {await f.cleanup();}
});
test('subscription API outage grants nothing and a later verified retry succeeds',async()=>{
  const f=await fixture();try {
    await f.checkout();const {WebhookService}=await import('../src/webhook-service');const {now,secret}=await import('./fixtures');let available=false;
    const transport:typeof fetch=async()=>available?Response.json({data:{id:id('sub',1),customer_id:id('ctm',1),status:'active',currency_code:'USD',collection_mode:'automatic',items:[{quantity:1,price:{id:prices[0].priceId}}],current_billing_period:{starts_at:'2026-11-28T10:00:00Z',ends_at:'2026-12-28T10:00:00Z'}}}):new Response('{}',{status:503});
    const app=createBillingApp(f.service,new WebhookService(f.runtime,prices,undefined,now,new PaddleSandbox('local-test-api-key',transport)),secret,now);
    const event=f.event();event.data.billing_period=null;assert.equal((await f.post(event,app)).status,503);
    assert.equal((await(await f.request(`/v1/organizations/${f.orgA}/entitlement`)).json()).plan,'FREE');
    available=true;assert.equal((await f.post(event,app)).status,200);
    assert.equal((await(await f.request(`/v1/organizations/${f.orgA}/entitlement`)).json()).plan,'PLUS');
  } finally {await f.cleanup();}
});
