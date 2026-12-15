import { Q } from './generated/Q';
import { OwnershipTransfer } from './generated/models/OwnershipTransfer';
import { UserContext } from './teaql-ts';
import { IamRuntime } from './iam-runtime';
import { IamService, Principal } from './iam-service';
import { IamError, iamId, referenceId } from './iam-policy';

export interface OwnerTransferOptions {
  readonly now?: () => Date;
  readonly lifetimeMs?: number;
  readonly fault?: (stage: string) => void;
}
const STATE_CODES: Record<string, string> = {
  '1001': 'PENDING', '1002': 'ACCEPTED', '1003': 'CANCELLED', '1004': 'DECLINED',
};

export class OwnerTransferService extends IamService {
  private readonly now: () => Date;
  private readonly lifetimeMs: number;
  constructor(runtime: IamRuntime, options: OwnerTransferOptions = {}) {
    super(runtime, options.fault);
    this.now = options.now ?? (() => new Date());
    this.lifetimeMs = options.lifetimeMs ?? 7 * 24 * 60 * 60 * 1000;
    if (!Number.isSafeInteger(this.lifetimeMs) || this.lifetimeMs <= 0) throw new Error('Invalid ownership transfer lifetime');
  }

  private timestamp(): string {
    const value = this.now();
    if (!Number.isFinite(value.getTime())) throw new Error('Invalid ownership transfer clock');
    return value.toISOString();
  }

  private async activeMembership(context: UserContext, teamId: string, userId: string) {
    await this.activeUser(context, userId);
    const rows = await Q.teamMemberships().filterByTenantTeam(teamId).filterByUserAccount(userId).limit(2)
      .comment('Resolve transfer participant membership').purpose('Require current active membership in this Organization')
      .executeForList(context);
    if (rows.length !== 1 || referenceId(rows[0].membershipState) !== '1001') {
      throw new IamError(403, 'ACTIVE_MEMBER_REQUIRED');
    }
    return rows[0];
  }

  private isExpired(transfer: OwnershipTransfer): boolean {
    const expiry = Date.parse(transfer.expiresAt ?? '');
    return !Number.isFinite(expiry) || expiry <= Date.parse(this.timestamp());
  }

  private view(transfer: OwnershipTransfer) {
    return {
      id: String(transfer.id), teamId: referenceId(transfer.tenantTeam),
      initiatingOwnerId: referenceId(transfer.initiatingOwner), recipientUserId: referenceId(transfer.recipientUser),
      state: STATE_CODES[referenceId(transfer.transferState)] ?? 'UNKNOWN',
      expiresAt: transfer.expiresAt, expired: this.isExpired(transfer),
    };
  }

  private async load(context: UserContext, principal: Principal, teamId: string, transferId: string) {
    const access = await this.access(context, principal, teamId);
    const transfer = await Q.ownershipTransfers().withIdIs(iamId(transferId)).filterByTenantTeam(teamId).limit(1)
      .comment('Load transfer within selected Organization').purpose('Prevent cross-Organization transfer access')
      .executeForOne(context);
    if (!transfer || String(transfer.id) !== transferId) throw new IamError(404, 'TRANSFER_NOT_FOUND');
    if (principal.userId !== referenceId(access.team.ownerUser) && principal.userId !== referenceId(transfer.recipientUser)) {
      throw new IamError(403, 'TRANSFER_ACCESS_DENIED');
    }
    return { ...access, transfer };
  }

  private pending(transfer: OwnershipTransfer): void {
    if (referenceId(transfer.transferState) !== '1001') throw new IamError(409, 'TRANSFER_NOT_PENDING');
    if (this.isExpired(transfer)) throw new IamError(409, 'TRANSFER_EXPIRED');
  }

