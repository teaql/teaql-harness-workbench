import { EntityRoot, SelectQuery, SmartList, TeaQLDataService, UserContext, executeRelationFacets } from '../../teaql-ts';
import { TenantTeam } from '../models/TenantTeam';
import { mergeGeneratedScalarSearch, DynamicSearchWarning, QueryIntent } from 'teaql-ts';
import type { Decimal, Long, LocalTime } from 'teaql-ts';
import { GENERATED_SEARCH_MODELS } from '../../generated-search-models';



export class TenantTeamRequest {
    private query: SelectQuery;
    private filters: any[] = [];
    private _purpose: string | undefined;
    private _comment: string | undefined;
    private _pageCountAlias: string | undefined;
    private _pageCountMethod: "count" | "countAs" | undefined;
    private _dynamicSearchWarnings: DynamicSearchWarning[] = [];

    constructor(minimal = false) {
        this.query = new SelectQuery("TenantTeam");
        this.filters.push({ version: { "$gte": 1 } });
        if (minimal) {
            this.selectId();
            this.selectVersion();
        }
        else this.selectSelfFields();
    }

    get entityName(): "TenantTeam" {
        return "TenantTeam";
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

    purpose(p: string): ExecutableTenantTeamRequest {
        this.query.purpose(p);
        this._purpose = p;
        return new ExecutableTenantTeamRequest(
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
        this.query.select([TenantTeam.__teaqlFields.ID_PROPERTY.member, TenantTeam.__teaqlFields.IAM_PLATFORM_PROPERTY.member, TenantTeam.__teaqlFields.TEAM_NAME_PROPERTY.member, TenantTeam.__teaqlFields.TEAM_SLUG_PROPERTY.member, TenantTeam.__teaqlFields.OWNER_USER_PROPERTY.member, TenantTeam.__teaqlFields.TEAM_STATE_PROPERTY.member, TenantTeam.__teaqlFields.CREATE_TIME_PROPERTY.member, TenantTeam.__teaqlFields.UPDATE_TIME_PROPERTY.member, TenantTeam.__teaqlFields.VERSION_PROPERTY.member]);
        return this;
    }

    selectId(): this {
        this.query.select([TenantTeam.__teaqlFields.ID_PROPERTY.member]);
        return this;
    }


    selectTeamName(): this {
        this.query.select([TenantTeam.__teaqlFields.TEAM_NAME_PROPERTY.member]);
        return this;
    }

    selectTeamSlug(): this {
        this.query.select([TenantTeam.__teaqlFields.TEAM_SLUG_PROPERTY.member]);
        return this;
    }



    selectCreateTime(): this {
        this.query.select([TenantTeam.__teaqlFields.CREATE_TIME_PROPERTY.member]);
        return this;
    }

    selectUpdateTime(): this {
        this.query.select([TenantTeam.__teaqlFields.UPDATE_TIME_PROPERTY.member]);
        return this;
    }

    selectVersion(): this {
        this.query.select([TenantTeam.__teaqlFields.VERSION_PROPERTY.member]);
        return this;
    }


    selectIamPlatformWith(request: { readonly entityName: "IamPlatform"; toQuery(): SelectQuery }): this {
        this.query.select([TenantTeam.__teaqlFields.IAM_PLATFORM_PROPERTY.member]);
        this.query.relationQuery(
            TenantTeam.__teaqlFields.IAM_PLATFORM_PROPERTY.member, request.toQuery(), TenantTeam.__teaqlFields.IAM_PLATFORM_PROPERTY.member, "id", false,
            { kind: "relation-select", method: "selectIamPlatformWith", relation: TenantTeam.__teaqlFields.IAM_PLATFORM_PROPERTY.member });
        return this;
    }
    selectOwnerUserWith(request: { readonly entityName: "UserAccount"; toQuery(): SelectQuery }): this {
        this.query.select([TenantTeam.__teaqlFields.OWNER_USER_PROPERTY.member]);
        this.query.relationQuery(
            TenantTeam.__teaqlFields.OWNER_USER_PROPERTY.member, request.toQuery(), TenantTeam.__teaqlFields.OWNER_USER_PROPERTY.member, "id", false,
            { kind: "relation-select", method: "selectOwnerUserWith", relation: TenantTeam.__teaqlFields.OWNER_USER_PROPERTY.member });
        return this;
    }
    selectTeamStateWith(request: { readonly entityName: "TeamState"; toQuery(): SelectQuery }): this {
        this.query.select([TenantTeam.__teaqlFields.TEAM_STATE_PROPERTY.member]);
        this.query.relationQuery(
            TenantTeam.__teaqlFields.TEAM_STATE_PROPERTY.member, request.toQuery(), TenantTeam.__teaqlFields.TEAM_STATE_PROPERTY.member, "id", false,
            { kind: "relation-select", method: "selectTeamStateWith", relation: TenantTeam.__teaqlFields.TEAM_STATE_PROPERTY.member });
        return this;
    }

    withIamPlatformMatching(request: { readonly entityName: "IamPlatform"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [TenantTeam.__teaqlFields.IAM_PLATFORM_PROPERTY.member]: {
                "$inSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }

    withoutIamPlatformMatching(request: { readonly entityName: "IamPlatform"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [TenantTeam.__teaqlFields.IAM_PLATFORM_PROPERTY.member]: {
                "$notInSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }
    withOwnerUserMatching(request: { readonly entityName: "UserAccount"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [TenantTeam.__teaqlFields.OWNER_USER_PROPERTY.member]: {
                "$inSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }

    withoutOwnerUserMatching(request: { readonly entityName: "UserAccount"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [TenantTeam.__teaqlFields.OWNER_USER_PROPERTY.member]: {
                "$notInSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }
    withTeamStateMatching(request: { readonly entityName: "TeamState"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [TenantTeam.__teaqlFields.TEAM_STATE_PROPERTY.member]: {
                "$inSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }

    withoutTeamStateMatching(request: { readonly entityName: "TeamState"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [TenantTeam.__teaqlFields.TEAM_STATE_PROPERTY.member]: {
                "$notInSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }

    selectTeamMembershipListWith(request: { readonly entityName: "TeamMembership"; toQuery(): SelectQuery }): this {
        this.query.relationQuery(
            "teamMembershipList", request.toQuery(), "id", "tenantTeam", true,
            { kind: "relation-select", method: "selectTeamMembershipListWith", relation: "teamMembershipList" });
        return this;
    }
    selectAccessChangeRecordListWith(request: { readonly entityName: "AccessChangeRecord"; toQuery(): SelectQuery }): this {
        this.query.relationQuery(
            "accessChangeRecordList", request.toQuery(), "id", "tenantTeam", true,
            { kind: "relation-select", method: "selectAccessChangeRecordListWith", relation: "accessChangeRecordList" });
        return this;
    }
    selectOwnershipTransferListWith(request: { readonly entityName: "OwnershipTransfer"; toQuery(): SelectQuery }): this {
        this.query.relationQuery(
            "ownershipTransferList", request.toQuery(), "id", "tenantTeam", true,
            { kind: "relation-select", method: "selectOwnershipTransferListWith", relation: "ownershipTransferList" });
        return this;
    }
    selectTeamInvitationListWith(request: { readonly entityName: "TeamInvitation"; toQuery(): SelectQuery }): this {
        this.query.relationQuery(
            "teamInvitationList", request.toQuery(), "id", "tenantTeam", true,
            { kind: "relation-select", method: "selectTeamInvitationListWith", relation: "teamInvitationList" });
        return this;
    }

    haveTeamMemberships(): this {
        return this.withTeamMembershipListMatching({
            entityName: "TeamMembership",
            toQuery: () => new SelectQuery("TeamMembership"),
        });
    }

    haveNoTeamMemberships(): this {
        return this.withoutTeamMembershipListMatching({
            entityName: "TeamMembership",
            toQuery: () => new SelectQuery("TeamMembership"),
        });
    }

    withTeamMembershipListMatching(request: { readonly entityName: "TeamMembership"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$inSubquery": {
                    query: request.toQuery(), field: "tenantTeam",
                },
            },
        });
        return this;
    }

    withoutTeamMembershipListMatching(request: { readonly entityName: "TeamMembership"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$notInSubquery": {
                    query: request.toQuery(), field: "tenantTeam",
                },
            },
        });
        return this;
    }
    haveAccessChangeRecords(): this {
        return this.withAccessChangeRecordListMatching({
            entityName: "AccessChangeRecord",
            toQuery: () => new SelectQuery("AccessChangeRecord"),
        });
    }

    haveNoAccessChangeRecords(): this {
        return this.withoutAccessChangeRecordListMatching({
            entityName: "AccessChangeRecord",
            toQuery: () => new SelectQuery("AccessChangeRecord"),
        });
    }

    withAccessChangeRecordListMatching(request: { readonly entityName: "AccessChangeRecord"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$inSubquery": {
                    query: request.toQuery(), field: "tenantTeam",
                },
            },
        });
        return this;
    }

    withoutAccessChangeRecordListMatching(request: { readonly entityName: "AccessChangeRecord"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$notInSubquery": {
                    query: request.toQuery(), field: "tenantTeam",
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
                    query: request.toQuery(), field: "tenantTeam",
                },
            },
        });
        return this;
    }

    withoutOwnershipTransferListMatching(request: { readonly entityName: "OwnershipTransfer"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$notInSubquery": {
                    query: request.toQuery(), field: "tenantTeam",
                },
            },
        });
        return this;
    }
    haveTeamInvitations(): this {
        return this.withTeamInvitationListMatching({
            entityName: "TeamInvitation",
            toQuery: () => new SelectQuery("TeamInvitation"),
        });
    }

    haveNoTeamInvitations(): this {
        return this.withoutTeamInvitationListMatching({
            entityName: "TeamInvitation",
            toQuery: () => new SelectQuery("TeamInvitation"),
        });
    }

    withTeamInvitationListMatching(request: { readonly entityName: "TeamInvitation"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$inSubquery": {
                    query: request.toQuery(), field: "tenantTeam",
                },
            },
        });
        return this;
    }

    withoutTeamInvitationListMatching(request: { readonly entityName: "TeamInvitation"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$notInSubquery": {
                    query: request.toQuery(), field: "tenantTeam",
                },
            },
        });
        return this;
    }

    countTeamMemberships(): this {
        return this.countTeamMembershipsAs("countTeamMemberships");
    }

    countTeamMembershipsAs(alias: string): this {
        const query = new SelectQuery("TeamMembership").filter({ version: { "$gte": 1 } });
        this.countTeamMembershipsWith(alias, { entityName: "TeamMembership", toQuery: () => query });
        this.query.relationAggregates[this.query.relationAggregates.length - 1].operation = {
            kind: "relation-count", method: "countTeamMembershipsAs", relation: "teamMembershipList", alias };
        return this;
    }

    countTeamMembershipsWith(alias: string, child: { readonly entityName: "TeamMembership"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("Count", "id", alias);
        this.query.relationAggregate("teamMembershipList", alias, query, true,
            { kind: "relation-count", method: "countTeamMembershipsWith", relation: "teamMembershipList", alias });
        return this;
    }


    countAccessChangeRecords(): this {
        return this.countAccessChangeRecordsAs("countAccessChangeRecords");
    }

    countAccessChangeRecordsAs(alias: string): this {
        const query = new SelectQuery("AccessChangeRecord").filter({ version: { "$gte": 1 } });
        this.countAccessChangeRecordsWith(alias, { entityName: "AccessChangeRecord", toQuery: () => query });
        this.query.relationAggregates[this.query.relationAggregates.length - 1].operation = {
            kind: "relation-count", method: "countAccessChangeRecordsAs", relation: "accessChangeRecordList", alias };
        return this;
    }

    countAccessChangeRecordsWith(alias: string, child: { readonly entityName: "AccessChangeRecord"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("Count", "id", alias);
        this.query.relationAggregate("accessChangeRecordList", alias, query, true,
            { kind: "relation-count", method: "countAccessChangeRecordsWith", relation: "accessChangeRecordList", alias });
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


    countTeamInvitations(): this {
        return this.countTeamInvitationsAs("countTeamInvitations");
    }

    countTeamInvitationsAs(alias: string): this {
        const query = new SelectQuery("TeamInvitation").filter({ version: { "$gte": 1 } });
        this.countTeamInvitationsWith(alias, { entityName: "TeamInvitation", toQuery: () => query });
        this.query.relationAggregates[this.query.relationAggregates.length - 1].operation = {
            kind: "relation-count", method: "countTeamInvitationsAs", relation: "teamInvitationList", alias };
        return this;
    }

    countTeamInvitationsWith(alias: string, child: { readonly entityName: "TeamInvitation"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("Count", "id", alias);
        this.query.relationAggregate("teamInvitationList", alias, query, true,
            { kind: "relation-count", method: "countTeamInvitationsWith", relation: "teamInvitationList", alias });
        return this;
    }



        withIdIs(val: string): this {
            this.filters.push({ [TenantTeam.__teaqlFields.ID_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withIdIsNot(val: string): this {
            this.filters.push({ [TenantTeam.__teaqlFields.ID_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withIdIn(...vals: string[]): this {
            this.filters.push({ [TenantTeam.__teaqlFields.ID_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withIdNotIn(...vals: string[]): this {
            this.filters.push({ [TenantTeam.__teaqlFields.ID_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withIdGreaterThan(val: string): this {
            this.filters.push({ [TenantTeam.__teaqlFields.ID_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withIdGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [TenantTeam.__teaqlFields.ID_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withIdLessThan(val: string): this {
            this.filters.push({ [TenantTeam.__teaqlFields.ID_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withIdLessThanOrEqualTo(val: string): this {
            this.filters.push({ [TenantTeam.__teaqlFields.ID_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withIdBetween(lower: string, upper: string): this {
            this.filters.push({ [TenantTeam.__teaqlFields.ID_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withIdIsKnown(): this {
            this.filters.push({ [TenantTeam.__teaqlFields.ID_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withIdIsUnknown(): this {
            this.filters.push({ [TenantTeam.__teaqlFields.ID_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        filterByIamPlatform(val: any): this {
            this.filters.push({ [TenantTeam.__teaqlFields.IAM_PLATFORM_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        filterByIamPlatformIn(...vals: any[]): this {
            this.filters.push({ [TenantTeam.__teaqlFields.IAM_PLATFORM_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withIamPlatformIsKnown(): this {
            this.filters.push({ [TenantTeam.__teaqlFields.IAM_PLATFORM_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withIamPlatformIsUnknown(): this {
            this.filters.push({ [TenantTeam.__teaqlFields.IAM_PLATFORM_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withTeamNameContaining(val: string): this {
            this.filters.push({ [TenantTeam.__teaqlFields.TEAM_NAME_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withTeamNameIs(val: string): this {
            this.filters.push({ [TenantTeam.__teaqlFields.TEAM_NAME_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withTeamNameIsNot(val: string): this {
            this.filters.push({ [TenantTeam.__teaqlFields.TEAM_NAME_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withTeamNameIn(...vals: string[]): this {
            this.filters.push({ [TenantTeam.__teaqlFields.TEAM_NAME_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withTeamNameNotIn(...vals: string[]): this {
            this.filters.push({ [TenantTeam.__teaqlFields.TEAM_NAME_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withTeamNameGreaterThan(val: string): this {
            this.filters.push({ [TenantTeam.__teaqlFields.TEAM_NAME_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withTeamNameGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [TenantTeam.__teaqlFields.TEAM_NAME_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withTeamNameLessThan(val: string): this {
            this.filters.push({ [TenantTeam.__teaqlFields.TEAM_NAME_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withTeamNameLessThanOrEqualTo(val: string): this {
            this.filters.push({ [TenantTeam.__teaqlFields.TEAM_NAME_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withTeamNameBetween(lower: string, upper: string): this {
            this.filters.push({ [TenantTeam.__teaqlFields.TEAM_NAME_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withTeamNameIsKnown(): this {
            this.filters.push({ [TenantTeam.__teaqlFields.TEAM_NAME_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withTeamNameIsUnknown(): this {
            this.filters.push({ [TenantTeam.__teaqlFields.TEAM_NAME_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withTeamNameNotContaining(val: string): this {
            this.filters.push({ [TenantTeam.__teaqlFields.TEAM_NAME_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withTeamNameStartingWith(val: string): this {
            this.filters.push({ [TenantTeam.__teaqlFields.TEAM_NAME_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withTeamNameNotStartingWith(val: string): this {
            this.filters.push({ [TenantTeam.__teaqlFields.TEAM_NAME_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withTeamNameEndingWith(val: string): this {
            this.filters.push({ [TenantTeam.__teaqlFields.TEAM_NAME_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withTeamNameNotEndingWith(val: string): this {
            this.filters.push({ [TenantTeam.__teaqlFields.TEAM_NAME_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withTeamNameSoundingLike(val: string): this {
            this.filters.push({ [TenantTeam.__teaqlFields.TEAM_NAME_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withTeamSlugContaining(val: string): this {
            this.filters.push({ [TenantTeam.__teaqlFields.TEAM_SLUG_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withTeamSlugIs(val: string): this {
            this.filters.push({ [TenantTeam.__teaqlFields.TEAM_SLUG_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withTeamSlugIsNot(val: string): this {
            this.filters.push({ [TenantTeam.__teaqlFields.TEAM_SLUG_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withTeamSlugIn(...vals: string[]): this {
            this.filters.push({ [TenantTeam.__teaqlFields.TEAM_SLUG_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withTeamSlugNotIn(...vals: string[]): this {
            this.filters.push({ [TenantTeam.__teaqlFields.TEAM_SLUG_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withTeamSlugGreaterThan(val: string): this {
            this.filters.push({ [TenantTeam.__teaqlFields.TEAM_SLUG_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withTeamSlugGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [TenantTeam.__teaqlFields.TEAM_SLUG_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withTeamSlugLessThan(val: string): this {
            this.filters.push({ [TenantTeam.__teaqlFields.TEAM_SLUG_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withTeamSlugLessThanOrEqualTo(val: string): this {
            this.filters.push({ [TenantTeam.__teaqlFields.TEAM_SLUG_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withTeamSlugBetween(lower: string, upper: string): this {
            this.filters.push({ [TenantTeam.__teaqlFields.TEAM_SLUG_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withTeamSlugIsKnown(): this {
            this.filters.push({ [TenantTeam.__teaqlFields.TEAM_SLUG_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withTeamSlugIsUnknown(): this {
            this.filters.push({ [TenantTeam.__teaqlFields.TEAM_SLUG_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withTeamSlugNotContaining(val: string): this {
            this.filters.push({ [TenantTeam.__teaqlFields.TEAM_SLUG_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withTeamSlugStartingWith(val: string): this {
            this.filters.push({ [TenantTeam.__teaqlFields.TEAM_SLUG_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withTeamSlugNotStartingWith(val: string): this {
            this.filters.push({ [TenantTeam.__teaqlFields.TEAM_SLUG_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withTeamSlugEndingWith(val: string): this {
            this.filters.push({ [TenantTeam.__teaqlFields.TEAM_SLUG_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withTeamSlugNotEndingWith(val: string): this {
            this.filters.push({ [TenantTeam.__teaqlFields.TEAM_SLUG_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withTeamSlugSoundingLike(val: string): this {
            this.filters.push({ [TenantTeam.__teaqlFields.TEAM_SLUG_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        filterByOwnerUser(val: any): this {
            this.filters.push({ [TenantTeam.__teaqlFields.OWNER_USER_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        filterByOwnerUserIn(...vals: any[]): this {
            this.filters.push({ [TenantTeam.__teaqlFields.OWNER_USER_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withOwnerUserIsKnown(): this {
            this.filters.push({ [TenantTeam.__teaqlFields.OWNER_USER_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withOwnerUserIsUnknown(): this {
            this.filters.push({ [TenantTeam.__teaqlFields.OWNER_USER_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        filterByTeamState(val: any): this {
            this.filters.push({ [TenantTeam.__teaqlFields.TEAM_STATE_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        filterByTeamStateIn(...vals: any[]): this {
            this.filters.push({ [TenantTeam.__teaqlFields.TEAM_STATE_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withTeamStateIsKnown(): this {
            this.filters.push({ [TenantTeam.__teaqlFields.TEAM_STATE_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withTeamStateIsUnknown(): this {
            this.filters.push({ [TenantTeam.__teaqlFields.TEAM_STATE_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withTeamStateIsActive(): this {
            this.filters.push({ [TenantTeam.__teaqlFields.TEAM_STATE_PROPERTY.member]: { "$eq": "1001" } });
            return this;
        }
        withTeamStateIsSuspended(): this {
            this.filters.push({ [TenantTeam.__teaqlFields.TEAM_STATE_PROPERTY.member]: { "$eq": "1002" } });
            return this;
        }
        withTeamStateIsClosed(): this {
            this.filters.push({ [TenantTeam.__teaqlFields.TEAM_STATE_PROPERTY.member]: { "$eq": "1003" } });
            return this;
        }

        withCreateTimeIs(val: unknown): this {
            this.filters.push({ [TenantTeam.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withCreateTimeIsNot(val: unknown): this {
            this.filters.push({ [TenantTeam.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withCreateTimeIn(...vals: unknown[]): this {
            this.filters.push({ [TenantTeam.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withCreateTimeNotIn(...vals: unknown[]): this {
            this.filters.push({ [TenantTeam.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withCreateTimeGreaterThan(val: unknown): this {
            this.filters.push({ [TenantTeam.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withCreateTimeGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [TenantTeam.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withCreateTimeLessThan(val: unknown): this {
            this.filters.push({ [TenantTeam.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withCreateTimeLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [TenantTeam.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withCreateTimeBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [TenantTeam.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withCreateTimeIsKnown(): this {
            this.filters.push({ [TenantTeam.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withCreateTimeIsUnknown(): this {
            this.filters.push({ [TenantTeam.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withUpdateTimeIs(val: unknown): this {
            this.filters.push({ [TenantTeam.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withUpdateTimeIsNot(val: unknown): this {
            this.filters.push({ [TenantTeam.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withUpdateTimeIn(...vals: unknown[]): this {
            this.filters.push({ [TenantTeam.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withUpdateTimeNotIn(...vals: unknown[]): this {
            this.filters.push({ [TenantTeam.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withUpdateTimeGreaterThan(val: unknown): this {
            this.filters.push({ [TenantTeam.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withUpdateTimeGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [TenantTeam.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withUpdateTimeLessThan(val: unknown): this {
            this.filters.push({ [TenantTeam.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withUpdateTimeLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [TenantTeam.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withUpdateTimeBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [TenantTeam.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withUpdateTimeIsKnown(): this {
            this.filters.push({ [TenantTeam.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withUpdateTimeIsUnknown(): this {
            this.filters.push({ [TenantTeam.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withVersionIs(val: unknown): this {
            this.filters.push({ [TenantTeam.__teaqlFields.VERSION_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withVersionIsNot(val: unknown): this {
            this.filters.push({ [TenantTeam.__teaqlFields.VERSION_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withVersionIn(...vals: unknown[]): this {
            this.filters.push({ [TenantTeam.__teaqlFields.VERSION_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withVersionNotIn(...vals: unknown[]): this {
            this.filters.push({ [TenantTeam.__teaqlFields.VERSION_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withVersionGreaterThan(val: unknown): this {
            this.filters.push({ [TenantTeam.__teaqlFields.VERSION_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withVersionGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [TenantTeam.__teaqlFields.VERSION_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withVersionLessThan(val: unknown): this {
            this.filters.push({ [TenantTeam.__teaqlFields.VERSION_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withVersionLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [TenantTeam.__teaqlFields.VERSION_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withVersionBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [TenantTeam.__teaqlFields.VERSION_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withVersionIsKnown(): this {
            this.filters.push({ [TenantTeam.__teaqlFields.VERSION_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withVersionIsUnknown(): this {
            this.filters.push({ [TenantTeam.__teaqlFields.VERSION_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

    orderByIdAscending(): this {
        this.query.orderBy(TenantTeam.__teaqlFields.ID_PROPERTY.member, "asc");
        return this;
    }

    orderByIdDescending(): this {
        this.query.orderBy(TenantTeam.__teaqlFields.ID_PROPERTY.member, "desc");
        return this;
    }


    orderByTeamNameAscending(): this {
        this.query.orderBy(TenantTeam.__teaqlFields.TEAM_NAME_PROPERTY.member, "asc");
        return this;
    }

    orderByTeamNameDescending(): this {
        this.query.orderBy(TenantTeam.__teaqlFields.TEAM_NAME_PROPERTY.member, "desc");
        return this;
    }

    orderByTeamSlugAscending(): this {
        this.query.orderBy(TenantTeam.__teaqlFields.TEAM_SLUG_PROPERTY.member, "asc");
        return this;
    }

    orderByTeamSlugDescending(): this {
        this.query.orderBy(TenantTeam.__teaqlFields.TEAM_SLUG_PROPERTY.member, "desc");
        return this;
    }



    orderByCreateTimeAscending(): this {
        this.query.orderBy(TenantTeam.__teaqlFields.CREATE_TIME_PROPERTY.member, "asc");
        return this;
    }

    orderByCreateTimeDescending(): this {
        this.query.orderBy(TenantTeam.__teaqlFields.CREATE_TIME_PROPERTY.member, "desc");
        return this;
    }

    orderByUpdateTimeAscending(): this {
        this.query.orderBy(TenantTeam.__teaqlFields.UPDATE_TIME_PROPERTY.member, "asc");
        return this;
    }

    orderByUpdateTimeDescending(): this {
        this.query.orderBy(TenantTeam.__teaqlFields.UPDATE_TIME_PROPERTY.member, "desc");
        return this;
    }

    orderByVersionAscending(): this {
        this.query.orderBy(TenantTeam.__teaqlFields.VERSION_PROPERTY.member, "asc");
        return this;
    }

    orderByVersionDescending(): this {
        this.query.orderBy(TenantTeam.__teaqlFields.VERSION_PROPERTY.member, "desc");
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
        this.query.groupBy(TenantTeam.__teaqlFields.ID_PROPERTY.member);
        return this;
    }

    groupByIdAs(retName: string): this {
        this.query.groupBy(TenantTeam.__teaqlFields.ID_PROPERTY.member, retName);
        return this;
    }
    groupByIamPlatform(): this {
        this.query.groupBy(TenantTeam.__teaqlFields.IAM_PLATFORM_PROPERTY.member);
        return this;
    }

    groupByIamPlatformAs(retName: string): this {
        this.query.groupBy(TenantTeam.__teaqlFields.IAM_PLATFORM_PROPERTY.member, retName);
        return this;
    }
    groupByTeamName(): this {
        this.query.groupBy(TenantTeam.__teaqlFields.TEAM_NAME_PROPERTY.member);
        return this;
    }

    groupByTeamNameAs(retName: string): this {
        this.query.groupBy(TenantTeam.__teaqlFields.TEAM_NAME_PROPERTY.member, retName);
        return this;
    }
    groupByTeamSlug(): this {
        this.query.groupBy(TenantTeam.__teaqlFields.TEAM_SLUG_PROPERTY.member);
        return this;
    }

    groupByTeamSlugAs(retName: string): this {
        this.query.groupBy(TenantTeam.__teaqlFields.TEAM_SLUG_PROPERTY.member, retName);
        return this;
    }
    groupByOwnerUser(): this {
        this.query.groupBy(TenantTeam.__teaqlFields.OWNER_USER_PROPERTY.member);
        return this;
    }

    groupByOwnerUserAs(retName: string): this {
        this.query.groupBy(TenantTeam.__teaqlFields.OWNER_USER_PROPERTY.member, retName);
        return this;
    }
    groupByTeamState(): this {
        this.query.groupBy(TenantTeam.__teaqlFields.TEAM_STATE_PROPERTY.member);
        return this;
    }

    groupByTeamStateAs(retName: string): this {
        this.query.groupBy(TenantTeam.__teaqlFields.TEAM_STATE_PROPERTY.member, retName);
        return this;
    }
    groupByCreateTime(): this {
        this.query.groupBy(TenantTeam.__teaqlFields.CREATE_TIME_PROPERTY.member);
        return this;
    }

    groupByCreateTimeAs(retName: string): this {
        this.query.groupBy(TenantTeam.__teaqlFields.CREATE_TIME_PROPERTY.member, retName);
        return this;
    }
    groupByUpdateTime(): this {
        this.query.groupBy(TenantTeam.__teaqlFields.UPDATE_TIME_PROPERTY.member);
        return this;
    }

    groupByUpdateTimeAs(retName: string): this {
        this.query.groupBy(TenantTeam.__teaqlFields.UPDATE_TIME_PROPERTY.member, retName);
        return this;
    }
    groupByVersion(): this {
        this.query.groupBy(TenantTeam.__teaqlFields.VERSION_PROPERTY.member);
        return this;
    }

    groupByVersionAs(retName: string): this {
        this.query.groupBy(TenantTeam.__teaqlFields.VERSION_PROPERTY.member, retName);
        return this;
    }

    // --- Facets ---
    facetByIamPlatformAs(
        facetName: string,
        request: { readonly entityName: "IamPlatform"; toQuery(): SelectQuery },
        includeAllFacets = true,
    ): this {
        this.query.facetBy(facetName, TenantTeam.__teaqlFields.IAM_PLATFORM_PROPERTY.member, request, includeAllFacets,
            { kind: "facet", method: "facetByIamPlatformAs", relation: TenantTeam.__teaqlFields.IAM_PLATFORM_PROPERTY.member, alias: facetName });
        return this;
    }

    facetByOwnerUserAs(
        facetName: string,
        request: { readonly entityName: "UserAccount"; toQuery(): SelectQuery },
        includeAllFacets = true,
    ): this {
        this.query.facetBy(facetName, TenantTeam.__teaqlFields.OWNER_USER_PROPERTY.member, request, includeAllFacets,
            { kind: "facet", method: "facetByOwnerUserAs", relation: TenantTeam.__teaqlFields.OWNER_USER_PROPERTY.member, alias: facetName });
        return this;
    }

    facetByTeamStateAs(
        facetName: string,
        request: { readonly entityName: "TeamState"; toQuery(): SelectQuery },
        includeAllFacets = true,
    ): this {
        this.query.facetBy(facetName, TenantTeam.__teaqlFields.TEAM_STATE_PROPERTY.member, request, includeAllFacets,
            { kind: "facet", method: "facetByTeamStateAs", relation: TenantTeam.__teaqlFields.TEAM_STATE_PROPERTY.member, alias: facetName });
        return this;
    }


    private async executeForListInternal(context: UserContext): Promise<SmartList<TenantTeam>> {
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
            row instanceof TenantTeam
                ? row
                : TenantTeam.fromRecord(row as Record<string, unknown>, new EntityRoot()));
        const result = new SmartList<TenantTeam>(data);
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
    ): Promise<SmartList<TenantTeam>> {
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
        const data = new SmartList<TenantTeam>(aggregateOnly ? [] : rows.map((row: unknown) =>
            row instanceof TenantTeam
                ? row
                : TenantTeam.fromRecord(row as Record<string, unknown>, new EntityRoot())));
        if (aggregateOnly && rows[0]) Object.assign(data.aggregations, rows[0]);
        data.totalCount = totalCount;
        if (this._pageCountAlias !== undefined) data.aggregations[this._pageCountAlias] = totalCount;
        if (this.query.facets.length > 0) {
            data.facets = await executeRelationFacets(
                service, (query: any) => context.prepareQuery(query), preparedQuery, preparedQuery.facets);
        }
        return data;
    }

    private executeForStreamInternal(context: UserContext, chunkSize: number): AsyncIterable<TenantTeam> {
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
                    yield entity instanceof TenantTeam
                        ? entity
                        : TenantTeam.fromRecord(entity as Record<string, unknown>, new EntityRoot());
                }
            }
        })();
    }

    private ensureIntent(): void {
        // Runtime owns validation, Unicode whitespace rules and typed diagnostics.
        new QueryIntent(this._comment, this._purpose);
    }

}

export class ExecutableTenantTeamRequest {
    constructor(
        private readonly execute: (context: UserContext) => Promise<SmartList<TenantTeam>>,
        private readonly executeRows: (context: UserContext) => Promise<SmartList<Record<string, unknown>>>,
        private readonly stream: (context: UserContext, chunkSize: number) => AsyncIterable<TenantTeam>,
        private readonly limitOne: () => void,
        private readonly addComment: (comment: string) => void,
        private readonly ensureIntent: () => void,
    ) {}

    comment(c: string): this {
        this.addComment(c);
        return this;
    }

    async newEntity(context: UserContext): Promise<TenantTeam> {
        this.ensureIntent();
        if (!(context instanceof UserContext)) throw new TypeError("UserContext is required for creation");
        return TenantTeam.teaqlCreate(context);
    }

    executeForList(context: UserContext): Promise<SmartList<TenantTeam>> {
        this.ensureIntent();
        return this.execute(context);
    }

    executeForRows(context: UserContext): Promise<SmartList<Record<string, unknown>>> {
        this.ensureIntent();
        return this.executeRows(context);
    }

    executeForStream(context: UserContext, chunkSize = 1000): AsyncIterable<TenantTeam> {
        this.ensureIntent();
        return this.stream(context, chunkSize);
    }

    async executeForOne(context: UserContext): Promise<TenantTeam | undefined> {
        this.limitOne();
        return (await this.executeForList(context))[0];
    }
}