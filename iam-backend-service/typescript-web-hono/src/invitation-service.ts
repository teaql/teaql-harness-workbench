import { randomBytes } from 'node:crypto';
import { Q } from './generated/Q';
import type { TeamInvitation } from './generated/models/TeamInvitation';
import type { UserContext } from './teaql-ts';
import { IamService, Principal } from './iam-service';
import { IamRuntime } from './iam-runtime';
import { IamError, iamId, memberRoles, MemberRole, referenceId, ROLE_IDS } from './iam-policy';
import { digest } from './session-service';

export interface InvitationMail {
  to: string; token: string; role: MemberRole; inviter: string; organization: string; expiresAt: string;
}
export type DeliverInvitation = (mail: InvitationMail) => Promise<void>;
const lifetime = 7 * 24 * 3600 * 1000;
const pending = '1001';
function address(value: unknown) {
  const email = typeof value === 'string' ? value.trim().toLowerCase() : '';
  if (email.length > 254 || !/^[a-z0-9_%+'-]+(?:\.[a-z0-9_%+'-]+)*@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)+$/.test(email)
      || email.split('@')[0].length > 64) throw new IamError(400, 'INVALID_INVITATION_EMAIL');
  return email;
}
function roleOf(row: TeamInvitation): MemberRole {
  const id = referenceId(row.intendedRole);
  return memberRoles([Object.keys(ROLE_IDS).find(key => ROLE_IDS[key as keyof typeof ROLE_IDS] === id)])[0];
}
function summary(row: TeamInvitation) {
  return { id: String(row.id), email: row.invitedEmail!, role: roleOf(row), expiresAt: row.expiresAt!, state: 'PENDING' };
}
function missing(): never { throw new IamError(404, 'INVITATION_UNAVAILABLE'); }

export class InvitationService extends IamService {
  constructor(runtime: IamRuntime, private readonly deliver?: DeliverInvitation,
    private readonly now: () => number = Date.now, fault?: (stage: string) => void) { super(runtime, fault); }

  async respond(actor: Principal, token: unknown, action: 'review' | 'accept' | 'decline') {
    if (typeof token !== 'string' || !/^[\w-]{43}$/.test(token)) missing();
    return this.runtime.context(actor.userId).transaction(async tx => {
      const user = await this.activeUser(tx, actor.userId);
      const rows = await Q.teamInvitations().withInvitationDigestIs(digest('team-invite', token))
        .filterByInvitationState(pending).limit(2)
        .comment('Resolve single-use invitation').purpose('Review an offer before membership exists').executeForList(tx);
      if (rows.length !== 1 || !(Date.parse(rows[0].expiresAt!) > this.now())) missing();
      const row = rows[0];
      if (!row.invitedEmail || (user.verifiedEmail?.toLowerCase() !== row.invitedEmail &&
          !actor.matchesVerifiedAlias?.(row.invitedEmail))) throw new IamError(403, 'INVITATION_ACCOUNT_MISMATCH');
      const teamId = referenceId(row.tenantTeam);
      const issuer = { userId: referenceId(row.invitedBy) };
      const role = roleOf(row);
      const id = String(row.id);
      if (action === 'decline') {
        row.updateInvitationStateToDeclined();
        await row.auditAs('Recipient declined invitation').save(tx);
        await this.audit(tx, actor, teamId, actor.userId, 'INVITATION_DECLINED', id, 'pending', 'declined');
        return { state: 'DECLINED' };
      }
      if (action === 'review') {
        const { team } = await this.manager(tx, issuer, teamId, role);
        const inviter = await this.activeUser(tx, issuer.userId);
        return { teamId, organization: team.teamName, slug: team.teamSlug, inviter: inviter.githubUsername,
          role, expiresAt: row.expiresAt, state: 'PENDING' };
      }
      // Resolve both tenant and role from the invitation. grantMember rechecks the issuer inside this transaction.
      const member = await this.grantMember(tx, issuer, teamId, actor.userId, [role]);
      row.updateInvitationStateToAccepted(); row.updateAcceptedBy(actor.userId);
      await row.auditAs('Recipient accepted the invitation').save(tx);
      this.fault?.('invitation-accepted');
      await this.audit(tx, actor, teamId, actor.userId, 'INVITATION_ACCEPTED', id, 'pending', 'accepted ' + role);
      return { state: 'ACCEPTED', teamId, membershipId: member.id, role };
    });
  }

  async create(actor: Principal, teamId: string, recipient: unknown, intendedRole: unknown) {
    const email = address(recipient);
    const role = memberRoles([intendedRole])[0];
    return this.send(actor, teamId, async tx => {
      await this.manager(tx, actor, teamId, role);
      await this.checkExisting(tx, teamId, email);
      const previous = await Q.teamInvitations().filterByTenantTeam(teamId)
        .withInvitedEmailIs(email).filterByInvitationState(pending).limit(2)
        .comment('Find pending invitation').purpose('Keep one live invitation per organization and email').executeForList(tx);
      if (previous.length > 1) throw new IamError(409, 'INVITATION_PENDING');
      const old = previous[0];
      if (old) {
        if (Date.parse(old.expiresAt!) > this.now()) throw new IamError(409, 'INVITATION_PENDING');
        old.updateInvitationStateToExpired();
        await old.auditAs('Retire expired invitation before issuing a new one').save(tx);
        await this.audit(tx, actor, teamId, undefined, 'INVITATION_EXPIRED', String(old.id), 'pending', 'expired');
      }
      const row = await Q.teamInvitations().comment('Initialize invitation')
        .purpose('Offer one role without granting membership').newEntity(tx);
      row.updateTenantTeam(teamId); row.updateInvitedEmail(email);
      row.updateIntendedRole(ROLE_IDS[role]); row.updateInvitationStateToPending();
      return row;
    }, 'INVITATION_CREATED');
  }