  async initiate(principal: Principal, teamId: string, recipientUserId: string) {
    return this.runtime.context(principal.userId).transaction(async tx => {
      const { team } = await this.require(tx, principal, teamId, 'iam.owner.transfer');
      if (referenceId(team.ownerUser) !== principal.userId) throw new IamError(403, 'OWNER_REQUIRED');
      if (principal.userId === recipientUserId) throw new IamError(400, 'SELF_TRANSFER');
      const recipient = await this.activeMembership(tx, teamId, recipientUserId);
      const pending = await Q.ownershipTransfers().filterByTenantTeam(teamId).filterByTransferState('1001').limit(2)
        .comment('Find existing pending offer').purpose('Permit one live transfer per Organization').executeForList(tx);
      if (pending.length > 1) throw new IamError(409, 'MULTIPLE_PENDING_TRANSFERS');
      for (const old of pending) {
        if (!this.isExpired(old)) throw new IamError(409, 'TRANSFER_ALREADY_PENDING');
        old.updateTransferStateToCancelled();
        await old.auditAs('Close expired ownership transfer before replacing it').save(tx);
        await this.audit(tx, principal, teamId, referenceId(old.recipientUser), 'OWNERSHIP_TRANSFER_CANCELLED',
          String(old.id), 'pending', 'expired');
      }
      const transfer = await Q.ownershipTransfers().comment('Initialize ownership transfer request')
        .purpose('Require explicit acceptance by an existing active member').newEntity(tx);
      transfer.updateTenantTeam(teamId); transfer.updateInitiatingOwner(principal.userId);
      transfer.updateRecipientUser(recipientUserId); transfer.updateRecipientMembership(recipient.id!);
      transfer.updateTransferStateToPending();
      transfer.updateExpiresAt(new Date(Date.parse(this.timestamp()) + this.lifetimeMs).toISOString());
      await transfer.auditAs('Offer Organization ownership to active member').save(tx);
      await this.audit(tx, principal, teamId, recipientUserId, 'OWNERSHIP_TRANSFER_INITIATED', String(transfer.id),
        principal.userId, recipientUserId);
      return this.view(transfer);
    });
  }

  async getTransfer(principal: Principal, teamId: string, transferId: string) {
    return this.runtime.context(principal.userId).transaction(async tx => {
      const { transfer } = await this.load(tx, principal, teamId, transferId);
      return this.view(transfer);
    });
  }

  async accept(principal: Principal, teamId: string, transferId: string) {
    return this.runtime.context(principal.userId).transaction(async tx => {
      const { team, transfer } = await this.load(tx, principal, teamId, transferId);
      this.pending(transfer);
      if (referenceId(transfer.recipientUser) !== principal.userId) throw new IamError(403, 'RECIPIENT_REQUIRED');
      const previousOwnerId = referenceId(transfer.initiatingOwner);
      if (previousOwnerId !== referenceId(team.ownerUser)) throw new IamError(409, 'OWNER_CHANGED');
      if (previousOwnerId === principal.userId) throw new IamError(409, 'SELF_TRANSFER');
      const previousOwner = await this.activeMembership(tx, teamId, previousOwnerId);
      const recipient = await this.activeMembership(tx, teamId, principal.userId);
      if (String(recipient.id) !== referenceId(transfer.recipientMembership)) {
        throw new IamError(409, 'RECIPIENT_MEMBERSHIP_CHANGED');
      }
      team.updateOwnerUser(principal.userId);
      await team.auditAs('Accept Organization ownership as designated active member').save(tx);
      this.fault?.('owner-changed');
      await this.replaceRoles(tx, String(previousOwner.id), ['ADMIN']);
      this.fault?.('owner-demoted');
      transfer.updateTransferStateToAccepted();
      await transfer.auditAs('Complete accepted Organization ownership transfer').save(tx);
      this.fault?.('transfer-accepted');
      await this.audit(tx, principal, teamId, previousOwnerId, 'OWNERSHIP_TRANSFER_ACCEPTED', transferId,
        previousOwnerId, principal.userId);
      return { ...this.view(transfer), previousOwnerId, ownerUserId: principal.userId };
    });
  }

  async cancel(principal: Principal, teamId: string, transferId: string) {
    return this.runtime.context(principal.userId).transaction(async tx => {
      await this.require(tx, principal, teamId, 'iam.owner.transfer');
      const { team, transfer } = await this.load(tx, principal, teamId, transferId);
      this.pending(transfer);
      if (referenceId(team.ownerUser) !== principal.userId || referenceId(transfer.initiatingOwner) !== principal.userId) {
        throw new IamError(403, 'INITIATING_OWNER_REQUIRED');
      }
      transfer.updateTransferStateToCancelled();
      await transfer.auditAs('Cancel pending Organization ownership transfer').save(tx);
      await this.audit(tx, principal, teamId, referenceId(transfer.recipientUser), 'OWNERSHIP_TRANSFER_CANCELLED',
        transferId, 'pending', 'cancelled');
      return this.view(transfer);
    });
  }

  async decline(principal: Principal, teamId: string, transferId: string) {
    return this.runtime.context(principal.userId).transaction(async tx => {
      const { transfer } = await this.load(tx, principal, teamId, transferId);
      this.pending(transfer);
      if (referenceId(transfer.recipientUser) !== principal.userId) throw new IamError(403, 'RECIPIENT_REQUIRED');
      transfer.updateTransferStateToDeclined();
      await transfer.auditAs('Decline Organization ownership offer as recipient').save(tx);
      await this.audit(tx, principal, teamId, referenceId(transfer.initiatingOwner), 'OWNERSHIP_TRANSFER_DECLINED',
        transferId, 'pending', 'declined');
      return this.view(transfer);
    });
  }
}
