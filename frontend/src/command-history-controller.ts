import { BillingHttpError } from './billing-controller.js';
export type CommandState='PREPARED'|'CONFIRMED'|'UNCERTAIN'|'REJECTED'|'OBSERVED';
export interface CommandRecord { commandKey:string;actorSubject:string;state:CommandState;expectedPeriodEnd:string;requestedAt:string;resultCode:string }
export interface CommandHistory {organizationId:string;commands:CommandRecord[];limit:20}
export interface CommandHistoryApi {cancellationCommands(org:string,signal:AbortSignal):Promise<CommandHistory>}
export interface HistoryState {phase:'idle'|'loading'|'ready'|'error';history?:CommandHistory;problem?:string;supportSummary?:string;supportProblem?:string}
/** A history refresh is read-only and every old continuation is invalidated on replacement. */
export class CommandHistoryController {
  state:HistoryState={phase:'idle'};
  private active=new AbortController();private generation=0;private disposed=false;
  constructor(readonly organization:string,readonly api:CommandHistoryApi,readonly ports:{changed(state:Readonly<HistoryState>):void;expired():void;accessChanged():void}){}
  async prepareSupport(commandKey:string):Promise<void>{
    if(this.disposed||this.state.phase!=='ready'||!this.state.history?.commands.some(item=>item.commandKey===commandKey))return;
    await this.read(false,commandKey);
  }
  async load(replace=false):Promise<void>{await this.read(replace);}
  private async read(replace=false,commandKey?:string):Promise<void>{
    if(this.disposed||(this.state.phase==='loading'&&!replace))return;
    const generation=++this.generation;this.active.abort();this.active=new AbortController();
    this.state={phase:'loading'};this.ports.changed(this.state);
    try{
      const history=await this.api.cancellationCommands(this.organization,this.active.signal);
      if(this.disposed||generation!==this.generation)return;
      if(history.organizationId!==this.organization||history.limit!==20||!Array.isArray(history.commands)||history.commands.length>20)throw Error('Invalid command history scope');
      const item=commandKey?history.commands.find(item=>item.commandKey===commandKey):undefined;
      this.state={phase:'ready',history,...(commandKey?item?{supportSummary:buildSupportSummary(history.organizationId,item,new Date().toISOString())}:{supportProblem:'The request is no longer in the latest 20 records. No summary was prepared. Contact support with your existing reference.'}:{})};this.ports.changed(this.state);
    }catch(error){
      if(this.disposed||generation!==this.generation)return;
      const status=error instanceof BillingHttpError?error.status:undefined;
      this.state={phase:'error',problem:status===401?'Your session has expired. Sign in again.':status===403?'Your billing access has changed. Refresh the Organization.':'Unable to load request history. No empty or successful result has been assumed.'};
      this.ports.changed(this.state);if(status===401)this.ports.expired();else if(status===403)this.ports.accessChanged();
    }
  }
  refreshIfLoaded():void {if(!this.disposed&&this.state.phase!=='idle')void this.load(true);}
  dispose():void{this.disposed=true;this.generation++;this.active.abort();this.state={phase:'idle'};}
}

/** Deliberately projects a single support snapshot; never serialize the transport object. */
export function buildSupportSummary(organization:string,item:CommandRecord,observedAt:string):string{
  const meanings:Record<CommandState,string>={PREPARED:'Intent saved; dispatch and outcome unknown.',CONFIRMED:'A cancellation response confirmed the requested schedule.',UNCERTAIN:'Outcome not confirmed; do not repeat this unresolved request.',REJECTED:'The provider rejected this attempt.',OBSERVED:'A later read saw a matching schedule; this does not prove which request caused it.'};
  const meaning = item.resultCode === 'NOT_DISPATCHED' ? 'No cancellation write was sent to the provider.' : meanings[item.state];
  return ['TeaQL cancellation support snapshot v1','Organization reference: '+organization,'Request reference: '+item.commandKey,'Saved state: '+item.state,'Meaning: '+meaning,'Requested at: '+item.requestedAt,'Requested renewal stop: '+item.expectedPeriodEnd,'Snapshot read at: '+observedAt,'This is a saved-record snapshot, not a new provider check, cancellation confirmation, refund receipt or full audit timeline.','Share only with a trusted support channel. This summary has not been sent automatically.'].join('\n');
}
