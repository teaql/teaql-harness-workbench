import type { Decimal, Long, LocalTime, EntityVersion } from 'teaql-ts';
import { IamPlatform } from './models/IamPlatform';
import { AccountState } from './models/AccountState';
import { TeamState } from './models/TeamState';
import { MembershipState } from './models/MembershipState';
import { RoleDefinition } from './models/RoleDefinition';
import { UserAccount } from './models/UserAccount';
import { TenantTeam } from './models/TenantTeam';
import { TeamMembership } from './models/TeamMembership';
import { MembershipRole } from './models/MembershipRole';
import { PermissionDefinition } from './models/PermissionDefinition';
import { RolePermission } from './models/RolePermission';
import { AccessChangeRecord } from './models/AccessChangeRecord';
import { OwnershipTransferState } from './models/OwnershipTransferState';
import { OwnershipTransfer } from './models/OwnershipTransfer';
import { LoginSession } from './models/LoginSession';
import { OauthFlow } from './models/OauthFlow';
import { AuthenticationEvent } from './models/AuthenticationEvent';
import { InvitationState } from './models/InvitationState';
import { TeamInvitation } from './models/TeamInvitation';
import { CheckException, integer32Error, ExpressionPath, TeaQLNotLoadedError } from '../teaql-ts';
export { TeaQLNotLoadedError } from '../teaql-ts';

export class ValueExpression<T> {
    constructor(
        private readonly value: T | null | undefined,
        private readonly present = true,
        private readonly notLoaded?: TeaQLNotLoadedError,
        private readonly invalidValue?: CheckException,
    ) {}

    static missing<T>(): ValueExpression<T> {
        return new ValueExpression<T>(undefined, false);
    }

    static notLoaded<T>(error: TeaQLNotLoadedError): ValueExpression<T> {
        return new ValueExpression<T>(undefined, false, error);
    }

    static invalid<T>(error: CheckException): ValueExpression<T> {
        return new ValueExpression<T>(undefined, false, undefined, error);
    }

    eval(): T | null | undefined {
        if (this.notLoaded) throw this.notLoaded.terminal('eval()');
        if (this.invalidValue) throw this.invalidValue;
        return this.present ? this.value : undefined;
    }

    isPresent(): boolean {
        if (this.notLoaded) throw this.notLoaded.terminal('isPresent()');
        if (this.invalidValue) throw this.invalidValue;
        return this.present;
    }

    orElse(fallback: T): T {
        if (this.notLoaded) throw this.notLoaded.terminal('orElse(<fallback>)');
        if (this.invalidValue) throw this.invalidValue;
        const value = this.value;
        return this.present && value != null ? value : fallback;
    }
}

export class IamPlatformExpression {
    constructor(
        private readonly value: IamPlatform | null | undefined,
        private readonly root = 'IamPlatform(null)',
        private readonly path = ExpressionPath.root('E.iamPlatform(<root>)', 'camelCase'),
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    eval(): IamPlatform | null | undefined {
        if (this.notLoaded) throw this.notLoaded.terminal('eval()');
        return this.value;
    }

    id(): ValueExpression<string> {
        const path = this.path.member('id', 'id');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('id')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'id'),
            );
        }
        return new ValueExpression<string>(this.value.id);
    }

    platformName(): ValueExpression<string> {
        const path = this.path.member('platform_name', 'platformName');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('platformName')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'platform_name'),
            );
        }
        return new ValueExpression<string>(this.value.platformName);
    }

    createTime(): ValueExpression<string> {
        const path = this.path.member('create_time', 'createTime');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('createTime')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'create_time'),
            );
        }
        return new ValueExpression<string>(this.value.createTime);
    }

    updateTime(): ValueExpression<string> {
        const path = this.path.member('update_time', 'updateTime');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('updateTime')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'update_time'),
            );
        }
        return new ValueExpression<string>(this.value.updateTime);
    }

    version(): ValueExpression<EntityVersion> {
        const path = this.path.member('version', 'version');
        if (this.notLoaded) return ValueExpression.notLoaded<EntityVersion>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<EntityVersion>();
        if (!this.value.isLoaded('version')) {
            return ValueExpression.notLoaded<EntityVersion>(
                new TeaQLNotLoadedError(path.markMissing(), 'version'),
            );
        }
        return new ValueExpression<EntityVersion>(this.value.version);
    }



    accountStateList(): AccountStateListExpression {
        const path = this.path.member('account_state_list', 'accountStateList');
        if (this.notLoaded) {
            return new AccountStateListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return AccountStateListExpression.missing(this.root, path);
        if (!this.value.isLoaded('accountStateList')) {
            return new AccountStateListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'account_state_list'));
        }
        return new AccountStateListExpression(
            this.value.accountStateList(), this.root, path,
        );
    }

    teamStateList(): TeamStateListExpression {
        const path = this.path.member('team_state_list', 'teamStateList');
        if (this.notLoaded) {
            return new TeamStateListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return TeamStateListExpression.missing(this.root, path);
        if (!this.value.isLoaded('teamStateList')) {
            return new TeamStateListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'team_state_list'));
        }
        return new TeamStateListExpression(
            this.value.teamStateList(), this.root, path,
        );
    }

    membershipStateList(): MembershipStateListExpression {
        const path = this.path.member('membership_state_list', 'membershipStateList');
        if (this.notLoaded) {
            return new MembershipStateListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return MembershipStateListExpression.missing(this.root, path);
        if (!this.value.isLoaded('membershipStateList')) {
            return new MembershipStateListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'membership_state_list'));
        }
        return new MembershipStateListExpression(
            this.value.membershipStateList(), this.root, path,
        );
    }

    roleDefinitionList(): RoleDefinitionListExpression {
        const path = this.path.member('role_definition_list', 'roleDefinitionList');
        if (this.notLoaded) {
            return new RoleDefinitionListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return RoleDefinitionListExpression.missing(this.root, path);
        if (!this.value.isLoaded('roleDefinitionList')) {
            return new RoleDefinitionListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'role_definition_list'));
        }
        return new RoleDefinitionListExpression(
            this.value.roleDefinitionList(), this.root, path,
        );
    }

    userAccountList(): UserAccountListExpression {
        const path = this.path.member('user_account_list', 'userAccountList');
        if (this.notLoaded) {
            return new UserAccountListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return UserAccountListExpression.missing(this.root, path);
        if (!this.value.isLoaded('userAccountList')) {
            return new UserAccountListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'user_account_list'));
        }
        return new UserAccountListExpression(
            this.value.userAccountList(), this.root, path,
        );
    }

    tenantTeamList(): TenantTeamListExpression {
        const path = this.path.member('tenant_team_list', 'tenantTeamList');
        if (this.notLoaded) {
            return new TenantTeamListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return TenantTeamListExpression.missing(this.root, path);
        if (!this.value.isLoaded('tenantTeamList')) {
            return new TenantTeamListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'tenant_team_list'));
        }
        return new TenantTeamListExpression(
            this.value.tenantTeamList(), this.root, path,
        );
    }

    permissionDefinitionList(): PermissionDefinitionListExpression {
        const path = this.path.member('permission_definition_list', 'permissionDefinitionList');
        if (this.notLoaded) {
            return new PermissionDefinitionListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return PermissionDefinitionListExpression.missing(this.root, path);
        if (!this.value.isLoaded('permissionDefinitionList')) {
            return new PermissionDefinitionListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'permission_definition_list'));
        }
        return new PermissionDefinitionListExpression(
            this.value.permissionDefinitionList(), this.root, path,
        );
    }

    ownershipTransferStateList(): OwnershipTransferStateListExpression {
        const path = this.path.member('ownership_transfer_state_list', 'ownershipTransferStateList');
        if (this.notLoaded) {
            return new OwnershipTransferStateListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return OwnershipTransferStateListExpression.missing(this.root, path);
        if (!this.value.isLoaded('ownershipTransferStateList')) {
            return new OwnershipTransferStateListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'ownership_transfer_state_list'));
        }
        return new OwnershipTransferStateListExpression(
            this.value.ownershipTransferStateList(), this.root, path,
        );
    }

    oauthFlowList(): OauthFlowListExpression {
        const path = this.path.member('oauth_flow_list', 'oauthFlowList');
        if (this.notLoaded) {
            return new OauthFlowListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return OauthFlowListExpression.missing(this.root, path);
        if (!this.value.isLoaded('oauthFlowList')) {
            return new OauthFlowListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'oauth_flow_list'));
        }
        return new OauthFlowListExpression(
            this.value.oauthFlowList(), this.root, path,
        );
    }

    authenticationEventList(): AuthenticationEventListExpression {
        const path = this.path.member('authentication_event_list', 'authenticationEventList');
        if (this.notLoaded) {
            return new AuthenticationEventListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return AuthenticationEventListExpression.missing(this.root, path);
        if (!this.value.isLoaded('authenticationEventList')) {
            return new AuthenticationEventListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'authentication_event_list'));
        }
        return new AuthenticationEventListExpression(
            this.value.authenticationEventList(), this.root, path,
        );
    }

    invitationStateList(): InvitationStateListExpression {
        const path = this.path.member('invitation_state_list', 'invitationStateList');
        if (this.notLoaded) {
            return new InvitationStateListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return InvitationStateListExpression.missing(this.root, path);
        if (!this.value.isLoaded('invitationStateList')) {
            return new InvitationStateListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'invitation_state_list'));
        }
        return new InvitationStateListExpression(
            this.value.invitationStateList(), this.root, path,
        );
    }
}

export class AccountStateExpression {
    constructor(
        private readonly value: AccountState | null | undefined,
        private readonly root = 'AccountState(null)',
        private readonly path = ExpressionPath.root('E.accountState(<root>)', 'camelCase'),
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    eval(): AccountState | null | undefined {
        if (this.notLoaded) throw this.notLoaded.terminal('eval()');
        return this.value;
    }

    id(): ValueExpression<string> {
        const path = this.path.member('id', 'id');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('id')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'id'),
            );
        }
        return new ValueExpression<string>(this.value.id);
    }

    name(): ValueExpression<string> {
        const path = this.path.member('name', 'name');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('name')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'name'),
            );
        }
        return new ValueExpression<string>(this.value.name);
    }

    code(): ValueExpression<string> {
        const path = this.path.member('code', 'code');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('code')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'code'),
            );
        }
        return new ValueExpression<string>(this.value.code);
    }

    displayOrder(): ValueExpression<Decimal> {
        const path = this.path.member('display_order', 'displayOrder');
        if (this.notLoaded) return ValueExpression.notLoaded<Decimal>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<Decimal>();
        if (!this.value.isLoaded('displayOrder')) {
            return ValueExpression.notLoaded<Decimal>(
                new TeaQLNotLoadedError(path.markMissing(), 'display_order'),
            );
        }
        return new ValueExpression<Decimal>(this.value.displayOrder);
    }

    color(): ValueExpression<string> {
        const path = this.path.member('color', 'color');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('color')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'color'),
            );
        }
        return new ValueExpression<string>(this.value.color);
    }

    progress(): ValueExpression<Decimal> {
        const path = this.path.member('progress', 'progress');
        if (this.notLoaded) return ValueExpression.notLoaded<Decimal>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<Decimal>();
        if (!this.value.isLoaded('progress')) {
            return ValueExpression.notLoaded<Decimal>(
                new TeaQLNotLoadedError(path.markMissing(), 'progress'),
            );
        }
        return new ValueExpression<Decimal>(this.value.progress);
    }

    version(): ValueExpression<EntityVersion> {
        const path = this.path.member('version', 'version');
        if (this.notLoaded) return ValueExpression.notLoaded<EntityVersion>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<EntityVersion>();
        if (!this.value.isLoaded('version')) {
            return ValueExpression.notLoaded<EntityVersion>(
                new TeaQLNotLoadedError(path.markMissing(), 'version'),
            );
        }
        return new ValueExpression<EntityVersion>(this.value.version);
    }

    iamPlatformId(): ValueExpression<string | number> {
        const path = this.path.member('iam_platform', 'iamPlatformId');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('iamPlatform')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'iam_platform'),
            );
        }
        const reference = this.value.iamPlatform;
        return new ValueExpression<string | number>(
            reference instanceof IamPlatform
                ? reference.id : reference as string | number | undefined,
        );
    }

    iamPlatform(): IamPlatformExpression {
        const path = this.path.member('iam_platform', 'iamPlatform');
        if (this.notLoaded) {
            return new IamPlatformExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new IamPlatformExpression(undefined, this.root, path);
        if (!this.value.isLoaded('iamPlatform')) {
            return new IamPlatformExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'iam_platform'));
        }
        const relation = this.value.iamPlatform;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof IamPlatform)) {
            return new IamPlatformExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'iam_platform'));
        }
        const target = relation instanceof IamPlatform ? relation : undefined;
        return new IamPlatformExpression(target, this.root, path);
    }

    userAccountList(): UserAccountListExpression {
        const path = this.path.member('user_account_list', 'userAccountList');
        if (this.notLoaded) {
            return new UserAccountListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return UserAccountListExpression.missing(this.root, path);
        if (!this.value.isLoaded('userAccountList')) {
            return new UserAccountListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'user_account_list'));
        }
        return new UserAccountListExpression(
            this.value.userAccountList(), this.root, path,
        );
    }
}

export class TeamStateExpression {
    constructor(
        private readonly value: TeamState | null | undefined,
        private readonly root = 'TeamState(null)',
        private readonly path = ExpressionPath.root('E.teamState(<root>)', 'camelCase'),
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    eval(): TeamState | null | undefined {
        if (this.notLoaded) throw this.notLoaded.terminal('eval()');
        return this.value;
    }

    id(): ValueExpression<string> {
        const path = this.path.member('id', 'id');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('id')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'id'),
            );
        }
        return new ValueExpression<string>(this.value.id);
    }

    name(): ValueExpression<string> {
        const path = this.path.member('name', 'name');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('name')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'name'),
            );
        }
        return new ValueExpression<string>(this.value.name);
    }

    code(): ValueExpression<string> {
        const path = this.path.member('code', 'code');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('code')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'code'),
            );
        }
        return new ValueExpression<string>(this.value.code);
    }

    displayOrder(): ValueExpression<Decimal> {
        const path = this.path.member('display_order', 'displayOrder');
        if (this.notLoaded) return ValueExpression.notLoaded<Decimal>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<Decimal>();
        if (!this.value.isLoaded('displayOrder')) {
            return ValueExpression.notLoaded<Decimal>(
                new TeaQLNotLoadedError(path.markMissing(), 'display_order'),
            );
        }
        return new ValueExpression<Decimal>(this.value.displayOrder);
    }

    color(): ValueExpression<string> {
        const path = this.path.member('color', 'color');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('color')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'color'),
            );
        }
        return new ValueExpression<string>(this.value.color);
    }

    progress(): ValueExpression<Decimal> {
        const path = this.path.member('progress', 'progress');
        if (this.notLoaded) return ValueExpression.notLoaded<Decimal>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<Decimal>();
        if (!this.value.isLoaded('progress')) {
            return ValueExpression.notLoaded<Decimal>(
                new TeaQLNotLoadedError(path.markMissing(), 'progress'),
            );
        }
        return new ValueExpression<Decimal>(this.value.progress);
    }

    version(): ValueExpression<EntityVersion> {
        const path = this.path.member('version', 'version');
        if (this.notLoaded) return ValueExpression.notLoaded<EntityVersion>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<EntityVersion>();
        if (!this.value.isLoaded('version')) {
            return ValueExpression.notLoaded<EntityVersion>(
                new TeaQLNotLoadedError(path.markMissing(), 'version'),
            );
        }
        return new ValueExpression<EntityVersion>(this.value.version);
    }

    iamPlatformId(): ValueExpression<string | number> {
        const path = this.path.member('iam_platform', 'iamPlatformId');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('iamPlatform')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'iam_platform'),
            );
        }
        const reference = this.value.iamPlatform;
        return new ValueExpression<string | number>(
            reference instanceof IamPlatform
                ? reference.id : reference as string | number | undefined,
        );
    }

    iamPlatform(): IamPlatformExpression {
        const path = this.path.member('iam_platform', 'iamPlatform');
        if (this.notLoaded) {
            return new IamPlatformExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new IamPlatformExpression(undefined, this.root, path);
        if (!this.value.isLoaded('iamPlatform')) {
            return new IamPlatformExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'iam_platform'));
        }
        const relation = this.value.iamPlatform;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof IamPlatform)) {
            return new IamPlatformExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'iam_platform'));
        }
        const target = relation instanceof IamPlatform ? relation : undefined;
        return new IamPlatformExpression(target, this.root, path);
    }

    tenantTeamList(): TenantTeamListExpression {
        const path = this.path.member('tenant_team_list', 'tenantTeamList');
        if (this.notLoaded) {
            return new TenantTeamListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return TenantTeamListExpression.missing(this.root, path);
        if (!this.value.isLoaded('tenantTeamList')) {
            return new TenantTeamListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'tenant_team_list'));
        }
        return new TenantTeamListExpression(
            this.value.tenantTeamList(), this.root, path,
        );
    }
}

