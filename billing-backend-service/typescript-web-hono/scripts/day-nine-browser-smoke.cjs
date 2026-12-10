// Owned headless Chrome profile; only synthetic local demo pages are automated.
const {spawn}=require('node:child_process');const {mkdtemp,rm,mkdir,writeFile}=require('node:fs/promises');
const {tmpdir}=require('node:os');const {join,resolve}=require('node:path');const {once}=require('node:events');
const assert=require('node:assert/strict');
const delay=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
 const output=resolve(process.argv[2]??'../evidence/day-nine-browser');await mkdir(output,{recursive:true});
 const scratch=await mkdtemp(join(tmpdir(),'teaql-day-nine-chrome-'));
 let chrome,socket;const pending=new Map();let sequence=0;const errors=[];let endpoint='',interrupted=false,loads=0;
 const handlers=new Map(['SIGINT','SIGTERM'].map(signal=>[signal,()=>{interrupted=true;process.exitCode=signal==='SIGINT'?130:143;socket?.close();chrome?.kill('SIGTERM');}]));
 for(const [signal,handler]of handlers)process.once(signal,handler);
 const command=(method,params={})=>new Promise((resolve,reject)=>{const id=++sequence;const timer=setTimeout(()=>{pending.delete(id);reject(Error('CDP timeout: '+method));},15000);pending.set(id,{resolve,reject,timer});socket.send(JSON.stringify({id,method,params}));});
 async function evaluate(expression){const r=await command('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error('Browser expression failed');return r.result.value;}
 async function wait(expression){for(let i=0;i<100;i++){if(await evaluate(expression))return;await delay(100);}throw Error('UI condition timed out: '+expression);}
 async function go(path){const previous=loads;await command('Page.navigate',{url:'http://127.0.0.1:3190'+path});for(let i=0;i<100&&loads===previous;i++)await delay(100);assert(loads>previous,'Navigation did not finish');await wait('document.readyState === "complete"');}
 async function click(id){assert(await evaluate(`!!document.querySelector('[data-testid="${id}"]')`),id);await evaluate(`document.querySelector('[data-testid="${id}"]').click()`);}
 async function shot(name){const r=await command('Page.captureScreenshot',{format:'jpeg',quality:85,captureBeyondViewport:false});await writeFile(join(output,name+'.jpg'),Buffer.from(r.data,'base64'));}
 async function reveal(){await evaluate(`document.querySelector('[data-testid="cancellation-panel"]')?.scrollIntoView({block:'center'})`);await delay(100);}
 try{
  chrome=spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',['--headless=new','--no-first-run','--no-default-browser-check','--disable-background-networking','--disable-component-update','--disable-sync','--remote-debugging-port=0','--user-data-dir='+scratch,'--window-size=1280,1100','about:blank'],{stdio:['ignore','ignore','pipe']});
  let diagnostic='';chrome.stderr.on('data',chunk=>{diagnostic=(diagnostic+chunk.toString()).slice(-8192);endpoint=/DevTools listening on (ws:\/\/[^\s]+)/.exec(diagnostic)?.[1]??endpoint;});
  for(let i=0;i<100&&!endpoint;i++){if(interrupted)throw Error('Browser check interrupted');if(chrome.exitCode!==null)throw Error('Headless Chrome exited before startup');await delay(100);}assert(endpoint,'Headless Chrome endpoint unavailable');
  const url=new URL(endpoint);const targets=await(await fetch('http://'+url.host+'/json/list')).json();const target=targets.find(t=>t.type==='page');assert(target);
  socket=new WebSocket(target.webSocketDebuggerUrl);await once(socket,'open');
  socket.addEventListener('message',message=>{const r=JSON.parse(String(message.data));if(r.method==='Page.loadEventFired')loads++;if(r.id&&pending.has(r.id)){const p=pending.get(r.id);pending.delete(r.id);clearTimeout(p.timer);r.error?p.reject(Error(r.error.message)):p.resolve(r.result);}else if(r.method==='Runtime.exceptionThrown')errors.push(r.params.exceptionDetails.text);});
  socket.addEventListener('close',()=>{for(const p of pending.values()){clearTimeout(p.timer);p.reject(Error('Chrome disconnected'));}pending.clear();});
  await command('Page.enable');await command('Runtime.enable');await command('Emulation.setDeviceMetricsOverride',{width:1280,height:1100,deviceScaleFactor:1,mobile:false});
  const requests=[],responses=[];await command('Network.enable');
  socket.addEventListener('message',message=>{const r=JSON.parse(String(message.data));
    if(r.method==='Network.requestWillBeSent'){const q=r.params.request,path=new URL(q.url).pathname;if(/\/(cancellation|cancellation-commands)$/.test(path))requests.push({method:q.method,path});}
    if(r.method==='Network.responseReceived'){const q=r.params.response,path=new URL(q.url).pathname;if(/\/(cancellation|cancellation-commands)$/.test(path))responses.push({path,status:q.status});}
  });
  const revealHistory=async()=>{await evaluate(`document.querySelector('[data-testid="command-history"]').scrollIntoView({block:'center'})`);await delay(100);};
  await go('/demo/sign-in?role=owner');await wait(`!!document.querySelector('[data-testid="billing-checkout"]')`);await click('billing-checkout');await wait(`document.body.textContent.includes('Waiting for payment confirmation')`);
  await go('/demo/control?organization=1');await wait(`!!document.querySelector('form')`);await evaluate(`document.querySelector('[name="delay"]').value='0';document.querySelector('form button').click()`);
  await wait(`!!document.querySelector('[data-testid="history-refresh"]')`);
  await go('/demo/sign-in?role=finance');await wait(`!!document.querySelector('[data-testid="history-refresh"]')`);assert(await evaluate(`!document.querySelector('[data-testid="billing-developer"]')`));
  await click('history-refresh');await wait(`!!document.querySelector('[data-testid="history-empty"]')`);await revealHistory();await shot('finance-empty');
  await click('cancellation-review');await wait(`!!document.querySelector('[data-testid="cancellation-confirm"]')`);await click('cancellation-confirm');
  await wait(`!!document.querySelector('[data-state="UNCERTAIN"]')&&!!document.querySelector('[data-testid="cancellation-check"]')`);
  assert(await evaluate(`!document.querySelector('[data-testid="cancellation-confirm"]')`));await revealHistory();await shot('finance-uncertain');
  const beforeSummary=requests.length;await click('support-prepare');await wait(`!!document.querySelector('[data-testid="support-summary"]')`);
  const uncertainSummary=await evaluate(`document.querySelector('[data-testid="support-summary"]').value`);assert(uncertainSummary.includes('Saved state: UNCERTAIN'));assert(!uncertainSummary.includes('Requester'));assert(uncertainSummary.includes('not a new provider check'));
  assert.equal(requests.length,beforeSummary+1);assert.equal(requests.at(-1).method,'GET');assert(requests.at(-1).path.endsWith('/cancellation-commands'));await revealHistory();await shot('finance-support-uncertain');
  await command('Browser.setPermission',{permission:{name:'clipboard-write'},setting:'denied',origin:'http://127.0.0.1:3190'});
  await click('support-copy');await wait(`document.body.textContent.includes('Copy is unavailable')`);assert(await evaluate(`document.activeElement===document.querySelector('[data-testid="support-summary"]')`));
  assert.equal(requests.filter(r=>r.method==='POST'&&r.path.endsWith('/cancellation')).length,1);
  await delay(2000);await click('cancellation-check');await wait(`!!document.querySelector('[data-state="OBSERVED"]')`);await revealHistory();await shot('finance-observed');
  assert(await evaluate(`!document.querySelector('[data-testid="support-summary"]')`));
  await click('support-prepare');await wait(`!!document.querySelector('[data-testid="support-summary"]')`);
  const observedSummary=await evaluate(`document.querySelector('[data-testid="support-summary"]').value`);assert(observedSummary.includes('Saved state: OBSERVED'));assert(observedSummary.includes('does not prove which request caused'));await revealHistory();await shot('finance-support-observed');
  assert(await evaluate(`document.querySelectorAll('[data-testid="history-record"]').length===1`));
  assert(await evaluate(`document.querySelector('[data-testid="billing-finance"]').textContent.includes('PLUS')`));
  const postCount=requests.filter(r=>r.method==='POST').length;await click('history-refresh');await wait(`!!document.querySelector('[data-state="OBSERVED"]')`);assert.equal(requests.filter(r=>r.method==='POST').length,postCount);
  assert(await evaluate(`fetch('/billing/v1/organizations/2/cancellation-commands',{credentials:'same-origin'}).then(r=>r.status===403)`));
  const historyReads=requests.filter(r=>r.path.endsWith('/cancellation-commands')).length;
  await go('/demo/sign-in?role=developer');await wait(`!!document.querySelector('[data-testid="billing-developer"]')`);assert(await evaluate(`!document.querySelector('[data-testid="command-history"]')&&!document.querySelector('[data-testid="billing-finance"]')`));assert(await evaluate(`document.querySelector('[data-testid="billing-developer"]').textContent.includes('PLUS')`));await shot('developer-paid');
  assert.equal(requests.filter(r=>r.path.endsWith('/cancellation-commands')).length,historyReads);
  await go('/?organization=2');await wait(`!!document.querySelector('[data-testid="billing-developer"]')`);assert(await evaluate(`document.querySelector('[data-testid="billing-developer"]').textContent.includes('FREE')`));await shot('other-organization');
  assert.equal(errors.length,0);assert(responses.some(r=>r.status===503&&r.path.endsWith('/cancellation')));assert.equal(requests.filter(r=>r.method==='POST'&&r.path.endsWith('/cancellation')).length,1);
  const report={mode:'local-fixture',realPaddleSandboxVerified:false,browser:'headless Chrome with an owned temporary profile',checks:['Support preparation uses one freshly authorized GET and no provider operation','UNCERTAIN and OBSERVED summaries preserve state meaning','Native denied clipboard permission provides selectable fallback','Refresh removes previous support summary','Finance successful empty list','Accepted cancellation with lost response and unavailable first readback','UNCERTAIN then OBSERVED history with one record','One cancellation POST; history refreshes are GET-only','Finance cross-Organization history denied','Developer retains Plus without history requests','Other Organization remains Free'],requests,responses,javascriptExceptions:errors,chromeProfileRemovedOnExit:true};
  await writeFile(join(output,'browser-verification.json'),JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report,null,2));
 }finally{
  socket?.close();
  if(chrome&&chrome.exitCode===null&&chrome.signalCode===null){chrome.kill('SIGTERM');await Promise.race([once(chrome,'close'),delay(5000)]);if(chrome.exitCode===null&&chrome.signalCode===null){chrome.kill('SIGKILL');await once(chrome,'close');}}
  for(const p of pending.values()){clearTimeout(p.timer);p.reject(Error('Smoke ended'));}pending.clear();
  await rm(scratch,{recursive:true,force:true});
  for(const [signal,handler]of handlers)process.off(signal,handler);
 }
})().catch(error=>{console.error(error.message);process.exitCode??=1;});
