import { createHash, randomUUID } from 'node:crypto';
import { Q } from './generated/Q';
import { E } from './generated/E';
import { CancellationCommand } from './generated/models/CancellationCommand';
import { UserContext } from './teaql-ts';
import { BillingRuntime } from './billing-runtime';
import { BillingError } from './billing-contracts';
import { CancellationSnapshot } from './paddle-cancellation';
export interface CommandBinding { accountId: string; subscriptionRecordId: string; subscriptionId: string; actorSubject: string }
const states: Record<string,string> = {'1001':'PREPARED','1002':'CONFIRMED','1003':'UNCERTAIN','1004':'REJECTED','1005':'OBSERVED'};
const active=['1001','1002','1003','1005'];
/** A durable record of our command, not a transaction spanning SQLite and Paddle. */
export class CancellationJournal {
  constructor(readonly runtime: BillingRuntime, readonly now: () => number,
    readonly fault: (stage:string) => void = () => {}) {}
  operationKey(subscriptionId: string, periodEnd: string) {
    return createHash('sha256').update('cancel-renewal:'+subscriptionId+':'+new Date(periodEnd).toISOString()).digest('hex');
  }
  private dto(row: CancellationCommand) {
    const state=states[String(E.cancellationCommand(row).commandStateId().eval())];
    if(!state)throw new BillingError(503,'INVALID_COMMAND_STATE');
    return { commandKey:E.cancellationCommand(row).commandKey().eval(), actorSubject:E.cancellationCommand(row).actorSubject().eval(),
      state, expectedPeriodEnd:E.cancellationCommand(row).expectedPeriodEnd().eval(), requestedAt:E.cancellationCommand(row).requestedAt().eval(),
      resultCode:E.cancellationCommand(row).resultCode().eval() };
  }
  private async open(context: UserContext, operation: string, accountId: string) {
    return Q.cancellationCommands().filterByOrganizationAccount(accountId).withOperationKeyIs(operation).filterByCommandStateIn(...active).limit(1)
      .comment('Read prior cancellation intent').purpose('Prevent another provider command for an unresolved or completed intent').executeForOne(context);
  }
  async prepare(binding: CommandBinding, expected: string, beforeWrite?: (context: UserContext) => Promise<void>) {
    const operation=this.operationKey(binding.subscriptionId,expected);
    try {
      return await this.runtime.context(binding.actorSubject).transaction(async context=>{
        if(await this.open(context,operation,binding.accountId))throw new BillingError(409,'CANCELLATION_RECONCILIATION_REQUIRED');
        if(beforeWrite) await beforeWrite(context);
        const row=await Q.cancellationCommands().comment('Prepare durable cancellation command')
          .purpose('Commit the authorized intent before making an external provider call').newEntity(context);
        const key=randomUUID();
        row.updateOrganizationAccount(binding.accountId);row.updateSubscriptionRecord(binding.subscriptionRecordId);
        row.updateCommandStateToPrepared();row.updateCommandKey(key);row.updateOperationKey(operation);row.updateActorSubject(binding.actorSubject);
        row.updateExpectedPeriodEnd(new Date(expected).toISOString());row.updateRequestedAt(new Date(this.now()).toISOString());row.updateResultCode('AWAITING_PROVIDER');
        await row.auditAs('Record authorized cancellation intent before provider I/O').save(context);
        this.fault('command-prepared');return key;
      });
    } catch(error) {
      if(error instanceof BillingError)throw error;
      if(error instanceof Error&&/UNIQUE constraint failed|SQLITE_BUSY/.test(error.message))throw new BillingError(409,'CANCELLATION_RECONCILIATION_REQUIRED');
      throw error;
    }
  }
  async finish(binding: CommandBinding, key: string, state: '1002'|'1003'|'1004', code: string) {
    return this.runtime.context(binding.actorSubject).transaction(async context=>{
      const row=await Q.cancellationCommands().filterByOrganizationAccount(binding.accountId).withCommandKeyIs(key).limit(1)
        .comment('Read cancellation command for finalization').purpose('Update the trusted original intent and preserve its optimistic version').executeForOne(context);
      if(!row)throw new BillingError(409,'COMMAND_BINDING_CONFLICT');
      const currentState = String(E.cancellationCommand(row).commandStateId().eval());
      // A readback can observe the schedule while the original provider response is pending.
      const confirmedAfterObservation = currentState === '1005' && state === '1002';
      if (!['1001', '1003'].includes(currentState) && !confirmedAfterObservation) return;
      row.updateCommandState(state);row.updateResultCode(code);
      await row.auditAs(code === 'NOT_DISPATCHED'
        ? 'Close cancellation attempt before any provider write'
        : 'Record cancellation provider result without modifying paid access').save(context);
      this.fault('command-finalized');
    });
  }
  async reconcile(binding: CommandBinding, snapshot: CancellationSnapshot) {
    await this.runtime.context(binding.actorSubject).transaction(async context=>{
      const rows=await Q.cancellationCommands().filterByOrganizationAccount(binding.accountId)
        .filterBySubscriptionRecord(binding.subscriptionRecordId).filterByCommandStateIn('1001','1003').orderByIdDescending().limit(20)
        .comment('Read unresolved cancellation commands').purpose('Record provider observations without repeating an external command').executeForList(context);
      for(const row of rows){
        const expected=E.cancellationCommand(row).expectedPeriodEnd().eval();
        const matched=typeof expected==='string'&&snapshot.scheduledCancelAt!==null&&Date.parse(expected)===Date.parse(snapshot.scheduledCancelAt);
        const next=matched?'1005':'1003';
        const code=matched?'SCHEDULE_OBSERVED':snapshot.status==='canceled'?'CANCELED_DATE_UNAVAILABLE':'NOT_CONFIRMED_BY_READBACK';
        if(String(E.cancellationCommand(row).commandStateId().eval())===next&&E.cancellationCommand(row).resultCode().eval()===code)continue;
        row.updateCommandState(next);row.updateResultCode(code);
        await row.auditAs('Record cancellation readback observation, not command causality').save(context);
        this.fault('command-reconciled');
      }
    });
  }
  async history(binding: Pick<CommandBinding,'accountId'|'actorSubject'>) {
    const rows=await Q.cancellationCommands().filterByOrganizationAccount(binding.accountId).orderByIdDescending().limit(20)
      .comment('Read scoped cancellation history').purpose('Let authorized Finance inspect the latest twenty durable command outcomes').executeForList(this.runtime.context(binding.actorSubject));
    return rows.map(row=>this.dto(row));
  }
}
