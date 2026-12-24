import { EntityRoot, SelectQuery, SmartList, TeaQLDataService, UserContext, executeRelationFacets } from '../../teaql-ts';
import { UserAccount } from '../models/UserAccount';
import { mergeGeneratedScalarSearch, DynamicSearchWarning, QueryIntent } from 'teaql-ts';
import type { Decimal, Long, LocalTime } from 'teaql-ts';
import { GENERATED_SEARCH_MODELS } from '../../generated-search-models';



export class UserAccountRequest {
    private query: SelectQuery;
    private filters: any[] = [];
    private _purpose: string | undefined;
    private _comment: string | undefined;
    private _pageCountAlias: string | undefined;
    private _pageCountMethod: "count" | "countAs" | undefined;
    private _dynamicSearchWarnings: DynamicSearchWarning[] = [];

    constructor(minimal = false) {
        this.query = new SelectQuery("UserAccount");
        this.filters.push({ version: { "$gte": 1 } });
        if (minimal) {
            this.selectId();
            this.selectVersion();
        }
        else this.selectSelfFields();
    }

    get entityName(): "UserAccount" {
        return "UserAccount";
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

    purpose(p: string): ExecutableUserAccountRequest {
        this.query.purpose(p);
        this._purpose = p;
        return new ExecutableUserAccountRequest(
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
        this.query.select([UserAccount.__teaqlFields.ID_PROPERTY.member, UserAccount.__teaqlFields.IAM_PLATFORM_PROPERTY.member, UserAccount.__teaqlFields.GITHUB_USERNAME_PROPERTY.member, UserAccount.__teaqlFields.VERIFIED_EMAIL_PROPERTY.member, UserAccount.__teaqlFields.ACCOUNT_STATE_PROPERTY.member, UserAccount.__teaqlFields.CREATE_TIME_PROPERTY.member, UserAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member, UserAccount.__teaqlFields.GITHUB_SUBJECT_PROPERTY.member, UserAccount.__teaqlFields.VERSION_PROPERTY.member]);
        return this;
    }

    selectId(): this {
        this.query.select([UserAccount.__teaqlFields.ID_PROPERTY.member]);
        return this;
    }


    selectGithubUsername(): this {
        this.query.select([UserAccount.__teaqlFields.GITHUB_USERNAME_PROPERTY.member]);
        return this;
    }

    selectVerifiedEmail(): this {
        this.query.select([UserAccount.__teaqlFields.VERIFIED_EMAIL_PROPERTY.member]);
        return this;
    }


    selectCreateTime(): this {
        this.query.select([UserAccount.__teaqlFields.CREATE_TIME_PROPERTY.member]);
        return this;
    }

    selectUpdateTime(): this {
        this.query.select([UserAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member]);
        return this;
    }

    selectGithubSubject(): this {
        this.query.select([UserAccount.__teaqlFields.GITHUB_SUBJECT_PROPERTY.member]);
        return this;
    }

    selectVersion(): this {
        this.query.select([UserAccount.__teaqlFields.VERSION_PROPERTY.member]);
        return this;
    }


    selectIamPlatformWith(request: { readonly entityName: "IamPlatform"; toQuery(): SelectQuery }): this {
        this.query.select([UserAccount.__teaqlFields.IAM_PLATFORM_PROPERTY.member]);
        this.query.relationQuery(
            UserAccount.__teaqlFields.IAM_PLATFORM_PROPERTY.member, request.toQuery(), UserAccount.__teaqlFields.IAM_PLATFORM_PROPERTY.member, "id", false,
            { kind: "relation-select", method: "selectIamPlatformWith", relation: UserAccount.__teaqlFields.IAM_PLATFORM_PROPERTY.member });
        return this;
    }
    selectAccountStateWith(request: { readonly entityName: "AccountState"; toQuery(): SelectQuery }): this {
        this.query.select([UserAccount.__teaqlFields.ACCOUNT_STATE_PROPERTY.member]);
        this.query.relationQuery(
            UserAccount.__teaqlFields.ACCOUNT_STATE_PROPERTY.member, request.toQuery(), UserAccount.__teaqlFields.ACCOUNT_STATE_PROPERTY.member, "id", false,
            { kind: "relation-select", method: "selectAccountStateWith", relation: UserAccount.__teaqlFields.ACCOUNT_STATE_PROPERTY.member });
        return this;
    }

    withIamPlatformMatching(request: { readonly entityName: "IamPlatform"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [UserAccount.__teaqlFields.IAM_PLATFORM_PROPERTY.member]: {
                "$inSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }

    withoutIamPlatformMatching(request: { readonly entityName: "IamPlatform"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [UserAccount.__teaqlFields.IAM_PLATFORM_PROPERTY.member]: {
                "$notInSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }
    withAccountStateMatching(request: { readonly entityName: "AccountState"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [UserAccount.__teaqlFields.ACCOUNT_STATE_PROPERTY.member]: {
                "$inSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }

    withoutAccountStateMatching(request: { readonly entityName: "AccountState"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [UserAccount.__teaqlFields.ACCOUNT_STATE_PROPERTY.member]: {
                "$notInSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }

    selectTenantTeamListWith(request: { readonly entityName: "TenantTeam"; toQuery(): SelectQuery }): this {
        this.query.relationQuery(
            "tenantTeamList", request.toQuery(), "id", "ownerUser", true,
            { kind: "relation-select", method: "selectTenantTeamListWith", relation: "tenantTeamList" });
        return this;
    }
    selectTeamMembershipListWith(request: { readonly entityName: "TeamMembership"; toQuery(): SelectQuery }): this {
        this.query.relationQuery(
            "teamMembershipList", request.toQuery(), "id", "userAccount", true,
            { kind: "relation-select", method: "selectTeamMembershipListWith", relation: "teamMembershipList" });
        return this;
    }
    selectAccessChangeRecordListAsSubjectUserWith(request: { readonly entityName: "AccessChangeRecord"; toQuery(): SelectQuery }): this {
        this.query.relationQuery(
            "accessChangeRecordListAsSubjectUser", request.toQuery(), "id", "subjectUser", true,
            { kind: "relation-select", method: "selectAccessChangeRecordListAsSubjectUserWith", relation: "accessChangeRecordListAsSubjectUser" });
        return this;
    }
    selectAccessChangeRecordListAsActionOperatorWith(request: { readonly entityName: "AccessChangeRecord"; toQuery(): SelectQuery }): this {
        this.query.relationQuery(
            "accessChangeRecordListAsActionOperator", request.toQuery(), "id", "actionOperator", true,
            { kind: "relation-select", method: "selectAccessChangeRecordListAsActionOperatorWith", relation: "accessChangeRecordListAsActionOperator" });
        return this;
    }
    selectOwnershipTransferListAsInitiatingOwnerWith(request: { readonly entityName: "OwnershipTransfer"; toQuery(): SelectQuery }): this {
        this.query.relationQuery(
            "ownershipTransferListAsInitiatingOwner", request.toQuery(), "id", "initiatingOwner", true,
            { kind: "relation-select", method: "selectOwnershipTransferListAsInitiatingOwnerWith", relation: "ownershipTransferListAsInitiatingOwner" });
        return this;
    }
    selectOwnershipTransferListAsRecipientUserWith(request: { readonly entityName: "OwnershipTransfer"; toQuery(): SelectQuery }): this {
        this.query.relationQuery(
            "ownershipTransferListAsRecipientUser", request.toQuery(), "id", "recipientUser", true,
            { kind: "relation-select", method: "selectOwnershipTransferListAsRecipientUserWith", relation: "ownershipTransferListAsRecipientUser" });
        return this;
    }
    selectLoginSessionListWith(request: { readonly entityName: "LoginSession"; toQuery(): SelectQuery }): this {
        this.query.relationQuery(
            "loginSessionList", request.toQuery(), "id", "userAccount", true,
            { kind: "relation-select", method: "selectLoginSessionListWith", relation: "loginSessionList" });
        return this;
    }
    selectAuthenticationEventListWith(request: { readonly entityName: "AuthenticationEvent"; toQuery(): SelectQuery }): this {
        this.query.relationQuery(
            "authenticationEventList", request.toQuery(), "id", "userAccount", true,
            { kind: "relation-select", method: "selectAuthenticationEventListWith", relation: "authenticationEventList" });
        return this;
    }
    selectTeamInvitationListAsInvitedByWith(request: { readonly entityName: "TeamInvitation"; toQuery(): SelectQuery }): this {
        this.query.relationQuery(
            "teamInvitationListAsInvitedBy", request.toQuery(), "id", "invitedBy", true,
            { kind: "relation-select", method: "selectTeamInvitationListAsInvitedByWith", relation: "teamInvitationListAsInvitedBy" });
        return this;
    }
    selectTeamInvitationListAsAcceptedByWith(request: { readonly entityName: "TeamInvitation"; toQuery(): SelectQuery }): this {
        this.query.relationQuery(
            "teamInvitationListAsAcceptedBy", request.toQuery(), "id", "acceptedBy", true,
            { kind: "relation-select", method: "selectTeamInvitationListAsAcceptedByWith", relation: "teamInvitationListAsAcceptedBy" });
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
                    query: request.toQuery(), field: "ownerUser",
                },
            },
        });
        return this;
    }

    withoutTenantTeamListMatching(request: { readonly entityName: "TenantTeam"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$notInSubquery": {
                    query: request.toQuery(), field: "ownerUser",
                },
            },
        });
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
                    query: request.toQuery(), field: "userAccount",
                },
            },
        });
        return this;
    }

    withoutTeamMembershipListMatching(request: { readonly entityName: "TeamMembership"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$notInSubquery": {
                    query: request.toQuery(), field: "userAccount",
                },
            },
        });
        return this;
    }
    haveAccessChangeRecordsAsSubjectUser(): this {
        return this.withAccessChangeRecordListAsSubjectUserMatching({
            entityName: "AccessChangeRecord",
            toQuery: () => new SelectQuery("AccessChangeRecord"),
        });
    }

