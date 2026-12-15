import { Hono } from 'hono';
import { IamError } from './iam-policy';
export interface BillingProxyOptions { origin: string; transport?: typeof fetch }
async function readBounded(body: ReadableStream<Uint8Array> | null, maximum: number, status: 400 | 502) {
  const reader=body?.getReader();if(!reader)return undefined;
  const chunks:Uint8Array[]=[];let size=0;
  try { for (;;) { const r=await reader.read();if(r.done)break;size+=r.value.byteLength;
    if(size>maximum){await reader.cancel();throw new IamError(status,'BILLING_BODY_TOO_LARGE');}chunks.push(r.value);
  } } finally {reader.releaseLock();}
  return Buffer.concat(chunks);
}
/** Same-origin transport only. Billing/IAM still enforce the requested Organization permission. */
export function registerBillingProxy(app: Hono<any>, options: BillingProxyOptions | undefined,
  authenticated: (request:Request)=>Promise<unknown>, guard: (request:Request)=>Promise<void>) {
  if(options){const u=new URL(options.origin);if(u.origin!==options.origin||!(u.protocol==='https:'||
    (u.protocol==='http:'&&['127.0.0.1','localhost'].includes(u.hostname))))throw new Error('Invalid trusted Billing origin');}
  app.all('/billing/*',async c=>{
    const path=new URL(c.req.url).pathname;
    const match=/^\/billing\/v1\/organizations\/([1-9][0-9]{0,29})\/(subscription|entitlement|payment-status|refunds|checkout(?:\/(?:resume|reconcile))?|cancellation|cancellation-commands|plan-change\/(?:preview|confirm)|models\/(?:assess|generate))$/.exec(path);
    const config=path==='/billing/config';
    if(!config&&!match)return c.json({error:'NOT_FOUND'},404);
    const action = match?.[2];
    const checkout = action?.startsWith('checkout');
    const changePlan = action?.startsWith('plan-change/');
    const models = action?.startsWith('models/');
    const allowed = action === 'cancellation' ? ['GET', 'POST'] : [checkout || changePlan || models ? 'POST' : 'GET'];
    if(!allowed.includes(c.req.method))return c.json({error:'METHOD_NOT_ALLOWED'},405);
    const method=c.req.method;
    if(!await authenticated(c.req.raw))throw new IamError(401,'UNAUTHENTICATED');
    await guard(c.req.raw);
    if(!options)throw new IamError(503,'BILLING_NOT_CONFIGURED');
    const headers=new Headers({Cookie:c.req.header('cookie')??''});
    let body:Buffer|undefined;
    if(method==='POST'){
      if(c.req.header('content-type')?.split(';')[0]!=='application/json')throw new IamError(400,'INVALID_CONTENT_TYPE');
      body=await readBounded(c.req.raw.body, models ? 262144 : 4096,400);
      headers.set('Content-Type','application/json');headers.set('Origin',c.req.header('origin')??'');
      headers.set('X-CSRF-Token',c.req.header('x-csrf-token')??'');
    }
    const cancellationCommand = method === 'POST' && action === 'cancellation';
    // A mutation can include provider I/O and multiple checks against IAM.
    const timeoutMs = cancellationCommand || changePlan || models ? 30_000 : checkout ? 20_000 : 12_000;
    let response:Response;
    try {response=await(options.transport??fetch)(options.origin+(config?'/console-config':path.slice('/billing'.length)),{
      method,headers,body:body?.toString('utf8'),redirect:'error',signal:AbortSignal.timeout(timeoutMs),
    });}catch{throw new IamError(503,cancellationCommand?'CANCELLATION_OUTCOME_UNCERTAIN':'BILLING_UNAVAILABLE');}
    const content=await readBounded(response.body, models ? 1_048_576 : 65536,502);
    c.header('Content-Type','application/json');c.header('Cache-Control','no-store');
    return new Response(content,{status:response.status,headers:c.res.headers});
  });
}
