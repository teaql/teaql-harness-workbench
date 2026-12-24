import { randomUUID } from 'node:crypto';
import { Q } from './generated/Q';
import { UserContext } from './teaql-ts';
import { IamRuntime } from './iam-runtime';
import { IamError, iamId, memberRoles, MemberRole, referenceId, Role, ROLE_IDS } from './iam-policy';

export interface Principal { readonly userId: string; readonly matchesVerifiedAlias?: (email: string) => boolean }
export interface TeamInput { name: string; slug: string }
export class IamService {
  constructor(readonly runtime: IamRuntime, protected readonly fault?: (stage: string) => void) {}

  /** Trusted identity-adapter entry, deliberately not exposed by HTTP. */
  async provisionUser(subject: string, username: string, email: string): Promise<string> {
    if (!/^github-user-[0-9]+$/.test(subject) || !username || !email.includes('@')) {
      throw new IamError(400, 'INVALID_IDENTITY');
    }
    email = email.trim().toLowerCase();
    return this.runtime.context().transaction(async tx => {
      const old = await Q.userAccounts().withGithubSubjectIs(subject).limit(2)
        .comment('Locate stable GitHub subject').purpose('Idempotent trusted identity provisioning').executeForOne(tx);
      if (old) {
        if (referenceId(old.accountState) !== '1001') throw new IamError(403, 'INACTIVE_ACCOUNT');
        if (old.githubUsername !== username || old.verifiedEmail !== email) {
          old.updateGithubUsername(username); old.updateVerifiedEmail(email);
          await old.auditAs('Refresh GitHub-verified identity at login').save(tx);
        }
        return String(old.id);
      }
      const user = await Q.userAccounts().comment('Initialize verified user')
        .purpose('Provision identity from trusted adapter').newEntity(tx);
      user.updateIamPlatform('1'); user.updateGithubSubject(subject); user.updateGithubUsername(username);
      user.updateVerifiedEmail(email); user.updateAccountStateToActive();
      await user.auditAs('Provision verified GitHub identity').save(tx);
      return String(user.id);
    });
  }

  protected async activeUser(context: UserContext, userId: string) {
    const user = await Q.userAccounts().withIdIs(iamId(userId)).limit(1)
      .comment('Load authenticated account').purpose('Validate current account state').executeForOne(context);
    if (!user || String(user.id) !== userId || referenceId(user.accountState) !== '1001') throw new IamError(403, 'INACTIVE_ACCOUNT');
    return user;
  }

  protected async access(context: UserContext, principal: Principal, teamId: string) {
    await this.activeUser(context, principal.userId);
    const team = await Q.tenantTeams().withIdIs(iamId(teamId)).limit(1)
      .comment('Load requested team').purpose('Resolve current authorization boundary').executeForOne(context);
    if (!team || String(team.id) !== teamId || referenceId(team.teamState) !== '1001') throw new IamError(403, 'NO_TEAM_ACCESS');
    const memberships = await Q.teamMemberships().filterByTenantTeam(teamId)
      .filterByUserAccount(principal.userId).limit(2)
      .comment('Resolve membership in requested team').purpose('Prevent cross-team authorization').executeForList(context);
    if (memberships.length !== 1 || referenceId(memberships[0].membershipState) !== '1001') {
      throw new IamError(403, 'NO_TEAM_ACCESS');
    }
    const membership = memberships[0];
    const assignments = await this.assignments(context, String(membership.id));
    const roles = assignments.map(row => Object.entries(ROLE_IDS).find(([, id]) =>
      id === referenceId(row.roleDefinition))?.[0]).filter((role): role is Role => !!role && role !== 'OWNER');
    if (referenceId(team.ownerUser) === principal.userId) roles.push('OWNER');
    return { team, membership, roles };
  }

  protected async assignments(context: UserContext, membershipId: string) {
    const rows = await Q.membershipRoles().filterByTeamMembership(membershipId).limit(5)
      .comment('Load current member roles').purpose('Resolve current explicit authorization').executeForList(context);
    if (rows.length > 3) throw new IamError(403, 'INVALID_ROLE_ASSIGNMENTS');
    return rows;
  }

