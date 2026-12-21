import { CancellationApi, CancellationController, CancellationState } from './cancellation-controller.js';
export function mountCancellation(root:HTMLElement,organization:string,api:CancellationApi,options:{
  local:boolean;expired():void;accessChanged():void;busy(value:boolean):void;settled?():void;
}) {
  const document=root.ownerDocument;
  const node=<K extends keyof HTMLElementTagNameMap>(tag:K,text='')=>{const n=document.createElement(tag);n.textContent=text;return n;};
  const date=(value:string|null)=>value?new Intl.DateTimeFormat('en',{dateStyle:'medium',timeStyle:'short',timeZone:'UTC'}).format(new Date(value))+' UTC':'Not supplied';
  let controller:CancellationController;
  const button=(text:string,id:string,run:()=>unknown)=>{const n=node('button',text);n.type='button';n.dataset.testid=id;n.onclick=()=>{void run();};return n;};
  const render=(state:Readonly<CancellationState>)=>{
    root.replaceChildren();root.dataset.testid='cancellation-panel';root.dataset.organization=organization;
    const busy=['loading','submitting'].includes(state.phase);options.busy(busy);
    root.append(node('h4','Stop automatic renewal'));
    root.append(node('p',options.local?'Local demo · simulated cancellation · no real subscription changes':'Paddle Sandbox · changes apply only to this test subscription.'));
    if(state.problem){const p=node('p',state.problem);p.setAttribute('role',state.phase==='error'?'alert':'status');root.append(p);}
    if(state.phase==='loading'||state.phase==='submitting'){
      const p=node('p',state.phase==='loading'?'Reading current cancellation status…':'Submitting cancellation confirmation…');p.setAttribute('role','status');root.append(p);return;
    }
    if(state.phase==='confirm'&&state.preview){
      root.append(node('p','Stop the next renewal on '+date(state.preview.periodEndsAt)+'?'),
        node('p','Your recorded paid access remains until '+date(state.preview.paidAccessUntil)+'. This action does not request a refund.'));
      root.append(button('Confirm stop renewal','cancellation-confirm',()=>controller.confirm()),button('Keep renewal unchanged','cancellation-dismiss',()=>controller.dismiss()));
    } else if(state.phase==='scheduled'||state.phase==='canceled'){
      const p=node('p',state.phase==='scheduled'?'Renewal is scheduled to stop on '+date(state.preview?.cancelAt??null)+'.':'The provider reports this subscription as canceled.');
      p.setAttribute('role','status');root.append(p,node('p','Your paid access is shown separately above. No refund was requested by this action.'),button('Check cancellation status','cancellation-check',()=>controller.checkStatus()));
    } else if(state.phase==='uncertain'||state.phase==='blocked')root.append(button('Check cancellation status','cancellation-check',()=>controller.checkStatus()));
    else root.append(button('Review cancellation','cancellation-review',()=>controller.review()));
    if(['scheduled','canceled','uncertain','blocked'].includes(state.phase))options.settled?.();
  };
  controller=new CancellationController(organization,api,{changed:render,expired:options.expired,accessChanged:options.accessChanged});render(controller.state);
  return{controller,dispose:()=>controller.dispose()};
}