export class MembershipStateExpression {
    constructor(
        private readonly value: MembershipState | null | undefined,
        private readonly root = 'MembershipState(null)',
        private readonly path = ExpressionPath.root('E.membershipState(<root>)', 'camelCase'),
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    eval(): MembershipState | null | undefined {
        if (this.notLoaded) throw this.notLoaded.terminal('eval()');
        return this.value;
    }

    id(): ValueExpression<string> {
        const path = this.path.member('id', 'id');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('id')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'id'),
            );
        }
        return new ValueExpression<string>(this.value.id);
    }

    name(): ValueExpression<string> {
        const path = this.path.member('name', 'name');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('name')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'name'),
            );
        }
        return new ValueExpression<string>(this.value.name);
    }

    code(): ValueExpression<string> {
        const path = this.path.member('code', 'code');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('code')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'code'),
            );
        }
        return new ValueExpression<string>(this.value.code);
    }

    displayOrder(): ValueExpression<Decimal> {
        const path = this.path.member('display_order', 'displayOrder');
        if (this.notLoaded) return ValueExpression.notLoaded<Decimal>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<Decimal>();
        if (!this.value.isLoaded('displayOrder')) {
            return ValueExpression.notLoaded<Decimal>(
                new TeaQLNotLoadedError(path.markMissing(), 'display_order'),
            );
        }
        return new ValueExpression<Decimal>(this.value.displayOrder);
    }

    version(): ValueExpression<EntityVersion> {
        const path = this.path.member('version', 'version');
        if (this.notLoaded) return ValueExpression.notLoaded<EntityVersion>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<EntityVersion>();
        if (!this.value.isLoaded('version')) {
            return ValueExpression.notLoaded<EntityVersion>(
                new TeaQLNotLoadedError(path.markMissing(), 'version'),
            );
        }
        return new ValueExpression<EntityVersion>(this.value.version);
    }

    iamPlatformId(): ValueExpression<string | number> {
        const path = this.path.member('iam_platform', 'iamPlatformId');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('iamPlatform')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'iam_platform'),
            );
        }
        const reference = this.value.iamPlatform;
        return new ValueExpression<string | number>(
            reference instanceof IamPlatform
                ? reference.id : reference as string | number | undefined,
        );
    }

    iamPlatform(): IamPlatformExpression {
        const path = this.path.member('iam_platform', 'iamPlatform');
        if (this.notLoaded) {
            return new IamPlatformExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new IamPlatformExpression(undefined, this.root, path);
        if (!this.value.isLoaded('iamPlatform')) {
            return new IamPlatformExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'iam_platform'));
        }
        const relation = this.value.iamPlatform;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof IamPlatform)) {
            return new IamPlatformExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'iam_platform'));
        }
        const target = relation instanceof IamPlatform ? relation : undefined;
        return new IamPlatformExpression(target, this.root, path);
    }

    teamMembershipList(): TeamMembershipListExpression {
        const path = this.path.member('team_membership_list', 'teamMembershipList');
        if (this.notLoaded) {
            return new TeamMembershipListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return TeamMembershipListExpression.missing(this.root, path);
        if (!this.value.isLoaded('teamMembershipList')) {
            return new TeamMembershipListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'team_membership_list'));
        }
        return new TeamMembershipListExpression(
            this.value.teamMembershipList(), this.root, path,
        );
    }
}

export class RoleDefinitionExpression {
    constructor(
        private readonly value: RoleDefinition | null | undefined,
        private readonly root = 'RoleDefinition(null)',
        private readonly path = ExpressionPath.root('E.roleDefinition(<root>)', 'camelCase'),
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    eval(): RoleDefinition | null | undefined {
        if (this.notLoaded) throw this.notLoaded.terminal('eval()');
        return this.value;
    }

    id(): ValueExpression<string> {
        const path = this.path.member('id', 'id');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('id')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'id'),
            );
        }
        return new ValueExpression<string>(this.value.id);
    }

    name(): ValueExpression<string> {
        const path = this.path.member('name', 'name');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('name')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'name'),
            );
        }
        return new ValueExpression<string>(this.value.name);
    }

    code(): ValueExpression<string> {
        const path = this.path.member('code', 'code');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('code')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'code'),
            );
        }
        return new ValueExpression<string>(this.value.code);
    }

    displayOrder(): ValueExpression<Decimal> {
        const path = this.path.member('display_order', 'displayOrder');
        if (this.notLoaded) return ValueExpression.notLoaded<Decimal>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<Decimal>();
        if (!this.value.isLoaded('displayOrder')) {
            return ValueExpression.notLoaded<Decimal>(
                new TeaQLNotLoadedError(path.markMissing(), 'display_order'),
            );
        }
        return new ValueExpression<Decimal>(this.value.displayOrder);
    }

    version(): ValueExpression<EntityVersion> {
        const path = this.path.member('version', 'version');
        if (this.notLoaded) return ValueExpression.notLoaded<EntityVersion>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<EntityVersion>();
        if (!this.value.isLoaded('version')) {
            return ValueExpression.notLoaded<EntityVersion>(
                new TeaQLNotLoadedError(path.markMissing(), 'version'),
            );
        }
        return new ValueExpression<EntityVersion>(this.value.version);
    }

    iamPlatformId(): ValueExpression<string | number> {
        const path = this.path.member('iam_platform', 'iamPlatformId');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('iamPlatform')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'iam_platform'),
            );
        }
        const reference = this.value.iamPlatform;
        return new ValueExpression<string | number>(
            reference instanceof IamPlatform
                ? reference.id : reference as string | number | undefined,
        );
    }

    iamPlatform(): IamPlatformExpression {
        const path = this.path.member('iam_platform', 'iamPlatform');
        if (this.notLoaded) {
            return new IamPlatformExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new IamPlatformExpression(undefined, this.root, path);
        if (!this.value.isLoaded('iamPlatform')) {
            return new IamPlatformExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'iam_platform'));
        }
        const relation = this.value.iamPlatform;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof IamPlatform)) {
            return new IamPlatformExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'iam_platform'));
        }
        const target = relation instanceof IamPlatform ? relation : undefined;
        return new IamPlatformExpression(target, this.root, path);
    }

    membershipRoleList(): MembershipRoleListExpression {
        const path = this.path.member('membership_role_list', 'membershipRoleList');
        if (this.notLoaded) {
            return new MembershipRoleListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return MembershipRoleListExpression.missing(this.root, path);
        if (!this.value.isLoaded('membershipRoleList')) {
            return new MembershipRoleListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'membership_role_list'));
        }
        return new MembershipRoleListExpression(
            this.value.membershipRoleList(), this.root, path,
        );
    }

    rolePermissionList(): RolePermissionListExpression {
        const path = this.path.member('role_permission_list', 'rolePermissionList');
        if (this.notLoaded) {
            return new RolePermissionListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return RolePermissionListExpression.missing(this.root, path);
        if (!this.value.isLoaded('rolePermissionList')) {
            return new RolePermissionListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'role_permission_list'));
        }
        return new RolePermissionListExpression(
            this.value.rolePermissionList(), this.root, path,
        );
    }

    teamInvitationList(): TeamInvitationListExpression {
        const path = this.path.member('team_invitation_list', 'teamInvitationList');
        if (this.notLoaded) {
            return new TeamInvitationListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return TeamInvitationListExpression.missing(this.root, path);
        if (!this.value.isLoaded('teamInvitationList')) {
            return new TeamInvitationListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'team_invitation_list'));
        }
        return new TeamInvitationListExpression(
            this.value.teamInvitationList(), this.root, path,
        );
    }
}

export class UserAccountExpression {
    constructor(
        private readonly value: UserAccount | null | undefined,
        private readonly root = 'UserAccount(null)',
        private readonly path = ExpressionPath.root('E.userAccount(<root>)', 'camelCase'),
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    eval(): UserAccount | null | undefined {
        if (this.notLoaded) throw this.notLoaded.terminal('eval()');
        return this.value;
    }

    id(): ValueExpression<string> {
        const path = this.path.member('id', 'id');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('id')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'id'),
            );
        }
        return new ValueExpression<string>(this.value.id);
    }

    githubUsername(): ValueExpression<string> {
        const path = this.path.member('github_username', 'githubUsername');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('githubUsername')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'github_username'),
            );
        }
        return new ValueExpression<string>(this.value.githubUsername);
    }

    verifiedEmail(): ValueExpression<string> {
        const path = this.path.member('verified_email', 'verifiedEmail');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('verifiedEmail')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'verified_email'),
            );
        }
        return new ValueExpression<string>(this.value.verifiedEmail);
    }

    createTime(): ValueExpression<string> {
        const path = this.path.member('create_time', 'createTime');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('createTime')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'create_time'),
            );
        }
        return new ValueExpression<string>(this.value.createTime);
    }

    updateTime(): ValueExpression<string> {
        const path = this.path.member('update_time', 'updateTime');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('updateTime')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'update_time'),
            );
        }
        return new ValueExpression<string>(this.value.updateTime);
    }

    githubSubject(): ValueExpression<string> {
        const path = this.path.member('github_subject', 'githubSubject');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('githubSubject')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'github_subject'),
            );
        }
        return new ValueExpression<string>(this.value.githubSubject);
    }

    version(): ValueExpression<EntityVersion> {
        const path = this.path.member('version', 'version');
        if (this.notLoaded) return ValueExpression.notLoaded<EntityVersion>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<EntityVersion>();
        if (!this.value.isLoaded('version')) {
            return ValueExpression.notLoaded<EntityVersion>(
                new TeaQLNotLoadedError(path.markMissing(), 'version'),
            );
        }
        return new ValueExpression<EntityVersion>(this.value.version);
    }

    iamPlatformId(): ValueExpression<string | number> {
        const path = this.path.member('iam_platform', 'iamPlatformId');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('iamPlatform')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'iam_platform'),
            );
        }
        const reference = this.value.iamPlatform;
        return new ValueExpression<string | number>(
            reference instanceof IamPlatform
                ? reference.id : reference as string | number | undefined,
        );
    }

    accountStateId(): ValueExpression<string | number> {
        const path = this.path.member('account_state', 'accountStateId');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('accountState')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'account_state'),
            );
        }
        const reference = this.value.accountState;
        return new ValueExpression<string | number>(
            reference instanceof AccountState
                ? reference.id : reference as string | number | undefined,
        );
    }

    iamPlatform(): IamPlatformExpression {
        const path = this.path.member('iam_platform', 'iamPlatform');
        if (this.notLoaded) {
            return new IamPlatformExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new IamPlatformExpression(undefined, this.root, path);
        if (!this.value.isLoaded('iamPlatform')) {
            return new IamPlatformExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'iam_platform'));
        }
        const relation = this.value.iamPlatform;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof IamPlatform)) {
            return new IamPlatformExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'iam_platform'));
        }
        const target = relation instanceof IamPlatform ? relation : undefined;
        return new IamPlatformExpression(target, this.root, path);
    }

    accountState(): AccountStateExpression {
        const path = this.path.member('account_state', 'accountState');
        if (this.notLoaded) {
            return new AccountStateExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new AccountStateExpression(undefined, this.root, path);
        if (!this.value.isLoaded('accountState')) {
            return new AccountStateExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'account_state'));
        }
        const relation = this.value.accountState;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof AccountState)) {
            return new AccountStateExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'account_state'));
        }
        const target = relation instanceof AccountState ? relation : undefined;
        return new AccountStateExpression(target, this.root, path);
    }

    tenantTeamList(): TenantTeamListExpression {
        const path = this.path.member('tenant_team_list', 'tenantTeamList');
        if (this.notLoaded) {
            return new TenantTeamListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return TenantTeamListExpression.missing(this.root, path);
        if (!this.value.isLoaded('tenantTeamList')) {
            return new TenantTeamListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'tenant_team_list'));
        }
        return new TenantTeamListExpression(
            this.value.tenantTeamList(), this.root, path,
        );
    }

    teamMembershipList(): TeamMembershipListExpression {
        const path = this.path.member('team_membership_list', 'teamMembershipList');
        if (this.notLoaded) {
            return new TeamMembershipListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return TeamMembershipListExpression.missing(this.root, path);
        if (!this.value.isLoaded('teamMembershipList')) {
            return new TeamMembershipListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'team_membership_list'));
        }
        return new TeamMembershipListExpression(
            this.value.teamMembershipList(), this.root, path,
        );
    }

    accessChangeRecordListAsSubjectUser(): AccessChangeRecordListExpression {
        const path = this.path.member('access_change_record_list_as_subject_user', 'accessChangeRecordListAsSubjectUser');
        if (this.notLoaded) {
            return new AccessChangeRecordListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return AccessChangeRecordListExpression.missing(this.root, path);
        if (!this.value.isLoaded('accessChangeRecordListAsSubjectUser')) {
            return new AccessChangeRecordListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'access_change_record_list_as_subject_user'));
        }
        return new AccessChangeRecordListExpression(
            this.value.accessChangeRecordListAsSubjectUser(), this.root, path,
        );
    }

    accessChangeRecordListAsActionOperator(): AccessChangeRecordListExpression {
        const path = this.path.member('access_change_record_list_as_action_operator', 'accessChangeRecordListAsActionOperator');
        if (this.notLoaded) {
            return new AccessChangeRecordListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return AccessChangeRecordListExpression.missing(this.root, path);
        if (!this.value.isLoaded('accessChangeRecordListAsActionOperator')) {
            return new AccessChangeRecordListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'access_change_record_list_as_action_operator'));
        }
        return new AccessChangeRecordListExpression(
            this.value.accessChangeRecordListAsActionOperator(), this.root, path,
        );
    }

    ownershipTransferListAsInitiatingOwner(): OwnershipTransferListExpression {
        const path = this.path.member('ownership_transfer_list_as_initiating_owner', 'ownershipTransferListAsInitiatingOwner');
        if (this.notLoaded) {
            return new OwnershipTransferListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return OwnershipTransferListExpression.missing(this.root, path);
        if (!this.value.isLoaded('ownershipTransferListAsInitiatingOwner')) {
            return new OwnershipTransferListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'ownership_transfer_list_as_initiating_owner'));
        }
        return new OwnershipTransferListExpression(
            this.value.ownershipTransferListAsInitiatingOwner(), this.root, path,
        );
    }

    ownershipTransferListAsRecipientUser(): OwnershipTransferListExpression {
        const path = this.path.member('ownership_transfer_list_as_recipient_user', 'ownershipTransferListAsRecipientUser');
        if (this.notLoaded) {
            return new OwnershipTransferListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return OwnershipTransferListExpression.missing(this.root, path);
        if (!this.value.isLoaded('ownershipTransferListAsRecipientUser')) {
            return new OwnershipTransferListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'ownership_transfer_list_as_recipient_user'));
        }
        return new OwnershipTransferListExpression(
            this.value.ownershipTransferListAsRecipientUser(), this.root, path,
        );
    }

    loginSessionList(): LoginSessionListExpression {
        const path = this.path.member('login_session_list', 'loginSessionList');
        if (this.notLoaded) {
            return new LoginSessionListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return LoginSessionListExpression.missing(this.root, path);
        if (!this.value.isLoaded('loginSessionList')) {
            return new LoginSessionListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'login_session_list'));
        }
        return new LoginSessionListExpression(
            this.value.loginSessionList(), this.root, path,
        );
    }

    authenticationEventList(): AuthenticationEventListExpression {
        const path = this.path.member('authentication_event_list', 'authenticationEventList');
        if (this.notLoaded) {
            return new AuthenticationEventListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return AuthenticationEventListExpression.missing(this.root, path);
        if (!this.value.isLoaded('authenticationEventList')) {
            return new AuthenticationEventListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'authentication_event_list'));
        }
        return new AuthenticationEventListExpression(
            this.value.authenticationEventList(), this.root, path,
        );
    }

    teamInvitationListAsInvitedBy(): TeamInvitationListExpression {
        const path = this.path.member('team_invitation_list_as_invited_by', 'teamInvitationListAsInvitedBy');
        if (this.notLoaded) {
            return new TeamInvitationListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return TeamInvitationListExpression.missing(this.root, path);
        if (!this.value.isLoaded('teamInvitationListAsInvitedBy')) {
            return new TeamInvitationListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'team_invitation_list_as_invited_by'));
        }
        return new TeamInvitationListExpression(
            this.value.teamInvitationListAsInvitedBy(), this.root, path,
        );
    }

    teamInvitationListAsAcceptedBy(): TeamInvitationListExpression {
        const path = this.path.member('team_invitation_list_as_accepted_by', 'teamInvitationListAsAcceptedBy');
        if (this.notLoaded) {
            return new TeamInvitationListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return TeamInvitationListExpression.missing(this.root, path);
        if (!this.value.isLoaded('teamInvitationListAsAcceptedBy')) {
            return new TeamInvitationListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'team_invitation_list_as_accepted_by'));
        }
        return new TeamInvitationListExpression(
            this.value.teamInvitationListAsAcceptedBy(), this.root, path,
        );
    }
}