  protected async require(context: UserContext, principal: Principal, teamId: string, permissionCode: string) {
    const access = await this.access(context, principal, teamId);
    const permission = await Q.permissionDefinitions().withPermissionCodeIs(permissionCode).limit(1)
      .comment('Resolve registered permission').purpose('Deny unknown permissions by default').executeForOne(context);
    if (!permission || access.roles.length === 0) throw new IamError(403, 'PERMISSION_DENIED');
    const grants = await Q.rolePermissions().filterByRoleDefinitionIn(...access.roles.map(role => ROLE_IDS[role]))
      .limit(256).comment('Resolve persisted role grants').purpose('Check module permission without billing coupling')
      .executeForList(context);
    if (grants.length >= 256 || !grants.some(row => referenceId(row.permissionDefinition) === String(permission.id))) {
      throw new IamError(403, 'PERMISSION_DENIED');
    }
    return { ...access, grants };
  }

  async checkPermission(principal: Principal, teamId: string, permission: string): Promise<boolean> {
    try {
      await this.runtime.context(principal.userId).transaction(tx => this.require(tx, principal, teamId, permission));
      return true;
    } catch (error) {
      if (error instanceof IamError && error.status === 403) return false;
      throw error;
    }
  }

  async getTeam(principal: Principal, teamId: string) {
    return this.runtime.context(principal.userId).transaction(async tx => {
      const { team, roles, grants } = await this.require(tx, principal, teamId, 'iam.team.read');
      const permissions = this.runtime.permissionCodes(grants.map(row => referenceId(row.permissionDefinition)));
      return { id: String(team.id), name: team.teamName, slug: team.teamSlug, ownerUserId: referenceId(team.ownerUser),
        viewerUserId: principal.userId, roles, permissions };
    });
  }

  protected async audit(context: UserContext, principal: Principal, teamId: string,
    subject: string | undefined, action: string, resourceId: string, previous: string, next: string) {
    const event = await Q.accessChangeRecords().comment('Initialize access change record')
      .purpose('Record authorized business mutation in its transaction').newEntity(context);
    event.updateTenantTeam(teamId); event.updateActionOperator(principal.userId);
    if (subject) event.updateSubjectUser(subject);
    event.updateActionCode(action); event.updateResourceKind(action.startsWith('INVITATION_') ? 'team_invitation'
      : action.startsWith('OWNERSHIP_TRANSFER_') ? 'ownership_transfer' : action === 'TEAM_CREATED' ? 'tenant_team' : 'team_membership');
    event.updateResourceReference(resourceId); event.updatePreviousSummary(previous); event.updateNextSummary(next);
    event.updateReasonText(action); event.updateRequestReference(randomUUID());
    await event.auditAs('Record authorized IAM operation').save(context);
  }

  async createTeam(principal: Principal, input: TeamInput) {
    if (typeof input.name !== 'string' || !input.name.trim() || input.name.length > 80 ||
      typeof input.slug !== 'string' || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(input.slug) || input.slug.length > 80) {
      throw new IamError(400, 'INVALID_TEAM');
    }
    return this.runtime.context(principal.userId).transaction(async tx => {
      await this.activeUser(tx, principal.userId);
      const duplicate = await Q.tenantTeams().withTeamSlugIs(input.slug).limit(1)
        .comment('Check requested team slug').purpose('Prevent duplicate team creation').executeForOne(tx);
      if (duplicate) throw new IamError(409, 'TEAM_SLUG_EXISTS');
      const team = await Q.tenantTeams().comment('Initialize team').purpose('Create authenticated user team').newEntity(tx);
      team.updateIamPlatform('1'); team.updateTeamName(input.name.trim()); team.updateTeamSlug(input.slug);
      team.updateOwnerUser(principal.userId); team.updateTeamStateToActive();
      await team.auditAs('Create team owned by authenticated user').save(tx);
      this.fault?.('team-saved');
      const membership = await Q.teamMemberships().comment('Initialize owner membership')
        .purpose('Keep owner an active team member').newEntity(tx);
      membership.updateTenantTeam(team.id!); membership.updateUserAccount(principal.userId);
      membership.updateMembershipStateToActive();
      await membership.auditAs('Create team owner membership').save(tx);
      await this.audit(tx, principal, String(team.id), principal.userId, 'TEAM_CREATED', String(team.id), 'absent', 'active');
      return { id: String(team.id), name: team.teamName, slug: team.teamSlug, ownerUserId: referenceId(team.ownerUser) };
    });
  }

