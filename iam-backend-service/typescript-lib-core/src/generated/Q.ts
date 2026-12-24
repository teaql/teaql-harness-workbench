import { TeaQLClient } from '../teaql-ts';
import { IamPlatformRequest } from './requests/IamPlatformRequest';
import { AccountStateRequest } from './requests/AccountStateRequest';
import { TeamStateRequest } from './requests/TeamStateRequest';
import { MembershipStateRequest } from './requests/MembershipStateRequest';
import { RoleDefinitionRequest } from './requests/RoleDefinitionRequest';
import { UserAccountRequest } from './requests/UserAccountRequest';
import { TenantTeamRequest } from './requests/TenantTeamRequest';
import { TeamMembershipRequest } from './requests/TeamMembershipRequest';
import { MembershipRoleRequest } from './requests/MembershipRoleRequest';
import { PermissionDefinitionRequest } from './requests/PermissionDefinitionRequest';
import { RolePermissionRequest } from './requests/RolePermissionRequest';
import { AccessChangeRecordRequest } from './requests/AccessChangeRecordRequest';
import { OwnershipTransferStateRequest } from './requests/OwnershipTransferStateRequest';
import { OwnershipTransferRequest } from './requests/OwnershipTransferRequest';
import { LoginSessionRequest } from './requests/LoginSessionRequest';
import { OauthFlowRequest } from './requests/OauthFlowRequest';
import { AuthenticationEventRequest } from './requests/AuthenticationEventRequest';
import { InvitationStateRequest } from './requests/InvitationStateRequest';
import { TeamInvitationRequest } from './requests/TeamInvitationRequest';

export class Q {
    static iamPlatforms(): IamPlatformRequest {
        return new IamPlatformRequest(false);
    }

    static iamPlatformsWithMinimalFields(): IamPlatformRequest {
        return new IamPlatformRequest(true);
    }
    static accountStates(): AccountStateRequest {
        return new AccountStateRequest(false);
    }

    static accountStatesWithMinimalFields(): AccountStateRequest {
        return new AccountStateRequest(true);
    }
    static teamStates(): TeamStateRequest {
        return new TeamStateRequest(false);
    }

    static teamStatesWithMinimalFields(): TeamStateRequest {
        return new TeamStateRequest(true);
    }
    static membershipStates(): MembershipStateRequest {
        return new MembershipStateRequest(false);
    }

    static membershipStatesWithMinimalFields(): MembershipStateRequest {
        return new MembershipStateRequest(true);
    }
    static roleDefinitions(): RoleDefinitionRequest {
        return new RoleDefinitionRequest(false);
    }

    static roleDefinitionsWithMinimalFields(): RoleDefinitionRequest {
        return new RoleDefinitionRequest(true);
    }
    static userAccounts(): UserAccountRequest {
        return new UserAccountRequest(false);
    }

    static userAccountsWithMinimalFields(): UserAccountRequest {
        return new UserAccountRequest(true);
    }
    static tenantTeams(): TenantTeamRequest {
        return new TenantTeamRequest(false);
    }

    static tenantTeamsWithMinimalFields(): TenantTeamRequest {
        return new TenantTeamRequest(true);
    }
    static teamMemberships(): TeamMembershipRequest {
        return new TeamMembershipRequest(false);
    }

    static teamMembershipsWithMinimalFields(): TeamMembershipRequest {
        return new TeamMembershipRequest(true);
    }
    static membershipRoles(): MembershipRoleRequest {
        return new MembershipRoleRequest(false);
    }

    static membershipRolesWithMinimalFields(): MembershipRoleRequest {
        return new MembershipRoleRequest(true);
    }
    static permissionDefinitions(): PermissionDefinitionRequest {
        return new PermissionDefinitionRequest(false);
    }

    static permissionDefinitionsWithMinimalFields(): PermissionDefinitionRequest {
        return new PermissionDefinitionRequest(true);
    }
    static rolePermissions(): RolePermissionRequest {
        return new RolePermissionRequest(false);
    }

    static rolePermissionsWithMinimalFields(): RolePermissionRequest {
        return new RolePermissionRequest(true);
    }
    static accessChangeRecords(): AccessChangeRecordRequest {
        return new AccessChangeRecordRequest(false);
    }

    static accessChangeRecordsWithMinimalFields(): AccessChangeRecordRequest {
        return new AccessChangeRecordRequest(true);
    }
    static ownershipTransferStates(): OwnershipTransferStateRequest {
        return new OwnershipTransferStateRequest(false);
    }

    static ownershipTransferStatesWithMinimalFields(): OwnershipTransferStateRequest {
        return new OwnershipTransferStateRequest(true);
    }
    static ownershipTransfers(): OwnershipTransferRequest {
        return new OwnershipTransferRequest(false);
    }

    static ownershipTransfersWithMinimalFields(): OwnershipTransferRequest {
        return new OwnershipTransferRequest(true);
    }
    static loginSessions(): LoginSessionRequest {
        return new LoginSessionRequest(false);
    }

    static loginSessionsWithMinimalFields(): LoginSessionRequest {
        return new LoginSessionRequest(true);
    }
    static oauthFlows(): OauthFlowRequest {
        return new OauthFlowRequest(false);
    }

    static oauthFlowsWithMinimalFields(): OauthFlowRequest {
        return new OauthFlowRequest(true);
    }
    static authenticationEvents(): AuthenticationEventRequest {
        return new AuthenticationEventRequest(false);
    }

    static authenticationEventsWithMinimalFields(): AuthenticationEventRequest {
        return new AuthenticationEventRequest(true);
    }
    static invitationStates(): InvitationStateRequest {
        return new InvitationStateRequest(false);
    }

    static invitationStatesWithMinimalFields(): InvitationStateRequest {
        return new InvitationStateRequest(true);
    }
    static teamInvitations(): TeamInvitationRequest {
        return new TeamInvitationRequest(false);
    }

    static teamInvitationsWithMinimalFields(): TeamInvitationRequest {
        return new TeamInvitationRequest(true);
    }
}