export class TenantTeamExpression {
    constructor(
        private readonly value: TenantTeam | null | undefined,
        private readonly root = 'TenantTeam(null)',
        private readonly path = ExpressionPath.root('E.tenantTeam(<root>)', 'camelCase'),
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    eval(): TenantTeam | null | undefined {
        if (this.notLoaded) throw this.notLoaded.terminal('eval()');
        return this.value;
    }

    id(): ValueExpression<string> {
        const path = this.path.member('id', 'id');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('id')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'id'),
            );
        }
        return new ValueExpression<string>(this.value.id);
    }

    teamName(): ValueExpression<string> {
        const path = this.path.member('team_name', 'teamName');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('teamName')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'team_name'),
            );
        }
        return new ValueExpression<string>(this.value.teamName);
    }

    teamSlug(): ValueExpression<string> {
        const path = this.path.member('team_slug', 'teamSlug');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('teamSlug')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'team_slug'),
            );
        }
        return new ValueExpression<string>(this.value.teamSlug);
    }

    createTime(): ValueExpression<string> {
        const path = this.path.member('create_time', 'createTime');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('createTime')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'create_time'),
            );
        }
        return new ValueExpression<string>(this.value.createTime);
    }

    updateTime(): ValueExpression<string> {
        const path = this.path.member('update_time', 'updateTime');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('updateTime')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'update_time'),
            );
        }
        return new ValueExpression<string>(this.value.updateTime);
    }

    version(): ValueExpression<EntityVersion> {
        const path = this.path.member('version', 'version');
        if (this.notLoaded) return ValueExpression.notLoaded<EntityVersion>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<EntityVersion>();
        if (!this.value.isLoaded('version')) {
            return ValueExpression.notLoaded<EntityVersion>(
                new TeaQLNotLoadedError(path.markMissing(), 'version'),
            );
        }
        return new ValueExpression<EntityVersion>(this.value.version);
    }

    iamPlatformId(): ValueExpression<string | number> {
        const path = this.path.member('iam_platform', 'iamPlatformId');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('iamPlatform')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'iam_platform'),
            );
        }
        const reference = this.value.iamPlatform;
        return new ValueExpression<string | number>(
            reference instanceof IamPlatform
                ? reference.id : reference as string | number | undefined,
        );
    }

    ownerUserId(): ValueExpression<string | number> {
        const path = this.path.member('owner_user', 'ownerUserId');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('ownerUser')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'owner_user'),
            );
        }
        const reference = this.value.ownerUser;
        return new ValueExpression<string | number>(
            reference instanceof UserAccount
                ? reference.id : reference as string | number | undefined,
        );
    }

    teamStateId(): ValueExpression<string | number> {
        const path = this.path.member('team_state', 'teamStateId');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('teamState')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'team_state'),
            );
        }
        const reference = this.value.teamState;
        return new ValueExpression<string | number>(
            reference instanceof TeamState
                ? reference.id : reference as string | number | undefined,
        );
    }

    iamPlatform(): IamPlatformExpression {
        const path = this.path.member('iam_platform', 'iamPlatform');
        if (this.notLoaded) {
            return new IamPlatformExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new IamPlatformExpression(undefined, this.root, path);
        if (!this.value.isLoaded('iamPlatform')) {
            return new IamPlatformExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'iam_platform'));
        }
        const relation = this.value.iamPlatform;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof IamPlatform)) {
            return new IamPlatformExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'iam_platform'));
        }
        const target = relation instanceof IamPlatform ? relation : undefined;
        return new IamPlatformExpression(target, this.root, path);
    }

    ownerUser(): UserAccountExpression {
        const path = this.path.member('owner_user', 'ownerUser');
        if (this.notLoaded) {
            return new UserAccountExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new UserAccountExpression(undefined, this.root, path);
        if (!this.value.isLoaded('ownerUser')) {
            return new UserAccountExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'owner_user'));
        }
        const relation = this.value.ownerUser;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof UserAccount)) {
            return new UserAccountExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'owner_user'));
        }
        const target = relation instanceof UserAccount ? relation : undefined;
        return new UserAccountExpression(target, this.root, path);
    }

    teamState(): TeamStateExpression {
        const path = this.path.member('team_state', 'teamState');
        if (this.notLoaded) {
            return new TeamStateExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new TeamStateExpression(undefined, this.root, path);
        if (!this.value.isLoaded('teamState')) {
            return new TeamStateExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'team_state'));
        }
        const relation = this.value.teamState;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof TeamState)) {
            return new TeamStateExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'team_state'));
        }
        const target = relation instanceof TeamState ? relation : undefined;
        return new TeamStateExpression(target, this.root, path);
    }

    teamMembershipList(): TeamMembershipListExpression {
        const path = this.path.member('team_membership_list', 'teamMembershipList');
        if (this.notLoaded) {
            return new TeamMembershipListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return TeamMembershipListExpression.missing(this.root, path);
        if (!this.value.isLoaded('teamMembershipList')) {
            return new TeamMembershipListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'team_membership_list'));
        }
        return new TeamMembershipListExpression(
            this.value.teamMembershipList(), this.root, path,
        );
    }

    accessChangeRecordList(): AccessChangeRecordListExpression {
        const path = this.path.member('access_change_record_list', 'accessChangeRecordList');
        if (this.notLoaded) {
            return new AccessChangeRecordListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return AccessChangeRecordListExpression.missing(this.root, path);
        if (!this.value.isLoaded('accessChangeRecordList')) {
            return new AccessChangeRecordListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'access_change_record_list'));
        }
        return new AccessChangeRecordListExpression(
            this.value.accessChangeRecordList(), this.root, path,
        );
    }

    ownershipTransferList(): OwnershipTransferListExpression {
        const path = this.path.member('ownership_transfer_list', 'ownershipTransferList');
        if (this.notLoaded) {
            return new OwnershipTransferListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return OwnershipTransferListExpression.missing(this.root, path);
        if (!this.value.isLoaded('ownershipTransferList')) {
            return new OwnershipTransferListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'ownership_transfer_list'));
        }
        return new OwnershipTransferListExpression(
            this.value.ownershipTransferList(), this.root, path,
        );
    }

    teamInvitationList(): TeamInvitationListExpression {
        const path = this.path.member('team_invitation_list', 'teamInvitationList');
        if (this.notLoaded) {
            return new TeamInvitationListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return TeamInvitationListExpression.missing(this.root, path);
        if (!this.value.isLoaded('teamInvitationList')) {
            return new TeamInvitationListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'team_invitation_list'));
        }
        return new TeamInvitationListExpression(
            this.value.teamInvitationList(), this.root, path,
        );
    }
}

export class TeamMembershipExpression {
    constructor(
        private readonly value: TeamMembership | null | undefined,
        private readonly root = 'TeamMembership(null)',
        private readonly path = ExpressionPath.root('E.teamMembership(<root>)', 'camelCase'),
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    eval(): TeamMembership | null | undefined {
        if (this.notLoaded) throw this.notLoaded.terminal('eval()');
        return this.value;
    }

    id(): ValueExpression<string> {
        const path = this.path.member('id', 'id');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('id')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'id'),
            );
        }
        return new ValueExpression<string>(this.value.id);
    }

    createTime(): ValueExpression<string> {
        const path = this.path.member('create_time', 'createTime');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('createTime')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'create_time'),
            );
        }
        return new ValueExpression<string>(this.value.createTime);
    }

    updateTime(): ValueExpression<string> {
        const path = this.path.member('update_time', 'updateTime');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('updateTime')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'update_time'),
            );
        }
        return new ValueExpression<string>(this.value.updateTime);
    }

    version(): ValueExpression<EntityVersion> {
        const path = this.path.member('version', 'version');
        if (this.notLoaded) return ValueExpression.notLoaded<EntityVersion>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<EntityVersion>();
        if (!this.value.isLoaded('version')) {
            return ValueExpression.notLoaded<EntityVersion>(
                new TeaQLNotLoadedError(path.markMissing(), 'version'),
            );
        }
        return new ValueExpression<EntityVersion>(this.value.version);
    }

    tenantTeamId(): ValueExpression<string | number> {
        const path = this.path.member('tenant_team', 'tenantTeamId');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('tenantTeam')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'tenant_team'),
            );
        }
        const reference = this.value.tenantTeam;
        return new ValueExpression<string | number>(
            reference instanceof TenantTeam
                ? reference.id : reference as string | number | undefined,
        );
    }

    userAccountId(): ValueExpression<string | number> {
        const path = this.path.member('user_account', 'userAccountId');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('userAccount')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'user_account'),
            );
        }
        const reference = this.value.userAccount;
        return new ValueExpression<string | number>(
            reference instanceof UserAccount
                ? reference.id : reference as string | number | undefined,
        );
    }

    membershipStateId(): ValueExpression<string | number> {
        const path = this.path.member('membership_state', 'membershipStateId');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('membershipState')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'membership_state'),
            );
        }
        const reference = this.value.membershipState;
        return new ValueExpression<string | number>(
            reference instanceof MembershipState
                ? reference.id : reference as string | number | undefined,
        );
    }

    tenantTeam(): TenantTeamExpression {
        const path = this.path.member('tenant_team', 'tenantTeam');
        if (this.notLoaded) {
            return new TenantTeamExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new TenantTeamExpression(undefined, this.root, path);
        if (!this.value.isLoaded('tenantTeam')) {
            return new TenantTeamExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'tenant_team'));
        }
        const relation = this.value.tenantTeam;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof TenantTeam)) {
            return new TenantTeamExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'tenant_team'));
        }
        const target = relation instanceof TenantTeam ? relation : undefined;
        return new TenantTeamExpression(target, this.root, path);
    }

    userAccount(): UserAccountExpression {
        const path = this.path.member('user_account', 'userAccount');
        if (this.notLoaded) {
            return new UserAccountExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new UserAccountExpression(undefined, this.root, path);
        if (!this.value.isLoaded('userAccount')) {
            return new UserAccountExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'user_account'));
        }
        const relation = this.value.userAccount;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof UserAccount)) {
            return new UserAccountExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'user_account'));
        }
        const target = relation instanceof UserAccount ? relation : undefined;
        return new UserAccountExpression(target, this.root, path);
    }

    membershipState(): MembershipStateExpression {
        const path = this.path.member('membership_state', 'membershipState');
        if (this.notLoaded) {
            return new MembershipStateExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new MembershipStateExpression(undefined, this.root, path);
        if (!this.value.isLoaded('membershipState')) {
            return new MembershipStateExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'membership_state'));
        }
        const relation = this.value.membershipState;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof MembershipState)) {
            return new MembershipStateExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'membership_state'));
        }
        const target = relation instanceof MembershipState ? relation : undefined;
        return new MembershipStateExpression(target, this.root, path);
    }

    membershipRoleList(): MembershipRoleListExpression {
        const path = this.path.member('membership_role_list', 'membershipRoleList');
        if (this.notLoaded) {
            return new MembershipRoleListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return MembershipRoleListExpression.missing(this.root, path);
        if (!this.value.isLoaded('membershipRoleList')) {
            return new MembershipRoleListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'membership_role_list'));
        }
        return new MembershipRoleListExpression(
            this.value.membershipRoleList(), this.root, path,
        );
    }

    ownershipTransferList(): OwnershipTransferListExpression {
        const path = this.path.member('ownership_transfer_list', 'ownershipTransferList');
        if (this.notLoaded) {
            return new OwnershipTransferListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return OwnershipTransferListExpression.missing(this.root, path);
        if (!this.value.isLoaded('ownershipTransferList')) {
            return new OwnershipTransferListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'ownership_transfer_list'));
        }
        return new OwnershipTransferListExpression(
            this.value.ownershipTransferList(), this.root, path,
        );
    }
}