  private protectTarget(actorRoles: Role[], targetIsOwner: boolean, existingRoles: string[], requested: MemberRole[]) {
    if (targetIsOwner) throw new IamError(403, 'OWNER_MEMBERSHIP_PROTECTED');
    if (!actorRoles.includes('OWNER') &&
      (existingRoles.some(role => role !== ROLE_IDS.DEVELOPER) || requested.some(role => role !== 'DEVELOPER'))) {
      throw new IamError(403, 'PROTECTED_ROLE');
    }
  }

  protected async replaceRoles(context: UserContext, membershipId: string, requested: MemberRole[]) {
    const old = await this.assignments(context, membershipId);
    for (const assignment of old) {
      if (!requested.some(role => ROLE_IDS[role] === referenceId(assignment.roleDefinition))) {
        await assignment.markForDeletion().auditAs('Revoke team membership role').save(context);
      }
    }
    for (const role of requested) {
      if (old.some(row => referenceId(row.roleDefinition) === ROLE_IDS[role])) continue;
      const assignment = await Q.membershipRoles().comment('Initialize member role')
        .purpose('Apply authorized explicit team grant').newEntity(context);
      assignment.updateTeamMembership(membershipId); assignment.updateRoleDefinition(ROLE_IDS[role]);
      await assignment.auditAs('Grant approved team member role').save(context);
      this.fault?.('role-saved');
    }
  }

  /** Trusted provisioning and fixtures only. Browser grants require an accepted invitation. */
  async addMember(principal: Principal, teamId: string, userId: string, roleInput: unknown) {
    const roles = memberRoles(roleInput);
    return this.runtime.context(principal.userId).transaction(tx => this.grantMember(tx, principal, teamId, userId, roles));
  }

  protected async grantMember(tx: UserContext, principal: Principal, teamId: string, userId: string, roles: MemberRole[]) {
      const access = await this.require(tx, principal, teamId, 'iam.members.manage');
      await this.require(tx, principal, teamId, 'iam.roles.assign');
      await this.activeUser(tx, userId);
      const members = await Q.teamMemberships().filterByTenantTeam(teamId).filterByUserAccount(userId).limit(2)
        .comment('Check target membership').purpose('Create or reactivate one logical membership').executeForList(tx);
      if (members.length > 1) throw new IamError(409, 'DUPLICATE_MEMBERSHIP');
      let member = members[0];
      const old = member ? await this.assignments(tx, String(member.id)) : [];
      this.protectTarget(access.roles, referenceId(access.team.ownerUser) === userId,
        old.map(row => referenceId(row.roleDefinition)), roles);
      if (member && referenceId(member.membershipState) === '1001') throw new IamError(409, 'MEMBER_EXISTS');
      if (member && referenceId(member.membershipState) !== '1003') throw new IamError(409, 'MEMBER_SUSPENDED');
      if (member) {
        await this.cancelPendingTransferForMember(tx, principal, String(access.team.id), String(member.id), userId);
      } else {
        member = await Q.teamMemberships().comment('Initialize team membership')
          .purpose('Add user under authorized team scope').newEntity(tx);
        member.updateTenantTeam(teamId); member.updateUserAccount(userId);
      }
      member.updateMembershipStateToActive();
      await member.auditAs('Add or reactivate authorized team member').save(tx);
      this.fault?.('member-saved');
      await this.replaceRoles(tx, String(member.id), roles);
      await this.audit(tx, principal, teamId, userId, 'MEMBER_ADDED', String(member.id), 'absent-or-removed', roles.join(',') || 'no-roles');
      return { id: String(member.id), userId, roles };
  }