    haveNoAccessChangeRecordsAsSubjectUser(): this {
        return this.withoutAccessChangeRecordListAsSubjectUserMatching({
            entityName: "AccessChangeRecord",
            toQuery: () => new SelectQuery("AccessChangeRecord"),
        });
    }

    withAccessChangeRecordListAsSubjectUserMatching(request: { readonly entityName: "AccessChangeRecord"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$inSubquery": {
                    query: request.toQuery(), field: "subjectUser",
                },
            },
        });
        return this;
    }

    withoutAccessChangeRecordListAsSubjectUserMatching(request: { readonly entityName: "AccessChangeRecord"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$notInSubquery": {
                    query: request.toQuery(), field: "subjectUser",
                },
            },
        });
        return this;
    }
    haveAccessChangeRecordsAsActionOperator(): this {
        return this.withAccessChangeRecordListAsActionOperatorMatching({
            entityName: "AccessChangeRecord",
            toQuery: () => new SelectQuery("AccessChangeRecord"),
        });
    }

    haveNoAccessChangeRecordsAsActionOperator(): this {
        return this.withoutAccessChangeRecordListAsActionOperatorMatching({
            entityName: "AccessChangeRecord",
            toQuery: () => new SelectQuery("AccessChangeRecord"),
        });
    }

    withAccessChangeRecordListAsActionOperatorMatching(request: { readonly entityName: "AccessChangeRecord"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$inSubquery": {
                    query: request.toQuery(), field: "actionOperator",
                },
            },
        });
        return this;
    }

    withoutAccessChangeRecordListAsActionOperatorMatching(request: { readonly entityName: "AccessChangeRecord"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$notInSubquery": {
                    query: request.toQuery(), field: "actionOperator",
                },
            },
        });
        return this;
    }
    haveOwnershipTransfersAsInitiatingOwner(): this {
        return this.withOwnershipTransferListAsInitiatingOwnerMatching({
            entityName: "OwnershipTransfer",
            toQuery: () => new SelectQuery("OwnershipTransfer"),
        });
    }

    haveNoOwnershipTransfersAsInitiatingOwner(): this {
        return this.withoutOwnershipTransferListAsInitiatingOwnerMatching({
            entityName: "OwnershipTransfer",
            toQuery: () => new SelectQuery("OwnershipTransfer"),
        });
    }

    withOwnershipTransferListAsInitiatingOwnerMatching(request: { readonly entityName: "OwnershipTransfer"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$inSubquery": {
                    query: request.toQuery(), field: "initiatingOwner",
                },
            },
        });
        return this;
    }

    withoutOwnershipTransferListAsInitiatingOwnerMatching(request: { readonly entityName: "OwnershipTransfer"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$notInSubquery": {
                    query: request.toQuery(), field: "initiatingOwner",
                },
            },
        });
        return this;
    }
    haveOwnershipTransfersAsRecipientUser(): this {
        return this.withOwnershipTransferListAsRecipientUserMatching({
            entityName: "OwnershipTransfer",
            toQuery: () => new SelectQuery("OwnershipTransfer"),
        });
    }

    haveNoOwnershipTransfersAsRecipientUser(): this {
        return this.withoutOwnershipTransferListAsRecipientUserMatching({
            entityName: "OwnershipTransfer",
            toQuery: () => new SelectQuery("OwnershipTransfer"),
        });
    }

    withOwnershipTransferListAsRecipientUserMatching(request: { readonly entityName: "OwnershipTransfer"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$inSubquery": {
                    query: request.toQuery(), field: "recipientUser",
                },
            },
        });
        return this;
    }

    withoutOwnershipTransferListAsRecipientUserMatching(request: { readonly entityName: "OwnershipTransfer"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$notInSubquery": {
                    query: request.toQuery(), field: "recipientUser",
                },
            },
        });
        return this;
    }
    haveLoginSessions(): this {
        return this.withLoginSessionListMatching({
            entityName: "LoginSession",
            toQuery: () => new SelectQuery("LoginSession"),
        });
    }

    haveNoLoginSessions(): this {
        return this.withoutLoginSessionListMatching({
            entityName: "LoginSession",
            toQuery: () => new SelectQuery("LoginSession"),
        });
    }

    withLoginSessionListMatching(request: { readonly entityName: "LoginSession"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$inSubquery": {
                    query: request.toQuery(), field: "userAccount",
                },
            },
        });
        return this;
    }

    withoutLoginSessionListMatching(request: { readonly entityName: "LoginSession"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$notInSubquery": {
                    query: request.toQuery(), field: "userAccount",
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
                    query: request.toQuery(), field: "userAccount",
                },
            },
        });
        return this;
    }

    withoutAuthenticationEventListMatching(request: { readonly entityName: "AuthenticationEvent"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$notInSubquery": {
                    query: request.toQuery(), field: "userAccount",
                },
            },
        });
        return this;
    }
    haveTeamInvitationsAsInvitedBy(): this {
        return this.withTeamInvitationListAsInvitedByMatching({
            entityName: "TeamInvitation",
            toQuery: () => new SelectQuery("TeamInvitation"),
        });
    }

    haveNoTeamInvitationsAsInvitedBy(): this {
        return this.withoutTeamInvitationListAsInvitedByMatching({
            entityName: "TeamInvitation",
            toQuery: () => new SelectQuery("TeamInvitation"),
        });
    }

    withTeamInvitationListAsInvitedByMatching(request: { readonly entityName: "TeamInvitation"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$inSubquery": {
                    query: request.toQuery(), field: "invitedBy",
                },
            },
        });
        return this;
    }

    withoutTeamInvitationListAsInvitedByMatching(request: { readonly entityName: "TeamInvitation"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$notInSubquery": {
                    query: request.toQuery(), field: "invitedBy",
                },
            },
        });
        return this;
    }
    haveTeamInvitationsAsAcceptedBy(): this {
        return this.withTeamInvitationListAsAcceptedByMatching({
            entityName: "TeamInvitation",
            toQuery: () => new SelectQuery("TeamInvitation"),
        });
    }

    haveNoTeamInvitationsAsAcceptedBy(): this {
        return this.withoutTeamInvitationListAsAcceptedByMatching({
            entityName: "TeamInvitation",
            toQuery: () => new SelectQuery("TeamInvitation"),
        });
    }

    withTeamInvitationListAsAcceptedByMatching(request: { readonly entityName: "TeamInvitation"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$inSubquery": {
                    query: request.toQuery(), field: "acceptedBy",
                },
            },
        });
        return this;
    }

    withoutTeamInvitationListAsAcceptedByMatching(request: { readonly entityName: "TeamInvitation"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$notInSubquery": {
                    query: request.toQuery(), field: "acceptedBy",
                },
            },
        });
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


    countAccessChangeRecordsAsSubjectUser(): this {
        return this.countAccessChangeRecordsAsSubjectUserAs("countAccessChangeRecordsAsSubjectUser");
    }

    countAccessChangeRecordsAsSubjectUserAs(alias: string): this {
        const query = new SelectQuery("AccessChangeRecord").filter({ version: { "$gte": 1 } });
        this.countAccessChangeRecordsAsSubjectUserWith(alias, { entityName: "AccessChangeRecord", toQuery: () => query });
        this.query.relationAggregates[this.query.relationAggregates.length - 1].operation = {
            kind: "relation-count", method: "countAccessChangeRecordsAsSubjectUserAs", relation: "accessChangeRecordListAsSubjectUser", alias };
        return this;
    }

    countAccessChangeRecordsAsSubjectUserWith(alias: string, child: { readonly entityName: "AccessChangeRecord"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("Count", "id", alias);
        this.query.relationAggregate("accessChangeRecordListAsSubjectUser", alias, query, true,
            { kind: "relation-count", method: "countAccessChangeRecordsAsSubjectUserWith", relation: "accessChangeRecordListAsSubjectUser", alias });
        return this;
    }


    countAccessChangeRecordsAsActionOperator(): this {
        return this.countAccessChangeRecordsAsActionOperatorAs("countAccessChangeRecordsAsActionOperator");
    }

    countAccessChangeRecordsAsActionOperatorAs(alias: string): this {
        const query = new SelectQuery("AccessChangeRecord").filter({ version: { "$gte": 1 } });
        this.countAccessChangeRecordsAsActionOperatorWith(alias, { entityName: "AccessChangeRecord", toQuery: () => query });
        this.query.relationAggregates[this.query.relationAggregates.length - 1].operation = {
            kind: "relation-count", method: "countAccessChangeRecordsAsActionOperatorAs", relation: "accessChangeRecordListAsActionOperator", alias };
        return this;
    }

    countAccessChangeRecordsAsActionOperatorWith(alias: string, child: { readonly entityName: "AccessChangeRecord"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("Count", "id", alias);
        this.query.relationAggregate("accessChangeRecordListAsActionOperator", alias, query, true,
            { kind: "relation-count", method: "countAccessChangeRecordsAsActionOperatorWith", relation: "accessChangeRecordListAsActionOperator", alias });
        return this;
    }


    countOwnershipTransfersAsInitiatingOwner(): this {
        return this.countOwnershipTransfersAsInitiatingOwnerAs("countOwnershipTransfersAsInitiatingOwner");
    }

    countOwnershipTransfersAsInitiatingOwnerAs(alias: string): this {
        const query = new SelectQuery("OwnershipTransfer").filter({ version: { "$gte": 1 } });
        this.countOwnershipTransfersAsInitiatingOwnerWith(alias, { entityName: "OwnershipTransfer", toQuery: () => query });
        this.query.relationAggregates[this.query.relationAggregates.length - 1].operation = {
            kind: "relation-count", method: "countOwnershipTransfersAsInitiatingOwnerAs", relation: "ownershipTransferListAsInitiatingOwner", alias };
        return this;
    }

    countOwnershipTransfersAsInitiatingOwnerWith(alias: string, child: { readonly entityName: "OwnershipTransfer"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("Count", "id", alias);
        this.query.relationAggregate("ownershipTransferListAsInitiatingOwner", alias, query, true,
            { kind: "relation-count", method: "countOwnershipTransfersAsInitiatingOwnerWith", relation: "ownershipTransferListAsInitiatingOwner", alias });
        return this;
    }


    countOwnershipTransfersAsRecipientUser(): this {
        return this.countOwnershipTransfersAsRecipientUserAs("countOwnershipTransfersAsRecipientUser");
    }

    countOwnershipTransfersAsRecipientUserAs(alias: string): this {
        const query = new SelectQuery("OwnershipTransfer").filter({ version: { "$gte": 1 } });
        this.countOwnershipTransfersAsRecipientUserWith(alias, { entityName: "OwnershipTransfer", toQuery: () => query });
        this.query.relationAggregates[this.query.relationAggregates.length - 1].operation = {
            kind: "relation-count", method: "countOwnershipTransfersAsRecipientUserAs", relation: "ownershipTransferListAsRecipientUser", alias };
        return this;
    }

    countOwnershipTransfersAsRecipientUserWith(alias: string, child: { readonly entityName: "OwnershipTransfer"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("Count", "id", alias);
        this.query.relationAggregate("ownershipTransferListAsRecipientUser", alias, query, true,
            { kind: "relation-count", method: "countOwnershipTransfersAsRecipientUserWith", relation: "ownershipTransferListAsRecipientUser", alias });
        return this;
    }


    countLoginSessions(): this {
        return this.countLoginSessionsAs("countLoginSessions");
    }

    countLoginSessionsAs(alias: string): this {
        const query = new SelectQuery("LoginSession").filter({ version: { "$gte": 1 } });
        this.countLoginSessionsWith(alias, { entityName: "LoginSession", toQuery: () => query });
        this.query.relationAggregates[this.query.relationAggregates.length - 1].operation = {
            kind: "relation-count", method: "countLoginSessionsAs", relation: "loginSessionList", alias };
        return this;
    }

    countLoginSessionsWith(alias: string, child: { readonly entityName: "LoginSession"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("Count", "id", alias);
        this.query.relationAggregate("loginSessionList", alias, query, true,
            { kind: "relation-count", method: "countLoginSessionsWith", relation: "loginSessionList", alias });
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


    countTeamInvitationsAsInvitedBy(): this {
        return this.countTeamInvitationsAsInvitedByAs("countTeamInvitationsAsInvitedBy");
    }

    countTeamInvitationsAsInvitedByAs(alias: string): this {
        const query = new SelectQuery("TeamInvitation").filter({ version: { "$gte": 1 } });
        this.countTeamInvitationsAsInvitedByWith(alias, { entityName: "TeamInvitation", toQuery: () => query });
        this.query.relationAggregates[this.query.relationAggregates.length - 1].operation = {
            kind: "relation-count", method: "countTeamInvitationsAsInvitedByAs", relation: "teamInvitationListAsInvitedBy", alias };
        return this;
    }

    countTeamInvitationsAsInvitedByWith(alias: string, child: { readonly entityName: "TeamInvitation"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("Count", "id", alias);
        this.query.relationAggregate("teamInvitationListAsInvitedBy", alias, query, true,
            { kind: "relation-count", method: "countTeamInvitationsAsInvitedByWith", relation: "teamInvitationListAsInvitedBy", alias });
        return this;
    }


    countTeamInvitationsAsAcceptedBy(): this {
        return this.countTeamInvitationsAsAcceptedByAs("countTeamInvitationsAsAcceptedBy");
    }

    countTeamInvitationsAsAcceptedByAs(alias: string): this {
        const query = new SelectQuery("TeamInvitation").filter({ version: { "$gte": 1 } });
        this.countTeamInvitationsAsAcceptedByWith(alias, { entityName: "TeamInvitation", toQuery: () => query });
        this.query.relationAggregates[this.query.relationAggregates.length - 1].operation = {
            kind: "relation-count", method: "countTeamInvitationsAsAcceptedByAs", relation: "teamInvitationListAsAcceptedBy", alias };
        return this;
    }

    countTeamInvitationsAsAcceptedByWith(alias: string, child: { readonly entityName: "TeamInvitation"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("Count", "id", alias);
        this.query.relationAggregate("teamInvitationListAsAcceptedBy", alias, query, true,
            { kind: "relation-count", method: "countTeamInvitationsAsAcceptedByWith", relation: "teamInvitationListAsAcceptedBy", alias });
        return this;
    }



        withIdIs(val: string): this {
            this.filters.push({ [UserAccount.__teaqlFields.ID_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withIdIsNot(val: string): this {
            this.filters.push({ [UserAccount.__teaqlFields.ID_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withIdIn(...vals: string[]): this {
            this.filters.push({ [UserAccount.__teaqlFields.ID_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withIdNotIn(...vals: string[]): this {
            this.filters.push({ [UserAccount.__teaqlFields.ID_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withIdGreaterThan(val: string): this {
            this.filters.push({ [UserAccount.__teaqlFields.ID_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withIdGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [UserAccount.__teaqlFields.ID_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withIdLessThan(val: string): this {
            this.filters.push({ [UserAccount.__teaqlFields.ID_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withIdLessThanOrEqualTo(val: string): this {
            this.filters.push({ [UserAccount.__teaqlFields.ID_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withIdBetween(lower: string, upper: string): this {
            this.filters.push({ [UserAccount.__teaqlFields.ID_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withIdIsKnown(): this {
            this.filters.push({ [UserAccount.__teaqlFields.ID_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withIdIsUnknown(): this {
            this.filters.push({ [UserAccount.__teaqlFields.ID_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        filterByIamPlatform(val: any): this {
            this.filters.push({ [UserAccount.__teaqlFields.IAM_PLATFORM_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        filterByIamPlatformIn(...vals: any[]): this {
            this.filters.push({ [UserAccount.__teaqlFields.IAM_PLATFORM_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withIamPlatformIsKnown(): this {
            this.filters.push({ [UserAccount.__teaqlFields.IAM_PLATFORM_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withIamPlatformIsUnknown(): this {
            this.filters.push({ [UserAccount.__teaqlFields.IAM_PLATFORM_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withGithubUsernameContaining(val: string): this {
            this.filters.push({ [UserAccount.__teaqlFields.GITHUB_USERNAME_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withGithubUsernameIs(val: string): this {
            this.filters.push({ [UserAccount.__teaqlFields.GITHUB_USERNAME_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withGithubUsernameIsNot(val: string): this {
            this.filters.push({ [UserAccount.__teaqlFields.GITHUB_USERNAME_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withGithubUsernameIn(...vals: string[]): this {
            this.filters.push({ [UserAccount.__teaqlFields.GITHUB_USERNAME_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withGithubUsernameNotIn(...vals: string[]): this {
            this.filters.push({ [UserAccount.__teaqlFields.GITHUB_USERNAME_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withGithubUsernameGreaterThan(val: string): this {
            this.filters.push({ [UserAccount.__teaqlFields.GITHUB_USERNAME_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withGithubUsernameGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [UserAccount.__teaqlFields.GITHUB_USERNAME_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withGithubUsernameLessThan(val: string): this {
            this.filters.push({ [UserAccount.__teaqlFields.GITHUB_USERNAME_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withGithubUsernameLessThanOrEqualTo(val: string): this {
            this.filters.push({ [UserAccount.__teaqlFields.GITHUB_USERNAME_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withGithubUsernameBetween(lower: string, upper: string): this {
            this.filters.push({ [UserAccount.__teaqlFields.GITHUB_USERNAME_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withGithubUsernameIsKnown(): this {
            this.filters.push({ [UserAccount.__teaqlFields.GITHUB_USERNAME_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withGithubUsernameIsUnknown(): this {
            this.filters.push({ [UserAccount.__teaqlFields.GITHUB_USERNAME_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withGithubUsernameNotContaining(val: string): this {
            this.filters.push({ [UserAccount.__teaqlFields.GITHUB_USERNAME_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withGithubUsernameStartingWith(val: string): this {
            this.filters.push({ [UserAccount.__teaqlFields.GITHUB_USERNAME_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withGithubUsernameNotStartingWith(val: string): this {
            this.filters.push({ [UserAccount.__teaqlFields.GITHUB_USERNAME_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withGithubUsernameEndingWith(val: string): this {
            this.filters.push({ [UserAccount.__teaqlFields.GITHUB_USERNAME_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withGithubUsernameNotEndingWith(val: string): this {
            this.filters.push({ [UserAccount.__teaqlFields.GITHUB_USERNAME_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withGithubUsernameSoundingLike(val: string): this {
            this.filters.push({ [UserAccount.__teaqlFields.GITHUB_USERNAME_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withVerifiedEmailContaining(val: string): this {
            this.filters.push({ [UserAccount.__teaqlFields.VERIFIED_EMAIL_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withVerifiedEmailIs(val: string): this {
            this.filters.push({ [UserAccount.__teaqlFields.VERIFIED_EMAIL_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withVerifiedEmailIsNot(val: string): this {
            this.filters.push({ [UserAccount.__teaqlFields.VERIFIED_EMAIL_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withVerifiedEmailIn(...vals: string[]): this {
            this.filters.push({ [UserAccount.__teaqlFields.VERIFIED_EMAIL_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withVerifiedEmailNotIn(...vals: string[]): this {
            this.filters.push({ [UserAccount.__teaqlFields.VERIFIED_EMAIL_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withVerifiedEmailGreaterThan(val: string): this {
            this.filters.push({ [UserAccount.__teaqlFields.VERIFIED_EMAIL_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withVerifiedEmailGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [UserAccount.__teaqlFields.VERIFIED_EMAIL_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withVerifiedEmailLessThan(val: string): this {
            this.filters.push({ [UserAccount.__teaqlFields.VERIFIED_EMAIL_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withVerifiedEmailLessThanOrEqualTo(val: string): this {
            this.filters.push({ [UserAccount.__teaqlFields.VERIFIED_EMAIL_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withVerifiedEmailBetween(lower: string, upper: string): this {
            this.filters.push({ [UserAccount.__teaqlFields.VERIFIED_EMAIL_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withVerifiedEmailIsKnown(): this {
            this.filters.push({ [UserAccount.__teaqlFields.VERIFIED_EMAIL_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withVerifiedEmailIsUnknown(): this {
            this.filters.push({ [UserAccount.__teaqlFields.VERIFIED_EMAIL_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withVerifiedEmailNotContaining(val: string): this {
            this.filters.push({ [UserAccount.__teaqlFields.VERIFIED_EMAIL_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withVerifiedEmailStartingWith(val: string): this {
            this.filters.push({ [UserAccount.__teaqlFields.VERIFIED_EMAIL_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withVerifiedEmailNotStartingWith(val: string): this {
            this.filters.push({ [UserAccount.__teaqlFields.VERIFIED_EMAIL_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withVerifiedEmailEndingWith(val: string): this {
            this.filters.push({ [UserAccount.__teaqlFields.VERIFIED_EMAIL_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withVerifiedEmailNotEndingWith(val: string): this {
            this.filters.push({ [UserAccount.__teaqlFields.VERIFIED_EMAIL_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withVerifiedEmailSoundingLike(val: string): this {
            this.filters.push({ [UserAccount.__teaqlFields.VERIFIED_EMAIL_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        filterByAccountState(val: any): this {
            this.filters.push({ [UserAccount.__teaqlFields.ACCOUNT_STATE_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        filterByAccountStateIn(...vals: any[]): this {
            this.filters.push({ [UserAccount.__teaqlFields.ACCOUNT_STATE_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withAccountStateIsKnown(): this {
            this.filters.push({ [UserAccount.__teaqlFields.ACCOUNT_STATE_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withAccountStateIsUnknown(): this {
            this.filters.push({ [UserAccount.__teaqlFields.ACCOUNT_STATE_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withAccountStateIsActive(): this {
            this.filters.push({ [UserAccount.__teaqlFields.ACCOUNT_STATE_PROPERTY.member]: { "$eq": "1001" } });
            return this;
        }
        withAccountStateIsSuspended(): this {
            this.filters.push({ [UserAccount.__teaqlFields.ACCOUNT_STATE_PROPERTY.member]: { "$eq": "1002" } });
            return this;
        }
        withAccountStateIsClosed(): this {
            this.filters.push({ [UserAccount.__teaqlFields.ACCOUNT_STATE_PROPERTY.member]: { "$eq": "1003" } });
            return this;
        }

        withCreateTimeIs(val: unknown): this {
            this.filters.push({ [UserAccount.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withCreateTimeIsNot(val: unknown): this {
            this.filters.push({ [UserAccount.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withCreateTimeIn(...vals: unknown[]): this {
            this.filters.push({ [UserAccount.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withCreateTimeNotIn(...vals: unknown[]): this {
            this.filters.push({ [UserAccount.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withCreateTimeGreaterThan(val: unknown): this {
            this.filters.push({ [UserAccount.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withCreateTimeGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [UserAccount.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withCreateTimeLessThan(val: unknown): this {
            this.filters.push({ [UserAccount.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withCreateTimeLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [UserAccount.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withCreateTimeBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [UserAccount.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withCreateTimeIsKnown(): this {
            this.filters.push({ [UserAccount.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withCreateTimeIsUnknown(): this {
            this.filters.push({ [UserAccount.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withUpdateTimeIs(val: unknown): this {
            this.filters.push({ [UserAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withUpdateTimeIsNot(val: unknown): this {
            this.filters.push({ [UserAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withUpdateTimeIn(...vals: unknown[]): this {
            this.filters.push({ [UserAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withUpdateTimeNotIn(...vals: unknown[]): this {
            this.filters.push({ [UserAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withUpdateTimeGreaterThan(val: unknown): this {
            this.filters.push({ [UserAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withUpdateTimeGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [UserAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withUpdateTimeLessThan(val: unknown): this {
            this.filters.push({ [UserAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withUpdateTimeLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [UserAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withUpdateTimeBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [UserAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withUpdateTimeIsKnown(): this {
            this.filters.push({ [UserAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withUpdateTimeIsUnknown(): this {
            this.filters.push({ [UserAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withGithubSubjectContaining(val: string): this {
            this.filters.push({ [UserAccount.__teaqlFields.GITHUB_SUBJECT_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withGithubSubjectIs(val: string): this {
            this.filters.push({ [UserAccount.__teaqlFields.GITHUB_SUBJECT_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withGithubSubjectIsNot(val: string): this {
            this.filters.push({ [UserAccount.__teaqlFields.GITHUB_SUBJECT_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withGithubSubjectIn(...vals: string[]): this {
            this.filters.push({ [UserAccount.__teaqlFields.GITHUB_SUBJECT_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withGithubSubjectNotIn(...vals: string[]): this {
            this.filters.push({ [UserAccount.__teaqlFields.GITHUB_SUBJECT_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withGithubSubjectGreaterThan(val: string): this {
            this.filters.push({ [UserAccount.__teaqlFields.GITHUB_SUBJECT_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withGithubSubjectGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [UserAccount.__teaqlFields.GITHUB_SUBJECT_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withGithubSubjectLessThan(val: string): this {
            this.filters.push({ [UserAccount.__teaqlFields.GITHUB_SUBJECT_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withGithubSubjectLessThanOrEqualTo(val: string): this {
            this.filters.push({ [UserAccount.__teaqlFields.GITHUB_SUBJECT_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withGithubSubjectBetween(lower: string, upper: string): this {
            this.filters.push({ [UserAccount.__teaqlFields.GITHUB_SUBJECT_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withGithubSubjectIsKnown(): this {
            this.filters.push({ [UserAccount.__teaqlFields.GITHUB_SUBJECT_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withGithubSubjectIsUnknown(): this {
            this.filters.push({ [UserAccount.__teaqlFields.GITHUB_SUBJECT_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withGithubSubjectNotContaining(val: string): this {
            this.filters.push({ [UserAccount.__teaqlFields.GITHUB_SUBJECT_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withGithubSubjectStartingWith(val: string): this {
            this.filters.push({ [UserAccount.__teaqlFields.GITHUB_SUBJECT_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withGithubSubjectNotStartingWith(val: string): this {
            this.filters.push({ [UserAccount.__teaqlFields.GITHUB_SUBJECT_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withGithubSubjectEndingWith(val: string): this {
            this.filters.push({ [UserAccount.__teaqlFields.GITHUB_SUBJECT_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withGithubSubjectNotEndingWith(val: string): this {
            this.filters.push({ [UserAccount.__teaqlFields.GITHUB_SUBJECT_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withGithubSubjectSoundingLike(val: string): this {
            this.filters.push({ [UserAccount.__teaqlFields.GITHUB_SUBJECT_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withVersionIs(val: unknown): this {
            this.filters.push({ [UserAccount.__teaqlFields.VERSION_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withVersionIsNot(val: unknown): this {
            this.filters.push({ [UserAccount.__teaqlFields.VERSION_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withVersionIn(...vals: unknown[]): this {
            this.filters.push({ [UserAccount.__teaqlFields.VERSION_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withVersionNotIn(...vals: unknown[]): this {
            this.filters.push({ [UserAccount.__teaqlFields.VERSION_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withVersionGreaterThan(val: unknown): this {
            this.filters.push({ [UserAccount.__teaqlFields.VERSION_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withVersionGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [UserAccount.__teaqlFields.VERSION_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withVersionLessThan(val: unknown): this {
            this.filters.push({ [UserAccount.__teaqlFields.VERSION_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withVersionLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [UserAccount.__teaqlFields.VERSION_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withVersionBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [UserAccount.__teaqlFields.VERSION_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withVersionIsKnown(): this {
            this.filters.push({ [UserAccount.__teaqlFields.VERSION_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withVersionIsUnknown(): this {
            this.filters.push({ [UserAccount.__teaqlFields.VERSION_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

    orderByIdAscending(): this {
        this.query.orderBy(UserAccount.__teaqlFields.ID_PROPERTY.member, "asc");
        return this;
    }

    orderByIdDescending(): this {
        this.query.orderBy(UserAccount.__teaqlFields.ID_PROPERTY.member, "desc");
        return this;
    }


    orderByGithubUsernameAscending(): this {
        this.query.orderBy(UserAccount.__teaqlFields.GITHUB_USERNAME_PROPERTY.member, "asc");
        return this;
    }

    orderByGithubUsernameDescending(): this {
        this.query.orderBy(UserAccount.__teaqlFields.GITHUB_USERNAME_PROPERTY.member, "desc");
        return this;
    }

    orderByVerifiedEmailAscending(): this {
        this.query.orderBy(UserAccount.__teaqlFields.VERIFIED_EMAIL_PROPERTY.member, "asc");
        return this;
    }

    orderByVerifiedEmailDescending(): this {
        this.query.orderBy(UserAccount.__teaqlFields.VERIFIED_EMAIL_PROPERTY.member, "desc");
        return this;
    }


    orderByCreateTimeAscending(): this {
        this.query.orderBy(UserAccount.__teaqlFields.CREATE_TIME_PROPERTY.member, "asc");
        return this;
    }

    orderByCreateTimeDescending(): this {
        this.query.orderBy(UserAccount.__teaqlFields.CREATE_TIME_PROPERTY.member, "desc");
        return this;
    }

    orderByUpdateTimeAscending(): this {
        this.query.orderBy(UserAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member, "asc");
        return this;
    }

    orderByUpdateTimeDescending(): this {
        this.query.orderBy(UserAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member, "desc");
        return this;
    }

    orderByGithubSubjectAscending(): this {
        this.query.orderBy(UserAccount.__teaqlFields.GITHUB_SUBJECT_PROPERTY.member, "asc");
        return this;
    }

    orderByGithubSubjectDescending(): this {
        this.query.orderBy(UserAccount.__teaqlFields.GITHUB_SUBJECT_PROPERTY.member, "desc");
        return this;
    }

    orderByVersionAscending(): this {
        this.query.orderBy(UserAccount.__teaqlFields.VERSION_PROPERTY.member, "asc");
        return this;
    }

    orderByVersionDescending(): this {
        this.query.orderBy(UserAccount.__teaqlFields.VERSION_PROPERTY.member, "desc");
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
        this.query.groupBy(UserAccount.__teaqlFields.ID_PROPERTY.member);
        return this;
    }

    groupByIdAs(retName: string): this {
        this.query.groupBy(UserAccount.__teaqlFields.ID_PROPERTY.member, retName);
        return this;
    }
    groupByIamPlatform(): this {
        this.query.groupBy(UserAccount.__teaqlFields.IAM_PLATFORM_PROPERTY.member);
        return this;
    }

    groupByIamPlatformAs(retName: string): this {
        this.query.groupBy(UserAccount.__teaqlFields.IAM_PLATFORM_PROPERTY.member, retName);
        return this;
    }
    groupByGithubUsername(): this {
        this.query.groupBy(UserAccount.__teaqlFields.GITHUB_USERNAME_PROPERTY.member);
        return this;
    }

    groupByGithubUsernameAs(retName: string): this {
        this.query.groupBy(UserAccount.__teaqlFields.GITHUB_USERNAME_PROPERTY.member, retName);
        return this;
    }
    groupByVerifiedEmail(): this {
        this.query.groupBy(UserAccount.__teaqlFields.VERIFIED_EMAIL_PROPERTY.member);
        return this;
    }

    groupByVerifiedEmailAs(retName: string): this {
        this.query.groupBy(UserAccount.__teaqlFields.VERIFIED_EMAIL_PROPERTY.member, retName);
        return this;
    }
    groupByAccountState(): this {
        this.query.groupBy(UserAccount.__teaqlFields.ACCOUNT_STATE_PROPERTY.member);
        return this;
    }

    groupByAccountStateAs(retName: string): this {
        this.query.groupBy(UserAccount.__teaqlFields.ACCOUNT_STATE_PROPERTY.member, retName);
        return this;
    }
    groupByCreateTime(): this {
        this.query.groupBy(UserAccount.__teaqlFields.CREATE_TIME_PROPERTY.member);
        return this;
    }

    groupByCreateTimeAs(retName: string): this {
        this.query.groupBy(UserAccount.__teaqlFields.CREATE_TIME_PROPERTY.member, retName);
        return this;
    }
    groupByUpdateTime(): this {
        this.query.groupBy(UserAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member);
        return this;
    }

    groupByUpdateTimeAs(retName: string): this {
        this.query.groupBy(UserAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member, retName);
        return this;
    }
    groupByGithubSubject(): this {
        this.query.groupBy(UserAccount.__teaqlFields.GITHUB_SUBJECT_PROPERTY.member);
        return this;
    }

    groupByGithubSubjectAs(retName: string): this {
        this.query.groupBy(UserAccount.__teaqlFields.GITHUB_SUBJECT_PROPERTY.member, retName);
        return this;
    }
    groupByVersion(): this {
        this.query.groupBy(UserAccount.__teaqlFields.VERSION_PROPERTY.member);
        return this;
    }

    groupByVersionAs(retName: string): this {
        this.query.groupBy(UserAccount.__teaqlFields.VERSION_PROPERTY.member, retName);
        return this;
    }

    // --- Facets ---
    facetByIamPlatformAs(
        facetName: string,
        request: { readonly entityName: "IamPlatform"; toQuery(): SelectQuery },
        includeAllFacets = true,
    ): this {
        this.query.facetBy(facetName, UserAccount.__teaqlFields.IAM_PLATFORM_PROPERTY.member, request, includeAllFacets,
            { kind: "facet", method: "facetByIamPlatformAs", relation: UserAccount.__teaqlFields.IAM_PLATFORM_PROPERTY.member, alias: facetName });
        return this;
    }

    facetByAccountStateAs(
        facetName: string,
        request: { readonly entityName: "AccountState"; toQuery(): SelectQuery },
        includeAllFacets = true,
    ): this {
        this.query.facetBy(facetName, UserAccount.__teaqlFields.ACCOUNT_STATE_PROPERTY.member, request, includeAllFacets,
            { kind: "facet", method: "facetByAccountStateAs", relation: UserAccount.__teaqlFields.ACCOUNT_STATE_PROPERTY.member, alias: facetName });
        return this;
    }


    private async executeForListInternal(context: UserContext): Promise<SmartList<UserAccount>> {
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
            row instanceof UserAccount
                ? row
                : UserAccount.fromRecord(row as Record<string, unknown>, new EntityRoot()));
        const result = new SmartList<UserAccount>(data);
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
    ): Promise<SmartList<UserAccount>> {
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
        const data = new SmartList<UserAccount>(aggregateOnly ? [] : rows.map((row: unknown) =>
            row instanceof UserAccount
                ? row
                : UserAccount.fromRecord(row as Record<string, unknown>, new EntityRoot())));
        if (aggregateOnly && rows[0]) Object.assign(data.aggregations, rows[0]);
        data.totalCount = totalCount;
        if (this._pageCountAlias !== undefined) data.aggregations[this._pageCountAlias] = totalCount;
        if (this.query.facets.length > 0) {
            data.facets = await executeRelationFacets(
                service, (query: any) => context.prepareQuery(query), preparedQuery, preparedQuery.facets);
        }
        return data;
    }

    private executeForStreamInternal(context: UserContext, chunkSize: number): AsyncIterable<UserAccount> {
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
                    yield entity instanceof UserAccount
                        ? entity
                        : UserAccount.fromRecord(entity as Record<string, unknown>, new EntityRoot());
                }
            }
        })();
    }

    private ensureIntent(): void {
        // Runtime owns validation, Unicode whitespace rules and typed diagnostics.
        new QueryIntent(this._comment, this._purpose);
    }

}

export class ExecutableUserAccountRequest {
    constructor(
        private readonly execute: (context: UserContext) => Promise<SmartList<UserAccount>>,
        private readonly executeRows: (context: UserContext) => Promise<SmartList<Record<string, unknown>>>,
        private readonly stream: (context: UserContext, chunkSize: number) => AsyncIterable<UserAccount>,
        private readonly limitOne: () => void,
        private readonly addComment: (comment: string) => void,
        private readonly ensureIntent: () => void,
    ) {}

    comment(c: string): this {
        this.addComment(c);
        return this;
    }

    async newEntity(context: UserContext): Promise<UserAccount> {
        this.ensureIntent();
        if (!(context instanceof UserContext)) throw new TypeError("UserContext is required for creation");
        return UserAccount.teaqlCreate(context);
    }

    executeForList(context: UserContext): Promise<SmartList<UserAccount>> {
        this.ensureIntent();
        return this.execute(context);
    }

    executeForRows(context: UserContext): Promise<SmartList<Record<string, unknown>>> {
        this.ensureIntent();
        return this.executeRows(context);
    }

    executeForStream(context: UserContext, chunkSize = 1000): AsyncIterable<UserAccount> {
        this.ensureIntent();
        return this.stream(context, chunkSize);
    }

    async executeForOne(context: UserContext): Promise<UserAccount | undefined> {
        this.limitOne();
        return (await this.executeForList(context))[0];
    }
}