export class MembershipRoleExpression {
    constructor(
        private readonly value: MembershipRole | null | undefined,
        private readonly root = 'MembershipRole(null)',
        private readonly path = ExpressionPath.root('E.membershipRole(<root>)', 'camelCase'),
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    eval(): MembershipRole | null | undefined {
        if (this.notLoaded) throw this.notLoaded.terminal('eval()');
        return this.value;
    }

    id(): ValueExpression<string> {
        const path = this.path.member('id', 'id');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('id')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'id'),
            );
        }
        return new ValueExpression<string>(this.value.id);
    }

    createTime(): ValueExpression<string> {
        const path = this.path.member('create_time', 'createTime');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('createTime')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'create_time'),
            );
        }
        return new ValueExpression<string>(this.value.createTime);
    }

    updateTime(): ValueExpression<string> {
        const path = this.path.member('update_time', 'updateTime');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('updateTime')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'update_time'),
            );
        }
        return new ValueExpression<string>(this.value.updateTime);
    }

    version(): ValueExpression<EntityVersion> {
        const path = this.path.member('version', 'version');
        if (this.notLoaded) return ValueExpression.notLoaded<EntityVersion>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<EntityVersion>();
        if (!this.value.isLoaded('version')) {
            return ValueExpression.notLoaded<EntityVersion>(
                new TeaQLNotLoadedError(path.markMissing(), 'version'),
            );
        }
        return new ValueExpression<EntityVersion>(this.value.version);
    }

    teamMembershipId(): ValueExpression<string | number> {
        const path = this.path.member('team_membership', 'teamMembershipId');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('teamMembership')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'team_membership'),
            );
        }
        const reference = this.value.teamMembership;
        return new ValueExpression<string | number>(
            reference instanceof TeamMembership
                ? reference.id : reference as string | number | undefined,
        );
    }

    roleDefinitionId(): ValueExpression<string | number> {
        const path = this.path.member('role_definition', 'roleDefinitionId');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('roleDefinition')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'role_definition'),
            );
        }
        const reference = this.value.roleDefinition;
        return new ValueExpression<string | number>(
            reference instanceof RoleDefinition
                ? reference.id : reference as string | number | undefined,
        );
    }

    teamMembership(): TeamMembershipExpression {
        const path = this.path.member('team_membership', 'teamMembership');
        if (this.notLoaded) {
            return new TeamMembershipExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new TeamMembershipExpression(undefined, this.root, path);
        if (!this.value.isLoaded('teamMembership')) {
            return new TeamMembershipExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'team_membership'));
        }
        const relation = this.value.teamMembership;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof TeamMembership)) {
            return new TeamMembershipExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'team_membership'));
        }
        const target = relation instanceof TeamMembership ? relation : undefined;
        return new TeamMembershipExpression(target, this.root, path);
    }

    roleDefinition(): RoleDefinitionExpression {
        const path = this.path.member('role_definition', 'roleDefinition');
        if (this.notLoaded) {
            return new RoleDefinitionExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new RoleDefinitionExpression(undefined, this.root, path);
        if (!this.value.isLoaded('roleDefinition')) {
            return new RoleDefinitionExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'role_definition'));
        }
        const relation = this.value.roleDefinition;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof RoleDefinition)) {
            return new RoleDefinitionExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'role_definition'));
        }
        const target = relation instanceof RoleDefinition ? relation : undefined;
        return new RoleDefinitionExpression(target, this.root, path);
    }

}

export class PermissionDefinitionExpression {
    constructor(
        private readonly value: PermissionDefinition | null | undefined,
        private readonly root = 'PermissionDefinition(null)',
        private readonly path = ExpressionPath.root('E.permissionDefinition(<root>)', 'camelCase'),
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    eval(): PermissionDefinition | null | undefined {
        if (this.notLoaded) throw this.notLoaded.terminal('eval()');
        return this.value;
    }

    id(): ValueExpression<string> {
        const path = this.path.member('id', 'id');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('id')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'id'),
            );
        }
        return new ValueExpression<string>(this.value.id);
    }

    permissionCode(): ValueExpression<string> {
        const path = this.path.member('permission_code', 'permissionCode');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('permissionCode')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'permission_code'),
            );
        }
        return new ValueExpression<string>(this.value.permissionCode);
    }

    moduleCode(): ValueExpression<string> {
        const path = this.path.member('module_code', 'moduleCode');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('moduleCode')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'module_code'),
            );
        }
        return new ValueExpression<string>(this.value.moduleCode);
    }

    displayName(): ValueExpression<string> {
        const path = this.path.member('display_name', 'displayName');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('displayName')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'display_name'),
            );
        }
        return new ValueExpression<string>(this.value.displayName);
    }

    createTime(): ValueExpression<string> {
        const path = this.path.member('create_time', 'createTime');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('createTime')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'create_time'),
            );
        }
        return new ValueExpression<string>(this.value.createTime);
    }

    updateTime(): ValueExpression<string> {
        const path = this.path.member('update_time', 'updateTime');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('updateTime')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'update_time'),
            );
        }
        return new ValueExpression<string>(this.value.updateTime);
    }

    version(): ValueExpression<EntityVersion> {
        const path = this.path.member('version', 'version');
        if (this.notLoaded) return ValueExpression.notLoaded<EntityVersion>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<EntityVersion>();
        if (!this.value.isLoaded('version')) {
            return ValueExpression.notLoaded<EntityVersion>(
                new TeaQLNotLoadedError(path.markMissing(), 'version'),
            );
        }
        return new ValueExpression<EntityVersion>(this.value.version);
    }

    iamPlatformId(): ValueExpression<string | number> {
        const path = this.path.member('iam_platform', 'iamPlatformId');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('iamPlatform')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'iam_platform'),
            );
        }
        const reference = this.value.iamPlatform;
        return new ValueExpression<string | number>(
            reference instanceof IamPlatform
                ? reference.id : reference as string | number | undefined,
        );
    }

    iamPlatform(): IamPlatformExpression {
        const path = this.path.member('iam_platform', 'iamPlatform');
        if (this.notLoaded) {
            return new IamPlatformExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new IamPlatformExpression(undefined, this.root, path);
        if (!this.value.isLoaded('iamPlatform')) {
            return new IamPlatformExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'iam_platform'));
        }
        const relation = this.value.iamPlatform;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof IamPlatform)) {
            return new IamPlatformExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'iam_platform'));
        }
        const target = relation instanceof IamPlatform ? relation : undefined;
        return new IamPlatformExpression(target, this.root, path);
    }

    rolePermissionList(): RolePermissionListExpression {
        const path = this.path.member('role_permission_list', 'rolePermissionList');
        if (this.notLoaded) {
            return new RolePermissionListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return RolePermissionListExpression.missing(this.root, path);
        if (!this.value.isLoaded('rolePermissionList')) {
            return new RolePermissionListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'role_permission_list'));
        }
        return new RolePermissionListExpression(
            this.value.rolePermissionList(), this.root, path,
        );
    }
}

export class RolePermissionExpression {
    constructor(
        private readonly value: RolePermission | null | undefined,
        private readonly root = 'RolePermission(null)',
        private readonly path = ExpressionPath.root('E.rolePermission(<root>)', 'camelCase'),
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    eval(): RolePermission | null | undefined {
        if (this.notLoaded) throw this.notLoaded.terminal('eval()');
        return this.value;
    }

    id(): ValueExpression<string> {
        const path = this.path.member('id', 'id');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('id')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'id'),
            );
        }
        return new ValueExpression<string>(this.value.id);
    }

    createTime(): ValueExpression<string> {
        const path = this.path.member('create_time', 'createTime');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('createTime')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'create_time'),
            );
        }
        return new ValueExpression<string>(this.value.createTime);
    }

    updateTime(): ValueExpression<string> {
        const path = this.path.member('update_time', 'updateTime');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('updateTime')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'update_time'),
            );
        }
        return new ValueExpression<string>(this.value.updateTime);
    }

    version(): ValueExpression<EntityVersion> {
        const path = this.path.member('version', 'version');
        if (this.notLoaded) return ValueExpression.notLoaded<EntityVersion>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<EntityVersion>();
        if (!this.value.isLoaded('version')) {
            return ValueExpression.notLoaded<EntityVersion>(
                new TeaQLNotLoadedError(path.markMissing(), 'version'),
            );
        }
        return new ValueExpression<EntityVersion>(this.value.version);
    }

    roleDefinitionId(): ValueExpression<string | number> {
        const path = this.path.member('role_definition', 'roleDefinitionId');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('roleDefinition')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'role_definition'),
            );
        }
        const reference = this.value.roleDefinition;
        return new ValueExpression<string | number>(
            reference instanceof RoleDefinition
                ? reference.id : reference as string | number | undefined,
        );
    }

    permissionDefinitionId(): ValueExpression<string | number> {
        const path = this.path.member('permission_definition', 'permissionDefinitionId');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('permissionDefinition')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'permission_definition'),
            );
        }
        const reference = this.value.permissionDefinition;
        return new ValueExpression<string | number>(
            reference instanceof PermissionDefinition
                ? reference.id : reference as string | number | undefined,
        );
    }

    roleDefinition(): RoleDefinitionExpression {
        const path = this.path.member('role_definition', 'roleDefinition');
        if (this.notLoaded) {
            return new RoleDefinitionExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new RoleDefinitionExpression(undefined, this.root, path);
        if (!this.value.isLoaded('roleDefinition')) {
            return new RoleDefinitionExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'role_definition'));
        }
        const relation = this.value.roleDefinition;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof RoleDefinition)) {
            return new RoleDefinitionExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'role_definition'));
        }
        const target = relation instanceof RoleDefinition ? relation : undefined;
        return new RoleDefinitionExpression(target, this.root, path);
    }

    permissionDefinition(): PermissionDefinitionExpression {
        const path = this.path.member('permission_definition', 'permissionDefinition');
        if (this.notLoaded) {
            return new PermissionDefinitionExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new PermissionDefinitionExpression(undefined, this.root, path);
        if (!this.value.isLoaded('permissionDefinition')) {
            return new PermissionDefinitionExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'permission_definition'));
        }
        const relation = this.value.permissionDefinition;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof PermissionDefinition)) {
            return new PermissionDefinitionExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'permission_definition'));
        }
        const target = relation instanceof PermissionDefinition ? relation : undefined;
        return new PermissionDefinitionExpression(target, this.root, path);
    }

}

export class AccessChangeRecordExpression {
    constructor(
        private readonly value: AccessChangeRecord | null | undefined,
        private readonly root = 'AccessChangeRecord(null)',
        private readonly path = ExpressionPath.root('E.accessChangeRecord(<root>)', 'camelCase'),
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    eval(): AccessChangeRecord | null | undefined {
        if (this.notLoaded) throw this.notLoaded.terminal('eval()');
        return this.value;
    }

    id(): ValueExpression<string> {
        const path = this.path.member('id', 'id');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('id')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'id'),
            );
        }
        return new ValueExpression<string>(this.value.id);
    }

    actionCode(): ValueExpression<string> {
        const path = this.path.member('action_code', 'actionCode');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('actionCode')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'action_code'),
            );
        }
        return new ValueExpression<string>(this.value.actionCode);
    }

    resourceKind(): ValueExpression<string> {
        const path = this.path.member('resource_kind', 'resourceKind');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('resourceKind')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'resource_kind'),
            );
        }
        return new ValueExpression<string>(this.value.resourceKind);
    }

    resourceReference(): ValueExpression<string> {
        const path = this.path.member('resource_reference', 'resourceReference');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('resourceReference')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'resource_reference'),
            );
        }
        return new ValueExpression<string>(this.value.resourceReference);
    }

    previousSummary(): ValueExpression<string> {
        const path = this.path.member('previous_summary', 'previousSummary');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('previousSummary')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'previous_summary'),
            );
        }
        return new ValueExpression<string>(this.value.previousSummary);
    }

    nextSummary(): ValueExpression<string> {
        const path = this.path.member('next_summary', 'nextSummary');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('nextSummary')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'next_summary'),
            );
        }
        return new ValueExpression<string>(this.value.nextSummary);
    }

    reasonText(): ValueExpression<string> {
        const path = this.path.member('reason_text', 'reasonText');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('reasonText')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'reason_text'),
            );
        }
        return new ValueExpression<string>(this.value.reasonText);
    }

    requestReference(): ValueExpression<string> {
        const path = this.path.member('request_reference', 'requestReference');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('requestReference')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'request_reference'),
            );
        }
        return new ValueExpression<string>(this.value.requestReference);
    }

    createTime(): ValueExpression<string> {
        const path = this.path.member('create_time', 'createTime');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('createTime')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'create_time'),
            );
        }
        return new ValueExpression<string>(this.value.createTime);
    }

    updateTime(): ValueExpression<string> {
        const path = this.path.member('update_time', 'updateTime');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('updateTime')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'update_time'),
            );
        }
        return new ValueExpression<string>(this.value.updateTime);
    }

    version(): ValueExpression<EntityVersion> {
        const path = this.path.member('version', 'version');
        if (this.notLoaded) return ValueExpression.notLoaded<EntityVersion>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<EntityVersion>();
        if (!this.value.isLoaded('version')) {
            return ValueExpression.notLoaded<EntityVersion>(
                new TeaQLNotLoadedError(path.markMissing(), 'version'),
            );
        }
        return new ValueExpression<EntityVersion>(this.value.version);
    }

    tenantTeamId(): ValueExpression<string | number> {
        const path = this.path.member('tenant_team', 'tenantTeamId');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('tenantTeam')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'tenant_team'),
            );
        }
        const reference = this.value.tenantTeam;
        return new ValueExpression<string | number>(
            reference instanceof TenantTeam
                ? reference.id : reference as string | number | undefined,
        );
    }

    subjectUserId(): ValueExpression<string | number> {
        const path = this.path.member('subject_user', 'subjectUserId');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('subjectUser')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'subject_user'),
            );
        }
        const reference = this.value.subjectUser;
        return new ValueExpression<string | number>(
            reference instanceof UserAccount
                ? reference.id : reference as string | number | undefined,
        );
    }

    actionOperatorId(): ValueExpression<string | number> {
        const path = this.path.member('action_operator', 'actionOperatorId');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('actionOperator')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'action_operator'),
            );
        }
        const reference = this.value.actionOperator;
        return new ValueExpression<string | number>(
            reference instanceof UserAccount
                ? reference.id : reference as string | number | undefined,
        );
    }

    tenantTeam(): TenantTeamExpression {
        const path = this.path.member('tenant_team', 'tenantTeam');
        if (this.notLoaded) {
            return new TenantTeamExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new TenantTeamExpression(undefined, this.root, path);
        if (!this.value.isLoaded('tenantTeam')) {
            return new TenantTeamExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'tenant_team'));
        }
        const relation = this.value.tenantTeam;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof TenantTeam)) {
            return new TenantTeamExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'tenant_team'));
        }
        const target = relation instanceof TenantTeam ? relation : undefined;
        return new TenantTeamExpression(target, this.root, path);
    }

    subjectUser(): UserAccountExpression {
        const path = this.path.member('subject_user', 'subjectUser');
        if (this.notLoaded) {
            return new UserAccountExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new UserAccountExpression(undefined, this.root, path);
        if (!this.value.isLoaded('subjectUser')) {
            return new UserAccountExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'subject_user'));
        }
        const relation = this.value.subjectUser;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof UserAccount)) {
            return new UserAccountExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'subject_user'));
        }
        const target = relation instanceof UserAccount ? relation : undefined;
        return new UserAccountExpression(target, this.root, path);
    }

    actionOperator(): UserAccountExpression {
        const path = this.path.member('action_operator', 'actionOperator');
        if (this.notLoaded) {
            return new UserAccountExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new UserAccountExpression(undefined, this.root, path);
        if (!this.value.isLoaded('actionOperator')) {
            return new UserAccountExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'action_operator'));
        }
        const relation = this.value.actionOperator;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof UserAccount)) {
            return new UserAccountExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'action_operator'));
        }
        const target = relation instanceof UserAccount ? relation : undefined;
        return new UserAccountExpression(target, this.root, path);
    }

}

