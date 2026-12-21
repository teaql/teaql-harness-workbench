import { IamService, Principal } from './iam-service';
import { IamError, referenceId, ROLE_IDS } from './iam-policy';
import { Q } from './generated/Q';
function cursorValue(cursor?: string): string | undefined {
  if (cursor !== undefined && !/^[0-9]{1,30}$/.test(cursor)) throw new IamError(400, 'INVALID_CURSOR');
  return cursor;
}
function assignedRoles(assignments: readonly { roleDefinition?: unknown }[], owner: boolean) {
  if (assignments.length > 3) throw new IamError(403, 'INVALID_ROLE_ASSIGNMENTS');
  const roles = assignments.map(item => Object.entries(ROLE_IDS).find(([, id]) =>
    id === referenceId(item.roleDefinition))?.[0]).filter(role => role && role !== 'OWNER');
  if (owner) roles.push('OWNER');
  return roles;
}

/** Bounded, membership-scoped read models for the shared browser frontend. */
export class OrganizationDirectory extends IamService {
  async listTeams(principal: Principal, cursor?: string) {
    cursorValue(cursor);
    return this.runtime.context(principal.userId).transaction(async tx => {
      await this.activeUser(tx, principal.userId);
      let query = Q.teamMemberships().filterByUserAccount(principal.userId).filterByMembershipState('1001')
        .selectTenantTeamWith(Q.tenantTeams())
        .selectMembershipRoleListWith(Q.membershipRoles().orderByIdAscending().limit(4))
        .orderByIdAscending().limit(26);
      if (cursor) query = query.withIdGreaterThan(cursor);
      const rows = await query.comment('List current account organization memberships')
        .purpose('Expose only organizations with active membership').executeForList(tx);
      const page = rows.slice(0, 25);
      return { items: page.filter(row => typeof row.tenantTeam === 'object' && row.tenantTeam && referenceId(row.tenantTeam.teamState) === '1001').map(row => {
        const team = row.tenantTeam;
        if (!team || typeof team !== 'object') throw new IamError(403, 'NO_TEAM_ACCESS');
        const ownerUserId = referenceId(team.ownerUser);
        return { id: String(team.id), name: team.teamName, slug: team.teamSlug, ownerUserId,
          roles: assignedRoles(row.membershipRoleList(), ownerUserId === principal.userId) };
      }), nextCursor: rows.length > 25 ? String(page.at(-1)!.id) : null };
    });
  }
  async listMembers(principal: Principal, teamId: string, cursor?: string) {
    cursorValue(cursor);
    return this.runtime.context(principal.userId).transaction(async tx => {
      const { team } = await this.require(tx, principal, teamId, 'iam.members.read');
      let query = Q.teamMemberships().filterByTenantTeam(teamId).filterByMembershipState('1001')
        .selectUserAccountWith(Q.userAccountsWithMinimalFields().selectGithubUsername())
        .selectMembershipRoleListWith(Q.membershipRoles().orderByIdAscending().limit(4))
        .orderByIdAscending().limit(26);
      if (cursor) query = query.withIdGreaterThan(cursor);
      const rows = await query.comment('List authorized organization members')
        .purpose('Manage membership without exposing account email addresses').executeForList(tx);
      const page = rows.slice(0, 25);
      return { items: page.map(row => {
        const userId = referenceId(row.userAccount);
        const roles = assignedRoles(row.membershipRoleList(), referenceId(team.ownerUser) === userId);
        return { id: String(row.id), userId, username: typeof row.userAccount === 'object' ? row.userAccount?.githubUsername : undefined, roles };
      }), nextCursor: rows.length > 25 ? String(page.at(-1)!.id) : null };
    });
  }
}
