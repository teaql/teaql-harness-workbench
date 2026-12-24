import { EntityRoot, SelectQuery, SmartList, TeaQLDataService, UserContext, executeRelationFacets } from '../../teaql-ts';
import { IamPlatform } from '../models/IamPlatform';
import { mergeGeneratedScalarSearch, DynamicSearchWarning, QueryIntent } from 'teaql-ts';
import type { Decimal, Long, LocalTime } from 'teaql-ts';
import { GENERATED_SEARCH_MODELS } from '../../generated-search-models';



export class IamPlatformRequest {
    private query: SelectQuery;
    private filters: any[] = [];
    private _purpose: string | undefined;
    private _comment: string | undefined;
    private _pageCountAlias: string | undefined;
    private _pageCountMethod: "count" | "countAs" | undefined;
    private _dynamicSearchWarnings: DynamicSearchWarning[] = [];

    constructor(minimal = false) {
        this.query = new SelectQuery("IamPlatform");
        this.filters.push({ version: { "$gte": 1 } });
        if (minimal) {
            this.selectId();
            this.selectVersion();
        }
        else this.selectSelfFields();
    }

    get entityName(): "IamPlatform" {
        return "IamPlatform";
    }

    comment(c: string): this {
        this.query.comment(c);
        this._comment = c;
        return this;
    }

    filterByJson(source: unknown, warn?: (warning: DynamicSearchWarning) => void): this {
        const base = this.query.clone();
        if (this.filters.length > 0) base.filter({ "$and": this.filters });
        const merged = mergeGeneratedScalarSearch(base, source, GENERATED_SEARCH_MODELS, warn);
        this.query = merged.query as SelectQuery;
        this.filters = this.query.filterCondition ? [this.query.filterCondition] : [];
        this._dynamicSearchWarnings.push(...merged.warnings);
        return this;
    }

    get dynamicSearchWarnings(): readonly DynamicSearchWarning[] {
        return this._dynamicSearchWarnings.map(warning => ({ ...warning }));
    }

    purpose(p: string): ExecutableIamPlatformRequest {
        this.query.purpose(p);
        this._purpose = p;
        return new ExecutableIamPlatformRequest(
            (context) => context.withQueryRequest(this.query, () => this.executeForListInternal(context)),
            (context) => context.withQueryRequest(this.query, () => this.executeForRowsInternal(context)),
            (context, chunkSize) => this.executeForStreamInternal(context, chunkSize),
            () => this.limit(1),
            (c) => this.comment(c),
            () => this.ensureIntent());
    }

    optimizeForContinuousPageFetch(): this {
        this.query.optimizeForContinuousPageFetch();
        return this;
    }

    optimizeForContinuousPageFetchWith(namespace: string, ttlSeconds: number): this {
        this.query.optimizeForContinuousPageFetchWith(namespace, ttlSeconds);
        return this;
    }

    optimizePaginationWithIdSet(): this {
        this.query.optimizePaginationWithIdSet();
        return this;
    }

    optimizePaginationWithIdSetConfig(namespace: string, ttlSeconds: number, maxIds: number): this {
        this.query.optimizePaginationWithIdSetConfig(namespace, ttlSeconds, maxIds);
        return this;
    }

    topNProbeParentThreshold(threshold: number): this {
        this.query.topNProbeParentThreshold(threshold);
        return this;
    }

    limit(n: number): this {
        this.query.limit(n);
        return this;
    }

    offset(n: number): this {
        this.query.offset(n);
        return this;
    }

    toQuery(): SelectQuery {
        if (this.filters.length > 0) {
            this.query.filter({ "$and": this.filters });
        }
        return this.query;
    }

    withDeletedRows(): this {
        this.query.withDeletedRows();
        this.filters = this.filters.filter(filter => !("version" in filter));
        return this;
    }

    deletedRowsOnly(): this {
        this.withDeletedRows();
        this.query.deletedRowsOnly();
        this.filters.push({ version: { "$lte": -1 } });
        return this;
    }

    selectSelfFields(): this {
        this.query.select([IamPlatform.__teaqlFields.ID_PROPERTY.member, IamPlatform.__teaqlFields.PLATFORM_NAME_PROPERTY.member, IamPlatform.__teaqlFields.CREATE_TIME_PROPERTY.member, IamPlatform.__teaqlFields.UPDATE_TIME_PROPERTY.member, IamPlatform.__teaqlFields.VERSION_PROPERTY.member]);
        return this;
    }

    selectId(): this {
        this.query.select([IamPlatform.__teaqlFields.ID_PROPERTY.member]);
        return this;
    }

    selectPlatformName(): this {
        this.query.select([IamPlatform.__teaqlFields.PLATFORM_NAME_PROPERTY.member]);
        return this;
    }

    selectCreateTime(): this {
        this.query.select([IamPlatform.__teaqlFields.CREATE_TIME_PROPERTY.member]);
        return this;
    }

    selectUpdateTime(): this {
        this.query.select([IamPlatform.__teaqlFields.UPDATE_TIME_PROPERTY.member]);
        return this;
    }

    selectVersion(): this {
        this.query.select([IamPlatform.__teaqlFields.VERSION_PROPERTY.member]);
        return this;
    }




    selectAccountStateListWith(request: { readonly entityName: "AccountState"; toQuery(): SelectQuery }): this {
        this.query.relationQuery(
            "accountStateList", request.toQuery(), "id", "iamPlatform", true,
            { kind: "relation-select", method: "selectAccountStateListWith", relation: "accountStateList" });
        return this;
    }
    selectTeamStateListWith(request: { readonly entityName: "TeamState"; toQuery(): SelectQuery }): this {
        this.query.relationQuery(
            "teamStateList", request.toQuery(), "id", "iamPlatform", true,
            { kind: "relation-select", method: "selectTeamStateListWith", relation: "teamStateList" });
        return this;
    }
    selectMembershipStateListWith(request: { readonly entityName: "MembershipState"; toQuery(): SelectQuery }): this {
        this.query.relationQuery(
            "membershipStateList", request.toQuery(), "id", "iamPlatform", true,
            { kind: "relation-select", method: "selectMembershipStateListWith", relation: "membershipStateList" });
        return this;
    }
    selectRoleDefinitionListWith(request: { readonly entityName: "RoleDefinition"; toQuery(): SelectQuery }): this {
        this.query.relationQuery(
            "roleDefinitionList", request.toQuery(), "id", "iamPlatform", true,
            { kind: "relation-select", method: "selectRoleDefinitionListWith", relation: "roleDefinitionList" });
        return this;
    }
    selectUserAccountListWith(request: { readonly entityName: "UserAccount"; toQuery(): SelectQuery }): this {
        this.query.relationQuery(
            "userAccountList", request.toQuery(), "id", "iamPlatform", true,
            { kind: "relation-select", method: "selectUserAccountListWith", relation: "userAccountList" });
        return this;
    }
    selectTenantTeamListWith(request: { readonly entityName: "TenantTeam"; toQuery(): SelectQuery }): this {
        this.query.relationQuery(
            "tenantTeamList", request.toQuery(), "id", "iamPlatform", true,
            { kind: "relation-select", method: "selectTenantTeamListWith", relation: "tenantTeamList" });
        return this;
    }
    selectPermissionDefinitionListWith(request: { readonly entityName: "PermissionDefinition"; toQuery(): SelectQuery }): this {
        this.query.relationQuery(
            "permissionDefinitionList", request.toQuery(), "id", "iamPlatform", true,
            { kind: "relation-select", method: "selectPermissionDefinitionListWith", relation: "permissionDefinitionList" });
        return this;
    }
    selectOwnershipTransferStateListWith(request: { readonly entityName: "OwnershipTransferState"; toQuery(): SelectQuery }): this {
        this.query.relationQuery(
            "ownershipTransferStateList", request.toQuery(), "id", "iamPlatform", true,
            { kind: "relation-select", method: "selectOwnershipTransferStateListWith", relation: "ownershipTransferStateList" });
        return this;
    }
    selectOauthFlowListWith(request: { readonly entityName: "OauthFlow"; toQuery(): SelectQuery }): this {
        this.query.relationQuery(
            "oauthFlowList", request.toQuery(), "id", "iamPlatform", true,
            { kind: "relation-select", method: "selectOauthFlowListWith", relation: "oauthFlowList" });
        return this;
    }
    selectAuthenticationEventListWith(request: { readonly entityName: "AuthenticationEvent"; toQuery(): SelectQuery }): this {
        this.query.relationQuery(
            "authenticationEventList", request.toQuery(), "id", "iamPlatform", true,
            { kind: "relation-select", method: "selectAuthenticationEventListWith", relation: "authenticationEventList" });
        return this;
    }
    selectInvitationStateListWith(request: { readonly entityName: "InvitationState"; toQuery(): SelectQuery }): this {
        this.query.relationQuery(
            "invitationStateList", request.toQuery(), "id", "iamPlatform", true,
            { kind: "relation-select", method: "selectInvitationStateListWith", relation: "invitationStateList" });
        return this;
    }

    haveAccountStates(): this {
        return this.withAccountStateListMatching({
            entityName: "AccountState",
            toQuery: () => new SelectQuery("AccountState"),
        });
    }

    haveNoAccountStates(): this {
        return this.withoutAccountStateListMatching({
            entityName: "AccountState",
            toQuery: () => new SelectQuery("AccountState"),
        });
    }