export class OwnershipTransferStateExpression {
    constructor(
        private readonly value: OwnershipTransferState | null | undefined,
        private readonly root = 'OwnershipTransferState(null)',
        private readonly path = ExpressionPath.root('E.ownershipTransferState(<root>)', 'camelCase'),
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    eval(): OwnershipTransferState | null | undefined {
        if (this.notLoaded) throw this.notLoaded.terminal('eval()');
        return this.value;
    }

    id(): ValueExpression<string> {
        const path = this.path.member('id', 'id');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('id')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'id'),
            );
        }
        return new ValueExpression<string>(this.value.id);
    }

    name(): ValueExpression<string> {
        const path = this.path.member('name', 'name');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('name')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'name'),
            );
        }
        return new ValueExpression<string>(this.value.name);
    }

    code(): ValueExpression<string> {
        const path = this.path.member('code', 'code');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('code')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'code'),
            );
        }
        return new ValueExpression<string>(this.value.code);
    }

    displayOrder(): ValueExpression<Decimal> {
        const path = this.path.member('display_order', 'displayOrder');
        if (this.notLoaded) return ValueExpression.notLoaded<Decimal>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<Decimal>();
        if (!this.value.isLoaded('displayOrder')) {
            return ValueExpression.notLoaded<Decimal>(
                new TeaQLNotLoadedError(path.markMissing(), 'display_order'),
            );
        }
        return new ValueExpression<Decimal>(this.value.displayOrder);
    }

    color(): ValueExpression<string> {
        const path = this.path.member('color', 'color');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('color')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'color'),
            );
        }
        return new ValueExpression<string>(this.value.color);
    }

    progress(): ValueExpression<Decimal> {
        const path = this.path.member('progress', 'progress');
        if (this.notLoaded) return ValueExpression.notLoaded<Decimal>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<Decimal>();
        if (!this.value.isLoaded('progress')) {
            return ValueExpression.notLoaded<Decimal>(
                new TeaQLNotLoadedError(path.markMissing(), 'progress'),
            );
        }
        return new ValueExpression<Decimal>(this.value.progress);
    }

    version(): ValueExpression<EntityVersion> {
        const path = this.path.member('version', 'version');
        if (this.notLoaded) return ValueExpression.notLoaded<EntityVersion>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<EntityVersion>();
        if (!this.value.isLoaded('version')) {
            return ValueExpression.notLoaded<EntityVersion>(
                new TeaQLNotLoadedError(path.markMissing(), 'version'),
            );
        }
        return new ValueExpression<EntityVersion>(this.value.version);
    }

    iamPlatformId(): ValueExpression<string | number> {
        const path = this.path.member('iam_platform', 'iamPlatformId');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('iamPlatform')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'iam_platform'),
            );
        }
        const reference = this.value.iamPlatform;
        return new ValueExpression<string | number>(
            reference instanceof IamPlatform
                ? reference.id : reference as string | number | undefined,
        );
    }

    iamPlatform(): IamPlatformExpression {
        const path = this.path.member('iam_platform', 'iamPlatform');
        if (this.notLoaded) {
            return new IamPlatformExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new IamPlatformExpression(undefined, this.root, path);
        if (!this.value.isLoaded('iamPlatform')) {
            return new IamPlatformExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'iam_platform'));
        }
        const relation = this.value.iamPlatform;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof IamPlatform)) {
            return new IamPlatformExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'iam_platform'));
        }
        const target = relation instanceof IamPlatform ? relation : undefined;
        return new IamPlatformExpression(target, this.root, path);
    }

    ownershipTransferList(): OwnershipTransferListExpression {
        const path = this.path.member('ownership_transfer_list', 'ownershipTransferList');
        if (this.notLoaded) {
            return new OwnershipTransferListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return OwnershipTransferListExpression.missing(this.root, path);
        if (!this.value.isLoaded('ownershipTransferList')) {
            return new OwnershipTransferListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'ownership_transfer_list'));
        }
        return new OwnershipTransferListExpression(
            this.value.ownershipTransferList(), this.root, path,
        );
    }
}

export class OwnershipTransferExpression {
    constructor(
        private readonly value: OwnershipTransfer | null | undefined,
        private readonly root = 'OwnershipTransfer(null)',
        private readonly path = ExpressionPath.root('E.ownershipTransfer(<root>)', 'camelCase'),
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    eval(): OwnershipTransfer | null | undefined {
        if (this.notLoaded) throw this.notLoaded.terminal('eval()');
        return this.value;
    }

    id(): ValueExpression<string> {
        const path = this.path.member('id', 'id');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('id')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'id'),
            );
        }
        return new ValueExpression<string>(this.value.id);
    }

    expiresAt(): ValueExpression<string> {
        const path = this.path.member('expires_at', 'expiresAt');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('expiresAt')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'expires_at'),
            );
        }
        return new ValueExpression<string>(this.value.expiresAt);
    }

    createTime(): ValueExpression<string> {
        const path = this.path.member('create_time', 'createTime');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('createTime')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'create_time'),
            );
        }
        return new ValueExpression<string>(this.value.createTime);
    }

    updateTime(): ValueExpression<string> {
        const path = this.path.member('update_time', 'updateTime');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('updateTime')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'update_time'),
            );
        }
        return new ValueExpression<string>(this.value.updateTime);
    }

    version(): ValueExpression<EntityVersion> {
        const path = this.path.member('version', 'version');
        if (this.notLoaded) return ValueExpression.notLoaded<EntityVersion>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<EntityVersion>();
        if (!this.value.isLoaded('version')) {
            return ValueExpression.notLoaded<EntityVersion>(
                new TeaQLNotLoadedError(path.markMissing(), 'version'),
            );
        }
        return new ValueExpression<EntityVersion>(this.value.version);
    }

    tenantTeamId(): ValueExpression<string | number> {
        const path = this.path.member('tenant_team', 'tenantTeamId');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('tenantTeam')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'tenant_team'),
            );
        }
        const reference = this.value.tenantTeam;
        return new ValueExpression<string | number>(
            reference instanceof TenantTeam
                ? reference.id : reference as string | number | undefined,
        );
    }

    initiatingOwnerId(): ValueExpression<string | number> {
        const path = this.path.member('initiating_owner', 'initiatingOwnerId');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('initiatingOwner')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'initiating_owner'),
            );
        }
        const reference = this.value.initiatingOwner;
        return new ValueExpression<string | number>(
            reference instanceof UserAccount
                ? reference.id : reference as string | number | undefined,
        );
    }

    recipientUserId(): ValueExpression<string | number> {
        const path = this.path.member('recipient_user', 'recipientUserId');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('recipientUser')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'recipient_user'),
            );
        }
        const reference = this.value.recipientUser;
        return new ValueExpression<string | number>(
            reference instanceof UserAccount
                ? reference.id : reference as string | number | undefined,
        );
    }

    recipientMembershipId(): ValueExpression<string | number> {
        const path = this.path.member('recipient_membership', 'recipientMembershipId');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('recipientMembership')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'recipient_membership'),
            );
        }
        const reference = this.value.recipientMembership;
        return new ValueExpression<string | number>(
            reference instanceof TeamMembership
                ? reference.id : reference as string | number | undefined,
        );
    }

    transferStateId(): ValueExpression<string | number> {
        const path = this.path.member('transfer_state', 'transferStateId');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('transferState')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'transfer_state'),
            );
        }
        const reference = this.value.transferState;
        return new ValueExpression<string | number>(
            reference instanceof OwnershipTransferState
                ? reference.id : reference as string | number | undefined,
        );
    }

    tenantTeam(): TenantTeamExpression {
        const path = this.path.member('tenant_team', 'tenantTeam');
        if (this.notLoaded) {
            return new TenantTeamExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new TenantTeamExpression(undefined, this.root, path);
        if (!this.value.isLoaded('tenantTeam')) {
            return new TenantTeamExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'tenant_team'));
        }
        const relation = this.value.tenantTeam;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof TenantTeam)) {
            return new TenantTeamExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'tenant_team'));
        }
        const target = relation instanceof TenantTeam ? relation : undefined;
        return new TenantTeamExpression(target, this.root, path);
    }

    initiatingOwner(): UserAccountExpression {
        const path = this.path.member('initiating_owner', 'initiatingOwner');
        if (this.notLoaded) {
            return new UserAccountExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new UserAccountExpression(undefined, this.root, path);
        if (!this.value.isLoaded('initiatingOwner')) {
            return new UserAccountExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'initiating_owner'));
        }
        const relation = this.value.initiatingOwner;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof UserAccount)) {
            return new UserAccountExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'initiating_owner'));
        }
        const target = relation instanceof UserAccount ? relation : undefined;
        return new UserAccountExpression(target, this.root, path);
    }

    recipientUser(): UserAccountExpression {
        const path = this.path.member('recipient_user', 'recipientUser');
        if (this.notLoaded) {
            return new UserAccountExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new UserAccountExpression(undefined, this.root, path);
        if (!this.value.isLoaded('recipientUser')) {
            return new UserAccountExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'recipient_user'));
        }
        const relation = this.value.recipientUser;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof UserAccount)) {
            return new UserAccountExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'recipient_user'));
        }
        const target = relation instanceof UserAccount ? relation : undefined;
        return new UserAccountExpression(target, this.root, path);
    }

    recipientMembership(): TeamMembershipExpression {
        const path = this.path.member('recipient_membership', 'recipientMembership');
        if (this.notLoaded) {
            return new TeamMembershipExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new TeamMembershipExpression(undefined, this.root, path);
        if (!this.value.isLoaded('recipientMembership')) {
            return new TeamMembershipExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'recipient_membership'));
        }
        const relation = this.value.recipientMembership;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof TeamMembership)) {
            return new TeamMembershipExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'recipient_membership'));
        }
        const target = relation instanceof TeamMembership ? relation : undefined;
        return new TeamMembershipExpression(target, this.root, path);
    }

    transferState(): OwnershipTransferStateExpression {
        const path = this.path.member('transfer_state', 'transferState');
        if (this.notLoaded) {
            return new OwnershipTransferStateExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new OwnershipTransferStateExpression(undefined, this.root, path);
        if (!this.value.isLoaded('transferState')) {
            return new OwnershipTransferStateExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'transfer_state'));
        }
        const relation = this.value.transferState;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof OwnershipTransferState)) {
            return new OwnershipTransferStateExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'transfer_state'));
        }
        const target = relation instanceof OwnershipTransferState ? relation : undefined;
        return new OwnershipTransferStateExpression(target, this.root, path);
    }

}

export class LoginSessionExpression {
    constructor(
        private readonly value: LoginSession | null | undefined,
        private readonly root = 'LoginSession(null)',
        private readonly path = ExpressionPath.root('E.loginSession(<root>)', 'camelCase'),
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    eval(): LoginSession | null | undefined {
        if (this.notLoaded) throw this.notLoaded.terminal('eval()');
        return this.value;
    }

    id(): ValueExpression<string> {
        const path = this.path.member('id', 'id');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('id')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'id'),
            );
        }
        return new ValueExpression<string>(this.value.id);
    }

    sessionDigest(): ValueExpression<string> {
        const path = this.path.member('session_digest', 'sessionDigest');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('sessionDigest')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'session_digest'),
            );
        }
        return new ValueExpression<string>(this.value.sessionDigest);
    }

    expiresAt(): ValueExpression<string> {
        const path = this.path.member('expires_at', 'expiresAt');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('expiresAt')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'expires_at'),
            );
        }
        return new ValueExpression<string>(this.value.expiresAt);
    }

    revokedFlag(): ValueExpression<boolean> {
        const path = this.path.member('revoked_flag', 'revokedFlag');
        if (this.notLoaded) return ValueExpression.notLoaded<boolean>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<boolean>();
        if (!this.value.isLoaded('revokedFlag')) {
            return ValueExpression.notLoaded<boolean>(
                new TeaQLNotLoadedError(path.markMissing(), 'revoked_flag'),
            );
        }
        return new ValueExpression<boolean>(this.value.revokedFlag);
    }

    createTime(): ValueExpression<string> {
        const path = this.path.member('create_time', 'createTime');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('createTime')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'create_time'),
            );
        }
        return new ValueExpression<string>(this.value.createTime);
    }

    updateTime(): ValueExpression<string> {
        const path = this.path.member('update_time', 'updateTime');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('updateTime')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'update_time'),
            );
        }
        return new ValueExpression<string>(this.value.updateTime);
    }

    version(): ValueExpression<EntityVersion> {
        const path = this.path.member('version', 'version');
        if (this.notLoaded) return ValueExpression.notLoaded<EntityVersion>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<EntityVersion>();
        if (!this.value.isLoaded('version')) {
            return ValueExpression.notLoaded<EntityVersion>(
                new TeaQLNotLoadedError(path.markMissing(), 'version'),
            );
        }
        return new ValueExpression<EntityVersion>(this.value.version);
    }

    userAccountId(): ValueExpression<string | number> {
        const path = this.path.member('user_account', 'userAccountId');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('userAccount')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'user_account'),
            );
        }
        const reference = this.value.userAccount;
        return new ValueExpression<string | number>(
            reference instanceof UserAccount
                ? reference.id : reference as string | number | undefined,
        );
    }

    userAccount(): UserAccountExpression {
        const path = this.path.member('user_account', 'userAccount');
        if (this.notLoaded) {
            return new UserAccountExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new UserAccountExpression(undefined, this.root, path);
        if (!this.value.isLoaded('userAccount')) {
            return new UserAccountExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'user_account'));
        }
        const relation = this.value.userAccount;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof UserAccount)) {
            return new UserAccountExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'user_account'));
        }
        const target = relation instanceof UserAccount ? relation : undefined;
        return new UserAccountExpression(target, this.root, path);
    }

}

export class OauthFlowExpression {
    constructor(
        private readonly value: OauthFlow | null | undefined,
        private readonly root = 'OauthFlow(null)',
        private readonly path = ExpressionPath.root('E.oauthFlow(<root>)', 'camelCase'),
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    eval(): OauthFlow | null | undefined {
        if (this.notLoaded) throw this.notLoaded.terminal('eval()');
        return this.value;
    }

    id(): ValueExpression<string> {
        const path = this.path.member('id', 'id');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('id')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'id'),
            );
        }
        return new ValueExpression<string>(this.value.id);
    }

    stateDigest(): ValueExpression<string> {
        const path = this.path.member('state_digest', 'stateDigest');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('stateDigest')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'state_digest'),
            );
        }
        return new ValueExpression<string>(this.value.stateDigest);
    }

    browserDigest(): ValueExpression<string> {
        const path = this.path.member('browser_digest', 'browserDigest');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('browserDigest')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'browser_digest'),
            );
        }
        return new ValueExpression<string>(this.value.browserDigest);
    }

    proofChallenge(): ValueExpression<string> {
        const path = this.path.member('proof_challenge', 'proofChallenge');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('proofChallenge')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'proof_challenge'),
            );
        }
        return new ValueExpression<string>(this.value.proofChallenge);
    }

    expiresAt(): ValueExpression<string> {
        const path = this.path.member('expires_at', 'expiresAt');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('expiresAt')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'expires_at'),
            );
        }
        return new ValueExpression<string>(this.value.expiresAt);
    }

    consumedFlag(): ValueExpression<boolean> {
        const path = this.path.member('consumed_flag', 'consumedFlag');
        if (this.notLoaded) return ValueExpression.notLoaded<boolean>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<boolean>();
        if (!this.value.isLoaded('consumedFlag')) {
            return ValueExpression.notLoaded<boolean>(
                new TeaQLNotLoadedError(path.markMissing(), 'consumed_flag'),
            );
        }
        return new ValueExpression<boolean>(this.value.consumedFlag);
    }

    createTime(): ValueExpression<string> {
        const path = this.path.member('create_time', 'createTime');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('createTime')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'create_time'),
            );
        }
        return new ValueExpression<string>(this.value.createTime);
    }

    updateTime(): ValueExpression<string> {
        const path = this.path.member('update_time', 'updateTime');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('updateTime')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'update_time'),
            );
        }
        return new ValueExpression<string>(this.value.updateTime);
    }

    version(): ValueExpression<EntityVersion> {
        const path = this.path.member('version', 'version');
        if (this.notLoaded) return ValueExpression.notLoaded<EntityVersion>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<EntityVersion>();
        if (!this.value.isLoaded('version')) {
            return ValueExpression.notLoaded<EntityVersion>(
                new TeaQLNotLoadedError(path.markMissing(), 'version'),
            );
        }
        return new ValueExpression<EntityVersion>(this.value.version);
    }

    iamPlatformId(): ValueExpression<string | number> {
        const path = this.path.member('iam_platform', 'iamPlatformId');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('iamPlatform')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'iam_platform'),
            );
        }
        const reference = this.value.iamPlatform;
        return new ValueExpression<string | number>(
            reference instanceof IamPlatform
                ? reference.id : reference as string | number | undefined,
        );
    }

    iamPlatform(): IamPlatformExpression {
        const path = this.path.member('iam_platform', 'iamPlatform');
        if (this.notLoaded) {
            return new IamPlatformExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new IamPlatformExpression(undefined, this.root, path);
        if (!this.value.isLoaded('iamPlatform')) {
            return new IamPlatformExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'iam_platform'));
        }
        const relation = this.value.iamPlatform;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof IamPlatform)) {
            return new IamPlatformExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'iam_platform'));
        }
        const target = relation instanceof IamPlatform ? relation : undefined;
        return new IamPlatformExpression(target, this.root, path);
    }

}

