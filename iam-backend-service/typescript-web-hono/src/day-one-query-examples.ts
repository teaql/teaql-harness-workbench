/** Executable article examples; internal service API, not generic browser CRUD. */
import { Q } from './generated/Q';
import { E } from './generated/E';
import { IamService, Principal } from './iam-service';
import { IamError } from './iam-policy';
export class DayOneQueries extends IamService {
  // article:organizations:start
  async organizations(principal: Principal) {
    return this.runtime.context(principal.userId).transaction(async tx => {
      await this.activeUser(tx, principal.userId);
      const memberships = await Q.teamMemberships()
        .filterByUserAccount(principal.userId)
        .filterByMembershipState('1001')
        .selectTenantTeamWith(Q.tenantTeams())
        .orderByIdAscending().limit(25)
        .comment('Read the signed-in account organization memberships')
        .purpose('Render the organization switcher').executeForList(tx);
      return memberships.flatMap(membership => {
        const team = E.teamMembership(membership).tenantTeam().eval();
        if (!team || E.tenantTeam(team).teamStateId().eval() !== '1001') return [];
        return [{ id: E.tenantTeam(team).id().eval(),
          name: E.tenantTeam(team).teamName().eval(),
          ownerUserId: E.tenantTeam(team).ownerUserId().eval() }];
      });
    });
  }
  // article:organizations:end

  // article:members:start
  async members(principal: Principal, teamId: string) {
    return this.runtime.context(principal.userId).transaction(async tx => {
      const access = await this.require(tx, principal, teamId, 'iam.members.read');
      const members = await Q.teamMemberships()
        .filterByTenantTeam(teamId).filterByMembershipState('1001')
        .selectUserAccountWith(Q.userAccountsWithMinimalFields().selectGithubUsername())
        .selectMembershipRoleListWith(Q.membershipRoles().orderByIdAscending().limit(4))
        .orderByIdAscending().limit(25)
        .comment('Read members in the authorized organization')
        .purpose('Review membership without disclosing email addresses').executeForList(tx);
      return members.map(member => {
        const account = E.teamMembership(member).userAccount().eval();
        const explicitRoleCount = E.teamMembership(member).membershipRoleList().size().eval();
        if (typeof explicitRoleCount !== 'number' || explicitRoleCount > 3) throw new IamError(403, 'INVALID_ROLE_ASSIGNMENTS');
        return { id: E.teamMembership(member).id().eval(), userId: E.teamMembership(member).userAccountId().eval(),
          username: account ? E.userAccount(account).githubUsername().eval() : undefined,
          explicitRoleCount, isOwner: E.teamMembership(member).userAccountId().eval() ===
            E.tenantTeam(access.team).ownerUserId().eval() };
      });
    });
  }
  // article:members:end

  // article:scoped-id:start
  async memberById(principal: Principal, teamId: string, memberId: string) {
    return this.runtime.context(principal.userId).transaction(async tx => {
      await this.require(tx, principal, teamId, 'iam.members.read');
      const member = await Q.teamMemberships().withIdIs(memberId)
        .filterByTenantTeam(teamId).filterByMembershipState('1001').limit(1)
        .comment('Load one member inside the authorized organization')
        .purpose('Prevent a direct member ID escaping organization scope').executeForOne(tx);
      if (!member) throw new IamError(404, 'MEMBER_NOT_FOUND');
      return { id: E.teamMembership(member).id().eval(),
        userId: E.teamMembership(member).userAccountId().eval() };
    });
  }
  // article:scoped-id:end
}