  async resend(actor: Principal, teamId: string, id: string) {
    return this.send(actor, teamId, async tx => {
      const row = await this.managed(tx, actor, teamId, id);
      await this.checkExisting(tx, teamId, row.invitedEmail!);
      return row;
    }, 'INVITATION_RESENT');
  }

  private async send(actor: Principal, teamId: string, prepare: (tx: UserContext) => Promise<TeamInvitation>,
    action: 'INVITATION_CREATED' | 'INVITATION_RESENT') {
    const token = randomBytes(32).toString('base64url');
    const prepared = await this.runtime.context(actor.userId).transaction(async tx => {
      const row = await prepare(tx);
      if (!this.deliver) throw new IamError(503, 'INVITATION_MAIL_NOT_CONFIGURED');
      const { team } = await this.manager(tx, actor, teamId, roleOf(row));
      const sender = await this.activeUser(tx, actor.userId);
      row.updateInvitedBy(actor.userId);
      row.updateInvitationDigest(digest('team-invite', token));
      row.updateExpiresAt(new Date(this.now() + lifetime).toISOString());
      await row.auditAs('Issue single-use invitation for the selected organization').save(tx);
      const info = summary(row);
      await this.audit(tx, actor, teamId, undefined, action, info.id,
        action === 'INVITATION_CREATED' ? 'absent' : 'pending', 'pending ' + info.role);
      return { info, mail: { to: info.email, token, expiresAt: info.expiresAt, role: info.role,
        inviter: sender.githubUsername!, organization: team.teamName! } };
    });
    // Never hold a SQLite transaction during SMTP. A failed handoff is recoverable by resending.
    try { await this.deliver!(prepared.mail); }
    catch { throw new IamError(502, 'INVITATION_DELIVERY_FAILED'); }
    return prepared.info;
  }

  async revoke(actor: Principal, teamId: string, id: string) {
    return this.runtime.context(actor.userId).transaction(async tx => {
      const row = await this.managed(tx, actor, teamId, id);
      row.updateInvitationStateToRevoked();
      await row.auditAs('Withdraw pending invitation').save(tx);
      await this.audit(tx, actor, teamId, undefined, 'INVITATION_REVOKED', id, 'pending', 'revoked');
      return { state: 'REVOKED' };
    });
  }

  private async manager(tx: UserContext, actor: Principal, teamId: string, role?: MemberRole) {
    const access = await this.require(tx, actor, teamId, 'iam.members.manage');
    await this.require(tx, actor, teamId, 'iam.roles.assign');
    if (!access.roles.includes('OWNER') && (role && role !== 'DEVELOPER' || !access.roles.includes('ADMIN'))) {
      throw new IamError(403, 'PROTECTED_ROLE');
    }
    return access;
  }

  private async checkExisting(tx: UserContext, teamId: string, email: string) {
    // An unknown address and an existing nonmember produce the same response.
    const accounts = await Q.userAccounts().withVerifiedEmailIs(email).limit(2)
      .comment('Match verified recipient').purpose('Avoid inviting an existing member').executeForList(tx);
    if (!accounts.length) return;
    const members = await Q.teamMemberships().filterByTenantTeam(teamId)
      .filterByUserAccountIn(...accounts.map(user => String(user.id))).limit(2)
      .comment('Check invited accounts in this organization').purpose('Preserve active and suspended memberships').executeForList(tx);
    for (const member of members) {
      const state = referenceId(member.membershipState);
      if (state === '1001') throw new IamError(409, 'MEMBER_EXISTS');
      if (state !== '1003') throw new IamError(409, 'MEMBER_SUSPENDED');
    }
  }

  private async managed(tx: UserContext, actor: Principal, teamId: string, id: string) {
    await this.manager(tx, actor, teamId);
    const row = await Q.teamInvitations().filterByTenantTeam(teamId).withIdIs(iamId(id))
      .filterByInvitationState(pending).limit(1)
      .comment('Load pending invitation in this organization')
      .purpose('Scope invitation management to the selected organization').executeForOne(tx);
    if (!row || String(row.id) !== id || referenceId(row.tenantTeam) !== teamId || !(Date.parse(row.expiresAt!) > this.now())) missing();
    await this.manager(tx, actor, teamId, roleOf(row));
    return row;
  }

  async list(actor: Principal, teamId: string, cursor?: string) {
    return this.runtime.context(actor.userId).transaction(async tx => {
      const { roles } = await this.manager(tx, actor, teamId);
      let q = Q.teamInvitations().filterByTenantTeam(teamId).filterByInvitationState(pending)
        .withExpiresAtGreaterThan(new Date(this.now()).toISOString()).orderByIdDescending().limit(26);
      if (!roles.includes('OWNER')) q = q.filterByIntendedRole(ROLE_IDS.DEVELOPER);
      if (cursor !== undefined) q = q.withIdLessThan(iamId(cursor));
      const rows = await q.comment('List outstanding invitations').purpose('Manage pending grants separately from active members').executeForList(tx);
      return { items: rows.slice(0, 25).map(summary), nextCursor: rows.length > 25 ? String(rows[24].id) : null };
    });
  }
}