  async setMemberRoles(principal: Principal, teamId: string, membershipId: string, roleInput: unknown) {
    const roles = memberRoles(roleInput);
    return this.runtime.context(principal.userId).transaction(async tx => {
      const access = await this.require(tx, principal, teamId, 'iam.roles.assign');
      const member = await Q.teamMemberships().withIdIs(iamId(membershipId)).filterByTenantTeam(teamId).limit(1)
        .comment('Load target member within team').purpose('Reject cross-team member mutation').executeForOne(tx);
      if (!member || String(member.id) !== membershipId || referenceId(member.membershipState) !== '1001') {
        throw new IamError(404, 'MEMBER_NOT_FOUND');
      }
      const resolvedMembershipId = String(member.id);
      const old = await this.assignments(tx, resolvedMembershipId);
      this.protectTarget(access.roles, referenceId(access.team.ownerUser) === referenceId(member.userAccount),
        old.map(row => referenceId(row.roleDefinition)), roles);
      await this.replaceRoles(tx, resolvedMembershipId, roles);
      await this.audit(tx, principal, teamId, referenceId(member.userAccount), 'MEMBER_ROLES_CHANGED', resolvedMembershipId,
        old.map(row => referenceId(row.roleDefinition)).join(',') || 'no-roles', roles.join(',') || 'no-roles');
      return { id: resolvedMembershipId, roles };
    });
  }

  async removeMember(principal: Principal, teamId: string, membershipId: string): Promise<void> {
    await this.runtime.context(principal.userId).transaction(async tx => {
      const access = await this.require(tx, principal, teamId, 'iam.members.manage');
      const member = await Q.teamMemberships().withIdIs(iamId(membershipId)).filterByTenantTeam(teamId).limit(1)
        .comment('Load membership to remove').purpose('Revoke access within authorized team').executeForOne(tx);
      if (!member || String(member.id) !== membershipId) throw new IamError(404, 'MEMBER_NOT_FOUND');
      const resolvedMembershipId = String(member.id);
      const resolvedTeamId = String(access.team.id);
      const userId = referenceId(member.userAccount);
      const old = await this.assignments(tx, resolvedMembershipId);
      this.protectTarget(access.roles, referenceId(access.team.ownerUser) === userId,
        old.map(row => referenceId(row.roleDefinition)), []);
      const alreadyRemoved = referenceId(member.membershipState) === '1003';
      if (!alreadyRemoved) {
        member.updateMembershipStateToRemoved();
        await member.auditAs('Remove authorized team membership').save(tx);
      }
      if (old.length) await this.replaceRoles(tx, resolvedMembershipId, []);
      await this.cancelPendingTransferForMember(tx, principal, resolvedTeamId, resolvedMembershipId, userId);
      if (!alreadyRemoved) {
        await this.audit(tx, principal, resolvedTeamId, userId, 'MEMBER_REMOVED', resolvedMembershipId, 'active', 'removed');
      }
    });
  }

  private async cancelPendingTransferForMember(tx: UserContext, principal: Principal, teamId: string,
    membershipId: string, userId: string): Promise<void> {
    const transfers = await Q.ownershipTransfers().filterByTenantTeam(teamId).filterByTransferState('1001').limit(2)
      .comment('Find pending transfers during membership change')
      .purpose('Prevent a transfer offer surviving a membership interruption').executeForList(tx);
    if (transfers.length > 1) throw new IamError(409, 'MULTIPLE_PENDING_TRANSFERS');
    for (const transfer of transfers) {
      if (referenceId(transfer.recipientMembership) !== membershipId) continue;
      transfer.updateTransferStateToCancelled();
      await transfer.auditAs('Cancel ownership offer because the recipient membership was interrupted').save(tx);
      await this.audit(tx, principal, teamId, userId, 'OWNERSHIP_TRANSFER_CANCELLED',
        String(transfer.id), 'pending', 'recipient-removed');
    }
  }
}
