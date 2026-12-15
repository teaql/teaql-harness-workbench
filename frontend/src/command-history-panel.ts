import { CommandHistoryApi, CommandHistoryController, HistoryState, CommandState } from './command-history-controller.js';
const labels:Record<CommandState,string>={PREPARED:'Intent recorded · result unknown',CONFIRMED:'Confirmed by cancellation response',UNCERTAIN:'Outcome not confirmed',REJECTED:'Provider rejected this attempt',OBSERVED:'Matching schedule seen later'};
const meanings:Record<string,string>={NOT_DISPATCHED:'The provider write was never sent. Review the current billing period before taking further action.',AWAITING_PROVIDER:'The intent was saved before contacting the provider. Dispatch and result are not established.',PROVIDER_CONFIRMED:'The provider returned the requested schedule.',OUTCOME_UNCERTAIN:'No conclusive response was saved. Check status or contact support before taking further action.',PROVIDER_REJECTED:'The provider explicitly rejected this attempt.',SCHEDULE_OBSERVED:'A later status check showed the requested date. This does not prove which request caused that state.',NOT_CONFIRMED_BY_READBACK:'The status check did not confirm the requested schedule. Do not resend this unresolved request.',CANCELED_DATE_UNAVAILABLE:'Cancellation was reported without a matching date. The original command outcome is still unconfirmed.'};
export function mountCommandHistory(root:HTMLElement,organization:string,api:CommandHistoryApi,options:{expired():void;accessChanged():void}){
  const document=root.ownerDocument;let controller:CommandHistoryController;
  const node=<K extends keyof HTMLElementTagNameMap>(tag:K,text='')=>{const n=document.createElement(tag);n.textContent=text;return n;};
  const date=(value:string)=>new Intl.DateTimeFormat('en',{dateStyle:'medium',timeStyle:'short',timeZone:'UTC'}).format(new Date(value))+' UTC';
  const render=(state:Readonly<HistoryState>)=>{
    root.replaceChildren();root.dataset.testid='command-history';root.dataset.organization=organization;root.append(node('h4','Cancellation requests'));
    root.append(node('p','Latest 20 requests at most. Each item shows its current saved state, not a full timeline of changes. Older requests are not shown here.'));
    const refresh=node('button',state.phase==='idle'?'Show cancellation requests':'Refresh request history');refresh.type='button';refresh.dataset.testid='history-refresh';refresh.disabled=state.phase==='loading';refresh.onclick=()=>{void controller.load();};root.append(refresh);
    if(state.phase==='loading'){const p=node('p','Loading saved requests…');p.setAttribute('role','status');root.append(p);return;}
    if(state.phase==='error'){const p=node('p',state.problem);p.setAttribute('role','alert');root.append(p);return;}
    if(state.phase!=='ready'||!state.history)return;
    if(state.supportProblem){const p=node('p',state.supportProblem);p.setAttribute('role','alert');root.append(p);}
    if(!state.history.commands.length){const p=node('p','No cancellation requests are recorded for this Organization.');p.dataset.testid='history-empty';root.append(p);return;}
    if(state.supportSummary){
      const label=node('label','Support summary — review before sharing');const area=node('textarea');area.readOnly=true;area.rows=12;area.value=state.supportSummary;area.dataset.testid='support-summary';label.append(area);root.append(label);
      const copy=node('button','Copy support summary');copy.type='button';copy.dataset.testid='support-copy';const status=node('p');status.setAttribute('role','status');
      copy.onclick=async()=>{if(controller.state!==state)return;try{const clipboard=document.defaultView?.navigator.clipboard;if(!clipboard)throw Error('Clipboard unavailable');await clipboard.writeText(state.supportSummary!);if(controller.state===state&&area.isConnected)status.textContent='Copied. Nothing was sent to support.';}catch{if(controller.state===state&&area.isConnected){area.focus();area.select();status.textContent='Copy is unavailable. Select and copy the visible summary manually.';}}};root.append(copy,status);
    }
    const list=node('ol');list.className='command-history-list';
    for(const item of state.history.commands){
      const row=node('li');row.dataset.state=item.state;row.dataset.testid='history-record';
      const title=node('p',item.resultCode==='NOT_DISPATCHED'?'Not sent to provider':labels[item.state]);title.className='command-history-state';row.append(title,node('p',meanings[item.resultCode]??'A result was recorded. Check its reference with support if more detail is needed.'));
      if(['PREPARED','UNCERTAIN'].includes(item.state))row.append(node('p','Not confirmed yet. Check cancellation status or contact support if it remains unresolved.'));
      const values=node('dl');values.className='billing-summary';
      for(const [key,value]of [['Requester (account reference)',item.actorSubject],['Requested at',date(item.requestedAt)],['Requested renewal stop',date(item.expectedPeriodEnd)]])values.append(node('dt',key),node('dd',value));
      row.append(values);const details=node('details');details.append(node('summary','Request reference'),node('code',item.commandKey),node('p','Result code: '+item.resultCode));row.append(details);const support=node('button','Prepare support summary');support.type='button';support.dataset.testid='support-prepare';support.onclick=()=>{if(controller.state===state)void controller.prepareSupport(item.commandKey);};row.append(support);list.append(row);
    }
    root.append(list,node('p','This list only reads saved requests. It does not check the provider, retry a cancellation, issue a refund, or change paid access.'));
  };
  controller=new CommandHistoryController(organization,api,{changed:render,...options});render(controller.state);return{controller,dispose:()=>controller.dispose()};
}