export class AuthenticationEventExpression {
    constructor(
        private readonly value: AuthenticationEvent | null | undefined,
        private readonly root = 'AuthenticationEvent(null)',
        private readonly path = ExpressionPath.root('E.authenticationEvent(<root>)', 'camelCase'),
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    eval(): AuthenticationEvent | null | undefined {
        if (this.notLoaded) throw this.notLoaded.terminal('eval()');
        return this.value;
    }

    id(): ValueExpression<string> {
        const path = this.path.member('id', 'id');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('id')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'id'),
            );
        }
        return new ValueExpression<string>(this.value.id);
    }

    eventCode(): ValueExpression<string> {
        const path = this.path.member('event_code', 'eventCode');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('eventCode')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'event_code'),
            );
        }
        return new ValueExpression<string>(this.value.eventCode);
    }

    outcomeCode(): ValueExpression<string> {
        const path = this.path.member('outcome_code', 'outcomeCode');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('outcomeCode')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'outcome_code'),
            );
        }
        return new ValueExpression<string>(this.value.outcomeCode);
    }

    reasonCode(): ValueExpression<string> {
        const path = this.path.member('reason_code', 'reasonCode');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('reasonCode')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'reason_code'),
            );
        }
        return new ValueExpression<string>(this.value.reasonCode);
    }

    authenticationMethod(): ValueExpression<string> {
        const path = this.path.member('authentication_method', 'authenticationMethod');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('authenticationMethod')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'authentication_method'),
            );
        }
        return new ValueExpression<string>(this.value.authenticationMethod);
    }

    requestReference(): ValueExpression<string> {
        const path = this.path.member('request_reference', 'requestReference');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('requestReference')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'request_reference'),
            );
        }
        return new ValueExpression<string>(this.value.requestReference);
    }

    createTime(): ValueExpression<string> {
        const path = this.path.member('create_time', 'createTime');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('createTime')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'create_time'),
            );
        }
        return new ValueExpression<string>(this.value.createTime);
    }

    updateTime(): ValueExpression<string> {
        const path = this.path.member('update_time', 'updateTime');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('updateTime')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'update_time'),
            );
        }
        return new ValueExpression<string>(this.value.updateTime);
    }

    version(): ValueExpression<EntityVersion> {
        const path = this.path.member('version', 'version');
        if (this.notLoaded) return ValueExpression.notLoaded<EntityVersion>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<EntityVersion>();
        if (!this.value.isLoaded('version')) {
            return ValueExpression.notLoaded<EntityVersion>(
                new TeaQLNotLoadedError(path.markMissing(), 'version'),
            );
        }
        return new ValueExpression<EntityVersion>(this.value.version);
    }

    iamPlatformId(): ValueExpression<string | number> {
        const path = this.path.member('iam_platform', 'iamPlatformId');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('iamPlatform')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'iam_platform'),
            );
        }
        const reference = this.value.iamPlatform;
        return new ValueExpression<string | number>(
            reference instanceof IamPlatform
                ? reference.id : reference as string | number | undefined,
        );
    }

    userAccountId(): ValueExpression<string | number> {
        const path = this.path.member('user_account', 'userAccountId');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('userAccount')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'user_account'),
            );
        }
        const reference = this.value.userAccount;
        return new ValueExpression<string | number>(
            reference instanceof UserAccount
                ? reference.id : reference as string | number | undefined,
        );
    }

    iamPlatform(): IamPlatformExpression {
        const path = this.path.member('iam_platform', 'iamPlatform');
        if (this.notLoaded) {
            return new IamPlatformExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new IamPlatformExpression(undefined, this.root, path);
        if (!this.value.isLoaded('iamPlatform')) {
            return new IamPlatformExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'iam_platform'));
        }
        const relation = this.value.iamPlatform;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof IamPlatform)) {
            return new IamPlatformExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'iam_platform'));
        }
        const target = relation instanceof IamPlatform ? relation : undefined;
        return new IamPlatformExpression(target, this.root, path);
    }

    userAccount(): UserAccountExpression {
        const path = this.path.member('user_account', 'userAccount');
        if (this.notLoaded) {
            return new UserAccountExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new UserAccountExpression(undefined, this.root, path);
        if (!this.value.isLoaded('userAccount')) {
            return new UserAccountExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'user_account'));
        }
        const relation = this.value.userAccount;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof UserAccount)) {
            return new UserAccountExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'user_account'));
        }
        const target = relation instanceof UserAccount ? relation : undefined;
        return new UserAccountExpression(target, this.root, path);
    }

}

export class InvitationStateExpression {
    constructor(
        private readonly value: InvitationState | null | undefined,
        private readonly root = 'InvitationState(null)',
        private readonly path = ExpressionPath.root('E.invitationState(<root>)', 'camelCase'),
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    eval(): InvitationState | null | undefined {
        if (this.notLoaded) throw this.notLoaded.terminal('eval()');
        return this.value;
    }

    id(): ValueExpression<string> {
        const path = this.path.member('id', 'id');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('id')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'id'),
            );
        }
        return new ValueExpression<string>(this.value.id);
    }

    name(): ValueExpression<string> {
        const path = this.path.member('name', 'name');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('name')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'name'),
            );
        }
        return new ValueExpression<string>(this.value.name);
    }

    code(): ValueExpression<string> {
        const path = this.path.member('code', 'code');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('code')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'code'),
            );
        }
        return new ValueExpression<string>(this.value.code);
    }

    displayOrder(): ValueExpression<Decimal> {
        const path = this.path.member('display_order', 'displayOrder');
        if (this.notLoaded) return ValueExpression.notLoaded<Decimal>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<Decimal>();
        if (!this.value.isLoaded('displayOrder')) {
            return ValueExpression.notLoaded<Decimal>(
                new TeaQLNotLoadedError(path.markMissing(), 'display_order'),
            );
        }
        return new ValueExpression<Decimal>(this.value.displayOrder);
    }

    color(): ValueExpression<string> {
        const path = this.path.member('color', 'color');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('color')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'color'),
            );
        }
        return new ValueExpression<string>(this.value.color);
    }

    progress(): ValueExpression<Decimal> {
        const path = this.path.member('progress', 'progress');
        if (this.notLoaded) return ValueExpression.notLoaded<Decimal>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<Decimal>();
        if (!this.value.isLoaded('progress')) {
            return ValueExpression.notLoaded<Decimal>(
                new TeaQLNotLoadedError(path.markMissing(), 'progress'),
            );
        }
        return new ValueExpression<Decimal>(this.value.progress);
    }

    version(): ValueExpression<EntityVersion> {
        const path = this.path.member('version', 'version');
        if (this.notLoaded) return ValueExpression.notLoaded<EntityVersion>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<EntityVersion>();
        if (!this.value.isLoaded('version')) {
            return ValueExpression.notLoaded<EntityVersion>(
                new TeaQLNotLoadedError(path.markMissing(), 'version'),
            );
        }
        return new ValueExpression<EntityVersion>(this.value.version);
    }

    iamPlatformId(): ValueExpression<string | number> {
        const path = this.path.member('iam_platform', 'iamPlatformId');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('iamPlatform')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'iam_platform'),
            );
        }
        const reference = this.value.iamPlatform;
        return new ValueExpression<string | number>(
            reference instanceof IamPlatform
                ? reference.id : reference as string | number | undefined,
        );
    }

    iamPlatform(): IamPlatformExpression {
        const path = this.path.member('iam_platform', 'iamPlatform');
        if (this.notLoaded) {
            return new IamPlatformExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new IamPlatformExpression(undefined, this.root, path);
        if (!this.value.isLoaded('iamPlatform')) {
            return new IamPlatformExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'iam_platform'));
        }
        const relation = this.value.iamPlatform;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof IamPlatform)) {
            return new IamPlatformExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'iam_platform'));
        }
        const target = relation instanceof IamPlatform ? relation : undefined;
        return new IamPlatformExpression(target, this.root, path);
    }

    teamInvitationList(): TeamInvitationListExpression {
        const path = this.path.member('team_invitation_list', 'teamInvitationList');
        if (this.notLoaded) {
            return new TeamInvitationListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return TeamInvitationListExpression.missing(this.root, path);
        if (!this.value.isLoaded('teamInvitationList')) {
            return new TeamInvitationListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'team_invitation_list'));
        }
        return new TeamInvitationListExpression(
            this.value.teamInvitationList(), this.root, path,
        );
    }
}

export class TeamInvitationExpression {
    constructor(
        private readonly value: TeamInvitation | null | undefined,
        private readonly root = 'TeamInvitation(null)',
        private readonly path = ExpressionPath.root('E.teamInvitation(<root>)', 'camelCase'),
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    eval(): TeamInvitation | null | undefined {
        if (this.notLoaded) throw this.notLoaded.terminal('eval()');
        return this.value;
    }

    id(): ValueExpression<string> {
        const path = this.path.member('id', 'id');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('id')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'id'),
            );
        }
        return new ValueExpression<string>(this.value.id);
    }

    invitedEmail(): ValueExpression<string> {
        const path = this.path.member('invited_email', 'invitedEmail');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('invitedEmail')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'invited_email'),
            );
        }
        return new ValueExpression<string>(this.value.invitedEmail);
    }

    invitationDigest(): ValueExpression<string> {
        const path = this.path.member('invitation_digest', 'invitationDigest');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('invitationDigest')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'invitation_digest'),
            );
        }
        return new ValueExpression<string>(this.value.invitationDigest);
    }

    expiresAt(): ValueExpression<string> {
        const path = this.path.member('expires_at', 'expiresAt');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('expiresAt')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'expires_at'),
            );
        }
        return new ValueExpression<string>(this.value.expiresAt);
    }

    createTime(): ValueExpression<string> {
        const path = this.path.member('create_time', 'createTime');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('createTime')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'create_time'),
            );
        }
        return new ValueExpression<string>(this.value.createTime);
    }

    updateTime(): ValueExpression<string> {
        const path = this.path.member('update_time', 'updateTime');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('updateTime')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'update_time'),
            );
        }
        return new ValueExpression<string>(this.value.updateTime);
    }

    version(): ValueExpression<EntityVersion> {
        const path = this.path.member('version', 'version');
        if (this.notLoaded) return ValueExpression.notLoaded<EntityVersion>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<EntityVersion>();
        if (!this.value.isLoaded('version')) {
            return ValueExpression.notLoaded<EntityVersion>(
                new TeaQLNotLoadedError(path.markMissing(), 'version'),
            );
        }
        return new ValueExpression<EntityVersion>(this.value.version);
    }

    tenantTeamId(): ValueExpression<string | number> {
        const path = this.path.member('tenant_team', 'tenantTeamId');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('tenantTeam')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'tenant_team'),
            );
        }
        const reference = this.value.tenantTeam;
        return new ValueExpression<string | number>(
            reference instanceof TenantTeam
                ? reference.id : reference as string | number | undefined,
        );
    }

    invitedById(): ValueExpression<string | number> {
        const path = this.path.member('invited_by', 'invitedById');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('invitedBy')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'invited_by'),
            );
        }
        const reference = this.value.invitedBy;
        return new ValueExpression<string | number>(
            reference instanceof UserAccount
                ? reference.id : reference as string | number | undefined,
        );
    }

    intendedRoleId(): ValueExpression<string | number> {
        const path = this.path.member('intended_role', 'intendedRoleId');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('intendedRole')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'intended_role'),
            );
        }
        const reference = this.value.intendedRole;
        return new ValueExpression<string | number>(
            reference instanceof RoleDefinition
                ? reference.id : reference as string | number | undefined,
        );
    }

    invitationStateId(): ValueExpression<string | number> {
        const path = this.path.member('invitation_state', 'invitationStateId');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('invitationState')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'invitation_state'),
            );
        }
        const reference = this.value.invitationState;
        return new ValueExpression<string | number>(
            reference instanceof InvitationState
                ? reference.id : reference as string | number | undefined,
        );
    }

    acceptedById(): ValueExpression<string | number> {
        const path = this.path.member('accepted_by', 'acceptedById');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('acceptedBy')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'accepted_by'),
            );
        }
        const reference = this.value.acceptedBy;
        return new ValueExpression<string | number>(
            reference instanceof UserAccount
                ? reference.id : reference as string | number | undefined,
        );
    }

    tenantTeam(): TenantTeamExpression {
        const path = this.path.member('tenant_team', 'tenantTeam');
        if (this.notLoaded) {
            return new TenantTeamExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new TenantTeamExpression(undefined, this.root, path);
        if (!this.value.isLoaded('tenantTeam')) {
            return new TenantTeamExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'tenant_team'));
        }
        const relation = this.value.tenantTeam;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof TenantTeam)) {
            return new TenantTeamExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'tenant_team'));
        }
        const target = relation instanceof TenantTeam ? relation : undefined;
        return new TenantTeamExpression(target, this.root, path);
    }

    invitedBy(): UserAccountExpression {
        const path = this.path.member('invited_by', 'invitedBy');
        if (this.notLoaded) {
            return new UserAccountExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new UserAccountExpression(undefined, this.root, path);
        if (!this.value.isLoaded('invitedBy')) {
            return new UserAccountExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'invited_by'));
        }
        const relation = this.value.invitedBy;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof UserAccount)) {
            return new UserAccountExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'invited_by'));
        }
        const target = relation instanceof UserAccount ? relation : undefined;
        return new UserAccountExpression(target, this.root, path);
    }

    intendedRole(): RoleDefinitionExpression {
        const path = this.path.member('intended_role', 'intendedRole');
        if (this.notLoaded) {
            return new RoleDefinitionExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new RoleDefinitionExpression(undefined, this.root, path);
        if (!this.value.isLoaded('intendedRole')) {
            return new RoleDefinitionExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'intended_role'));
        }
        const relation = this.value.intendedRole;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof RoleDefinition)) {
            return new RoleDefinitionExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'intended_role'));
        }
        const target = relation instanceof RoleDefinition ? relation : undefined;
        return new RoleDefinitionExpression(target, this.root, path);
    }

    invitationState(): InvitationStateExpression {
        const path = this.path.member('invitation_state', 'invitationState');
        if (this.notLoaded) {
            return new InvitationStateExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new InvitationStateExpression(undefined, this.root, path);
        if (!this.value.isLoaded('invitationState')) {
            return new InvitationStateExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'invitation_state'));
        }
        const relation = this.value.invitationState;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof InvitationState)) {
            return new InvitationStateExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'invitation_state'));
        }
        const target = relation instanceof InvitationState ? relation : undefined;
        return new InvitationStateExpression(target, this.root, path);
    }

    acceptedBy(): UserAccountExpression {
        const path = this.path.member('accepted_by', 'acceptedBy');
        if (this.notLoaded) {
            return new UserAccountExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new UserAccountExpression(undefined, this.root, path);
        if (!this.value.isLoaded('acceptedBy')) {
            return new UserAccountExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'accepted_by'));
        }
        const relation = this.value.acceptedBy;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof UserAccount)) {
            return new UserAccountExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'accepted_by'));
        }
        const target = relation instanceof UserAccount ? relation : undefined;
        return new UserAccountExpression(target, this.root, path);
    }

}

