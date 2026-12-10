import { EntityRoot, SelectQuery, SmartList, TeaQLDataService, UserContext, executeRelationFacets } from '../../teaql-ts';
import { AccessChangeRecord } from '../models/AccessChangeRecord';
import { mergeGeneratedScalarSearch, DynamicSearchWarning, QueryIntent } from 'teaql-ts';
import type { Decimal, Long, LocalTime } from 'teaql-ts';
import { GENERATED_SEARCH_MODELS } from '../../generated-search-models';



export class AccessChangeRecordRequest {
    private query: SelectQuery;
    private filters: any[] = [];
    private _purpose: string | undefined;
    private _comment: string | undefined;
    private _pageCountAlias: string | undefined;
    private _pageCountMethod: "count" | "countAs" | undefined;
    private _dynamicSearchWarnings: DynamicSearchWarning[] = [];

    constructor(minimal = false) {
        this.query = new SelectQuery("AccessChangeRecord");
        this.filters.push({ version: { "$gte": 1 } });
        if (minimal) {
            this.selectId();
            this.selectVersion();
        }
        else this.selectSelfFields();
    }

    get entityName(): "AccessChangeRecord" {
        return "AccessChangeRecord";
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

    purpose(p: string): ExecutableAccessChangeRecordRequest {
        this.query.purpose(p);
        this._purpose = p;
        return new ExecutableAccessChangeRecordRequest(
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
        this.query.select([AccessChangeRecord.__teaqlFields.ID_PROPERTY.member, AccessChangeRecord.__teaqlFields.TENANT_TEAM_PROPERTY.member, AccessChangeRecord.__teaqlFields.SUBJECT_USER_PROPERTY.member, AccessChangeRecord.__teaqlFields.ACTION_CODE_PROPERTY.member, AccessChangeRecord.__teaqlFields.RESOURCE_KIND_PROPERTY.member, AccessChangeRecord.__teaqlFields.RESOURCE_REFERENCE_PROPERTY.member, AccessChangeRecord.__teaqlFields.PREVIOUS_SUMMARY_PROPERTY.member, AccessChangeRecord.__teaqlFields.NEXT_SUMMARY_PROPERTY.member, AccessChangeRecord.__teaqlFields.REASON_TEXT_PROPERTY.member, AccessChangeRecord.__teaqlFields.REQUEST_REFERENCE_PROPERTY.member, AccessChangeRecord.__teaqlFields.CREATE_TIME_PROPERTY.member, AccessChangeRecord.__teaqlFields.UPDATE_TIME_PROPERTY.member, AccessChangeRecord.__teaqlFields.ACTION_OPERATOR_PROPERTY.member, AccessChangeRecord.__teaqlFields.VERSION_PROPERTY.member]);
        return this;
    }

    selectId(): this {
        this.query.select([AccessChangeRecord.__teaqlFields.ID_PROPERTY.member]);
        return this;
    }



    selectActionCode(): this {
        this.query.select([AccessChangeRecord.__teaqlFields.ACTION_CODE_PROPERTY.member]);
        return this;
    }

    selectResourceKind(): this {
        this.query.select([AccessChangeRecord.__teaqlFields.RESOURCE_KIND_PROPERTY.member]);
        return this;
    }

    selectResourceReference(): this {
        this.query.select([AccessChangeRecord.__teaqlFields.RESOURCE_REFERENCE_PROPERTY.member]);
        return this;
    }

    selectPreviousSummary(): this {
        this.query.select([AccessChangeRecord.__teaqlFields.PREVIOUS_SUMMARY_PROPERTY.member]);
        return this;
    }

    selectNextSummary(): this {
        this.query.select([AccessChangeRecord.__teaqlFields.NEXT_SUMMARY_PROPERTY.member]);
        return this;
    }

    selectReasonText(): this {
        this.query.select([AccessChangeRecord.__teaqlFields.REASON_TEXT_PROPERTY.member]);
        return this;
    }

    selectRequestReference(): this {
        this.query.select([AccessChangeRecord.__teaqlFields.REQUEST_REFERENCE_PROPERTY.member]);
        return this;
    }

    selectCreateTime(): this {
        this.query.select([AccessChangeRecord.__teaqlFields.CREATE_TIME_PROPERTY.member]);
        return this;
    }

    selectUpdateTime(): this {
        this.query.select([AccessChangeRecord.__teaqlFields.UPDATE_TIME_PROPERTY.member]);
        return this;
    }


    selectVersion(): this {
        this.query.select([AccessChangeRecord.__teaqlFields.VERSION_PROPERTY.member]);
        return this;
    }


    selectTenantTeamWith(request: { readonly entityName: "TenantTeam"; toQuery(): SelectQuery }): this {
        this.query.select([AccessChangeRecord.__teaqlFields.TENANT_TEAM_PROPERTY.member]);
        this.query.relationQuery(
            AccessChangeRecord.__teaqlFields.TENANT_TEAM_PROPERTY.member, request.toQuery(), AccessChangeRecord.__teaqlFields.TENANT_TEAM_PROPERTY.member, "id", false,
            { kind: "relation-select", method: "selectTenantTeamWith", relation: AccessChangeRecord.__teaqlFields.TENANT_TEAM_PROPERTY.member });
        return this;
    }
    selectSubjectUserWith(request: { readonly entityName: "UserAccount"; toQuery(): SelectQuery }): this {
        this.query.select([AccessChangeRecord.__teaqlFields.SUBJECT_USER_PROPERTY.member]);
        this.query.relationQuery(
            AccessChangeRecord.__teaqlFields.SUBJECT_USER_PROPERTY.member, request.toQuery(), AccessChangeRecord.__teaqlFields.SUBJECT_USER_PROPERTY.member, "id", false,
            { kind: "relation-select", method: "selectSubjectUserWith", relation: AccessChangeRecord.__teaqlFields.SUBJECT_USER_PROPERTY.member });
        return this;
    }
    selectActionOperatorWith(request: { readonly entityName: "UserAccount"; toQuery(): SelectQuery }): this {
        this.query.select([AccessChangeRecord.__teaqlFields.ACTION_OPERATOR_PROPERTY.member]);
        this.query.relationQuery(
            AccessChangeRecord.__teaqlFields.ACTION_OPERATOR_PROPERTY.member, request.toQuery(), AccessChangeRecord.__teaqlFields.ACTION_OPERATOR_PROPERTY.member, "id", false,
            { kind: "relation-select", method: "selectActionOperatorWith", relation: AccessChangeRecord.__teaqlFields.ACTION_OPERATOR_PROPERTY.member });
        return this;
    }

    withTenantTeamMatching(request: { readonly entityName: "TenantTeam"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [AccessChangeRecord.__teaqlFields.TENANT_TEAM_PROPERTY.member]: {
                "$inSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }

    withoutTenantTeamMatching(request: { readonly entityName: "TenantTeam"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [AccessChangeRecord.__teaqlFields.TENANT_TEAM_PROPERTY.member]: {
                "$notInSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }
    withSubjectUserMatching(request: { readonly entityName: "UserAccount"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [AccessChangeRecord.__teaqlFields.SUBJECT_USER_PROPERTY.member]: {
                "$inSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }

    withoutSubjectUserMatching(request: { readonly entityName: "UserAccount"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [AccessChangeRecord.__teaqlFields.SUBJECT_USER_PROPERTY.member]: {
                "$notInSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }
    withActionOperatorMatching(request: { readonly entityName: "UserAccount"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [AccessChangeRecord.__teaqlFields.ACTION_OPERATOR_PROPERTY.member]: {
                "$inSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }

    withoutActionOperatorMatching(request: { readonly entityName: "UserAccount"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [AccessChangeRecord.__teaqlFields.ACTION_OPERATOR_PROPERTY.member]: {
                "$notInSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }




        withIdIs(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.ID_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withIdIsNot(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.ID_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withIdIn(...vals: string[]): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.ID_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withIdNotIn(...vals: string[]): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.ID_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withIdGreaterThan(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.ID_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withIdGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.ID_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withIdLessThan(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.ID_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withIdLessThanOrEqualTo(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.ID_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withIdBetween(lower: string, upper: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.ID_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withIdIsKnown(): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.ID_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withIdIsUnknown(): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.ID_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        filterByTenantTeam(val: any): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.TENANT_TEAM_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        filterByTenantTeamIn(...vals: any[]): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.TENANT_TEAM_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withTenantTeamIsKnown(): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.TENANT_TEAM_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withTenantTeamIsUnknown(): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.TENANT_TEAM_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        filterBySubjectUser(val: any): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.SUBJECT_USER_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        filterBySubjectUserIn(...vals: any[]): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.SUBJECT_USER_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withSubjectUserIsKnown(): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.SUBJECT_USER_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withSubjectUserIsUnknown(): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.SUBJECT_USER_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withActionCodeContaining(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.ACTION_CODE_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withActionCodeIs(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.ACTION_CODE_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withActionCodeIsNot(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.ACTION_CODE_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withActionCodeIn(...vals: string[]): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.ACTION_CODE_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withActionCodeNotIn(...vals: string[]): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.ACTION_CODE_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withActionCodeGreaterThan(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.ACTION_CODE_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withActionCodeGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.ACTION_CODE_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withActionCodeLessThan(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.ACTION_CODE_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withActionCodeLessThanOrEqualTo(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.ACTION_CODE_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withActionCodeBetween(lower: string, upper: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.ACTION_CODE_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withActionCodeIsKnown(): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.ACTION_CODE_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withActionCodeIsUnknown(): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.ACTION_CODE_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withActionCodeNotContaining(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.ACTION_CODE_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withActionCodeStartingWith(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.ACTION_CODE_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withActionCodeNotStartingWith(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.ACTION_CODE_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withActionCodeEndingWith(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.ACTION_CODE_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withActionCodeNotEndingWith(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.ACTION_CODE_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withActionCodeSoundingLike(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.ACTION_CODE_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withResourceKindContaining(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.RESOURCE_KIND_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withResourceKindIs(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.RESOURCE_KIND_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withResourceKindIsNot(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.RESOURCE_KIND_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withResourceKindIn(...vals: string[]): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.RESOURCE_KIND_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withResourceKindNotIn(...vals: string[]): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.RESOURCE_KIND_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withResourceKindGreaterThan(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.RESOURCE_KIND_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withResourceKindGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.RESOURCE_KIND_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withResourceKindLessThan(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.RESOURCE_KIND_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withResourceKindLessThanOrEqualTo(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.RESOURCE_KIND_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withResourceKindBetween(lower: string, upper: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.RESOURCE_KIND_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withResourceKindIsKnown(): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.RESOURCE_KIND_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withResourceKindIsUnknown(): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.RESOURCE_KIND_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withResourceKindNotContaining(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.RESOURCE_KIND_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withResourceKindStartingWith(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.RESOURCE_KIND_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withResourceKindNotStartingWith(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.RESOURCE_KIND_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withResourceKindEndingWith(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.RESOURCE_KIND_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withResourceKindNotEndingWith(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.RESOURCE_KIND_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withResourceKindSoundingLike(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.RESOURCE_KIND_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withResourceReferenceContaining(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.RESOURCE_REFERENCE_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withResourceReferenceIs(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.RESOURCE_REFERENCE_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withResourceReferenceIsNot(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.RESOURCE_REFERENCE_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withResourceReferenceIn(...vals: string[]): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.RESOURCE_REFERENCE_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withResourceReferenceNotIn(...vals: string[]): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.RESOURCE_REFERENCE_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withResourceReferenceGreaterThan(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.RESOURCE_REFERENCE_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withResourceReferenceGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.RESOURCE_REFERENCE_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withResourceReferenceLessThan(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.RESOURCE_REFERENCE_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withResourceReferenceLessThanOrEqualTo(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.RESOURCE_REFERENCE_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withResourceReferenceBetween(lower: string, upper: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.RESOURCE_REFERENCE_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withResourceReferenceIsKnown(): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.RESOURCE_REFERENCE_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withResourceReferenceIsUnknown(): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.RESOURCE_REFERENCE_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withResourceReferenceNotContaining(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.RESOURCE_REFERENCE_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withResourceReferenceStartingWith(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.RESOURCE_REFERENCE_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withResourceReferenceNotStartingWith(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.RESOURCE_REFERENCE_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withResourceReferenceEndingWith(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.RESOURCE_REFERENCE_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withResourceReferenceNotEndingWith(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.RESOURCE_REFERENCE_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withResourceReferenceSoundingLike(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.RESOURCE_REFERENCE_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withPreviousSummaryContaining(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.PREVIOUS_SUMMARY_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withPreviousSummaryIs(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.PREVIOUS_SUMMARY_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withPreviousSummaryIsNot(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.PREVIOUS_SUMMARY_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withPreviousSummaryIn(...vals: string[]): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.PREVIOUS_SUMMARY_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withPreviousSummaryNotIn(...vals: string[]): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.PREVIOUS_SUMMARY_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withPreviousSummaryGreaterThan(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.PREVIOUS_SUMMARY_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withPreviousSummaryGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.PREVIOUS_SUMMARY_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withPreviousSummaryLessThan(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.PREVIOUS_SUMMARY_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withPreviousSummaryLessThanOrEqualTo(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.PREVIOUS_SUMMARY_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withPreviousSummaryBetween(lower: string, upper: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.PREVIOUS_SUMMARY_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withPreviousSummaryIsKnown(): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.PREVIOUS_SUMMARY_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withPreviousSummaryIsUnknown(): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.PREVIOUS_SUMMARY_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withPreviousSummaryNotContaining(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.PREVIOUS_SUMMARY_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withPreviousSummaryStartingWith(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.PREVIOUS_SUMMARY_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withPreviousSummaryNotStartingWith(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.PREVIOUS_SUMMARY_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withPreviousSummaryEndingWith(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.PREVIOUS_SUMMARY_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withPreviousSummaryNotEndingWith(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.PREVIOUS_SUMMARY_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withPreviousSummarySoundingLike(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.PREVIOUS_SUMMARY_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withNextSummaryContaining(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.NEXT_SUMMARY_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withNextSummaryIs(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.NEXT_SUMMARY_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withNextSummaryIsNot(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.NEXT_SUMMARY_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withNextSummaryIn(...vals: string[]): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.NEXT_SUMMARY_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withNextSummaryNotIn(...vals: string[]): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.NEXT_SUMMARY_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withNextSummaryGreaterThan(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.NEXT_SUMMARY_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withNextSummaryGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.NEXT_SUMMARY_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withNextSummaryLessThan(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.NEXT_SUMMARY_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withNextSummaryLessThanOrEqualTo(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.NEXT_SUMMARY_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withNextSummaryBetween(lower: string, upper: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.NEXT_SUMMARY_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withNextSummaryIsKnown(): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.NEXT_SUMMARY_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withNextSummaryIsUnknown(): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.NEXT_SUMMARY_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withNextSummaryNotContaining(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.NEXT_SUMMARY_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withNextSummaryStartingWith(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.NEXT_SUMMARY_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withNextSummaryNotStartingWith(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.NEXT_SUMMARY_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withNextSummaryEndingWith(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.NEXT_SUMMARY_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withNextSummaryNotEndingWith(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.NEXT_SUMMARY_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withNextSummarySoundingLike(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.NEXT_SUMMARY_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withReasonTextContaining(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.REASON_TEXT_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withReasonTextIs(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.REASON_TEXT_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withReasonTextIsNot(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.REASON_TEXT_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withReasonTextIn(...vals: string[]): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.REASON_TEXT_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withReasonTextNotIn(...vals: string[]): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.REASON_TEXT_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withReasonTextGreaterThan(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.REASON_TEXT_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withReasonTextGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.REASON_TEXT_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withReasonTextLessThan(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.REASON_TEXT_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withReasonTextLessThanOrEqualTo(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.REASON_TEXT_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withReasonTextBetween(lower: string, upper: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.REASON_TEXT_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withReasonTextIsKnown(): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.REASON_TEXT_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withReasonTextIsUnknown(): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.REASON_TEXT_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withReasonTextNotContaining(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.REASON_TEXT_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withReasonTextStartingWith(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.REASON_TEXT_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withReasonTextNotStartingWith(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.REASON_TEXT_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withReasonTextEndingWith(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.REASON_TEXT_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withReasonTextNotEndingWith(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.REASON_TEXT_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withReasonTextSoundingLike(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.REASON_TEXT_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withRequestReferenceContaining(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.REQUEST_REFERENCE_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withRequestReferenceIs(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.REQUEST_REFERENCE_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withRequestReferenceIsNot(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.REQUEST_REFERENCE_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withRequestReferenceIn(...vals: string[]): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.REQUEST_REFERENCE_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withRequestReferenceNotIn(...vals: string[]): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.REQUEST_REFERENCE_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withRequestReferenceGreaterThan(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.REQUEST_REFERENCE_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withRequestReferenceGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.REQUEST_REFERENCE_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withRequestReferenceLessThan(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.REQUEST_REFERENCE_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withRequestReferenceLessThanOrEqualTo(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.REQUEST_REFERENCE_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withRequestReferenceBetween(lower: string, upper: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.REQUEST_REFERENCE_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withRequestReferenceIsKnown(): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.REQUEST_REFERENCE_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withRequestReferenceIsUnknown(): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.REQUEST_REFERENCE_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withRequestReferenceNotContaining(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.REQUEST_REFERENCE_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withRequestReferenceStartingWith(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.REQUEST_REFERENCE_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withRequestReferenceNotStartingWith(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.REQUEST_REFERENCE_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withRequestReferenceEndingWith(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.REQUEST_REFERENCE_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withRequestReferenceNotEndingWith(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.REQUEST_REFERENCE_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withRequestReferenceSoundingLike(val: string): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.REQUEST_REFERENCE_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withCreateTimeIs(val: unknown): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withCreateTimeIsNot(val: unknown): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withCreateTimeIn(...vals: unknown[]): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withCreateTimeNotIn(...vals: unknown[]): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withCreateTimeGreaterThan(val: unknown): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withCreateTimeGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withCreateTimeLessThan(val: unknown): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withCreateTimeLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withCreateTimeBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withCreateTimeIsKnown(): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withCreateTimeIsUnknown(): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withUpdateTimeIs(val: unknown): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withUpdateTimeIsNot(val: unknown): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withUpdateTimeIn(...vals: unknown[]): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withUpdateTimeNotIn(...vals: unknown[]): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withUpdateTimeGreaterThan(val: unknown): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withUpdateTimeGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withUpdateTimeLessThan(val: unknown): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withUpdateTimeLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withUpdateTimeBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withUpdateTimeIsKnown(): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withUpdateTimeIsUnknown(): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        filterByActionOperator(val: any): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.ACTION_OPERATOR_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        filterByActionOperatorIn(...vals: any[]): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.ACTION_OPERATOR_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withActionOperatorIsKnown(): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.ACTION_OPERATOR_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withActionOperatorIsUnknown(): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.ACTION_OPERATOR_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withVersionIs(val: unknown): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.VERSION_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withVersionIsNot(val: unknown): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.VERSION_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withVersionIn(...vals: unknown[]): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.VERSION_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withVersionNotIn(...vals: unknown[]): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.VERSION_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withVersionGreaterThan(val: unknown): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.VERSION_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withVersionGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.VERSION_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withVersionLessThan(val: unknown): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.VERSION_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withVersionLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.VERSION_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withVersionBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.VERSION_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withVersionIsKnown(): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.VERSION_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withVersionIsUnknown(): this {
            this.filters.push({ [AccessChangeRecord.__teaqlFields.VERSION_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

    orderByIdAscending(): this {
        this.query.orderBy(AccessChangeRecord.__teaqlFields.ID_PROPERTY.member, "asc");
        return this;
    }

    orderByIdDescending(): this {
        this.query.orderBy(AccessChangeRecord.__teaqlFields.ID_PROPERTY.member, "desc");
        return this;
    }



    orderByActionCodeAscending(): this {
        this.query.orderBy(AccessChangeRecord.__teaqlFields.ACTION_CODE_PROPERTY.member, "asc");
        return this;
    }

    orderByActionCodeDescending(): this {
        this.query.orderBy(AccessChangeRecord.__teaqlFields.ACTION_CODE_PROPERTY.member, "desc");
        return this;
    }

    orderByResourceKindAscending(): this {
        this.query.orderBy(AccessChangeRecord.__teaqlFields.RESOURCE_KIND_PROPERTY.member, "asc");
        return this;
    }

    orderByResourceKindDescending(): this {
        this.query.orderBy(AccessChangeRecord.__teaqlFields.RESOURCE_KIND_PROPERTY.member, "desc");
        return this;
    }

    orderByResourceReferenceAscending(): this {
        this.query.orderBy(AccessChangeRecord.__teaqlFields.RESOURCE_REFERENCE_PROPERTY.member, "asc");
        return this;
    }

    orderByResourceReferenceDescending(): this {
        this.query.orderBy(AccessChangeRecord.__teaqlFields.RESOURCE_REFERENCE_PROPERTY.member, "desc");
        return this;
    }

    orderByPreviousSummaryAscending(): this {
        this.query.orderBy(AccessChangeRecord.__teaqlFields.PREVIOUS_SUMMARY_PROPERTY.member, "asc");
        return this;
    }

    orderByPreviousSummaryDescending(): this {
        this.query.orderBy(AccessChangeRecord.__teaqlFields.PREVIOUS_SUMMARY_PROPERTY.member, "desc");
        return this;
    }

    orderByNextSummaryAscending(): this {
        this.query.orderBy(AccessChangeRecord.__teaqlFields.NEXT_SUMMARY_PROPERTY.member, "asc");
        return this;
    }

    orderByNextSummaryDescending(): this {
        this.query.orderBy(AccessChangeRecord.__teaqlFields.NEXT_SUMMARY_PROPERTY.member, "desc");
        return this;
    }

    orderByReasonTextAscending(): this {
        this.query.orderBy(AccessChangeRecord.__teaqlFields.REASON_TEXT_PROPERTY.member, "asc");
        return this;
    }

    orderByReasonTextDescending(): this {
        this.query.orderBy(AccessChangeRecord.__teaqlFields.REASON_TEXT_PROPERTY.member, "desc");
        return this;
    }

    orderByRequestReferenceAscending(): this {
        this.query.orderBy(AccessChangeRecord.__teaqlFields.REQUEST_REFERENCE_PROPERTY.member, "asc");
        return this;
    }

    orderByRequestReferenceDescending(): this {
        this.query.orderBy(AccessChangeRecord.__teaqlFields.REQUEST_REFERENCE_PROPERTY.member, "desc");
        return this;
    }

    orderByCreateTimeAscending(): this {
        this.query.orderBy(AccessChangeRecord.__teaqlFields.CREATE_TIME_PROPERTY.member, "asc");
        return this;
    }

    orderByCreateTimeDescending(): this {
        this.query.orderBy(AccessChangeRecord.__teaqlFields.CREATE_TIME_PROPERTY.member, "desc");
        return this;
    }

    orderByUpdateTimeAscending(): this {
        this.query.orderBy(AccessChangeRecord.__teaqlFields.UPDATE_TIME_PROPERTY.member, "asc");
        return this;
    }

    orderByUpdateTimeDescending(): this {
        this.query.orderBy(AccessChangeRecord.__teaqlFields.UPDATE_TIME_PROPERTY.member, "desc");
        return this;
    }


    orderByVersionAscending(): this {
        this.query.orderBy(AccessChangeRecord.__teaqlFields.VERSION_PROPERTY.member, "asc");
        return this;
    }

    orderByVersionDescending(): this {
        this.query.orderBy(AccessChangeRecord.__teaqlFields.VERSION_PROPERTY.member, "desc");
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
        this.query.groupBy(AccessChangeRecord.__teaqlFields.ID_PROPERTY.member);
        return this;
    }

    groupByIdAs(retName: string): this {
        this.query.groupBy(AccessChangeRecord.__teaqlFields.ID_PROPERTY.member, retName);
        return this;
    }
    groupByTenantTeam(): this {
        this.query.groupBy(AccessChangeRecord.__teaqlFields.TENANT_TEAM_PROPERTY.member);
        return this;
    }

    groupByTenantTeamAs(retName: string): this {
        this.query.groupBy(AccessChangeRecord.__teaqlFields.TENANT_TEAM_PROPERTY.member, retName);
        return this;
    }
    groupBySubjectUser(): this {
        this.query.groupBy(AccessChangeRecord.__teaqlFields.SUBJECT_USER_PROPERTY.member);
        return this;
    }

    groupBySubjectUserAs(retName: string): this {
        this.query.groupBy(AccessChangeRecord.__teaqlFields.SUBJECT_USER_PROPERTY.member, retName);
        return this;
    }
    groupByActionCode(): this {
        this.query.groupBy(AccessChangeRecord.__teaqlFields.ACTION_CODE_PROPERTY.member);
        return this;
    }

    groupByActionCodeAs(retName: string): this {
        this.query.groupBy(AccessChangeRecord.__teaqlFields.ACTION_CODE_PROPERTY.member, retName);
        return this;
    }
    groupByResourceKind(): this {
        this.query.groupBy(AccessChangeRecord.__teaqlFields.RESOURCE_KIND_PROPERTY.member);
        return this;
    }

    groupByResourceKindAs(retName: string): this {
        this.query.groupBy(AccessChangeRecord.__teaqlFields.RESOURCE_KIND_PROPERTY.member, retName);
        return this;
    }
    groupByResourceReference(): this {
        this.query.groupBy(AccessChangeRecord.__teaqlFields.RESOURCE_REFERENCE_PROPERTY.member);
        return this;
    }

    groupByResourceReferenceAs(retName: string): this {
        this.query.groupBy(AccessChangeRecord.__teaqlFields.RESOURCE_REFERENCE_PROPERTY.member, retName);
        return this;
    }
    groupByPreviousSummary(): this {
        this.query.groupBy(AccessChangeRecord.__teaqlFields.PREVIOUS_SUMMARY_PROPERTY.member);
        return this;
    }

    groupByPreviousSummaryAs(retName: string): this {
        this.query.groupBy(AccessChangeRecord.__teaqlFields.PREVIOUS_SUMMARY_PROPERTY.member, retName);
        return this;
    }
    groupByNextSummary(): this {
        this.query.groupBy(AccessChangeRecord.__teaqlFields.NEXT_SUMMARY_PROPERTY.member);
        return this;
    }

    groupByNextSummaryAs(retName: string): this {
        this.query.groupBy(AccessChangeRecord.__teaqlFields.NEXT_SUMMARY_PROPERTY.member, retName);
        return this;
    }
    groupByReasonText(): this {
        this.query.groupBy(AccessChangeRecord.__teaqlFields.REASON_TEXT_PROPERTY.member);
        return this;
    }

    groupByReasonTextAs(retName: string): this {
        this.query.groupBy(AccessChangeRecord.__teaqlFields.REASON_TEXT_PROPERTY.member, retName);
        return this;
    }
    groupByRequestReference(): this {
        this.query.groupBy(AccessChangeRecord.__teaqlFields.REQUEST_REFERENCE_PROPERTY.member);
        return this;
    }

    groupByRequestReferenceAs(retName: string): this {
        this.query.groupBy(AccessChangeRecord.__teaqlFields.REQUEST_REFERENCE_PROPERTY.member, retName);
        return this;
    }
    groupByCreateTime(): this {
        this.query.groupBy(AccessChangeRecord.__teaqlFields.CREATE_TIME_PROPERTY.member);
        return this;
    }

    groupByCreateTimeAs(retName: string): this {
        this.query.groupBy(AccessChangeRecord.__teaqlFields.CREATE_TIME_PROPERTY.member, retName);
        return this;
    }
    groupByUpdateTime(): this {
        this.query.groupBy(AccessChangeRecord.__teaqlFields.UPDATE_TIME_PROPERTY.member);
        return this;
    }

    groupByUpdateTimeAs(retName: string): this {
        this.query.groupBy(AccessChangeRecord.__teaqlFields.UPDATE_TIME_PROPERTY.member, retName);
        return this;
    }
    groupByActionOperator(): this {
        this.query.groupBy(AccessChangeRecord.__teaqlFields.ACTION_OPERATOR_PROPERTY.member);
        return this;
    }

    groupByActionOperatorAs(retName: string): this {
        this.query.groupBy(AccessChangeRecord.__teaqlFields.ACTION_OPERATOR_PROPERTY.member, retName);
        return this;
    }
    groupByVersion(): this {
        this.query.groupBy(AccessChangeRecord.__teaqlFields.VERSION_PROPERTY.member);
        return this;
    }

    groupByVersionAs(retName: string): this {
        this.query.groupBy(AccessChangeRecord.__teaqlFields.VERSION_PROPERTY.member, retName);
        return this;
    }

    // --- Facets ---
    facetByTenantTeamAs(
        facetName: string,
        request: { readonly entityName: "TenantTeam"; toQuery(): SelectQuery },
        includeAllFacets = true,
    ): this {
        this.query.facetBy(facetName, AccessChangeRecord.__teaqlFields.TENANT_TEAM_PROPERTY.member, request, includeAllFacets,
            { kind: "facet", method: "facetByTenantTeamAs", relation: AccessChangeRecord.__teaqlFields.TENANT_TEAM_PROPERTY.member, alias: facetName });
        return this;
    }

    facetBySubjectUserAs(
        facetName: string,
        request: { readonly entityName: "UserAccount"; toQuery(): SelectQuery },
        includeAllFacets = true,
    ): this {
        this.query.facetBy(facetName, AccessChangeRecord.__teaqlFields.SUBJECT_USER_PROPERTY.member, request, includeAllFacets,
            { kind: "facet", method: "facetBySubjectUserAs", relation: AccessChangeRecord.__teaqlFields.SUBJECT_USER_PROPERTY.member, alias: facetName });
        return this;
    }

    facetByActionOperatorAs(
        facetName: string,
        request: { readonly entityName: "UserAccount"; toQuery(): SelectQuery },
        includeAllFacets = true,
    ): this {
        this.query.facetBy(facetName, AccessChangeRecord.__teaqlFields.ACTION_OPERATOR_PROPERTY.member, request, includeAllFacets,
            { kind: "facet", method: "facetByActionOperatorAs", relation: AccessChangeRecord.__teaqlFields.ACTION_OPERATOR_PROPERTY.member, alias: facetName });
        return this;
    }


    private async executeForListInternal(context: UserContext): Promise<SmartList<AccessChangeRecord>> {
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
            row instanceof AccessChangeRecord
                ? row
                : AccessChangeRecord.fromRecord(row as Record<string, unknown>, new EntityRoot()));
        const result = new SmartList<AccessChangeRecord>(data);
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
    ): Promise<SmartList<AccessChangeRecord>> {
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
        const data = new SmartList<AccessChangeRecord>(aggregateOnly ? [] : rows.map((row: unknown) =>
            row instanceof AccessChangeRecord
                ? row
                : AccessChangeRecord.fromRecord(row as Record<string, unknown>, new EntityRoot())));
        if (aggregateOnly && rows[0]) Object.assign(data.aggregations, rows[0]);
        data.totalCount = totalCount;
        if (this._pageCountAlias !== undefined) data.aggregations[this._pageCountAlias] = totalCount;
        if (this.query.facets.length > 0) {
            data.facets = await executeRelationFacets(
                service, (query: any) => context.prepareQuery(query), preparedQuery, preparedQuery.facets);
        }
        return data;
    }

    private executeForStreamInternal(context: UserContext, chunkSize: number): AsyncIterable<AccessChangeRecord> {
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
                    yield entity instanceof AccessChangeRecord
                        ? entity
                        : AccessChangeRecord.fromRecord(entity as Record<string, unknown>, new EntityRoot());
                }
            }
        })();
    }

    private ensureIntent(): void {
        // Runtime owns validation, Unicode whitespace rules and typed diagnostics.
        new QueryIntent(this._comment, this._purpose);
    }

}

export class ExecutableAccessChangeRecordRequest {
    constructor(
        private readonly execute: (context: UserContext) => Promise<SmartList<AccessChangeRecord>>,
        private readonly executeRows: (context: UserContext) => Promise<SmartList<Record<string, unknown>>>,
        private readonly stream: (context: UserContext, chunkSize: number) => AsyncIterable<AccessChangeRecord>,
        private readonly limitOne: () => void,
        private readonly addComment: (comment: string) => void,
        private readonly ensureIntent: () => void,
    ) {}

    comment(c: string): this {
        this.addComment(c);
        return this;
    }

    async newEntity(context: UserContext): Promise<AccessChangeRecord> {
        this.ensureIntent();
        if (!(context instanceof UserContext)) throw new TypeError("UserContext is required for creation");
        return AccessChangeRecord.teaqlCreate(context);
    }

    executeForList(context: UserContext): Promise<SmartList<AccessChangeRecord>> {
        this.ensureIntent();
        return this.execute(context);
    }

    executeForRows(context: UserContext): Promise<SmartList<Record<string, unknown>>> {
        this.ensureIntent();
        return this.executeRows(context);
    }

    executeForStream(context: UserContext, chunkSize = 1000): AsyncIterable<AccessChangeRecord> {
        this.ensureIntent();
        return this.stream(context, chunkSize);
    }

    async executeForOne(context: UserContext): Promise<AccessChangeRecord | undefined> {
        this.limitOne();
        return (await this.executeForList(context))[0];
    }
}