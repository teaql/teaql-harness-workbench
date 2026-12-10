import { Q } from './generated/Q';
import { E } from './generated/E';
import { IamService, Principal } from './iam-service';
import { IamError } from './iam-policy';
import { appendAuthenticationEvent, authenticationFailureReason } from './authentication-events';
export interface AuditPageInput { cursor?: string; action?: string }
function validate(input: AuditPageInput) {
  if (input.cursor !== undefined && !/^[0-9]{1,30}$/.test(input.cursor)) throw new IamError(400, 'INVALID_CURSOR');
  if (input.action !== undefined && !/^[A-Z_]{1,80}$/.test(input.action)) throw new IamError(400, 'INVALID_AUDIT_ACTION');
}
export class AuditLogService extends IamService {
  async business(principal: Principal, teamId: string, input: AuditPageInput = {}) {
    validate(input);
    return this.runtime.context(principal.userId).transaction(async tx => {
      await this.require(tx, principal, teamId, 'iam.audit.read');
      let query = Q.accessChangeRecords().filterByTenantTeam(teamId).orderByIdDescending().limit(26);
      if (input.cursor) query = query.withIdLessThan(input.cursor);
      if (input.action) query = query.withActionCodeIs(input.action);
      const rows = await query.comment('Read audit records inside the authorized organization')
        .purpose('Review persisted IAM business changes').executeForList(tx);
      const page = rows.slice(0, 25);
      return { items: page.map(row => ({ id: E.accessChangeRecord(row).id().eval(),
        action: E.accessChangeRecord(row).actionCode().eval(), actorId: E.accessChangeRecord(row).actionOperatorId().eval(),
        subjectId: E.accessChangeRecord(row).subjectUserId().eval(), resourceKind: E.accessChangeRecord(row).resourceKind().eval(),
        resourceId: E.accessChangeRecord(row).resourceReference().eval(), before: E.accessChangeRecord(row).previousSummary().eval(),
        after: E.accessChangeRecord(row).nextSummary().eval(), requestReference: E.accessChangeRecord(row).requestReference().eval(),
        createdAt: E.accessChangeRecord(row).createTime().eval() })),
        nextCursor: rows.length > 25 ? String(E.accessChangeRecord(page.at(-1)!).id().eval()) : null };
    });
  }
  async ownAuthentication(principal: Principal, input: AuditPageInput = {}) {
    validate(input);
    return this.runtime.context(principal.userId).transaction(async tx => {
      await this.activeUser(tx, principal.userId);
      let query = Q.authenticationEvents().filterByUserAccount(principal.userId).orderByIdDescending().limit(26);
      if (input.cursor) query = query.withIdLessThan(input.cursor);
      if (input.action) query = query.withEventCodeIs(input.action);
      const rows = await query.comment('Read current account authentication history')
        .purpose('Let an account review only its own verified login lifecycle').executeForList(tx);
      const page = rows.slice(0, 25);
      return { items: page.map(row => ({ id: E.authenticationEvent(row).id().eval(),
        action: E.authenticationEvent(row).eventCode().eval(), outcome: E.authenticationEvent(row).outcomeCode().eval(),
        reason: E.authenticationEvent(row).reasonCode().eval(), method: E.authenticationEvent(row).authenticationMethod().eval(),
        requestReference: E.authenticationEvent(row).requestReference().eval(), createdAt: E.authenticationEvent(row).createTime().eval() })),
        nextCursor: rows.length > 25 ? String(E.authenticationEvent(page.at(-1)!).id().eval()) : null };
    });
  }
  async loginRejected(error?: unknown, cancelled = false) {
    await this.runtime.context().transaction(tx => appendAuthenticationEvent(tx,
      cancelled ? 'LOGIN_CANCELLED' : 'LOGIN_FAILED', undefined, 'GITHUB',
      cancelled ? 'USER_CANCELLED' : authenticationFailureReason(error)));
  }
}