export class IamPlatformListExpression {
    constructor(
        private readonly items: readonly IamPlatform[],
        private readonly root = 'IamPlatform(null)',
        private readonly path = ExpressionPath.root('E.entity(<root>)', 'camelCase'),
        private readonly present = true,
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    static missing(root?: string, path = ExpressionPath.root('E.entity(<root>)', 'camelCase')): IamPlatformListExpression {
        return new IamPlatformListExpression([], root, path, false);
    }

    size(): ValueExpression<number> {
        if (this.notLoaded) return ValueExpression.notLoaded<number>(this.notLoaded.withPath(this.path.operation('size()')));
        return this.present
            ? new ValueExpression<number>(this.items.length)
            : ValueExpression.missing<number>();
    }

    first(): IamPlatformExpression {
        return this.item(0, true);
    }

    get(index: number): IamPlatformExpression {
        return this.item(index, false);
    }

    private item(index: number, first: boolean): IamPlatformExpression {
        const itemPath = this.path.index(index, first);
        if (this.notLoaded) {
            return new IamPlatformExpression(undefined, this.root, itemPath, this.notLoaded.withPath(itemPath));
        }
        return !this.present || index < 0 || index >= this.items.length
            ? new IamPlatformExpression(undefined, this.root, itemPath)
            : new IamPlatformExpression(this.items[index], this.root, itemPath);
    }
}

export class AccountStateListExpression {
    constructor(
        private readonly items: readonly AccountState[],
        private readonly root = 'AccountState(null)',
        private readonly path = ExpressionPath.root('E.entity(<root>)', 'camelCase'),
        private readonly present = true,
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    static missing(root?: string, path = ExpressionPath.root('E.entity(<root>)', 'camelCase')): AccountStateListExpression {
        return new AccountStateListExpression([], root, path, false);
    }

    size(): ValueExpression<number> {
        if (this.notLoaded) return ValueExpression.notLoaded<number>(this.notLoaded.withPath(this.path.operation('size()')));
        return this.present
            ? new ValueExpression<number>(this.items.length)
            : ValueExpression.missing<number>();
    }

    first(): AccountStateExpression {
        return this.item(0, true);
    }

    get(index: number): AccountStateExpression {
        return this.item(index, false);
    }

    private item(index: number, first: boolean): AccountStateExpression {
        const itemPath = this.path.index(index, first);
        if (this.notLoaded) {
            return new AccountStateExpression(undefined, this.root, itemPath, this.notLoaded.withPath(itemPath));
        }
        return !this.present || index < 0 || index >= this.items.length
            ? new AccountStateExpression(undefined, this.root, itemPath)
            : new AccountStateExpression(this.items[index], this.root, itemPath);
    }
}

export class TeamStateListExpression {
    constructor(
        private readonly items: readonly TeamState[],
        private readonly root = 'TeamState(null)',
        private readonly path = ExpressionPath.root('E.entity(<root>)', 'camelCase'),
        private readonly present = true,
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    static missing(root?: string, path = ExpressionPath.root('E.entity(<root>)', 'camelCase')): TeamStateListExpression {
        return new TeamStateListExpression([], root, path, false);
    }

    size(): ValueExpression<number> {
        if (this.notLoaded) return ValueExpression.notLoaded<number>(this.notLoaded.withPath(this.path.operation('size()')));
        return this.present
            ? new ValueExpression<number>(this.items.length)
            : ValueExpression.missing<number>();
    }

    first(): TeamStateExpression {
        return this.item(0, true);
    }

    get(index: number): TeamStateExpression {
        return this.item(index, false);
    }

    private item(index: number, first: boolean): TeamStateExpression {
        const itemPath = this.path.index(index, first);
        if (this.notLoaded) {
            return new TeamStateExpression(undefined, this.root, itemPath, this.notLoaded.withPath(itemPath));
        }
        return !this.present || index < 0 || index >= this.items.length
            ? new TeamStateExpression(undefined, this.root, itemPath)
            : new TeamStateExpression(this.items[index], this.root, itemPath);
    }
}

export class MembershipStateListExpression {
    constructor(
        private readonly items: readonly MembershipState[],
        private readonly root = 'MembershipState(null)',
        private readonly path = ExpressionPath.root('E.entity(<root>)', 'camelCase'),
        private readonly present = true,
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    static missing(root?: string, path = ExpressionPath.root('E.entity(<root>)', 'camelCase')): MembershipStateListExpression {
        return new MembershipStateListExpression([], root, path, false);
    }

    size(): ValueExpression<number> {
        if (this.notLoaded) return ValueExpression.notLoaded<number>(this.notLoaded.withPath(this.path.operation('size()')));
        return this.present
            ? new ValueExpression<number>(this.items.length)
            : ValueExpression.missing<number>();
    }

    first(): MembershipStateExpression {
        return this.item(0, true);
    }

    get(index: number): MembershipStateExpression {
        return this.item(index, false);
    }

    private item(index: number, first: boolean): MembershipStateExpression {
        const itemPath = this.path.index(index, first);
        if (this.notLoaded) {
            return new MembershipStateExpression(undefined, this.root, itemPath, this.notLoaded.withPath(itemPath));
        }
        return !this.present || index < 0 || index >= this.items.length
            ? new MembershipStateExpression(undefined, this.root, itemPath)
            : new MembershipStateExpression(this.items[index], this.root, itemPath);
    }
}

export class RoleDefinitionListExpression {
    constructor(
        private readonly items: readonly RoleDefinition[],
        private readonly root = 'RoleDefinition(null)',
        private readonly path = ExpressionPath.root('E.entity(<root>)', 'camelCase'),
        private readonly present = true,
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    static missing(root?: string, path = ExpressionPath.root('E.entity(<root>)', 'camelCase')): RoleDefinitionListExpression {
        return new RoleDefinitionListExpression([], root, path, false);
    }

    size(): ValueExpression<number> {
        if (this.notLoaded) return ValueExpression.notLoaded<number>(this.notLoaded.withPath(this.path.operation('size()')));
        return this.present
            ? new ValueExpression<number>(this.items.length)
            : ValueExpression.missing<number>();
    }

    first(): RoleDefinitionExpression {
        return this.item(0, true);
    }

    get(index: number): RoleDefinitionExpression {
        return this.item(index, false);
    }

    private item(index: number, first: boolean): RoleDefinitionExpression {
        const itemPath = this.path.index(index, first);
        if (this.notLoaded) {
            return new RoleDefinitionExpression(undefined, this.root, itemPath, this.notLoaded.withPath(itemPath));
        }
        return !this.present || index < 0 || index >= this.items.length
            ? new RoleDefinitionExpression(undefined, this.root, itemPath)
            : new RoleDefinitionExpression(this.items[index], this.root, itemPath);
    }
}

export class UserAccountListExpression {
    constructor(
        private readonly items: readonly UserAccount[],
        private readonly root = 'UserAccount(null)',
        private readonly path = ExpressionPath.root('E.entity(<root>)', 'camelCase'),
        private readonly present = true,
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    static missing(root?: string, path = ExpressionPath.root('E.entity(<root>)', 'camelCase')): UserAccountListExpression {
        return new UserAccountListExpression([], root, path, false);
    }

    size(): ValueExpression<number> {
        if (this.notLoaded) return ValueExpression.notLoaded<number>(this.notLoaded.withPath(this.path.operation('size()')));
        return this.present
            ? new ValueExpression<number>(this.items.length)
            : ValueExpression.missing<number>();
    }

    first(): UserAccountExpression {
        return this.item(0, true);
    }

    get(index: number): UserAccountExpression {
        return this.item(index, false);
    }

    private item(index: number, first: boolean): UserAccountExpression {
        const itemPath = this.path.index(index, first);
        if (this.notLoaded) {
            return new UserAccountExpression(undefined, this.root, itemPath, this.notLoaded.withPath(itemPath));
        }
        return !this.present || index < 0 || index >= this.items.length
            ? new UserAccountExpression(undefined, this.root, itemPath)
            : new UserAccountExpression(this.items[index], this.root, itemPath);
    }
}

export class TenantTeamListExpression {
    constructor(
        private readonly items: readonly TenantTeam[],
        private readonly root = 'TenantTeam(null)',
        private readonly path = ExpressionPath.root('E.entity(<root>)', 'camelCase'),
        private readonly present = true,
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    static missing(root?: string, path = ExpressionPath.root('E.entity(<root>)', 'camelCase')): TenantTeamListExpression {
        return new TenantTeamListExpression([], root, path, false);
    }

    size(): ValueExpression<number> {
        if (this.notLoaded) return ValueExpression.notLoaded<number>(this.notLoaded.withPath(this.path.operation('size()')));
        return this.present
            ? new ValueExpression<number>(this.items.length)
            : ValueExpression.missing<number>();
    }

    first(): TenantTeamExpression {
        return this.item(0, true);
    }

    get(index: number): TenantTeamExpression {
        return this.item(index, false);
    }

    private item(index: number, first: boolean): TenantTeamExpression {
        const itemPath = this.path.index(index, first);
        if (this.notLoaded) {
            return new TenantTeamExpression(undefined, this.root, itemPath, this.notLoaded.withPath(itemPath));
        }
        return !this.present || index < 0 || index >= this.items.length
            ? new TenantTeamExpression(undefined, this.root, itemPath)
            : new TenantTeamExpression(this.items[index], this.root, itemPath);
    }
}

export class TeamMembershipListExpression {
    constructor(
        private readonly items: readonly TeamMembership[],
        private readonly root = 'TeamMembership(null)',
        private readonly path = ExpressionPath.root('E.entity(<root>)', 'camelCase'),
        private readonly present = true,
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    static missing(root?: string, path = ExpressionPath.root('E.entity(<root>)', 'camelCase')): TeamMembershipListExpression {
        return new TeamMembershipListExpression([], root, path, false);
    }

    size(): ValueExpression<number> {
        if (this.notLoaded) return ValueExpression.notLoaded<number>(this.notLoaded.withPath(this.path.operation('size()')));
        return this.present
            ? new ValueExpression<number>(this.items.length)
            : ValueExpression.missing<number>();
    }

    first(): TeamMembershipExpression {
        return this.item(0, true);
    }

    get(index: number): TeamMembershipExpression {
        return this.item(index, false);
    }

    private item(index: number, first: boolean): TeamMembershipExpression {
        const itemPath = this.path.index(index, first);
        if (this.notLoaded) {
            return new TeamMembershipExpression(undefined, this.root, itemPath, this.notLoaded.withPath(itemPath));
        }
        return !this.present || index < 0 || index >= this.items.length
            ? new TeamMembershipExpression(undefined, this.root, itemPath)
            : new TeamMembershipExpression(this.items[index], this.root, itemPath);
    }
}

export class MembershipRoleListExpression {
    constructor(
        private readonly items: readonly MembershipRole[],
        private readonly root = 'MembershipRole(null)',
        private readonly path = ExpressionPath.root('E.entity(<root>)', 'camelCase'),
        private readonly present = true,
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    static missing(root?: string, path = ExpressionPath.root('E.entity(<root>)', 'camelCase')): MembershipRoleListExpression {
        return new MembershipRoleListExpression([], root, path, false);
    }

    size(): ValueExpression<number> {
        if (this.notLoaded) return ValueExpression.notLoaded<number>(this.notLoaded.withPath(this.path.operation('size()')));
        return this.present
            ? new ValueExpression<number>(this.items.length)
            : ValueExpression.missing<number>();
    }

    first(): MembershipRoleExpression {
        return this.item(0, true);
    }

    get(index: number): MembershipRoleExpression {
        return this.item(index, false);
    }

    private item(index: number, first: boolean): MembershipRoleExpression {
        const itemPath = this.path.index(index, first);
        if (this.notLoaded) {
            return new MembershipRoleExpression(undefined, this.root, itemPath, this.notLoaded.withPath(itemPath));
        }
        return !this.present || index < 0 || index >= this.items.length
            ? new MembershipRoleExpression(undefined, this.root, itemPath)
            : new MembershipRoleExpression(this.items[index], this.root, itemPath);
    }
}

export class PermissionDefinitionListExpression {
    constructor(
        private readonly items: readonly PermissionDefinition[],
        private readonly root = 'PermissionDefinition(null)',
        private readonly path = ExpressionPath.root('E.entity(<root>)', 'camelCase'),
        private readonly present = true,
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    static missing(root?: string, path = ExpressionPath.root('E.entity(<root>)', 'camelCase')): PermissionDefinitionListExpression {
        return new PermissionDefinitionListExpression([], root, path, false);
    }

    size(): ValueExpression<number> {
        if (this.notLoaded) return ValueExpression.notLoaded<number>(this.notLoaded.withPath(this.path.operation('size()')));
        return this.present
            ? new ValueExpression<number>(this.items.length)
            : ValueExpression.missing<number>();
    }

    first(): PermissionDefinitionExpression {
        return this.item(0, true);
    }

    get(index: number): PermissionDefinitionExpression {
        return this.item(index, false);
    }

    private item(index: number, first: boolean): PermissionDefinitionExpression {
        const itemPath = this.path.index(index, first);
        if (this.notLoaded) {
            return new PermissionDefinitionExpression(undefined, this.root, itemPath, this.notLoaded.withPath(itemPath));
        }
        return !this.present || index < 0 || index >= this.items.length
            ? new PermissionDefinitionExpression(undefined, this.root, itemPath)
            : new PermissionDefinitionExpression(this.items[index], this.root, itemPath);
    }
}

export class RolePermissionListExpression {
    constructor(
        private readonly items: readonly RolePermission[],
        private readonly root = 'RolePermission(null)',
        private readonly path = ExpressionPath.root('E.entity(<root>)', 'camelCase'),
        private readonly present = true,
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    static missing(root?: string, path = ExpressionPath.root('E.entity(<root>)', 'camelCase')): RolePermissionListExpression {
        return new RolePermissionListExpression([], root, path, false);
    }

    size(): ValueExpression<number> {
        if (this.notLoaded) return ValueExpression.notLoaded<number>(this.notLoaded.withPath(this.path.operation('size()')));
        return this.present
            ? new ValueExpression<number>(this.items.length)
            : ValueExpression.missing<number>();
    }

    first(): RolePermissionExpression {
        return this.item(0, true);
    }

    get(index: number): RolePermissionExpression {
        return this.item(index, false);
    }

    private item(index: number, first: boolean): RolePermissionExpression {
        const itemPath = this.path.index(index, first);
        if (this.notLoaded) {
            return new RolePermissionExpression(undefined, this.root, itemPath, this.notLoaded.withPath(itemPath));
        }
        return !this.present || index < 0 || index >= this.items.length
            ? new RolePermissionExpression(undefined, this.root, itemPath)
            : new RolePermissionExpression(this.items[index], this.root, itemPath);
    }
}

export class AccessChangeRecordListExpression {
    constructor(
        private readonly items: readonly AccessChangeRecord[],
        private readonly root = 'AccessChangeRecord(null)',
        private readonly path = ExpressionPath.root('E.entity(<root>)', 'camelCase'),
        private readonly present = true,
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    static missing(root?: string, path = ExpressionPath.root('E.entity(<root>)', 'camelCase')): AccessChangeRecordListExpression {
        return new AccessChangeRecordListExpression([], root, path, false);
    }

    size(): ValueExpression<number> {
        if (this.notLoaded) return ValueExpression.notLoaded<number>(this.notLoaded.withPath(this.path.operation('size()')));
        return this.present
            ? new ValueExpression<number>(this.items.length)
            : ValueExpression.missing<number>();
    }

    first(): AccessChangeRecordExpression {
        return this.item(0, true);
    }

    get(index: number): AccessChangeRecordExpression {
        return this.item(index, false);
    }

    private item(index: number, first: boolean): AccessChangeRecordExpression {
        const itemPath = this.path.index(index, first);
        if (this.notLoaded) {
            return new AccessChangeRecordExpression(undefined, this.root, itemPath, this.notLoaded.withPath(itemPath));
        }
        return !this.present || index < 0 || index >= this.items.length
            ? new AccessChangeRecordExpression(undefined, this.root, itemPath)
            : new AccessChangeRecordExpression(this.items[index], this.root, itemPath);
    }
}

export class OwnershipTransferStateListExpression {
    constructor(
        private readonly items: readonly OwnershipTransferState[],
        private readonly root = 'OwnershipTransferState(null)',
        private readonly path = ExpressionPath.root('E.entity(<root>)', 'camelCase'),
        private readonly present = true,
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    static missing(root?: string, path = ExpressionPath.root('E.entity(<root>)', 'camelCase')): OwnershipTransferStateListExpression {
        return new OwnershipTransferStateListExpression([], root, path, false);
    }

    size(): ValueExpression<number> {
        if (this.notLoaded) return ValueExpression.notLoaded<number>(this.notLoaded.withPath(this.path.operation('size()')));
        return this.present
            ? new ValueExpression<number>(this.items.length)
            : ValueExpression.missing<number>();
    }

    first(): OwnershipTransferStateExpression {
        return this.item(0, true);
    }

    get(index: number): OwnershipTransferStateExpression {
        return this.item(index, false);
    }

    private item(index: number, first: boolean): OwnershipTransferStateExpression {
        const itemPath = this.path.index(index, first);
        if (this.notLoaded) {
            return new OwnershipTransferStateExpression(undefined, this.root, itemPath, this.notLoaded.withPath(itemPath));
        }
        return !this.present || index < 0 || index >= this.items.length
            ? new OwnershipTransferStateExpression(undefined, this.root, itemPath)
            : new OwnershipTransferStateExpression(this.items[index], this.root, itemPath);
    }
}

export class OwnershipTransferListExpression {
    constructor(
        private readonly items: readonly OwnershipTransfer[],
        private readonly root = 'OwnershipTransfer(null)',
        private readonly path = ExpressionPath.root('E.entity(<root>)', 'camelCase'),
        private readonly present = true,
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    static missing(root?: string, path = ExpressionPath.root('E.entity(<root>)', 'camelCase')): OwnershipTransferListExpression {
        return new OwnershipTransferListExpression([], root, path, false);
    }

    size(): ValueExpression<number> {
        if (this.notLoaded) return ValueExpression.notLoaded<number>(this.notLoaded.withPath(this.path.operation('size()')));
        return this.present
            ? new ValueExpression<number>(this.items.length)
            : ValueExpression.missing<number>();
    }

    first(): OwnershipTransferExpression {
        return this.item(0, true);
    }

    get(index: number): OwnershipTransferExpression {
        return this.item(index, false);
    }

    private item(index: number, first: boolean): OwnershipTransferExpression {
        const itemPath = this.path.index(index, first);
        if (this.notLoaded) {
            return new OwnershipTransferExpression(undefined, this.root, itemPath, this.notLoaded.withPath(itemPath));
        }
        return !this.present || index < 0 || index >= this.items.length
            ? new OwnershipTransferExpression(undefined, this.root, itemPath)
            : new OwnershipTransferExpression(this.items[index], this.root, itemPath);
    }
}

export class LoginSessionListExpression {
    constructor(
        private readonly items: readonly LoginSession[],
        private readonly root = 'LoginSession(null)',
        private readonly path = ExpressionPath.root('E.entity(<root>)', 'camelCase'),
        private readonly present = true,
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    static missing(root?: string, path = ExpressionPath.root('E.entity(<root>)', 'camelCase')): LoginSessionListExpression {
        return new LoginSessionListExpression([], root, path, false);
    }

    size(): ValueExpression<number> {
        if (this.notLoaded) return ValueExpression.notLoaded<number>(this.notLoaded.withPath(this.path.operation('size()')));
        return this.present
            ? new ValueExpression<number>(this.items.length)
            : ValueExpression.missing<number>();
    }

    first(): LoginSessionExpression {
        return this.item(0, true);
    }

    get(index: number): LoginSessionExpression {
        return this.item(index, false);
    }

    private item(index: number, first: boolean): LoginSessionExpression {
        const itemPath = this.path.index(index, first);
        if (this.notLoaded) {
            return new LoginSessionExpression(undefined, this.root, itemPath, this.notLoaded.withPath(itemPath));
        }
        return !this.present || index < 0 || index >= this.items.length
            ? new LoginSessionExpression(undefined, this.root, itemPath)
            : new LoginSessionExpression(this.items[index], this.root, itemPath);
    }
}

export class OauthFlowListExpression {
    constructor(
        private readonly items: readonly OauthFlow[],
        private readonly root = 'OauthFlow(null)',
        private readonly path = ExpressionPath.root('E.entity(<root>)', 'camelCase'),
        private readonly present = true,
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    static missing(root?: string, path = ExpressionPath.root('E.entity(<root>)', 'camelCase')): OauthFlowListExpression {
        return new OauthFlowListExpression([], root, path, false);
    }

    size(): ValueExpression<number> {
        if (this.notLoaded) return ValueExpression.notLoaded<number>(this.notLoaded.withPath(this.path.operation('size()')));
        return this.present
            ? new ValueExpression<number>(this.items.length)
            : ValueExpression.missing<number>();
    }

    first(): OauthFlowExpression {
        return this.item(0, true);
    }

    get(index: number): OauthFlowExpression {
        return this.item(index, false);
    }

    private item(index: number, first: boolean): OauthFlowExpression {
        const itemPath = this.path.index(index, first);
        if (this.notLoaded) {
            return new OauthFlowExpression(undefined, this.root, itemPath, this.notLoaded.withPath(itemPath));
        }
        return !this.present || index < 0 || index >= this.items.length
            ? new OauthFlowExpression(undefined, this.root, itemPath)
            : new OauthFlowExpression(this.items[index], this.root, itemPath);
    }
}

export class AuthenticationEventListExpression {
    constructor(
        private readonly items: readonly AuthenticationEvent[],
        private readonly root = 'AuthenticationEvent(null)',
        private readonly path = ExpressionPath.root('E.entity(<root>)', 'camelCase'),
        private readonly present = true,
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    static missing(root?: string, path = ExpressionPath.root('E.entity(<root>)', 'camelCase')): AuthenticationEventListExpression {
        return new AuthenticationEventListExpression([], root, path, false);
    }

    size(): ValueExpression<number> {
        if (this.notLoaded) return ValueExpression.notLoaded<number>(this.notLoaded.withPath(this.path.operation('size()')));
        return this.present
            ? new ValueExpression<number>(this.items.length)
            : ValueExpression.missing<number>();
    }

    first(): AuthenticationEventExpression {
        return this.item(0, true);
    }

    get(index: number): AuthenticationEventExpression {
        return this.item(index, false);
    }

    private item(index: number, first: boolean): AuthenticationEventExpression {
        const itemPath = this.path.index(index, first);
        if (this.notLoaded) {
            return new AuthenticationEventExpression(undefined, this.root, itemPath, this.notLoaded.withPath(itemPath));
        }
        return !this.present || index < 0 || index >= this.items.length
            ? new AuthenticationEventExpression(undefined, this.root, itemPath)
            : new AuthenticationEventExpression(this.items[index], this.root, itemPath);
    }
}

export class InvitationStateListExpression {
    constructor(
        private readonly items: readonly InvitationState[],
        private readonly root = 'InvitationState(null)',
        private readonly path = ExpressionPath.root('E.entity(<root>)', 'camelCase'),
        private readonly present = true,
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    static missing(root?: string, path = ExpressionPath.root('E.entity(<root>)', 'camelCase')): InvitationStateListExpression {
        return new InvitationStateListExpression([], root, path, false);
    }

    size(): ValueExpression<number> {
        if (this.notLoaded) return ValueExpression.notLoaded<number>(this.notLoaded.withPath(this.path.operation('size()')));
        return this.present
            ? new ValueExpression<number>(this.items.length)
            : ValueExpression.missing<number>();
    }

    first(): InvitationStateExpression {
        return this.item(0, true);
    }

    get(index: number): InvitationStateExpression {
        return this.item(index, false);
    }

    private item(index: number, first: boolean): InvitationStateExpression {
        const itemPath = this.path.index(index, first);
        if (this.notLoaded) {
            return new InvitationStateExpression(undefined, this.root, itemPath, this.notLoaded.withPath(itemPath));
        }
        return !this.present || index < 0 || index >= this.items.length
            ? new InvitationStateExpression(undefined, this.root, itemPath)
            : new InvitationStateExpression(this.items[index], this.root, itemPath);
    }
}

export class TeamInvitationListExpression {
    constructor(
        private readonly items: readonly TeamInvitation[],
        private readonly root = 'TeamInvitation(null)',
        private readonly path = ExpressionPath.root('E.entity(<root>)', 'camelCase'),
        private readonly present = true,
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    static missing(root?: string, path = ExpressionPath.root('E.entity(<root>)', 'camelCase')): TeamInvitationListExpression {
        return new TeamInvitationListExpression([], root, path, false);
    }

    size(): ValueExpression<number> {
        if (this.notLoaded) return ValueExpression.notLoaded<number>(this.notLoaded.withPath(this.path.operation('size()')));
        return this.present
            ? new ValueExpression<number>(this.items.length)
            : ValueExpression.missing<number>();
    }

    first(): TeamInvitationExpression {
        return this.item(0, true);
    }

    get(index: number): TeamInvitationExpression {
        return this.item(index, false);
    }

    private item(index: number, first: boolean): TeamInvitationExpression {
        const itemPath = this.path.index(index, first);
        if (this.notLoaded) {
            return new TeamInvitationExpression(undefined, this.root, itemPath, this.notLoaded.withPath(itemPath));
        }
        return !this.present || index < 0 || index >= this.items.length
            ? new TeamInvitationExpression(undefined, this.root, itemPath)
            : new TeamInvitationExpression(this.items[index], this.root, itemPath);
    }
}

export class E {
    static iamPlatform(
        value: IamPlatform | null | undefined,
    ): IamPlatformExpression {
        return new IamPlatformExpression(
            value, 'IamPlatform', ExpressionPath.root('E.iamPlatform(<root>)', 'camelCase'),
        );
    }