    withAccountStateListMatching(request: { readonly entityName: "AccountState"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$inSubquery": {
                    query: request.toQuery(), field: "iamPlatform",
                },
            },
        });
        return this;
    }

    withoutAccountStateListMatching(request: { readonly entityName: "AccountState"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$notInSubquery": {
                    query: request.toQuery(), field: "iamPlatform",
                },
            },
        });
        return this;
    }
    haveTeamStates(): this {
        return this.withTeamStateListMatching({
            entityName: "TeamState",
            toQuery: () => new SelectQuery("TeamState"),
        });
    }

    haveNoTeamStates(): this {
        return this.withoutTeamStateListMatching({
            entityName: "TeamState",
            toQuery: () => new SelectQuery("TeamState"),
        });
    }

    withTeamStateListMatching(request: { readonly entityName: "TeamState"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$inSubquery": {
                    query: request.toQuery(), field: "iamPlatform",
                },
            },
        });
        return this;
    }

    withoutTeamStateListMatching(request: { readonly entityName: "TeamState"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$notInSubquery": {
                    query: request.toQuery(), field: "iamPlatform",
                },
            },
        });
        return this;
    }
    haveMembershipStates(): this {
        return this.withMembershipStateListMatching({
            entityName: "MembershipState",
            toQuery: () => new SelectQuery("MembershipState"),
        });
    }

    haveNoMembershipStates(): this {
        return this.withoutMembershipStateListMatching({
            entityName: "MembershipState",
            toQuery: () => new SelectQuery("MembershipState"),
        });
    }

    withMembershipStateListMatching(request: { readonly entityName: "MembershipState"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$inSubquery": {
                    query: request.toQuery(), field: "iamPlatform",
                },
            },
        });
        return this;
    }

    withoutMembershipStateListMatching(request: { readonly entityName: "MembershipState"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$notInSubquery": {
                    query: request.toQuery(), field: "iamPlatform",
                },
            },
        });
        return this;
    }
    haveRoleDefinitions(): this {
        return this.withRoleDefinitionListMatching({
            entityName: "RoleDefinition",
            toQuery: () => new SelectQuery("RoleDefinition"),
        });
    }

    haveNoRoleDefinitions(): this {
        return this.withoutRoleDefinitionListMatching({
            entityName: "RoleDefinition",
            toQuery: () => new SelectQuery("RoleDefinition"),
        });
    }

    withRoleDefinitionListMatching(request: { readonly entityName: "RoleDefinition"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$inSubquery": {
                    query: request.toQuery(), field: "iamPlatform",
                },
            },
        });
        return this;
    }

    withoutRoleDefinitionListMatching(request: { readonly entityName: "RoleDefinition"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$notInSubquery": {
                    query: request.toQuery(), field: "iamPlatform",
                },
            },
        });
        return this;
    }
    haveUserAccounts(): this {
        return this.withUserAccountListMatching({
            entityName: "UserAccount",
            toQuery: () => new SelectQuery("UserAccount"),
        });
    }

    haveNoUserAccounts(): this {
        return this.withoutUserAccountListMatching({
            entityName: "UserAccount",
            toQuery: () => new SelectQuery("UserAccount"),
        });
    }

    withUserAccountListMatching(request: { readonly entityName: "UserAccount"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$inSubquery": {
                    query: request.toQuery(), field: "iamPlatform",
                },
            },
        });
        return this;
    }

    withoutUserAccountListMatching(request: { readonly entityName: "UserAccount"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$notInSubquery": {
                    query: request.toQuery(), field: "iamPlatform",
                },
            },
        });
        return this;
    }
    haveTenantTeams(): this {
        return this.withTenantTeamListMatching({
            entityName: "TenantTeam",
            toQuery: () => new SelectQuery("TenantTeam"),
        });
    }

    haveNoTenantTeams(): this {
        return this.withoutTenantTeamListMatching({
            entityName: "TenantTeam",
            toQuery: () => new SelectQuery("TenantTeam"),
        });
    }

    withTenantTeamListMatching(request: { readonly entityName: "TenantTeam"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$inSubquery": {
                    query: request.toQuery(), field: "iamPlatform",
                },
            },
        });
        return this;
    }

    withoutTenantTeamListMatching(request: { readonly entityName: "TenantTeam"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$notInSubquery": {
                    query: request.toQuery(), field: "iamPlatform",
                },
            },
        });
        return this;
    }
    havePermissionDefinitions(): this {
        return this.withPermissionDefinitionListMatching({
            entityName: "PermissionDefinition",
            toQuery: () => new SelectQuery("PermissionDefinition"),
        });
    }

    haveNoPermissionDefinitions(): this {
        return this.withoutPermissionDefinitionListMatching({
            entityName: "PermissionDefinition",
            toQuery: () => new SelectQuery("PermissionDefinition"),
        });
    }

    withPermissionDefinitionListMatching(request: { readonly entityName: "PermissionDefinition"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$inSubquery": {
                    query: request.toQuery(), field: "iamPlatform",
                },
            },
        });
        return this;
    }

    withoutPermissionDefinitionListMatching(request: { readonly entityName: "PermissionDefinition"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$notInSubquery": {
                    query: request.toQuery(), field: "iamPlatform",
                },
            },
        });
        return this;
    }
    haveOwnershipTransferStates(): this {
        return this.withOwnershipTransferStateListMatching({
            entityName: "OwnershipTransferState",
            toQuery: () => new SelectQuery("OwnershipTransferState"),
        });
    }

    haveNoOwnershipTransferStates(): this {
        return this.withoutOwnershipTransferStateListMatching({
            entityName: "OwnershipTransferState",
            toQuery: () => new SelectQuery("OwnershipTransferState"),
        });
    }

    withOwnershipTransferStateListMatching(request: { readonly entityName: "OwnershipTransferState"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$inSubquery": {
                    query: request.toQuery(), field: "iamPlatform",
                },
            },
        });
        return this;
    }

    withoutOwnershipTransferStateListMatching(request: { readonly entityName: "OwnershipTransferState"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$notInSubquery": {
                    query: request.toQuery(), field: "iamPlatform",
                },
            },
        });
        return this;
    }
    haveOauthFlows(): this {
        return this.withOauthFlowListMatching({
            entityName: "OauthFlow",
            toQuery: () => new SelectQuery("OauthFlow"),
        });
    }

    haveNoOauthFlows(): this {
        return this.withoutOauthFlowListMatching({
            entityName: "OauthFlow",
            toQuery: () => new SelectQuery("OauthFlow"),
        });
    }

    withOauthFlowListMatching(request: { readonly entityName: "OauthFlow"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$inSubquery": {
                    query: request.toQuery(), field: "iamPlatform",
                },
            },
        });
        return this;
    }

    withoutOauthFlowListMatching(request: { readonly entityName: "OauthFlow"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$notInSubquery": {
                    query: request.toQuery(), field: "iamPlatform",
                },
            },
        });
        return this;
    }
    haveAuthenticationEvents(): this {
        return this.withAuthenticationEventListMatching({
            entityName: "AuthenticationEvent",
            toQuery: () => new SelectQuery("AuthenticationEvent"),
        });
    }

    haveNoAuthenticationEvents(): this {
        return this.withoutAuthenticationEventListMatching({
            entityName: "AuthenticationEvent",
            toQuery: () => new SelectQuery("AuthenticationEvent"),
        });
    }

    withAuthenticationEventListMatching(request: { readonly entityName: "AuthenticationEvent"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$inSubquery": {
                    query: request.toQuery(), field: "iamPlatform",
                },
            },
        });
        return this;
    }

    withoutAuthenticationEventListMatching(request: { readonly entityName: "AuthenticationEvent"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$notInSubquery": {
                    query: request.toQuery(), field: "iamPlatform",
                },
            },
        });
        return this;
    }
    haveInvitationStates(): this {
        return this.withInvitationStateListMatching({
            entityName: "InvitationState",
            toQuery: () => new SelectQuery("InvitationState"),
        });
    }

    haveNoInvitationStates(): this {
        return this.withoutInvitationStateListMatching({
            entityName: "InvitationState",
            toQuery: () => new SelectQuery("InvitationState"),
        });
    }

    withInvitationStateListMatching(request: { readonly entityName: "InvitationState"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$inSubquery": {
                    query: request.toQuery(), field: "iamPlatform",
                },
            },
        });
        return this;
    }

    withoutInvitationStateListMatching(request: { readonly entityName: "InvitationState"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$notInSubquery": {
                    query: request.toQuery(), field: "iamPlatform",
                },
            },
        });
        return this;
    }

    countAccountStates(): this {
        return this.countAccountStatesAs("countAccountStates");
    }

    countAccountStatesAs(alias: string): this {
        const query = new SelectQuery("AccountState").filter({ version: { "$gte": 1 } });
        this.countAccountStatesWith(alias, { entityName: "AccountState", toQuery: () => query });
        this.query.relationAggregates[this.query.relationAggregates.length - 1].operation = {
            kind: "relation-count", method: "countAccountStatesAs", relation: "accountStateList", alias };
        return this;
    }

    countAccountStatesWith(alias: string, child: { readonly entityName: "AccountState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("Count", "id", alias);
        this.query.relationAggregate("accountStateList", alias, query, true,
            { kind: "relation-count", method: "countAccountStatesWith", relation: "accountStateList", alias });
        return this;
    }

    minDisplayOrderOfAccountStates(): this {
        const query = new SelectQuery("AccountState").filter({ version: { "$gte": 1 } });
        return this.minDisplayOrderOfAccountStatesAs(
            "minOfDisplayOrderOfAccountStates", { entityName: "AccountState", toQuery: () => query });
    }

    minDisplayOrderOfAccountStatesAs(alias: string, child: { readonly entityName: "AccountState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("min", "displayOrder", alias);
        this.query.relationAggregate("accountStateList", alias, query, true,
            { kind: "aggregate", method: "minDisplayOrderOfAccountStatesAs", relation: "accountStateList", alias });
        return this;
    }
    maxDisplayOrderOfAccountStates(): this {
        const query = new SelectQuery("AccountState").filter({ version: { "$gte": 1 } });
        return this.maxDisplayOrderOfAccountStatesAs(
            "maxOfDisplayOrderOfAccountStates", { entityName: "AccountState", toQuery: () => query });
    }

    maxDisplayOrderOfAccountStatesAs(alias: string, child: { readonly entityName: "AccountState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("max", "displayOrder", alias);
        this.query.relationAggregate("accountStateList", alias, query, true,
            { kind: "aggregate", method: "maxDisplayOrderOfAccountStatesAs", relation: "accountStateList", alias });
        return this;
    }
    sumDisplayOrderOfAccountStates(): this {
        const query = new SelectQuery("AccountState").filter({ version: { "$gte": 1 } });
        return this.sumDisplayOrderOfAccountStatesAs(
            "sumOfDisplayOrderOfAccountStates", { entityName: "AccountState", toQuery: () => query });
    }

    sumDisplayOrderOfAccountStatesAs(alias: string, child: { readonly entityName: "AccountState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("sum", "displayOrder", alias);
        this.query.relationAggregate("accountStateList", alias, query, true,
            { kind: "aggregate", method: "sumDisplayOrderOfAccountStatesAs", relation: "accountStateList", alias });
        return this;
    }
    avgDisplayOrderOfAccountStates(): this {
        const query = new SelectQuery("AccountState").filter({ version: { "$gte": 1 } });
        return this.avgDisplayOrderOfAccountStatesAs(
            "avgOfDisplayOrderOfAccountStates", { entityName: "AccountState", toQuery: () => query });
    }

    avgDisplayOrderOfAccountStatesAs(alias: string, child: { readonly entityName: "AccountState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("avg", "displayOrder", alias);
        this.query.relationAggregate("accountStateList", alias, query, true,
            { kind: "aggregate", method: "avgDisplayOrderOfAccountStatesAs", relation: "accountStateList", alias });
        return this;
    }
    standardDeviationDisplayOrderOfAccountStates(): this {
        const query = new SelectQuery("AccountState").filter({ version: { "$gte": 1 } });
        return this.standardDeviationDisplayOrderOfAccountStatesAs(
            "standardDeviationOfDisplayOrderOfAccountStates", { entityName: "AccountState", toQuery: () => query });
    }

    standardDeviationDisplayOrderOfAccountStatesAs(alias: string, child: { readonly entityName: "AccountState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev", "displayOrder", alias);
        this.query.relationAggregate("accountStateList", alias, query, true,
            { kind: "aggregate", method: "standardDeviationDisplayOrderOfAccountStatesAs", relation: "accountStateList", alias });
        return this;
    }
    squareRootOfPopulationStandardDeviationDisplayOrderOfAccountStates(): this {
        const query = new SelectQuery("AccountState").filter({ version: { "$gte": 1 } });
        return this.squareRootOfPopulationStandardDeviationDisplayOrderOfAccountStatesAs(
            "squareRootOfPopulationStandardDeviationOfDisplayOrderOfAccountStates", { entityName: "AccountState", toQuery: () => query });
    }

    squareRootOfPopulationStandardDeviationDisplayOrderOfAccountStatesAs(alias: string, child: { readonly entityName: "AccountState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev_pop", "displayOrder", alias);
        this.query.relationAggregate("accountStateList", alias, query, true,
            { kind: "aggregate", method: "squareRootOfPopulationStandardDeviationDisplayOrderOfAccountStatesAs", relation: "accountStateList", alias });
        return this;
    }
    sampleVarianceDisplayOrderOfAccountStates(): this {
        const query = new SelectQuery("AccountState").filter({ version: { "$gte": 1 } });
        return this.sampleVarianceDisplayOrderOfAccountStatesAs(
            "sampleVarianceOfDisplayOrderOfAccountStates", { entityName: "AccountState", toQuery: () => query });
    }

    sampleVarianceDisplayOrderOfAccountStatesAs(alias: string, child: { readonly entityName: "AccountState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_samp", "displayOrder", alias);
        this.query.relationAggregate("accountStateList", alias, query, true,
            { kind: "aggregate", method: "sampleVarianceDisplayOrderOfAccountStatesAs", relation: "accountStateList", alias });
        return this;
    }
    samplePopulationVarianceDisplayOrderOfAccountStates(): this {
        const query = new SelectQuery("AccountState").filter({ version: { "$gte": 1 } });
        return this.samplePopulationVarianceDisplayOrderOfAccountStatesAs(
            "samplePopulationVarianceOfDisplayOrderOfAccountStates", { entityName: "AccountState", toQuery: () => query });
    }

    samplePopulationVarianceDisplayOrderOfAccountStatesAs(alias: string, child: { readonly entityName: "AccountState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_pop", "displayOrder", alias);
        this.query.relationAggregate("accountStateList", alias, query, true,
            { kind: "aggregate", method: "samplePopulationVarianceDisplayOrderOfAccountStatesAs", relation: "accountStateList", alias });
        return this;
    }
    minProgressOfAccountStates(): this {
        const query = new SelectQuery("AccountState").filter({ version: { "$gte": 1 } });
        return this.minProgressOfAccountStatesAs(
            "minOfProgressOfAccountStates", { entityName: "AccountState", toQuery: () => query });
    }

    minProgressOfAccountStatesAs(alias: string, child: { readonly entityName: "AccountState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("min", "progress", alias);
        this.query.relationAggregate("accountStateList", alias, query, true,
            { kind: "aggregate", method: "minProgressOfAccountStatesAs", relation: "accountStateList", alias });
        return this;
    }
    maxProgressOfAccountStates(): this {
        const query = new SelectQuery("AccountState").filter({ version: { "$gte": 1 } });
        return this.maxProgressOfAccountStatesAs(
            "maxOfProgressOfAccountStates", { entityName: "AccountState", toQuery: () => query });
    }

    maxProgressOfAccountStatesAs(alias: string, child: { readonly entityName: "AccountState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("max", "progress", alias);
        this.query.relationAggregate("accountStateList", alias, query, true,
            { kind: "aggregate", method: "maxProgressOfAccountStatesAs", relation: "accountStateList", alias });
        return this;
    }
    sumProgressOfAccountStates(): this {
        const query = new SelectQuery("AccountState").filter({ version: { "$gte": 1 } });
        return this.sumProgressOfAccountStatesAs(
            "sumOfProgressOfAccountStates", { entityName: "AccountState", toQuery: () => query });
    }

    sumProgressOfAccountStatesAs(alias: string, child: { readonly entityName: "AccountState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("sum", "progress", alias);
        this.query.relationAggregate("accountStateList", alias, query, true,
            { kind: "aggregate", method: "sumProgressOfAccountStatesAs", relation: "accountStateList", alias });
        return this;
    }
    avgProgressOfAccountStates(): this {
        const query = new SelectQuery("AccountState").filter({ version: { "$gte": 1 } });
        return this.avgProgressOfAccountStatesAs(
            "avgOfProgressOfAccountStates", { entityName: "AccountState", toQuery: () => query });
    }

    avgProgressOfAccountStatesAs(alias: string, child: { readonly entityName: "AccountState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("avg", "progress", alias);
        this.query.relationAggregate("accountStateList", alias, query, true,
            { kind: "aggregate", method: "avgProgressOfAccountStatesAs", relation: "accountStateList", alias });
        return this;
    }
    standardDeviationProgressOfAccountStates(): this {
        const query = new SelectQuery("AccountState").filter({ version: { "$gte": 1 } });
        return this.standardDeviationProgressOfAccountStatesAs(
            "standardDeviationOfProgressOfAccountStates", { entityName: "AccountState", toQuery: () => query });
    }

    standardDeviationProgressOfAccountStatesAs(alias: string, child: { readonly entityName: "AccountState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev", "progress", alias);
        this.query.relationAggregate("accountStateList", alias, query, true,
            { kind: "aggregate", method: "standardDeviationProgressOfAccountStatesAs", relation: "accountStateList", alias });
        return this;
    }
    squareRootOfPopulationStandardDeviationProgressOfAccountStates(): this {
        const query = new SelectQuery("AccountState").filter({ version: { "$gte": 1 } });
        return this.squareRootOfPopulationStandardDeviationProgressOfAccountStatesAs(
            "squareRootOfPopulationStandardDeviationOfProgressOfAccountStates", { entityName: "AccountState", toQuery: () => query });
    }

    squareRootOfPopulationStandardDeviationProgressOfAccountStatesAs(alias: string, child: { readonly entityName: "AccountState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev_pop", "progress", alias);
        this.query.relationAggregate("accountStateList", alias, query, true,
            { kind: "aggregate", method: "squareRootOfPopulationStandardDeviationProgressOfAccountStatesAs", relation: "accountStateList", alias });
        return this;
    }
    sampleVarianceProgressOfAccountStates(): this {
        const query = new SelectQuery("AccountState").filter({ version: { "$gte": 1 } });
        return this.sampleVarianceProgressOfAccountStatesAs(
            "sampleVarianceOfProgressOfAccountStates", { entityName: "AccountState", toQuery: () => query });
    }

    sampleVarianceProgressOfAccountStatesAs(alias: string, child: { readonly entityName: "AccountState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_samp", "progress", alias);
        this.query.relationAggregate("accountStateList", alias, query, true,
            { kind: "aggregate", method: "sampleVarianceProgressOfAccountStatesAs", relation: "accountStateList", alias });
        return this;
    }
    samplePopulationVarianceProgressOfAccountStates(): this {
        const query = new SelectQuery("AccountState").filter({ version: { "$gte": 1 } });
        return this.samplePopulationVarianceProgressOfAccountStatesAs(
            "samplePopulationVarianceOfProgressOfAccountStates", { entityName: "AccountState", toQuery: () => query });
    }

    samplePopulationVarianceProgressOfAccountStatesAs(alias: string, child: { readonly entityName: "AccountState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_pop", "progress", alias);
        this.query.relationAggregate("accountStateList", alias, query, true,
            { kind: "aggregate", method: "samplePopulationVarianceProgressOfAccountStatesAs", relation: "accountStateList", alias });
        return this;
    }
    countTeamStates(): this {
        return this.countTeamStatesAs("countTeamStates");
    }

    countTeamStatesAs(alias: string): this {
        const query = new SelectQuery("TeamState").filter({ version: { "$gte": 1 } });
        this.countTeamStatesWith(alias, { entityName: "TeamState", toQuery: () => query });
        this.query.relationAggregates[this.query.relationAggregates.length - 1].operation = {
            kind: "relation-count", method: "countTeamStatesAs", relation: "teamStateList", alias };
        return this;
    }

    countTeamStatesWith(alias: string, child: { readonly entityName: "TeamState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("Count", "id", alias);
        this.query.relationAggregate("teamStateList", alias, query, true,
            { kind: "relation-count", method: "countTeamStatesWith", relation: "teamStateList", alias });
        return this;
    }

    minDisplayOrderOfTeamStates(): this {
        const query = new SelectQuery("TeamState").filter({ version: { "$gte": 1 } });
        return this.minDisplayOrderOfTeamStatesAs(
            "minOfDisplayOrderOfTeamStates", { entityName: "TeamState", toQuery: () => query });
    }

    minDisplayOrderOfTeamStatesAs(alias: string, child: { readonly entityName: "TeamState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("min", "displayOrder", alias);
        this.query.relationAggregate("teamStateList", alias, query, true,
            { kind: "aggregate", method: "minDisplayOrderOfTeamStatesAs", relation: "teamStateList", alias });
        return this;
    }
    maxDisplayOrderOfTeamStates(): this {
        const query = new SelectQuery("TeamState").filter({ version: { "$gte": 1 } });
        return this.maxDisplayOrderOfTeamStatesAs(
            "maxOfDisplayOrderOfTeamStates", { entityName: "TeamState", toQuery: () => query });
    }

    maxDisplayOrderOfTeamStatesAs(alias: string, child: { readonly entityName: "TeamState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("max", "displayOrder", alias);
        this.query.relationAggregate("teamStateList", alias, query, true,
            { kind: "aggregate", method: "maxDisplayOrderOfTeamStatesAs", relation: "teamStateList", alias });
        return this;
    }
    sumDisplayOrderOfTeamStates(): this {
        const query = new SelectQuery("TeamState").filter({ version: { "$gte": 1 } });
        return this.sumDisplayOrderOfTeamStatesAs(
            "sumOfDisplayOrderOfTeamStates", { entityName: "TeamState", toQuery: () => query });
    }

    sumDisplayOrderOfTeamStatesAs(alias: string, child: { readonly entityName: "TeamState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("sum", "displayOrder", alias);
        this.query.relationAggregate("teamStateList", alias, query, true,
            { kind: "aggregate", method: "sumDisplayOrderOfTeamStatesAs", relation: "teamStateList", alias });
        return this;
    }
    avgDisplayOrderOfTeamStates(): this {
        const query = new SelectQuery("TeamState").filter({ version: { "$gte": 1 } });
        return this.avgDisplayOrderOfTeamStatesAs(
            "avgOfDisplayOrderOfTeamStates", { entityName: "TeamState", toQuery: () => query });
    }

    avgDisplayOrderOfTeamStatesAs(alias: string, child: { readonly entityName: "TeamState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("avg", "displayOrder", alias);
        this.query.relationAggregate("teamStateList", alias, query, true,
            { kind: "aggregate", method: "avgDisplayOrderOfTeamStatesAs", relation: "teamStateList", alias });
        return this;
    }
    standardDeviationDisplayOrderOfTeamStates(): this {
        const query = new SelectQuery("TeamState").filter({ version: { "$gte": 1 } });
        return this.standardDeviationDisplayOrderOfTeamStatesAs(
            "standardDeviationOfDisplayOrderOfTeamStates", { entityName: "TeamState", toQuery: () => query });
    }

    standardDeviationDisplayOrderOfTeamStatesAs(alias: string, child: { readonly entityName: "TeamState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev", "displayOrder", alias);
        this.query.relationAggregate("teamStateList", alias, query, true,
            { kind: "aggregate", method: "standardDeviationDisplayOrderOfTeamStatesAs", relation: "teamStateList", alias });
        return this;
    }
    squareRootOfPopulationStandardDeviationDisplayOrderOfTeamStates(): this {
        const query = new SelectQuery("TeamState").filter({ version: { "$gte": 1 } });
        return this.squareRootOfPopulationStandardDeviationDisplayOrderOfTeamStatesAs(
            "squareRootOfPopulationStandardDeviationOfDisplayOrderOfTeamStates", { entityName: "TeamState", toQuery: () => query });
    }

    squareRootOfPopulationStandardDeviationDisplayOrderOfTeamStatesAs(alias: string, child: { readonly entityName: "TeamState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev_pop", "displayOrder", alias);
        this.query.relationAggregate("teamStateList", alias, query, true,
            { kind: "aggregate", method: "squareRootOfPopulationStandardDeviationDisplayOrderOfTeamStatesAs", relation: "teamStateList", alias });
        return this;
    }
    sampleVarianceDisplayOrderOfTeamStates(): this {
        const query = new SelectQuery("TeamState").filter({ version: { "$gte": 1 } });
        return this.sampleVarianceDisplayOrderOfTeamStatesAs(
            "sampleVarianceOfDisplayOrderOfTeamStates", { entityName: "TeamState", toQuery: () => query });
    }

    sampleVarianceDisplayOrderOfTeamStatesAs(alias: string, child: { readonly entityName: "TeamState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_samp", "displayOrder", alias);
        this.query.relationAggregate("teamStateList", alias, query, true,
            { kind: "aggregate", method: "sampleVarianceDisplayOrderOfTeamStatesAs", relation: "teamStateList", alias });
        return this;
    }
    samplePopulationVarianceDisplayOrderOfTeamStates(): this {
        const query = new SelectQuery("TeamState").filter({ version: { "$gte": 1 } });
        return this.samplePopulationVarianceDisplayOrderOfTeamStatesAs(
            "samplePopulationVarianceOfDisplayOrderOfTeamStates", { entityName: "TeamState", toQuery: () => query });
    }

    samplePopulationVarianceDisplayOrderOfTeamStatesAs(alias: string, child: { readonly entityName: "TeamState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_pop", "displayOrder", alias);
        this.query.relationAggregate("teamStateList", alias, query, true,
            { kind: "aggregate", method: "samplePopulationVarianceDisplayOrderOfTeamStatesAs", relation: "teamStateList", alias });
        return this;
    }
    minProgressOfTeamStates(): this {
        const query = new SelectQuery("TeamState").filter({ version: { "$gte": 1 } });
        return this.minProgressOfTeamStatesAs(
            "minOfProgressOfTeamStates", { entityName: "TeamState", toQuery: () => query });
    }

    minProgressOfTeamStatesAs(alias: string, child: { readonly entityName: "TeamState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("min", "progress", alias);
        this.query.relationAggregate("teamStateList", alias, query, true,
            { kind: "aggregate", method: "minProgressOfTeamStatesAs", relation: "teamStateList", alias });
        return this;
    }
    maxProgressOfTeamStates(): this {
        const query = new SelectQuery("TeamState").filter({ version: { "$gte": 1 } });
        return this.maxProgressOfTeamStatesAs(
            "maxOfProgressOfTeamStates", { entityName: "TeamState", toQuery: () => query });
    }

    maxProgressOfTeamStatesAs(alias: string, child: { readonly entityName: "TeamState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("max", "progress", alias);
        this.query.relationAggregate("teamStateList", alias, query, true,
            { kind: "aggregate", method: "maxProgressOfTeamStatesAs", relation: "teamStateList", alias });
        return this;
    }
    sumProgressOfTeamStates(): this {
        const query = new SelectQuery("TeamState").filter({ version: { "$gte": 1 } });
        return this.sumProgressOfTeamStatesAs(
            "sumOfProgressOfTeamStates", { entityName: "TeamState", toQuery: () => query });
    }

    sumProgressOfTeamStatesAs(alias: string, child: { readonly entityName: "TeamState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("sum", "progress", alias);
        this.query.relationAggregate("teamStateList", alias, query, true,
            { kind: "aggregate", method: "sumProgressOfTeamStatesAs", relation: "teamStateList", alias });
        return this;
    }
    avgProgressOfTeamStates(): this {
        const query = new SelectQuery("TeamState").filter({ version: { "$gte": 1 } });
        return this.avgProgressOfTeamStatesAs(
            "avgOfProgressOfTeamStates", { entityName: "TeamState", toQuery: () => query });
    }

    avgProgressOfTeamStatesAs(alias: string, child: { readonly entityName: "TeamState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("avg", "progress", alias);
        this.query.relationAggregate("teamStateList", alias, query, true,
            { kind: "aggregate", method: "avgProgressOfTeamStatesAs", relation: "teamStateList", alias });
        return this;
    }
    standardDeviationProgressOfTeamStates(): this {
        const query = new SelectQuery("TeamState").filter({ version: { "$gte": 1 } });
        return this.standardDeviationProgressOfTeamStatesAs(
            "standardDeviationOfProgressOfTeamStates", { entityName: "TeamState", toQuery: () => query });
    }

    standardDeviationProgressOfTeamStatesAs(alias: string, child: { readonly entityName: "TeamState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev", "progress", alias);
        this.query.relationAggregate("teamStateList", alias, query, true,
            { kind: "aggregate", method: "standardDeviationProgressOfTeamStatesAs", relation: "teamStateList", alias });
        return this;
    }
    squareRootOfPopulationStandardDeviationProgressOfTeamStates(): this {
        const query = new SelectQuery("TeamState").filter({ version: { "$gte": 1 } });
        return this.squareRootOfPopulationStandardDeviationProgressOfTeamStatesAs(
            "squareRootOfPopulationStandardDeviationOfProgressOfTeamStates", { entityName: "TeamState", toQuery: () => query });
    }

    squareRootOfPopulationStandardDeviationProgressOfTeamStatesAs(alias: string, child: { readonly entityName: "TeamState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev_pop", "progress", alias);
        this.query.relationAggregate("teamStateList", alias, query, true,
            { kind: "aggregate", method: "squareRootOfPopulationStandardDeviationProgressOfTeamStatesAs", relation: "teamStateList", alias });
        return this;
    }
    sampleVarianceProgressOfTeamStates(): this {
        const query = new SelectQuery("TeamState").filter({ version: { "$gte": 1 } });
        return this.sampleVarianceProgressOfTeamStatesAs(
            "sampleVarianceOfProgressOfTeamStates", { entityName: "TeamState", toQuery: () => query });
    }

    sampleVarianceProgressOfTeamStatesAs(alias: string, child: { readonly entityName: "TeamState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_samp", "progress", alias);
        this.query.relationAggregate("teamStateList", alias, query, true,
            { kind: "aggregate", method: "sampleVarianceProgressOfTeamStatesAs", relation: "teamStateList", alias });
        return this;
    }
    samplePopulationVarianceProgressOfTeamStates(): this {
        const query = new SelectQuery("TeamState").filter({ version: { "$gte": 1 } });
        return this.samplePopulationVarianceProgressOfTeamStatesAs(
            "samplePopulationVarianceOfProgressOfTeamStates", { entityName: "TeamState", toQuery: () => query });
    }

    samplePopulationVarianceProgressOfTeamStatesAs(alias: string, child: { readonly entityName: "TeamState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_pop", "progress", alias);
        this.query.relationAggregate("teamStateList", alias, query, true,
            { kind: "aggregate", method: "samplePopulationVarianceProgressOfTeamStatesAs", relation: "teamStateList", alias });
        return this;
    }
    countMembershipStates(): this {
        return this.countMembershipStatesAs("countMembershipStates");
    }

    countMembershipStatesAs(alias: string): this {
        const query = new SelectQuery("MembershipState").filter({ version: { "$gte": 1 } });
        this.countMembershipStatesWith(alias, { entityName: "MembershipState", toQuery: () => query });
        this.query.relationAggregates[this.query.relationAggregates.length - 1].operation = {
            kind: "relation-count", method: "countMembershipStatesAs", relation: "membershipStateList", alias };
        return this;
    }

    countMembershipStatesWith(alias: string, child: { readonly entityName: "MembershipState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("Count", "id", alias);
        this.query.relationAggregate("membershipStateList", alias, query, true,
            { kind: "relation-count", method: "countMembershipStatesWith", relation: "membershipStateList", alias });
        return this;
    }

    minDisplayOrderOfMembershipStates(): this {
        const query = new SelectQuery("MembershipState").filter({ version: { "$gte": 1 } });
        return this.minDisplayOrderOfMembershipStatesAs(
            "minOfDisplayOrderOfMembershipStates", { entityName: "MembershipState", toQuery: () => query });
    }

    minDisplayOrderOfMembershipStatesAs(alias: string, child: { readonly entityName: "MembershipState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("min", "displayOrder", alias);
        this.query.relationAggregate("membershipStateList", alias, query, true,
            { kind: "aggregate", method: "minDisplayOrderOfMembershipStatesAs", relation: "membershipStateList", alias });
        return this;
    }
    maxDisplayOrderOfMembershipStates(): this {
        const query = new SelectQuery("MembershipState").filter({ version: { "$gte": 1 } });
        return this.maxDisplayOrderOfMembershipStatesAs(
            "maxOfDisplayOrderOfMembershipStates", { entityName: "MembershipState", toQuery: () => query });
    }

    maxDisplayOrderOfMembershipStatesAs(alias: string, child: { readonly entityName: "MembershipState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("max", "displayOrder", alias);
        this.query.relationAggregate("membershipStateList", alias, query, true,
            { kind: "aggregate", method: "maxDisplayOrderOfMembershipStatesAs", relation: "membershipStateList", alias });
        return this;
    }
    sumDisplayOrderOfMembershipStates(): this {
        const query = new SelectQuery("MembershipState").filter({ version: { "$gte": 1 } });
        return this.sumDisplayOrderOfMembershipStatesAs(
            "sumOfDisplayOrderOfMembershipStates", { entityName: "MembershipState", toQuery: () => query });
    }

    sumDisplayOrderOfMembershipStatesAs(alias: string, child: { readonly entityName: "MembershipState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("sum", "displayOrder", alias);
        this.query.relationAggregate("membershipStateList", alias, query, true,
            { kind: "aggregate", method: "sumDisplayOrderOfMembershipStatesAs", relation: "membershipStateList", alias });
        return this;
    }
    avgDisplayOrderOfMembershipStates(): this {
        const query = new SelectQuery("MembershipState").filter({ version: { "$gte": 1 } });
        return this.avgDisplayOrderOfMembershipStatesAs(
            "avgOfDisplayOrderOfMembershipStates", { entityName: "MembershipState", toQuery: () => query });
    }

    avgDisplayOrderOfMembershipStatesAs(alias: string, child: { readonly entityName: "MembershipState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("avg", "displayOrder", alias);
        this.query.relationAggregate("membershipStateList", alias, query, true,
            { kind: "aggregate", method: "avgDisplayOrderOfMembershipStatesAs", relation: "membershipStateList", alias });
        return this;
    }
    standardDeviationDisplayOrderOfMembershipStates(): this {
        const query = new SelectQuery("MembershipState").filter({ version: { "$gte": 1 } });
        return this.standardDeviationDisplayOrderOfMembershipStatesAs(
            "standardDeviationOfDisplayOrderOfMembershipStates", { entityName: "MembershipState", toQuery: () => query });
    }

    standardDeviationDisplayOrderOfMembershipStatesAs(alias: string, child: { readonly entityName: "MembershipState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev", "displayOrder", alias);
        this.query.relationAggregate("membershipStateList", alias, query, true,
            { kind: "aggregate", method: "standardDeviationDisplayOrderOfMembershipStatesAs", relation: "membershipStateList", alias });
        return this;
    }
    squareRootOfPopulationStandardDeviationDisplayOrderOfMembershipStates(): this {
        const query = new SelectQuery("MembershipState").filter({ version: { "$gte": 1 } });
        return this.squareRootOfPopulationStandardDeviationDisplayOrderOfMembershipStatesAs(
            "squareRootOfPopulationStandardDeviationOfDisplayOrderOfMembershipStates", { entityName: "MembershipState", toQuery: () => query });
    }

    squareRootOfPopulationStandardDeviationDisplayOrderOfMembershipStatesAs(alias: string, child: { readonly entityName: "MembershipState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev_pop", "displayOrder", alias);
        this.query.relationAggregate("membershipStateList", alias, query, true,
            { kind: "aggregate", method: "squareRootOfPopulationStandardDeviationDisplayOrderOfMembershipStatesAs", relation: "membershipStateList", alias });
        return this;
    }
    sampleVarianceDisplayOrderOfMembershipStates(): this {
        const query = new SelectQuery("MembershipState").filter({ version: { "$gte": 1 } });
        return this.sampleVarianceDisplayOrderOfMembershipStatesAs(
            "sampleVarianceOfDisplayOrderOfMembershipStates", { entityName: "MembershipState", toQuery: () => query });
    }

    sampleVarianceDisplayOrderOfMembershipStatesAs(alias: string, child: { readonly entityName: "MembershipState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_samp", "displayOrder", alias);
        this.query.relationAggregate("membershipStateList", alias, query, true,
            { kind: "aggregate", method: "sampleVarianceDisplayOrderOfMembershipStatesAs", relation: "membershipStateList", alias });
        return this;
    }
    samplePopulationVarianceDisplayOrderOfMembershipStates(): this {
        const query = new SelectQuery("MembershipState").filter({ version: { "$gte": 1 } });
        return this.samplePopulationVarianceDisplayOrderOfMembershipStatesAs(
            "samplePopulationVarianceOfDisplayOrderOfMembershipStates", { entityName: "MembershipState", toQuery: () => query });
    }

    samplePopulationVarianceDisplayOrderOfMembershipStatesAs(alias: string, child: { readonly entityName: "MembershipState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_pop", "displayOrder", alias);
        this.query.relationAggregate("membershipStateList", alias, query, true,
            { kind: "aggregate", method: "samplePopulationVarianceDisplayOrderOfMembershipStatesAs", relation: "membershipStateList", alias });
        return this;
    }
    countRoleDefinitions(): this {
        return this.countRoleDefinitionsAs("countRoleDefinitions");
    }

    countRoleDefinitionsAs(alias: string): this {
        const query = new SelectQuery("RoleDefinition").filter({ version: { "$gte": 1 } });
        this.countRoleDefinitionsWith(alias, { entityName: "RoleDefinition", toQuery: () => query });
        this.query.relationAggregates[this.query.relationAggregates.length - 1].operation = {
            kind: "relation-count", method: "countRoleDefinitionsAs", relation: "roleDefinitionList", alias };
        return this;
    }

    countRoleDefinitionsWith(alias: string, child: { readonly entityName: "RoleDefinition"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("Count", "id", alias);
        this.query.relationAggregate("roleDefinitionList", alias, query, true,
            { kind: "relation-count", method: "countRoleDefinitionsWith", relation: "roleDefinitionList", alias });
        return this;
    }

    minDisplayOrderOfRoleDefinitions(): this {
        const query = new SelectQuery("RoleDefinition").filter({ version: { "$gte": 1 } });
        return this.minDisplayOrderOfRoleDefinitionsAs(
            "minOfDisplayOrderOfRoleDefinitions", { entityName: "RoleDefinition", toQuery: () => query });
    }

    minDisplayOrderOfRoleDefinitionsAs(alias: string, child: { readonly entityName: "RoleDefinition"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("min", "displayOrder", alias);
        this.query.relationAggregate("roleDefinitionList", alias, query, true,
            { kind: "aggregate", method: "minDisplayOrderOfRoleDefinitionsAs", relation: "roleDefinitionList", alias });
        return this;
    }
    maxDisplayOrderOfRoleDefinitions(): this {
        const query = new SelectQuery("RoleDefinition").filter({ version: { "$gte": 1 } });
        return this.maxDisplayOrderOfRoleDefinitionsAs(
            "maxOfDisplayOrderOfRoleDefinitions", { entityName: "RoleDefinition", toQuery: () => query });
    }

    maxDisplayOrderOfRoleDefinitionsAs(alias: string, child: { readonly entityName: "RoleDefinition"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("max", "displayOrder", alias);
        this.query.relationAggregate("roleDefinitionList", alias, query, true,
            { kind: "aggregate", method: "maxDisplayOrderOfRoleDefinitionsAs", relation: "roleDefinitionList", alias });
        return this;
    }
    sumDisplayOrderOfRoleDefinitions(): this {
        const query = new SelectQuery("RoleDefinition").filter({ version: { "$gte": 1 } });
        return this.sumDisplayOrderOfRoleDefinitionsAs(
            "sumOfDisplayOrderOfRoleDefinitions", { entityName: "RoleDefinition", toQuery: () => query });
    }

    sumDisplayOrderOfRoleDefinitionsAs(alias: string, child: { readonly entityName: "RoleDefinition"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("sum", "displayOrder", alias);
        this.query.relationAggregate("roleDefinitionList", alias, query, true,
            { kind: "aggregate", method: "sumDisplayOrderOfRoleDefinitionsAs", relation: "roleDefinitionList", alias });
        return this;
    }
    avgDisplayOrderOfRoleDefinitions(): this {
        const query = new SelectQuery("RoleDefinition").filter({ version: { "$gte": 1 } });
        return this.avgDisplayOrderOfRoleDefinitionsAs(
            "avgOfDisplayOrderOfRoleDefinitions", { entityName: "RoleDefinition", toQuery: () => query });
    }

    avgDisplayOrderOfRoleDefinitionsAs(alias: string, child: { readonly entityName: "RoleDefinition"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("avg", "displayOrder", alias);
        this.query.relationAggregate("roleDefinitionList", alias, query, true,
            { kind: "aggregate", method: "avgDisplayOrderOfRoleDefinitionsAs", relation: "roleDefinitionList", alias });
        return this;
    }
    standardDeviationDisplayOrderOfRoleDefinitions(): this {
        const query = new SelectQuery("RoleDefinition").filter({ version: { "$gte": 1 } });
        return this.standardDeviationDisplayOrderOfRoleDefinitionsAs(
            "standardDeviationOfDisplayOrderOfRoleDefinitions", { entityName: "RoleDefinition", toQuery: () => query });
    }

    standardDeviationDisplayOrderOfRoleDefinitionsAs(alias: string, child: { readonly entityName: "RoleDefinition"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev", "displayOrder", alias);
        this.query.relationAggregate("roleDefinitionList", alias, query, true,
            { kind: "aggregate", method: "standardDeviationDisplayOrderOfRoleDefinitionsAs", relation: "roleDefinitionList", alias });
        return this;
    }
    squareRootOfPopulationStandardDeviationDisplayOrderOfRoleDefinitions(): this {
        const query = new SelectQuery("RoleDefinition").filter({ version: { "$gte": 1 } });
        return this.squareRootOfPopulationStandardDeviationDisplayOrderOfRoleDefinitionsAs(
            "squareRootOfPopulationStandardDeviationOfDisplayOrderOfRoleDefinitions", { entityName: "RoleDefinition", toQuery: () => query });
    }

    squareRootOfPopulationStandardDeviationDisplayOrderOfRoleDefinitionsAs(alias: string, child: { readonly entityName: "RoleDefinition"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev_pop", "displayOrder", alias);
        this.query.relationAggregate("roleDefinitionList", alias, query, true,
            { kind: "aggregate", method: "squareRootOfPopulationStandardDeviationDisplayOrderOfRoleDefinitionsAs", relation: "roleDefinitionList", alias });
        return this;
    }
    sampleVarianceDisplayOrderOfRoleDefinitions(): this {
        const query = new SelectQuery("RoleDefinition").filter({ version: { "$gte": 1 } });
        return this.sampleVarianceDisplayOrderOfRoleDefinitionsAs(
            "sampleVarianceOfDisplayOrderOfRoleDefinitions", { entityName: "RoleDefinition", toQuery: () => query });
    }

    sampleVarianceDisplayOrderOfRoleDefinitionsAs(alias: string, child: { readonly entityName: "RoleDefinition"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_samp", "displayOrder", alias);
        this.query.relationAggregate("roleDefinitionList", alias, query, true,
            { kind: "aggregate", method: "sampleVarianceDisplayOrderOfRoleDefinitionsAs", relation: "roleDefinitionList", alias });
        return this;
    }
    samplePopulationVarianceDisplayOrderOfRoleDefinitions(): this {
        const query = new SelectQuery("RoleDefinition").filter({ version: { "$gte": 1 } });
        return this.samplePopulationVarianceDisplayOrderOfRoleDefinitionsAs(
            "samplePopulationVarianceOfDisplayOrderOfRoleDefinitions", { entityName: "RoleDefinition", toQuery: () => query });
    }

    samplePopulationVarianceDisplayOrderOfRoleDefinitionsAs(alias: string, child: { readonly entityName: "RoleDefinition"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_pop", "displayOrder", alias);
        this.query.relationAggregate("roleDefinitionList", alias, query, true,
            { kind: "aggregate", method: "samplePopulationVarianceDisplayOrderOfRoleDefinitionsAs", relation: "roleDefinitionList", alias });
        return this;
    }
    countUserAccounts(): this {
        return this.countUserAccountsAs("countUserAccounts");
    }

    countUserAccountsAs(alias: string): this {
        const query = new SelectQuery("UserAccount").filter({ version: { "$gte": 1 } });
        this.countUserAccountsWith(alias, { entityName: "UserAccount", toQuery: () => query });
        this.query.relationAggregates[this.query.relationAggregates.length - 1].operation = {
            kind: "relation-count", method: "countUserAccountsAs", relation: "userAccountList", alias };
        return this;
    }

    countUserAccountsWith(alias: string, child: { readonly entityName: "UserAccount"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("Count", "id", alias);
        this.query.relationAggregate("userAccountList", alias, query, true,
            { kind: "relation-count", method: "countUserAccountsWith", relation: "userAccountList", alias });
        return this;
    }


    countTenantTeams(): this {
        return this.countTenantTeamsAs("countTenantTeams");
    }

    countTenantTeamsAs(alias: string): this {
        const query = new SelectQuery("TenantTeam").filter({ version: { "$gte": 1 } });
        this.countTenantTeamsWith(alias, { entityName: "TenantTeam", toQuery: () => query });
        this.query.relationAggregates[this.query.relationAggregates.length - 1].operation = {
            kind: "relation-count", method: "countTenantTeamsAs", relation: "tenantTeamList", alias };
        return this;
    }

    countTenantTeamsWith(alias: string, child: { readonly entityName: "TenantTeam"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("Count", "id", alias);
        this.query.relationAggregate("tenantTeamList", alias, query, true,
            { kind: "relation-count", method: "countTenantTeamsWith", relation: "tenantTeamList", alias });
        return this;
    }


    countPermissionDefinitions(): this {
        return this.countPermissionDefinitionsAs("countPermissionDefinitions");
    }

    countPermissionDefinitionsAs(alias: string): this {
        const query = new SelectQuery("PermissionDefinition").filter({ version: { "$gte": 1 } });
        this.countPermissionDefinitionsWith(alias, { entityName: "PermissionDefinition", toQuery: () => query });
        this.query.relationAggregates[this.query.relationAggregates.length - 1].operation = {
            kind: "relation-count", method: "countPermissionDefinitionsAs", relation: "permissionDefinitionList", alias };
        return this;
    }

    countPermissionDefinitionsWith(alias: string, child: { readonly entityName: "PermissionDefinition"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("Count", "id", alias);
        this.query.relationAggregate("permissionDefinitionList", alias, query, true,
            { kind: "relation-count", method: "countPermissionDefinitionsWith", relation: "permissionDefinitionList", alias });
        return this;
    }


    countOwnershipTransferStates(): this {
        return this.countOwnershipTransferStatesAs("countOwnershipTransferStates");
    }

    countOwnershipTransferStatesAs(alias: string): this {
        const query = new SelectQuery("OwnershipTransferState").filter({ version: { "$gte": 1 } });
        this.countOwnershipTransferStatesWith(alias, { entityName: "OwnershipTransferState", toQuery: () => query });
        this.query.relationAggregates[this.query.relationAggregates.length - 1].operation = {
            kind: "relation-count", method: "countOwnershipTransferStatesAs", relation: "ownershipTransferStateList", alias };
        return this;
    }

    countOwnershipTransferStatesWith(alias: string, child: { readonly entityName: "OwnershipTransferState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("Count", "id", alias);
        this.query.relationAggregate("ownershipTransferStateList", alias, query, true,
            { kind: "relation-count", method: "countOwnershipTransferStatesWith", relation: "ownershipTransferStateList", alias });
        return this;
    }

    minDisplayOrderOfOwnershipTransferStates(): this {
        const query = new SelectQuery("OwnershipTransferState").filter({ version: { "$gte": 1 } });
        return this.minDisplayOrderOfOwnershipTransferStatesAs(
            "minOfDisplayOrderOfOwnershipTransferStates", { entityName: "OwnershipTransferState", toQuery: () => query });
    }

    minDisplayOrderOfOwnershipTransferStatesAs(alias: string, child: { readonly entityName: "OwnershipTransferState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("min", "displayOrder", alias);
        this.query.relationAggregate("ownershipTransferStateList", alias, query, true,
            { kind: "aggregate", method: "minDisplayOrderOfOwnershipTransferStatesAs", relation: "ownershipTransferStateList", alias });
        return this;
    }
    maxDisplayOrderOfOwnershipTransferStates(): this {
        const query = new SelectQuery("OwnershipTransferState").filter({ version: { "$gte": 1 } });
        return this.maxDisplayOrderOfOwnershipTransferStatesAs(
            "maxOfDisplayOrderOfOwnershipTransferStates", { entityName: "OwnershipTransferState", toQuery: () => query });
    }

    maxDisplayOrderOfOwnershipTransferStatesAs(alias: string, child: { readonly entityName: "OwnershipTransferState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("max", "displayOrder", alias);
        this.query.relationAggregate("ownershipTransferStateList", alias, query, true,
            { kind: "aggregate", method: "maxDisplayOrderOfOwnershipTransferStatesAs", relation: "ownershipTransferStateList", alias });
        return this;
    }
    sumDisplayOrderOfOwnershipTransferStates(): this {
        const query = new SelectQuery("OwnershipTransferState").filter({ version: { "$gte": 1 } });
        return this.sumDisplayOrderOfOwnershipTransferStatesAs(
            "sumOfDisplayOrderOfOwnershipTransferStates", { entityName: "OwnershipTransferState", toQuery: () => query });
    }

    sumDisplayOrderOfOwnershipTransferStatesAs(alias: string, child: { readonly entityName: "OwnershipTransferState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("sum", "displayOrder", alias);
        this.query.relationAggregate("ownershipTransferStateList", alias, query, true,
            { kind: "aggregate", method: "sumDisplayOrderOfOwnershipTransferStatesAs", relation: "ownershipTransferStateList", alias });
        return this;
    }
    avgDisplayOrderOfOwnershipTransferStates(): this {
        const query = new SelectQuery("OwnershipTransferState").filter({ version: { "$gte": 1 } });
        return this.avgDisplayOrderOfOwnershipTransferStatesAs(
            "avgOfDisplayOrderOfOwnershipTransferStates", { entityName: "OwnershipTransferState", toQuery: () => query });
    }

    avgDisplayOrderOfOwnershipTransferStatesAs(alias: string, child: { readonly entityName: "OwnershipTransferState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("avg", "displayOrder", alias);
        this.query.relationAggregate("ownershipTransferStateList", alias, query, true,
            { kind: "aggregate", method: "avgDisplayOrderOfOwnershipTransferStatesAs", relation: "ownershipTransferStateList", alias });
        return this;
    }
    standardDeviationDisplayOrderOfOwnershipTransferStates(): this {
        const query = new SelectQuery("OwnershipTransferState").filter({ version: { "$gte": 1 } });
        return this.standardDeviationDisplayOrderOfOwnershipTransferStatesAs(
            "standardDeviationOfDisplayOrderOfOwnershipTransferStates", { entityName: "OwnershipTransferState", toQuery: () => query });
    }

    standardDeviationDisplayOrderOfOwnershipTransferStatesAs(alias: string, child: { readonly entityName: "OwnershipTransferState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev", "displayOrder", alias);
        this.query.relationAggregate("ownershipTransferStateList", alias, query, true,
            { kind: "aggregate", method: "standardDeviationDisplayOrderOfOwnershipTransferStatesAs", relation: "ownershipTransferStateList", alias });
        return this;
    }
    squareRootOfPopulationStandardDeviationDisplayOrderOfOwnershipTransferStates(): this {
        const query = new SelectQuery("OwnershipTransferState").filter({ version: { "$gte": 1 } });
        return this.squareRootOfPopulationStandardDeviationDisplayOrderOfOwnershipTransferStatesAs(
            "squareRootOfPopulationStandardDeviationOfDisplayOrderOfOwnershipTransferStates", { entityName: "OwnershipTransferState", toQuery: () => query });
    }

    squareRootOfPopulationStandardDeviationDisplayOrderOfOwnershipTransferStatesAs(alias: string, child: { readonly entityName: "OwnershipTransferState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev_pop", "displayOrder", alias);
        this.query.relationAggregate("ownershipTransferStateList", alias, query, true,
            { kind: "aggregate", method: "squareRootOfPopulationStandardDeviationDisplayOrderOfOwnershipTransferStatesAs", relation: "ownershipTransferStateList", alias });
        return this;
    }
    sampleVarianceDisplayOrderOfOwnershipTransferStates(): this {
        const query = new SelectQuery("OwnershipTransferState").filter({ version: { "$gte": 1 } });
        return this.sampleVarianceDisplayOrderOfOwnershipTransferStatesAs(
            "sampleVarianceOfDisplayOrderOfOwnershipTransferStates", { entityName: "OwnershipTransferState", toQuery: () => query });
    }

    sampleVarianceDisplayOrderOfOwnershipTransferStatesAs(alias: string, child: { readonly entityName: "OwnershipTransferState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_samp", "displayOrder", alias);
        this.query.relationAggregate("ownershipTransferStateList", alias, query, true,
            { kind: "aggregate", method: "sampleVarianceDisplayOrderOfOwnershipTransferStatesAs", relation: "ownershipTransferStateList", alias });
        return this;
    }
    samplePopulationVarianceDisplayOrderOfOwnershipTransferStates(): this {
        const query = new SelectQuery("OwnershipTransferState").filter({ version: { "$gte": 1 } });
        return this.samplePopulationVarianceDisplayOrderOfOwnershipTransferStatesAs(
            "samplePopulationVarianceOfDisplayOrderOfOwnershipTransferStates", { entityName: "OwnershipTransferState", toQuery: () => query });
    }

    samplePopulationVarianceDisplayOrderOfOwnershipTransferStatesAs(alias: string, child: { readonly entityName: "OwnershipTransferState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_pop", "displayOrder", alias);
        this.query.relationAggregate("ownershipTransferStateList", alias, query, true,
            { kind: "aggregate", method: "samplePopulationVarianceDisplayOrderOfOwnershipTransferStatesAs", relation: "ownershipTransferStateList", alias });
        return this;
    }
    minProgressOfOwnershipTransferStates(): this {
        const query = new SelectQuery("OwnershipTransferState").filter({ version: { "$gte": 1 } });
        return this.minProgressOfOwnershipTransferStatesAs(
            "minOfProgressOfOwnershipTransferStates", { entityName: "OwnershipTransferState", toQuery: () => query });
    }

    minProgressOfOwnershipTransferStatesAs(alias: string, child: { readonly entityName: "OwnershipTransferState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("min", "progress", alias);
        this.query.relationAggregate("ownershipTransferStateList", alias, query, true,
            { kind: "aggregate", method: "minProgressOfOwnershipTransferStatesAs", relation: "ownershipTransferStateList", alias });
        return this;
    }
    maxProgressOfOwnershipTransferStates(): this {
        const query = new SelectQuery("OwnershipTransferState").filter({ version: { "$gte": 1 } });
        return this.maxProgressOfOwnershipTransferStatesAs(
            "maxOfProgressOfOwnershipTransferStates", { entityName: "OwnershipTransferState", toQuery: () => query });
    }

    maxProgressOfOwnershipTransferStatesAs(alias: string, child: { readonly entityName: "OwnershipTransferState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("max", "progress", alias);
        this.query.relationAggregate("ownershipTransferStateList", alias, query, true,
            { kind: "aggregate", method: "maxProgressOfOwnershipTransferStatesAs", relation: "ownershipTransferStateList", alias });
        return this;
    }
    sumProgressOfOwnershipTransferStates(): this {
        const query = new SelectQuery("OwnershipTransferState").filter({ version: { "$gte": 1 } });
        return this.sumProgressOfOwnershipTransferStatesAs(
            "sumOfProgressOfOwnershipTransferStates", { entityName: "OwnershipTransferState", toQuery: () => query });
    }

    sumProgressOfOwnershipTransferStatesAs(alias: string, child: { readonly entityName: "OwnershipTransferState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("sum", "progress", alias);
        this.query.relationAggregate("ownershipTransferStateList", alias, query, true,
            { kind: "aggregate", method: "sumProgressOfOwnershipTransferStatesAs", relation: "ownershipTransferStateList", alias });
        return this;
    }
    avgProgressOfOwnershipTransferStates(): this {
        const query = new SelectQuery("OwnershipTransferState").filter({ version: { "$gte": 1 } });
        return this.avgProgressOfOwnershipTransferStatesAs(
            "avgOfProgressOfOwnershipTransferStates", { entityName: "OwnershipTransferState", toQuery: () => query });
    }

    avgProgressOfOwnershipTransferStatesAs(alias: string, child: { readonly entityName: "OwnershipTransferState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("avg", "progress", alias);
        this.query.relationAggregate("ownershipTransferStateList", alias, query, true,
            { kind: "aggregate", method: "avgProgressOfOwnershipTransferStatesAs", relation: "ownershipTransferStateList", alias });
        return this;
    }
    standardDeviationProgressOfOwnershipTransferStates(): this {
        const query = new SelectQuery("OwnershipTransferState").filter({ version: { "$gte": 1 } });
        return this.standardDeviationProgressOfOwnershipTransferStatesAs(
            "standardDeviationOfProgressOfOwnershipTransferStates", { entityName: "OwnershipTransferState", toQuery: () => query });
    }

    standardDeviationProgressOfOwnershipTransferStatesAs(alias: string, child: { readonly entityName: "OwnershipTransferState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev", "progress", alias);
        this.query.relationAggregate("ownershipTransferStateList", alias, query, true,
            { kind: "aggregate", method: "standardDeviationProgressOfOwnershipTransferStatesAs", relation: "ownershipTransferStateList", alias });
        return this;
    }
    squareRootOfPopulationStandardDeviationProgressOfOwnershipTransferStates(): this {
        const query = new SelectQuery("OwnershipTransferState").filter({ version: { "$gte": 1 } });
        return this.squareRootOfPopulationStandardDeviationProgressOfOwnershipTransferStatesAs(
            "squareRootOfPopulationStandardDeviationOfProgressOfOwnershipTransferStates", { entityName: "OwnershipTransferState", toQuery: () => query });
    }

    squareRootOfPopulationStandardDeviationProgressOfOwnershipTransferStatesAs(alias: string, child: { readonly entityName: "OwnershipTransferState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev_pop", "progress", alias);
        this.query.relationAggregate("ownershipTransferStateList", alias, query, true,
            { kind: "aggregate", method: "squareRootOfPopulationStandardDeviationProgressOfOwnershipTransferStatesAs", relation: "ownershipTransferStateList", alias });
        return this;
    }
    sampleVarianceProgressOfOwnershipTransferStates(): this {
        const query = new SelectQuery("OwnershipTransferState").filter({ version: { "$gte": 1 } });
        return this.sampleVarianceProgressOfOwnershipTransferStatesAs(
            "sampleVarianceOfProgressOfOwnershipTransferStates", { entityName: "OwnershipTransferState", toQuery: () => query });
    }

    sampleVarianceProgressOfOwnershipTransferStatesAs(alias: string, child: { readonly entityName: "OwnershipTransferState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_samp", "progress", alias);
        this.query.relationAggregate("ownershipTransferStateList", alias, query, true,
            { kind: "aggregate", method: "sampleVarianceProgressOfOwnershipTransferStatesAs", relation: "ownershipTransferStateList", alias });
        return this;
    }
    samplePopulationVarianceProgressOfOwnershipTransferStates(): this {
        const query = new SelectQuery("OwnershipTransferState").filter({ version: { "$gte": 1 } });
        return this.samplePopulationVarianceProgressOfOwnershipTransferStatesAs(
            "samplePopulationVarianceOfProgressOfOwnershipTransferStates", { entityName: "OwnershipTransferState", toQuery: () => query });
    }

    samplePopulationVarianceProgressOfOwnershipTransferStatesAs(alias: string, child: { readonly entityName: "OwnershipTransferState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_pop", "progress", alias);
        this.query.relationAggregate("ownershipTransferStateList", alias, query, true,
            { kind: "aggregate", method: "samplePopulationVarianceProgressOfOwnershipTransferStatesAs", relation: "ownershipTransferStateList", alias });
        return this;
    }
    countOauthFlows(): this {
        return this.countOauthFlowsAs("countOauthFlows");
    }

    countOauthFlowsAs(alias: string): this {
        const query = new SelectQuery("OauthFlow").filter({ version: { "$gte": 1 } });
        this.countOauthFlowsWith(alias, { entityName: "OauthFlow", toQuery: () => query });
        this.query.relationAggregates[this.query.relationAggregates.length - 1].operation = {
            kind: "relation-count", method: "countOauthFlowsAs", relation: "oauthFlowList", alias };
        return this;
    }

    countOauthFlowsWith(alias: string, child: { readonly entityName: "OauthFlow"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("Count", "id", alias);
        this.query.relationAggregate("oauthFlowList", alias, query, true,
            { kind: "relation-count", method: "countOauthFlowsWith", relation: "oauthFlowList", alias });
        return this;
    }


    countAuthenticationEvents(): this {
        return this.countAuthenticationEventsAs("countAuthenticationEvents");
    }

    countAuthenticationEventsAs(alias: string): this {
        const query = new SelectQuery("AuthenticationEvent").filter({ version: { "$gte": 1 } });
        this.countAuthenticationEventsWith(alias, { entityName: "AuthenticationEvent", toQuery: () => query });
        this.query.relationAggregates[this.query.relationAggregates.length - 1].operation = {
            kind: "relation-count", method: "countAuthenticationEventsAs", relation: "authenticationEventList", alias };
        return this;
    }

    countAuthenticationEventsWith(alias: string, child: { readonly entityName: "AuthenticationEvent"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("Count", "id", alias);
        this.query.relationAggregate("authenticationEventList", alias, query, true,
            { kind: "relation-count", method: "countAuthenticationEventsWith", relation: "authenticationEventList", alias });
        return this;
    }


    countInvitationStates(): this {
        return this.countInvitationStatesAs("countInvitationStates");
    }

    countInvitationStatesAs(alias: string): this {
        const query = new SelectQuery("InvitationState").filter({ version: { "$gte": 1 } });
        this.countInvitationStatesWith(alias, { entityName: "InvitationState", toQuery: () => query });
        this.query.relationAggregates[this.query.relationAggregates.length - 1].operation = {
            kind: "relation-count", method: "countInvitationStatesAs", relation: "invitationStateList", alias };
        return this;
    }

    countInvitationStatesWith(alias: string, child: { readonly entityName: "InvitationState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("Count", "id", alias);
        this.query.relationAggregate("invitationStateList", alias, query, true,
            { kind: "relation-count", method: "countInvitationStatesWith", relation: "invitationStateList", alias });
        return this;
    }

    minDisplayOrderOfInvitationStates(): this {
        const query = new SelectQuery("InvitationState").filter({ version: { "$gte": 1 } });
        return this.minDisplayOrderOfInvitationStatesAs(
            "minOfDisplayOrderOfInvitationStates", { entityName: "InvitationState", toQuery: () => query });
    }

    minDisplayOrderOfInvitationStatesAs(alias: string, child: { readonly entityName: "InvitationState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("min", "displayOrder", alias);
        this.query.relationAggregate("invitationStateList", alias, query, true,
            { kind: "aggregate", method: "minDisplayOrderOfInvitationStatesAs", relation: "invitationStateList", alias });
        return this;
    }
    maxDisplayOrderOfInvitationStates(): this {
        const query = new SelectQuery("InvitationState").filter({ version: { "$gte": 1 } });
        return this.maxDisplayOrderOfInvitationStatesAs(
            "maxOfDisplayOrderOfInvitationStates", { entityName: "InvitationState", toQuery: () => query });
    }

    maxDisplayOrderOfInvitationStatesAs(alias: string, child: { readonly entityName: "InvitationState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("max", "displayOrder", alias);
        this.query.relationAggregate("invitationStateList", alias, query, true,
            { kind: "aggregate", method: "maxDisplayOrderOfInvitationStatesAs", relation: "invitationStateList", alias });
        return this;
    }
    sumDisplayOrderOfInvitationStates(): this {
        const query = new SelectQuery("InvitationState").filter({ version: { "$gte": 1 } });
        return this.sumDisplayOrderOfInvitationStatesAs(
            "sumOfDisplayOrderOfInvitationStates", { entityName: "InvitationState", toQuery: () => query });
    }

    sumDisplayOrderOfInvitationStatesAs(alias: string, child: { readonly entityName: "InvitationState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("sum", "displayOrder", alias);
        this.query.relationAggregate("invitationStateList", alias, query, true,
            { kind: "aggregate", method: "sumDisplayOrderOfInvitationStatesAs", relation: "invitationStateList", alias });
        return this;
    }
    avgDisplayOrderOfInvitationStates(): this {
        const query = new SelectQuery("InvitationState").filter({ version: { "$gte": 1 } });
        return this.avgDisplayOrderOfInvitationStatesAs(
            "avgOfDisplayOrderOfInvitationStates", { entityName: "InvitationState", toQuery: () => query });
    }

    avgDisplayOrderOfInvitationStatesAs(alias: string, child: { readonly entityName: "InvitationState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("avg", "displayOrder", alias);
        this.query.relationAggregate("invitationStateList", alias, query, true,
            { kind: "aggregate", method: "avgDisplayOrderOfInvitationStatesAs", relation: "invitationStateList", alias });
        return this;
    }
    standardDeviationDisplayOrderOfInvitationStates(): this {
        const query = new SelectQuery("InvitationState").filter({ version: { "$gte": 1 } });
        return this.standardDeviationDisplayOrderOfInvitationStatesAs(
            "standardDeviationOfDisplayOrderOfInvitationStates", { entityName: "InvitationState", toQuery: () => query });
    }

    standardDeviationDisplayOrderOfInvitationStatesAs(alias: string, child: { readonly entityName: "InvitationState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev", "displayOrder", alias);
        this.query.relationAggregate("invitationStateList", alias, query, true,
            { kind: "aggregate", method: "standardDeviationDisplayOrderOfInvitationStatesAs", relation: "invitationStateList", alias });
        return this;
    }
    squareRootOfPopulationStandardDeviationDisplayOrderOfInvitationStates(): this {
        const query = new SelectQuery("InvitationState").filter({ version: { "$gte": 1 } });
        return this.squareRootOfPopulationStandardDeviationDisplayOrderOfInvitationStatesAs(
            "squareRootOfPopulationStandardDeviationOfDisplayOrderOfInvitationStates", { entityName: "InvitationState", toQuery: () => query });
    }

    squareRootOfPopulationStandardDeviationDisplayOrderOfInvitationStatesAs(alias: string, child: { readonly entityName: "InvitationState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev_pop", "displayOrder", alias);
        this.query.relationAggregate("invitationStateList", alias, query, true,
            { kind: "aggregate", method: "squareRootOfPopulationStandardDeviationDisplayOrderOfInvitationStatesAs", relation: "invitationStateList", alias });
        return this;
    }
    sampleVarianceDisplayOrderOfInvitationStates(): this {
        const query = new SelectQuery("InvitationState").filter({ version: { "$gte": 1 } });
        return this.sampleVarianceDisplayOrderOfInvitationStatesAs(
            "sampleVarianceOfDisplayOrderOfInvitationStates", { entityName: "InvitationState", toQuery: () => query });
    }

    sampleVarianceDisplayOrderOfInvitationStatesAs(alias: string, child: { readonly entityName: "InvitationState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_samp", "displayOrder", alias);
        this.query.relationAggregate("invitationStateList", alias, query, true,
            { kind: "aggregate", method: "sampleVarianceDisplayOrderOfInvitationStatesAs", relation: "invitationStateList", alias });
        return this;
    }
    samplePopulationVarianceDisplayOrderOfInvitationStates(): this {
        const query = new SelectQuery("InvitationState").filter({ version: { "$gte": 1 } });
        return this.samplePopulationVarianceDisplayOrderOfInvitationStatesAs(
            "samplePopulationVarianceOfDisplayOrderOfInvitationStates", { entityName: "InvitationState", toQuery: () => query });
    }

    samplePopulationVarianceDisplayOrderOfInvitationStatesAs(alias: string, child: { readonly entityName: "InvitationState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_pop", "displayOrder", alias);
        this.query.relationAggregate("invitationStateList", alias, query, true,
            { kind: "aggregate", method: "samplePopulationVarianceDisplayOrderOfInvitationStatesAs", relation: "invitationStateList", alias });
        return this;
    }
    minProgressOfInvitationStates(): this {
        const query = new SelectQuery("InvitationState").filter({ version: { "$gte": 1 } });
        return this.minProgressOfInvitationStatesAs(
            "minOfProgressOfInvitationStates", { entityName: "InvitationState", toQuery: () => query });
    }

    minProgressOfInvitationStatesAs(alias: string, child: { readonly entityName: "InvitationState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("min", "progress", alias);
        this.query.relationAggregate("invitationStateList", alias, query, true,
            { kind: "aggregate", method: "minProgressOfInvitationStatesAs", relation: "invitationStateList", alias });
        return this;
    }
    maxProgressOfInvitationStates(): this {
        const query = new SelectQuery("InvitationState").filter({ version: { "$gte": 1 } });
        return this.maxProgressOfInvitationStatesAs(
            "maxOfProgressOfInvitationStates", { entityName: "InvitationState", toQuery: () => query });
    }

    maxProgressOfInvitationStatesAs(alias: string, child: { readonly entityName: "InvitationState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("max", "progress", alias);
        this.query.relationAggregate("invitationStateList", alias, query, true,
            { kind: "aggregate", method: "maxProgressOfInvitationStatesAs", relation: "invitationStateList", alias });
        return this;
    }
    sumProgressOfInvitationStates(): this {
        const query = new SelectQuery("InvitationState").filter({ version: { "$gte": 1 } });
        return this.sumProgressOfInvitationStatesAs(
            "sumOfProgressOfInvitationStates", { entityName: "InvitationState", toQuery: () => query });
    }

    sumProgressOfInvitationStatesAs(alias: string, child: { readonly entityName: "InvitationState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("sum", "progress", alias);
        this.query.relationAggregate("invitationStateList", alias, query, true,
            { kind: "aggregate", method: "sumProgressOfInvitationStatesAs", relation: "invitationStateList", alias });
        return this;
    }
    avgProgressOfInvitationStates(): this {
        const query = new SelectQuery("InvitationState").filter({ version: { "$gte": 1 } });
        return this.avgProgressOfInvitationStatesAs(
            "avgOfProgressOfInvitationStates", { entityName: "InvitationState", toQuery: () => query });
    }

    avgProgressOfInvitationStatesAs(alias: string, child: { readonly entityName: "InvitationState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("avg", "progress", alias);
        this.query.relationAggregate("invitationStateList", alias, query, true,
            { kind: "aggregate", method: "avgProgressOfInvitationStatesAs", relation: "invitationStateList", alias });
        return this;
    }
    standardDeviationProgressOfInvitationStates(): this {
        const query = new SelectQuery("InvitationState").filter({ version: { "$gte": 1 } });
        return this.standardDeviationProgressOfInvitationStatesAs(
            "standardDeviationOfProgressOfInvitationStates", { entityName: "InvitationState", toQuery: () => query });
    }

    standardDeviationProgressOfInvitationStatesAs(alias: string, child: { readonly entityName: "InvitationState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev", "progress", alias);
        this.query.relationAggregate("invitationStateList", alias, query, true,
            { kind: "aggregate", method: "standardDeviationProgressOfInvitationStatesAs", relation: "invitationStateList", alias });
        return this;
    }
    squareRootOfPopulationStandardDeviationProgressOfInvitationStates(): this {
        const query = new SelectQuery("InvitationState").filter({ version: { "$gte": 1 } });
        return this.squareRootOfPopulationStandardDeviationProgressOfInvitationStatesAs(
            "squareRootOfPopulationStandardDeviationOfProgressOfInvitationStates", { entityName: "InvitationState", toQuery: () => query });
    }

    squareRootOfPopulationStandardDeviationProgressOfInvitationStatesAs(alias: string, child: { readonly entityName: "InvitationState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev_pop", "progress", alias);
        this.query.relationAggregate("invitationStateList", alias, query, true,
            { kind: "aggregate", method: "squareRootOfPopulationStandardDeviationProgressOfInvitationStatesAs", relation: "invitationStateList", alias });
        return this;
    }
    sampleVarianceProgressOfInvitationStates(): this {
        const query = new SelectQuery("InvitationState").filter({ version: { "$gte": 1 } });
        return this.sampleVarianceProgressOfInvitationStatesAs(
            "sampleVarianceOfProgressOfInvitationStates", { entityName: "InvitationState", toQuery: () => query });
    }

    sampleVarianceProgressOfInvitationStatesAs(alias: string, child: { readonly entityName: "InvitationState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_samp", "progress", alias);
        this.query.relationAggregate("invitationStateList", alias, query, true,
            { kind: "aggregate", method: "sampleVarianceProgressOfInvitationStatesAs", relation: "invitationStateList", alias });
        return this;
    }
    samplePopulationVarianceProgressOfInvitationStates(): this {
        const query = new SelectQuery("InvitationState").filter({ version: { "$gte": 1 } });
        return this.samplePopulationVarianceProgressOfInvitationStatesAs(
            "samplePopulationVarianceOfProgressOfInvitationStates", { entityName: "InvitationState", toQuery: () => query });
    }

    samplePopulationVarianceProgressOfInvitationStatesAs(alias: string, child: { readonly entityName: "InvitationState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_pop", "progress", alias);
        this.query.relationAggregate("invitationStateList", alias, query, true,
            { kind: "aggregate", method: "samplePopulationVarianceProgressOfInvitationStatesAs", relation: "invitationStateList", alias });
        return this;
    }

        withIdIs(val: string): this {
            this.filters.push({ [IamPlatform.__teaqlFields.ID_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withIdIsNot(val: string): this {
            this.filters.push({ [IamPlatform.__teaqlFields.ID_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withIdIn(...vals: string[]): this {
            this.filters.push({ [IamPlatform.__teaqlFields.ID_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withIdNotIn(...vals: string[]): this {
            this.filters.push({ [IamPlatform.__teaqlFields.ID_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withIdGreaterThan(val: string): this {
            this.filters.push({ [IamPlatform.__teaqlFields.ID_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withIdGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [IamPlatform.__teaqlFields.ID_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withIdLessThan(val: string): this {
            this.filters.push({ [IamPlatform.__teaqlFields.ID_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withIdLessThanOrEqualTo(val: string): this {
            this.filters.push({ [IamPlatform.__teaqlFields.ID_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withIdBetween(lower: string, upper: string): this {
            this.filters.push({ [IamPlatform.__teaqlFields.ID_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withIdIsKnown(): this {
            this.filters.push({ [IamPlatform.__teaqlFields.ID_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withIdIsUnknown(): this {
            this.filters.push({ [IamPlatform.__teaqlFields.ID_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withPlatformNameContaining(val: string): this {
            this.filters.push({ [IamPlatform.__teaqlFields.PLATFORM_NAME_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withPlatformNameIs(val: string): this {
            this.filters.push({ [IamPlatform.__teaqlFields.PLATFORM_NAME_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withPlatformNameIsNot(val: string): this {
            this.filters.push({ [IamPlatform.__teaqlFields.PLATFORM_NAME_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withPlatformNameIn(...vals: string[]): this {
            this.filters.push({ [IamPlatform.__teaqlFields.PLATFORM_NAME_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withPlatformNameNotIn(...vals: string[]): this {
            this.filters.push({ [IamPlatform.__teaqlFields.PLATFORM_NAME_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withPlatformNameGreaterThan(val: string): this {
            this.filters.push({ [IamPlatform.__teaqlFields.PLATFORM_NAME_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withPlatformNameGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [IamPlatform.__teaqlFields.PLATFORM_NAME_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withPlatformNameLessThan(val: string): this {
            this.filters.push({ [IamPlatform.__teaqlFields.PLATFORM_NAME_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withPlatformNameLessThanOrEqualTo(val: string): this {
            this.filters.push({ [IamPlatform.__teaqlFields.PLATFORM_NAME_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withPlatformNameBetween(lower: string, upper: string): this {
            this.filters.push({ [IamPlatform.__teaqlFields.PLATFORM_NAME_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withPlatformNameIsKnown(): this {
            this.filters.push({ [IamPlatform.__teaqlFields.PLATFORM_NAME_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withPlatformNameIsUnknown(): this {
            this.filters.push({ [IamPlatform.__teaqlFields.PLATFORM_NAME_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withPlatformNameNotContaining(val: string): this {
            this.filters.push({ [IamPlatform.__teaqlFields.PLATFORM_NAME_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withPlatformNameStartingWith(val: string): this {
            this.filters.push({ [IamPlatform.__teaqlFields.PLATFORM_NAME_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withPlatformNameNotStartingWith(val: string): this {
            this.filters.push({ [IamPlatform.__teaqlFields.PLATFORM_NAME_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withPlatformNameEndingWith(val: string): this {
            this.filters.push({ [IamPlatform.__teaqlFields.PLATFORM_NAME_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withPlatformNameNotEndingWith(val: string): this {
            this.filters.push({ [IamPlatform.__teaqlFields.PLATFORM_NAME_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withPlatformNameSoundingLike(val: string): this {
            this.filters.push({ [IamPlatform.__teaqlFields.PLATFORM_NAME_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withCreateTimeIs(val: unknown): this {
            this.filters.push({ [IamPlatform.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withCreateTimeIsNot(val: unknown): this {
            this.filters.push({ [IamPlatform.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withCreateTimeIn(...vals: unknown[]): this {
            this.filters.push({ [IamPlatform.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withCreateTimeNotIn(...vals: unknown[]): this {
            this.filters.push({ [IamPlatform.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withCreateTimeGreaterThan(val: unknown): this {
            this.filters.push({ [IamPlatform.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withCreateTimeGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [IamPlatform.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withCreateTimeLessThan(val: unknown): this {
            this.filters.push({ [IamPlatform.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withCreateTimeLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [IamPlatform.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withCreateTimeBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [IamPlatform.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withCreateTimeIsKnown(): this {
            this.filters.push({ [IamPlatform.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withCreateTimeIsUnknown(): this {
            this.filters.push({ [IamPlatform.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withUpdateTimeIs(val: unknown): this {
            this.filters.push({ [IamPlatform.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withUpdateTimeIsNot(val: unknown): this {
            this.filters.push({ [IamPlatform.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withUpdateTimeIn(...vals: unknown[]): this {
            this.filters.push({ [IamPlatform.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withUpdateTimeNotIn(...vals: unknown[]): this {
            this.filters.push({ [IamPlatform.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withUpdateTimeGreaterThan(val: unknown): this {
            this.filters.push({ [IamPlatform.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withUpdateTimeGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [IamPlatform.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withUpdateTimeLessThan(val: unknown): this {
            this.filters.push({ [IamPlatform.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withUpdateTimeLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [IamPlatform.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withUpdateTimeBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [IamPlatform.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withUpdateTimeIsKnown(): this {
            this.filters.push({ [IamPlatform.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withUpdateTimeIsUnknown(): this {
            this.filters.push({ [IamPlatform.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withVersionIs(val: unknown): this {
            this.filters.push({ [IamPlatform.__teaqlFields.VERSION_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withVersionIsNot(val: unknown): this {
            this.filters.push({ [IamPlatform.__teaqlFields.VERSION_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withVersionIn(...vals: unknown[]): this {
            this.filters.push({ [IamPlatform.__teaqlFields.VERSION_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withVersionNotIn(...vals: unknown[]): this {
            this.filters.push({ [IamPlatform.__teaqlFields.VERSION_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withVersionGreaterThan(val: unknown): this {
            this.filters.push({ [IamPlatform.__teaqlFields.VERSION_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withVersionGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [IamPlatform.__teaqlFields.VERSION_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withVersionLessThan(val: unknown): this {
            this.filters.push({ [IamPlatform.__teaqlFields.VERSION_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withVersionLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [IamPlatform.__teaqlFields.VERSION_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withVersionBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [IamPlatform.__teaqlFields.VERSION_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withVersionIsKnown(): this {
            this.filters.push({ [IamPlatform.__teaqlFields.VERSION_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withVersionIsUnknown(): this {
            this.filters.push({ [IamPlatform.__teaqlFields.VERSION_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

    orderByIdAscending(): this {
        this.query.orderBy(IamPlatform.__teaqlFields.ID_PROPERTY.member, "asc");
        return this;
    }

    orderByIdDescending(): this {
        this.query.orderBy(IamPlatform.__teaqlFields.ID_PROPERTY.member, "desc");
        return this;
    }

    orderByPlatformNameAscending(): this {
        this.query.orderBy(IamPlatform.__teaqlFields.PLATFORM_NAME_PROPERTY.member, "asc");
        return this;
    }

    orderByPlatformNameDescending(): this {
        this.query.orderBy(IamPlatform.__teaqlFields.PLATFORM_NAME_PROPERTY.member, "desc");
        return this;
    }

    orderByCreateTimeAscending(): this {
        this.query.orderBy(IamPlatform.__teaqlFields.CREATE_TIME_PROPERTY.member, "asc");
        return this;
    }

    orderByCreateTimeDescending(): this {
        this.query.orderBy(IamPlatform.__teaqlFields.CREATE_TIME_PROPERTY.member, "desc");
        return this;
    }

    orderByUpdateTimeAscending(): this {
        this.query.orderBy(IamPlatform.__teaqlFields.UPDATE_TIME_PROPERTY.member, "asc");
        return this;
    }

    orderByUpdateTimeDescending(): this {
        this.query.orderBy(IamPlatform.__teaqlFields.UPDATE_TIME_PROPERTY.member, "desc");
        return this;
    }

    orderByVersionAscending(): this {
        this.query.orderBy(IamPlatform.__teaqlFields.VERSION_PROPERTY.member, "asc");
        return this;
    }

    orderByVersionDescending(): this {
        this.query.orderBy(IamPlatform.__teaqlFields.VERSION_PROPERTY.member, "desc");
        return this;
    }


    // --- Aggregations ---
    count(): this {
        this.query.aggregate("Count", "id", "count");
        this._pageCountAlias = "count";
        this._pageCountMethod = "count";
        return this;
    }

    countAs(retName: string): this {
        this.query.aggregate("Count", "id", retName);
        this._pageCountAlias = retName;
        this._pageCountMethod = "countAs";
        return this;
    }


    // --- Group By ---
    groupById(): this {
        this.query.groupBy(IamPlatform.__teaqlFields.ID_PROPERTY.member);
        return this;
    }

    groupByIdAs(retName: string): this {
        this.query.groupBy(IamPlatform.__teaqlFields.ID_PROPERTY.member, retName);
        return this;
    }
    groupByPlatformName(): this {
        this.query.groupBy(IamPlatform.__teaqlFields.PLATFORM_NAME_PROPERTY.member);
        return this;
    }

    groupByPlatformNameAs(retName: string): this {
        this.query.groupBy(IamPlatform.__teaqlFields.PLATFORM_NAME_PROPERTY.member, retName);
        return this;
    }
    groupByCreateTime(): this {
        this.query.groupBy(IamPlatform.__teaqlFields.CREATE_TIME_PROPERTY.member);
        return this;
    }

    groupByCreateTimeAs(retName: string): this {
        this.query.groupBy(IamPlatform.__teaqlFields.CREATE_TIME_PROPERTY.member, retName);
        return this;
    }
    groupByUpdateTime(): this {
        this.query.groupBy(IamPlatform.__teaqlFields.UPDATE_TIME_PROPERTY.member);
        return this;
    }

    groupByUpdateTimeAs(retName: string): this {
        this.query.groupBy(IamPlatform.__teaqlFields.UPDATE_TIME_PROPERTY.member, retName);
        return this;
    }
    groupByVersion(): this {
        this.query.groupBy(IamPlatform.__teaqlFields.VERSION_PROPERTY.member);
        return this;
    }

    groupByVersionAs(retName: string): this {
        this.query.groupBy(IamPlatform.__teaqlFields.VERSION_PROPERTY.member, retName);
        return this;
    }

    // --- Facets ---

    private async executeForListInternal(context: UserContext): Promise<SmartList<IamPlatform>> {
        this.ensureIntent();
        if (this.query.groupByItems.length > 0) throw new Error("Grouped projections require executeForRows");
        if (this._pageCountAlias !== undefined) return this.executeCountedListInternal(context);
        if (this.filters.length > 0) {
            this.query.filter({ "$and": this.filters });
        }

        const service = context.requireResource<TeaQLDataService>("dataService");
        const rows = await service.executeQuery(context.prepareQuery(this.query));
        const aggregateOnly = this.query.aggregateItems.length > 0 && this.query.groupByItems.length === 0;
        const data = aggregateOnly ? [] : rows.map((row: unknown) =>
            row instanceof IamPlatform
                ? row
                : IamPlatform.fromRecord(row as Record<string, unknown>, new EntityRoot()));
        const result = new SmartList<IamPlatform>(data);
        if (aggregateOnly && rows[0]) Object.assign(result.aggregations, rows[0]);

        if (this.query.facets.length > 0) {
            result.facets = await executeRelationFacets(
                service, (query: any) => context.prepareQuery(query), this.query, this.query.facets);
        }

        return result;
    }

    private async executeForRowsInternal(context: UserContext): Promise<SmartList<Record<string, unknown>>> {
        this.ensureIntent();
        if (this.filters.length > 0) this.query.filter({ "$and": this.filters });
        const service = context.requireResource<TeaQLDataService>("dataService");
        return new SmartList<Record<string, unknown>>(
            await service.executeQuery(context.prepareQuery(this.query)) as Record<string, unknown>[]);
    }

    private async executeCountedListInternal(
        context: UserContext,
    ): Promise<SmartList<IamPlatform>> {
        this.ensureIntent();
        if (this.filters.length > 0) this.query.filter({ "$and": this.filters });
        const service = context.requireResource<TeaQLDataService>("dataService");
        const preparedQuery = context.prepareQuery(this.query);
        const useIdSet = preparedQuery.localIdSetPaginationOptions() !== undefined;
        const countOperation = { kind: "named-count" as const,
            method: this._pageCountMethod ?? "count",
            ...(this._pageCountMethod === "countAs" ? { alias: this._pageCountAlias } : {}) };
        const totalCountBeforeRows = useIdSet ? undefined : await service.executeCount(
            preparedQuery, this._pageCountAlias, countOperation);
        const pageQuery = preparedQuery.clone();
        // A page count describes the full filtered set, not an aggregate-only page row.
        pageQuery.aggregateItems = pageQuery.aggregateItems.filter(item =>
            !(String(item.function).toLowerCase() === "count" && item.alias === this._pageCountAlias));
        const rows = await service.executeQuery(pageQuery);
        const totalCount = useIdSet && context.idSetPaginationCountAccuracy === "EXACT"
            ? context.idSetPaginationCount!
            : (totalCountBeforeRows ?? await service.executeCount(preparedQuery, this._pageCountAlias, countOperation));
        const aggregateOnly = pageQuery.aggregateItems.length > 0;
        const data = new SmartList<IamPlatform>(aggregateOnly ? [] : rows.map((row: unknown) =>
            row instanceof IamPlatform
                ? row
                : IamPlatform.fromRecord(row as Record<string, unknown>, new EntityRoot())));
        if (aggregateOnly && rows[0]) Object.assign(data.aggregations, rows[0]);
        data.totalCount = totalCount;
        if (this._pageCountAlias !== undefined) data.aggregations[this._pageCountAlias] = totalCount;
        if (this.query.facets.length > 0) {
            data.facets = await executeRelationFacets(
                service, (query: any) => context.prepareQuery(query), preparedQuery, preparedQuery.facets);
        }
        return data;
    }

    private executeForStreamInternal(context: UserContext, chunkSize: number): AsyncIterable<IamPlatform> {
        this.ensureIntent();
        if (this.filters.length > 0) this.query.filter({ "$and": this.filters });
        const service = context.requireResource<TeaQLDataService>("dataService");
        const preparedQuery = context.prepareQuery(this.query);
        if (preparedQuery.aggregateItems.length > 0 || preparedQuery.groupByItems.length > 0) {
            throw new Error("Entity streams require entity rows; use a record or aggregation query");
        }
        // Prepare Context and capture the runtime request before returning a lazy iterator.
        const chunks = service.executeForStream(preparedQuery, chunkSize);
        return (async function* () {
            for await (const chunk of chunks) {
                for (const entity of chunk) {
                    yield entity instanceof IamPlatform
                        ? entity
                        : IamPlatform.fromRecord(entity as Record<string, unknown>, new EntityRoot());
                }
            }
        })();
    }

    private ensureIntent(): void {
        // Runtime owns validation, Unicode whitespace rules and typed diagnostics.
        new QueryIntent(this._comment, this._purpose);
    }

}

export class ExecutableIamPlatformRequest {
    constructor(
        private readonly execute: (context: UserContext) => Promise<SmartList<IamPlatform>>,
        private readonly executeRows: (context: UserContext) => Promise<SmartList<Record<string, unknown>>>,
        private readonly stream: (context: UserContext, chunkSize: number) => AsyncIterable<IamPlatform>,
        private readonly limitOne: () => void,
        private readonly addComment: (comment: string) => void,
        private readonly ensureIntent: () => void,
    ) {}

    comment(c: string): this {
        this.addComment(c);
        return this;
    }

    async newEntity(context: UserContext): Promise<IamPlatform> {
        this.ensureIntent();
        if (!(context instanceof UserContext)) throw new TypeError("UserContext is required for creation");
        return IamPlatform.teaqlCreate(context);
    }

    executeForList(context: UserContext): Promise<SmartList<IamPlatform>> {
        this.ensureIntent();
        return this.execute(context);
    }

    executeForRows(context: UserContext): Promise<SmartList<Record<string, unknown>>> {
        this.ensureIntent();
        return this.executeRows(context);
    }

    executeForStream(context: UserContext, chunkSize = 1000): AsyncIterable<IamPlatform> {
        this.ensureIntent();
        return this.stream(context, chunkSize);
    }

    async executeForOne(context: UserContext): Promise<IamPlatform | undefined> {
        this.limitOne();
        return (await this.executeForList(context))[0];
    }
}