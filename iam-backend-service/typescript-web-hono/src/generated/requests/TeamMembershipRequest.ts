import { EntityRoot, SelectQuery, SmartList, TeaQLDataService, UserContext, executeRelationFacets } from '../../teaql-ts';
import { TeamMembership } from '../models/TeamMembership';
import { mergeGeneratedScalarSearch, DynamicSearchWarning, QueryIntent } from 'teaql-ts';
import type { Decimal, Long, LocalTime } from 'teaql-ts';
import { GENERATED_SEARCH_MODELS } from '../../generated-search-models';



export class TeamMembershipRequest {
    private query: SelectQuery;
    private filters: any[] = [];
    private _purpose: string | undefined;
    private _comment: string | undefined;
    private _pageCountAlias: string | undefined;
    private _pageCountMethod: "count" | "countAs" | undefined;
    private _dynamicSearchWarnings: DynamicSearchWarning[] = [];

    constructor(minimal = false) {
        this.query = new SelectQuery("TeamMembership");
        this.filters.push({ version: { "$gte": 1 } });
        if (minimal) {
            this.selectId();
            this.selectVersion();
        }
        else this.selectSelfFields();
    }

    get entityName(): "TeamMembership" {
        return "TeamMembership";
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

    purpose(p: string): ExecutableTeamMembershipRequest {
        this.query.purpose(p);
        this._purpose = p;
        return new ExecutableTeamMembershipRequest(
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
        this.query.select([TeamMembership.__teaqlFields.ID_PROPERTY.member, TeamMembership.__teaqlFields.TENANT_TEAM_PROPERTY.member, TeamMembership.__teaqlFields.USER_ACCOUNT_PROPERTY.member, TeamMembership.__teaqlFields.MEMBERSHIP_STATE_PROPERTY.member, TeamMembership.__teaqlFields.CREATE_TIME_PROPERTY.member, TeamMembership.__teaqlFields.UPDATE_TIME_PROPERTY.member, TeamMembership.__teaqlFields.VERSION_PROPERTY.member]);
        return this;
    }

    selectId(): this {
        this.query.select([TeamMembership.__teaqlFields.ID_PROPERTY.member]);
        return this;
    }




    selectCreateTime(): this {
        this.query.select([TeamMembership.__teaqlFields.CREATE_TIME_PROPERTY.member]);
        return this;
    }

    selectUpdateTime(): this {
        this.query.select([TeamMembership.__teaqlFields.UPDATE_TIME_PROPERTY.member]);
        return this;
    }

    selectVersion(): this {
        this.query.select([TeamMembership.__teaqlFields.VERSION_PROPERTY.member]);
        return this;
    }


    selectTenantTeamWith(request: { readonly entityName: "TenantTeam"; toQuery(): SelectQuery }): this {
        this.query.select([TeamMembership.__teaqlFields.TENANT_TEAM_PROPERTY.member]);
        this.query.relationQuery(
            TeamMembership.__teaqlFields.TENANT_TEAM_PROPERTY.member, request.toQuery(), TeamMembership.__teaqlFields.TENANT_TEAM_PROPERTY.member, "id", false,
            { kind: "relation-select", method: "selectTenantTeamWith", relation: TeamMembership.__teaqlFields.TENANT_TEAM_PROPERTY.member });
        return this;
    }
    selectUserAccountWith(request: { readonly entityName: "UserAccount"; toQuery(): SelectQuery }): this {
        this.query.select([TeamMembership.__teaqlFields.USER_ACCOUNT_PROPERTY.member]);
        this.query.relationQuery(
            TeamMembership.__teaqlFields.USER_ACCOUNT_PROPERTY.member, request.toQuery(), TeamMembership.__teaqlFields.USER_ACCOUNT_PROPERTY.member, "id", false,
            { kind: "relation-select", method: "selectUserAccountWith", relation: TeamMembership.__teaqlFields.USER_ACCOUNT_PROPERTY.member });
        return this;
    }
    selectMembershipStateWith(request: { readonly entityName: "MembershipState"; toQuery(): SelectQuery }): this {
        this.query.select([TeamMembership.__teaqlFields.MEMBERSHIP_STATE_PROPERTY.member]);
        this.query.relationQuery(
            TeamMembership.__teaqlFields.MEMBERSHIP_STATE_PROPERTY.member, request.toQuery(), TeamMembership.__teaqlFields.MEMBERSHIP_STATE_PROPERTY.member, "id", false,
            { kind: "relation-select", method: "selectMembershipStateWith", relation: TeamMembership.__teaqlFields.MEMBERSHIP_STATE_PROPERTY.member });
        return this;
    }

    withTenantTeamMatching(request: { readonly entityName: "TenantTeam"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [TeamMembership.__teaqlFields.TENANT_TEAM_PROPERTY.member]: {
                "$inSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }

    withoutTenantTeamMatching(request: { readonly entityName: "TenantTeam"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [TeamMembership.__teaqlFields.TENANT_TEAM_PROPERTY.member]: {
                "$notInSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }
    withUserAccountMatching(request: { readonly entityName: "UserAccount"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [TeamMembership.__teaqlFields.USER_ACCOUNT_PROPERTY.member]: {
                "$inSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }

    withoutUserAccountMatching(request: { readonly entityName: "UserAccount"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [TeamMembership.__teaqlFields.USER_ACCOUNT_PROPERTY.member]: {
                "$notInSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }
    withMembershipStateMatching(request: { readonly entityName: "MembershipState"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [TeamMembership.__teaqlFields.MEMBERSHIP_STATE_PROPERTY.member]: {
                "$inSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }

    withoutMembershipStateMatching(request: { readonly entityName: "MembershipState"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [TeamMembership.__teaqlFields.MEMBERSHIP_STATE_PROPERTY.member]: {
                "$notInSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }

    selectMembershipRoleListWith(request: { readonly entityName: "MembershipRole"; toQuery(): SelectQuery }): this {
        this.query.relationQuery(
            "membershipRoleList", request.toQuery(), "id", "teamMembership", true,
            { kind: "relation-select", method: "selectMembershipRoleListWith", relation: "membershipRoleList" });
        return this;
    }
    selectOwnershipTransferListWith(request: { readonly entityName: "OwnershipTransfer"; toQuery(): SelectQuery }): this {
        this.query.relationQuery(
            "ownershipTransferList", request.toQuery(), "id", "recipientMembership", true,
            { kind: "relation-select", method: "selectOwnershipTransferListWith", relation: "ownershipTransferList" });
        return this;
    }

    haveMembershipRoles(): this {
        return this.withMembershipRoleListMatching({
            entityName: "MembershipRole",
            toQuery: () => new SelectQuery("MembershipRole"),
        });
    }

    haveNoMembershipRoles(): this {
        return this.withoutMembershipRoleListMatching({
            entityName: "MembershipRole",
            toQuery: () => new SelectQuery("MembershipRole"),
        });
    }

    withMembershipRoleListMatching(request: { readonly entityName: "MembershipRole"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$inSubquery": {
                    query: request.toQuery(), field: "teamMembership",
                },
            },
        });
        return this;
    }

    withoutMembershipRoleListMatching(request: { readonly entityName: "MembershipRole"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$notInSubquery": {
                    query: request.toQuery(), field: "teamMembership",
                },
            },
        });
        return this;
    }
    haveOwnershipTransfers(): this {
        return this.withOwnershipTransferListMatching({
            entityName: "OwnershipTransfer",
            toQuery: () => new SelectQuery("OwnershipTransfer"),
        });
    }

    haveNoOwnershipTransfers(): this {
        return this.withoutOwnershipTransferListMatching({
            entityName: "OwnershipTransfer",
            toQuery: () => new SelectQuery("OwnershipTransfer"),
        });
    }

    withOwnershipTransferListMatching(request: { readonly entityName: "OwnershipTransfer"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$inSubquery": {
                    query: request.toQuery(), field: "recipientMembership",
                },
            },
        });
        return this;
    }

    withoutOwnershipTransferListMatching(request: { readonly entityName: "OwnershipTransfer"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$notInSubquery": {
                    query: request.toQuery(), field: "recipientMembership",
                },
            },
        });
        return this;
    }

    countMembershipRoles(): this {
        return this.countMembershipRolesAs("countMembershipRoles");
    }

    countMembershipRolesAs(alias: string): this {
        const query = new SelectQuery("MembershipRole").filter({ version: { "$gte": 1 } });
        this.countMembershipRolesWith(alias, { entityName: "MembershipRole", toQuery: () => query });
        this.query.relationAggregates[this.query.relationAggregates.length - 1].operation = {
            kind: "relation-count", method: "countMembershipRolesAs", relation: "membershipRoleList", alias };
        return this;
    }

    countMembershipRolesWith(alias: string, child: { readonly entityName: "MembershipRole"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("Count", "id", alias);
        this.query.relationAggregate("membershipRoleList", alias, query, true,
            { kind: "relation-count", method: "countMembershipRolesWith", relation: "membershipRoleList", alias });
        return this;
    }


    countOwnershipTransfers(): this {
        return this.countOwnershipTransfersAs("countOwnershipTransfers");
    }

    countOwnershipTransfersAs(alias: string): this {
        const query = new SelectQuery("OwnershipTransfer").filter({ version: { "$gte": 1 } });
        this.countOwnershipTransfersWith(alias, { entityName: "OwnershipTransfer", toQuery: () => query });
        this.query.relationAggregates[this.query.relationAggregates.length - 1].operation = {
            kind: "relation-count", method: "countOwnershipTransfersAs", relation: "ownershipTransferList", alias };
        return this;
    }

    countOwnershipTransfersWith(alias: string, child: { readonly entityName: "OwnershipTransfer"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("Count", "id", alias);
        this.query.relationAggregate("ownershipTransferList", alias, query, true,
            { kind: "relation-count", method: "countOwnershipTransfersWith", relation: "ownershipTransferList", alias });
        return this;
    }



        withIdIs(val: string): this {
            this.filters.push({ [TeamMembership.__teaqlFields.ID_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withIdIsNot(val: string): this {
            this.filters.push({ [TeamMembership.__teaqlFields.ID_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withIdIn(...vals: string[]): this {
            this.filters.push({ [TeamMembership.__teaqlFields.ID_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withIdNotIn(...vals: string[]): this {
            this.filters.push({ [TeamMembership.__teaqlFields.ID_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withIdGreaterThan(val: string): this {
            this.filters.push({ [TeamMembership.__teaqlFields.ID_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withIdGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [TeamMembership.__teaqlFields.ID_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withIdLessThan(val: string): this {
            this.filters.push({ [TeamMembership.__teaqlFields.ID_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withIdLessThanOrEqualTo(val: string): this {
            this.filters.push({ [TeamMembership.__teaqlFields.ID_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withIdBetween(lower: string, upper: string): this {
            this.filters.push({ [TeamMembership.__teaqlFields.ID_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withIdIsKnown(): this {
            this.filters.push({ [TeamMembership.__teaqlFields.ID_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withIdIsUnknown(): this {
            this.filters.push({ [TeamMembership.__teaqlFields.ID_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        filterByTenantTeam(val: any): this {
            this.filters.push({ [TeamMembership.__teaqlFields.TENANT_TEAM_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        filterByTenantTeamIn(...vals: any[]): this {
            this.filters.push({ [TeamMembership.__teaqlFields.TENANT_TEAM_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withTenantTeamIsKnown(): this {
            this.filters.push({ [TeamMembership.__teaqlFields.TENANT_TEAM_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withTenantTeamIsUnknown(): this {
            this.filters.push({ [TeamMembership.__teaqlFields.TENANT_TEAM_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        filterByUserAccount(val: any): this {
            this.filters.push({ [TeamMembership.__teaqlFields.USER_ACCOUNT_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        filterByUserAccountIn(...vals: any[]): this {
            this.filters.push({ [TeamMembership.__teaqlFields.USER_ACCOUNT_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withUserAccountIsKnown(): this {
            this.filters.push({ [TeamMembership.__teaqlFields.USER_ACCOUNT_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withUserAccountIsUnknown(): this {
            this.filters.push({ [TeamMembership.__teaqlFields.USER_ACCOUNT_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        filterByMembershipState(val: any): this {
            this.filters.push({ [TeamMembership.__teaqlFields.MEMBERSHIP_STATE_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        filterByMembershipStateIn(...vals: any[]): this {
            this.filters.push({ [TeamMembership.__teaqlFields.MEMBERSHIP_STATE_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withMembershipStateIsKnown(): this {
            this.filters.push({ [TeamMembership.__teaqlFields.MEMBERSHIP_STATE_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withMembershipStateIsUnknown(): this {
            this.filters.push({ [TeamMembership.__teaqlFields.MEMBERSHIP_STATE_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withMembershipStateIsActive(): this {
            this.filters.push({ [TeamMembership.__teaqlFields.MEMBERSHIP_STATE_PROPERTY.member]: { "$eq": "1001" } });
            return this;
        }
        withMembershipStateIsSuspended(): this {
            this.filters.push({ [TeamMembership.__teaqlFields.MEMBERSHIP_STATE_PROPERTY.member]: { "$eq": "1002" } });
            return this;
        }
        withMembershipStateIsRemoved(): this {
            this.filters.push({ [TeamMembership.__teaqlFields.MEMBERSHIP_STATE_PROPERTY.member]: { "$eq": "1003" } });
            return this;
        }

        withCreateTimeIs(val: unknown): this {
            this.filters.push({ [TeamMembership.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withCreateTimeIsNot(val: unknown): this {
            this.filters.push({ [TeamMembership.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withCreateTimeIn(...vals: unknown[]): this {
            this.filters.push({ [TeamMembership.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withCreateTimeNotIn(...vals: unknown[]): this {
            this.filters.push({ [TeamMembership.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withCreateTimeGreaterThan(val: unknown): this {
            this.filters.push({ [TeamMembership.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withCreateTimeGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [TeamMembership.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withCreateTimeLessThan(val: unknown): this {
            this.filters.push({ [TeamMembership.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withCreateTimeLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [TeamMembership.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withCreateTimeBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [TeamMembership.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withCreateTimeIsKnown(): this {
            this.filters.push({ [TeamMembership.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withCreateTimeIsUnknown(): this {
            this.filters.push({ [TeamMembership.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withUpdateTimeIs(val: unknown): this {
            this.filters.push({ [TeamMembership.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withUpdateTimeIsNot(val: unknown): this {
            this.filters.push({ [TeamMembership.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withUpdateTimeIn(...vals: unknown[]): this {
            this.filters.push({ [TeamMembership.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withUpdateTimeNotIn(...vals: unknown[]): this {
            this.filters.push({ [TeamMembership.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withUpdateTimeGreaterThan(val: unknown): this {
            this.filters.push({ [TeamMembership.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withUpdateTimeGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [TeamMembership.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withUpdateTimeLessThan(val: unknown): this {
            this.filters.push({ [TeamMembership.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withUpdateTimeLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [TeamMembership.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withUpdateTimeBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [TeamMembership.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withUpdateTimeIsKnown(): this {
            this.filters.push({ [TeamMembership.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withUpdateTimeIsUnknown(): this {
            this.filters.push({ [TeamMembership.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withVersionIs(val: unknown): this {
            this.filters.push({ [TeamMembership.__teaqlFields.VERSION_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withVersionIsNot(val: unknown): this {
            this.filters.push({ [TeamMembership.__teaqlFields.VERSION_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withVersionIn(...vals: unknown[]): this {
            this.filters.push({ [TeamMembership.__teaqlFields.VERSION_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withVersionNotIn(...vals: unknown[]): this {
            this.filters.push({ [TeamMembership.__teaqlFields.VERSION_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withVersionGreaterThan(val: unknown): this {
            this.filters.push({ [TeamMembership.__teaqlFields.VERSION_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withVersionGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [TeamMembership.__teaqlFields.VERSION_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withVersionLessThan(val: unknown): this {
            this.filters.push({ [TeamMembership.__teaqlFields.VERSION_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withVersionLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [TeamMembership.__teaqlFields.VERSION_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withVersionBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [TeamMembership.__teaqlFields.VERSION_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withVersionIsKnown(): this {
            this.filters.push({ [TeamMembership.__teaqlFields.VERSION_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withVersionIsUnknown(): this {
            this.filters.push({ [TeamMembership.__teaqlFields.VERSION_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

    orderByIdAscending(): this {
        this.query.orderBy(TeamMembership.__teaqlFields.ID_PROPERTY.member, "asc");
        return this;
    }

    orderByIdDescending(): this {
        this.query.orderBy(TeamMembership.__teaqlFields.ID_PROPERTY.member, "desc");
        return this;
    }




    orderByCreateTimeAscending(): this {
        this.query.orderBy(TeamMembership.__teaqlFields.CREATE_TIME_PROPERTY.member, "asc");
        return this;
    }

    orderByCreateTimeDescending(): this {
        this.query.orderBy(TeamMembership.__teaqlFields.CREATE_TIME_PROPERTY.member, "desc");
        return this;
    }

    orderByUpdateTimeAscending(): this {
        this.query.orderBy(TeamMembership.__teaqlFields.UPDATE_TIME_PROPERTY.member, "asc");
        return this;
    }

    orderByUpdateTimeDescending(): this {
        this.query.orderBy(TeamMembership.__teaqlFields.UPDATE_TIME_PROPERTY.member, "desc");
        return this;
    }

    orderByVersionAscending(): this {
        this.query.orderBy(TeamMembership.__teaqlFields.VERSION_PROPERTY.member, "asc");
        return this;
    }

    orderByVersionDescending(): this {
        this.query.orderBy(TeamMembership.__teaqlFields.VERSION_PROPERTY.member, "desc");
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
        this.query.groupBy(TeamMembership.__teaqlFields.ID_PROPERTY.member);
        return this;
    }

    groupByIdAs(retName: string): this {
        this.query.groupBy(TeamMembership.__teaqlFields.ID_PROPERTY.member, retName);
        return this;
    }
    groupByTenantTeam(): this {
        this.query.groupBy(TeamMembership.__teaqlFields.TENANT_TEAM_PROPERTY.member);
        return this;
    }

    groupByTenantTeamAs(retName: string): this {
        this.query.groupBy(TeamMembership.__teaqlFields.TENANT_TEAM_PROPERTY.member, retName);
        return this;
    }
    groupByUserAccount(): this {
        this.query.groupBy(TeamMembership.__teaqlFields.USER_ACCOUNT_PROPERTY.member);
        return this;
    }

    groupByUserAccountAs(retName: string): this {
        this.query.groupBy(TeamMembership.__teaqlFields.USER_ACCOUNT_PROPERTY.member, retName);
        return this;
    }
    groupByMembershipState(): this {
        this.query.groupBy(TeamMembership.__teaqlFields.MEMBERSHIP_STATE_PROPERTY.member);
        return this;
    }

    groupByMembershipStateAs(retName: string): this {
        this.query.groupBy(TeamMembership.__teaqlFields.MEMBERSHIP_STATE_PROPERTY.member, retName);
        return this;
    }
    groupByCreateTime(): this {
        this.query.groupBy(TeamMembership.__teaqlFields.CREATE_TIME_PROPERTY.member);
        return this;
    }

    groupByCreateTimeAs(retName: string): this {
        this.query.groupBy(TeamMembership.__teaqlFields.CREATE_TIME_PROPERTY.member, retName);
        return this;
    }
    groupByUpdateTime(): this {
        this.query.groupBy(TeamMembership.__teaqlFields.UPDATE_TIME_PROPERTY.member);
        return this;
    }

    groupByUpdateTimeAs(retName: string): this {
        this.query.groupBy(TeamMembership.__teaqlFields.UPDATE_TIME_PROPERTY.member, retName);
        return this;
    }
    groupByVersion(): this {
        this.query.groupBy(TeamMembership.__teaqlFields.VERSION_PROPERTY.member);
        return this;
    }

    groupByVersionAs(retName: string): this {
        this.query.groupBy(TeamMembership.__teaqlFields.VERSION_PROPERTY.member, retName);
        return this;
    }

    // --- Facets ---
    facetByTenantTeamAs(
        facetName: string,
        request: { readonly entityName: "TenantTeam"; toQuery(): SelectQuery },
        includeAllFacets = true,
    ): this {
        this.query.facetBy(facetName, TeamMembership.__teaqlFields.TENANT_TEAM_PROPERTY.member, request, includeAllFacets,
            { kind: "facet", method: "facetByTenantTeamAs", relation: TeamMembership.__teaqlFields.TENANT_TEAM_PROPERTY.member, alias: facetName });
        return this;
    }

    facetByUserAccountAs(
        facetName: string,
        request: { readonly entityName: "UserAccount"; toQuery(): SelectQuery },
        includeAllFacets = true,
    ): this {
        this.query.facetBy(facetName, TeamMembership.__teaqlFields.USER_ACCOUNT_PROPERTY.member, request, includeAllFacets,
            { kind: "facet", method: "facetByUserAccountAs", relation: TeamMembership.__teaqlFields.USER_ACCOUNT_PROPERTY.member, alias: facetName });
        return this;
    }

    facetByMembershipStateAs(
        facetName: string,
        request: { readonly entityName: "MembershipState"; toQuery(): SelectQuery },
        includeAllFacets = true,
    ): this {
        this.query.facetBy(facetName, TeamMembership.__teaqlFields.MEMBERSHIP_STATE_PROPERTY.member, request, includeAllFacets,
            { kind: "facet", method: "facetByMembershipStateAs", relation: TeamMembership.__teaqlFields.MEMBERSHIP_STATE_PROPERTY.member, alias: facetName });
        return this;
    }


    private async executeForListInternal(context: UserContext): Promise<SmartList<TeamMembership>> {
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
            row instanceof TeamMembership
                ? row
                : TeamMembership.fromRecord(row as Record<string, unknown>, new EntityRoot()));
        const result = new SmartList<TeamMembership>(data);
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
    ): Promise<SmartList<TeamMembership>> {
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
        const data = new SmartList<TeamMembership>(aggregateOnly ? [] : rows.map((row: unknown) =>
            row instanceof TeamMembership
                ? row
                : TeamMembership.fromRecord(row as Record<string, unknown>, new EntityRoot())));
        if (aggregateOnly && rows[0]) Object.assign(data.aggregations, rows[0]);
        data.totalCount = totalCount;
        if (this._pageCountAlias !== undefined) data.aggregations[this._pageCountAlias] = totalCount;
        if (this.query.facets.length > 0) {
            data.facets = await executeRelationFacets(
                service, (query: any) => context.prepareQuery(query), preparedQuery, preparedQuery.facets);
        }
        return data;
    }

    private executeForStreamInternal(context: UserContext, chunkSize: number): AsyncIterable<TeamMembership> {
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
                    yield entity instanceof TeamMembership
                        ? entity
                        : TeamMembership.fromRecord(entity as Record<string, unknown>, new EntityRoot());
                }
            }
        })();
    }

    private ensureIntent(): void {
        // Runtime owns validation, Unicode whitespace rules and typed diagnostics.
        new QueryIntent(this._comment, this._purpose);
    }

}

export class ExecutableTeamMembershipRequest {
    constructor(
        private readonly execute: (context: UserContext) => Promise<SmartList<TeamMembership>>,
        private readonly executeRows: (context: UserContext) => Promise<SmartList<Record<string, unknown>>>,
        private readonly stream: (context: UserContext, chunkSize: number) => AsyncIterable<TeamMembership>,
        private readonly limitOne: () => void,
        private readonly addComment: (comment: string) => void,
        private readonly ensureIntent: () => void,
    ) {}

    comment(c: string): this {
        this.addComment(c);
        return this;
    }

    async newEntity(context: UserContext): Promise<TeamMembership> {
        this.ensureIntent();
        if (!(context instanceof UserContext)) throw new TypeError("UserContext is required for creation");
        return TeamMembership.teaqlCreate(context);
    }

    executeForList(context: UserContext): Promise<SmartList<TeamMembership>> {
        this.ensureIntent();
        return this.execute(context);
    }

    executeForRows(context: UserContext): Promise<SmartList<Record<string, unknown>>> {
        this.ensureIntent();
        return this.executeRows(context);
    }

    executeForStream(context: UserContext, chunkSize = 1000): AsyncIterable<TeamMembership> {
        this.ensureIntent();
        return this.stream(context, chunkSize);
    }

    async executeForOne(context: UserContext): Promise<TeamMembership | undefined> {
        this.limitOne();
        return (await this.executeForList(context))[0];
    }
}