    static accountState(
        value: AccountState | null | undefined,
    ): AccountStateExpression {
        return new AccountStateExpression(
            value, 'AccountState', ExpressionPath.root('E.accountState(<root>)', 'camelCase'),
        );
    }

    static teamState(
        value: TeamState | null | undefined,
    ): TeamStateExpression {
        return new TeamStateExpression(
            value, 'TeamState', ExpressionPath.root('E.teamState(<root>)', 'camelCase'),
        );
    }

    static membershipState(
        value: MembershipState | null | undefined,
    ): MembershipStateExpression {
        return new MembershipStateExpression(
            value, 'MembershipState', ExpressionPath.root('E.membershipState(<root>)', 'camelCase'),
        );
    }

    static roleDefinition(
        value: RoleDefinition | null | undefined,
    ): RoleDefinitionExpression {
        return new RoleDefinitionExpression(
            value, 'RoleDefinition', ExpressionPath.root('E.roleDefinition(<root>)', 'camelCase'),
        );
    }

    static userAccount(
        value: UserAccount | null | undefined,
    ): UserAccountExpression {
        return new UserAccountExpression(
            value, 'UserAccount', ExpressionPath.root('E.userAccount(<root>)', 'camelCase'),
        );
    }

    static tenantTeam(
        value: TenantTeam | null | undefined,
    ): TenantTeamExpression {
        return new TenantTeamExpression(
            value, 'TenantTeam', ExpressionPath.root('E.tenantTeam(<root>)', 'camelCase'),
        );
    }

    static teamMembership(
        value: TeamMembership | null | undefined,
    ): TeamMembershipExpression {
        return new TeamMembershipExpression(
            value, 'TeamMembership', ExpressionPath.root('E.teamMembership(<root>)', 'camelCase'),
        );
    }

    static membershipRole(
        value: MembershipRole | null | undefined,
    ): MembershipRoleExpression {
        return new MembershipRoleExpression(
            value, 'MembershipRole', ExpressionPath.root('E.membershipRole(<root>)', 'camelCase'),
        );
    }

    static permissionDefinition(
        value: PermissionDefinition | null | undefined,
    ): PermissionDefinitionExpression {
        return new PermissionDefinitionExpression(
            value, 'PermissionDefinition', ExpressionPath.root('E.permissionDefinition(<root>)', 'camelCase'),
        );
    }

    static rolePermission(
        value: RolePermission | null | undefined,
    ): RolePermissionExpression {
        return new RolePermissionExpression(
            value, 'RolePermission', ExpressionPath.root('E.rolePermission(<root>)', 'camelCase'),
        );
    }

    static accessChangeRecord(
        value: AccessChangeRecord | null | undefined,
    ): AccessChangeRecordExpression {
        return new AccessChangeRecordExpression(
            value, 'AccessChangeRecord', ExpressionPath.root('E.accessChangeRecord(<root>)', 'camelCase'),
        );
    }

    static ownershipTransferState(
        value: OwnershipTransferState | null | undefined,
    ): OwnershipTransferStateExpression {
        return new OwnershipTransferStateExpression(
            value, 'OwnershipTransferState', ExpressionPath.root('E.ownershipTransferState(<root>)', 'camelCase'),
        );
    }

    static ownershipTransfer(
        value: OwnershipTransfer | null | undefined,
    ): OwnershipTransferExpression {
        return new OwnershipTransferExpression(
            value, 'OwnershipTransfer', ExpressionPath.root('E.ownershipTransfer(<root>)', 'camelCase'),
        );
    }

    static loginSession(
        value: LoginSession | null | undefined,
    ): LoginSessionExpression {
        return new LoginSessionExpression(
            value, 'LoginSession', ExpressionPath.root('E.loginSession(<root>)', 'camelCase'),
        );
    }

    static oauthFlow(
        value: OauthFlow | null | undefined,
    ): OauthFlowExpression {
        return new OauthFlowExpression(
            value, 'OauthFlow', ExpressionPath.root('E.oauthFlow(<root>)', 'camelCase'),
        );
    }

    static authenticationEvent(
        value: AuthenticationEvent | null | undefined,
    ): AuthenticationEventExpression {
        return new AuthenticationEventExpression(
            value, 'AuthenticationEvent', ExpressionPath.root('E.authenticationEvent(<root>)', 'camelCase'),
        );
    }

    static invitationState(
        value: InvitationState | null | undefined,
    ): InvitationStateExpression {
        return new InvitationStateExpression(
            value, 'InvitationState', ExpressionPath.root('E.invitationState(<root>)', 'camelCase'),
        );
    }

    static teamInvitation(
        value: TeamInvitation | null | undefined,
    ): TeamInvitationExpression {
        return new TeamInvitationExpression(
            value, 'TeamInvitation', ExpressionPath.root('E.teamInvitation(<root>)', 'camelCase'),
        );
    }
}