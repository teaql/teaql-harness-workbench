import { EntityRoot, SelectQuery, SmartList, TeaQLDataService, UserContext, executeRelationFacets } from '../../teaql-ts';
import { UsageOperation } from '../models/UsageOperation';
import { mergeGeneratedScalarSearch, DynamicSearchWarning, QueryIntent } from 'teaql-ts';
import type { Decimal, Long, LocalTime } from 'teaql-ts';
import { GENERATED_SEARCH_MODELS } from '../../generated-search-models';



export class UsageOperationRequest {
    private query: SelectQuery;
    private filters: any[] = [];
    private _purpose: string | undefined;
    private _comment: string | undefined;
    private _pageCountAlias: string | undefined;
    private _pageCountMethod: "count" | "countAs" | undefined;
    private _dynamicSearchWarnings: DynamicSearchWarning[] = [];

    constructor(minimal = false) {
        this.query = new SelectQuery("UsageOperation");
        this.filters.push({ version: { "$gte": 1 } });
        if (minimal) {
            this.selectId();
            this.selectVersion();
        }
        else this.selectSelfFields();
    }

    get entityName(): "UsageOperation" {
        return "UsageOperation";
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

    purpose(p: string): ExecutableUsageOperationRequest {
        this.query.purpose(p);
        this._purpose = p;
        return new ExecutableUsageOperationRequest(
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
        this.query.select([UsageOperation.__teaqlFields.ID_PROPERTY.member, UsageOperation.__teaqlFields.USAGE_WINDOW_PROPERTY.member, UsageOperation.__teaqlFields.BILLING_PLATFORM_PROPERTY.member, UsageOperation.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member, UsageOperation.__teaqlFields.OPERATION_KEY_PROPERTY.member, UsageOperation.__teaqlFields.REQUEST_FINGERPRINT_PROPERTY.member, UsageOperation.__teaqlFields.OPERATION_KIND_PROPERTY.member, UsageOperation.__teaqlFields.OPERATION_STATUS_PROPERTY.member, UsageOperation.__teaqlFields.POLICY_REVISION_PROPERTY.member, UsageOperation.__teaqlFields.INPUT_WEIGHT_PROPERTY.member, UsageOperation.__teaqlFields.OUTPUT_WEIGHT_PROPERTY.member, UsageOperation.__teaqlFields.RESERVED_UNITS_PROPERTY.member, UsageOperation.__teaqlFields.CHARGED_UNITS_PROPERTY.member, UsageOperation.__teaqlFields.INPUT_UNITS_PROPERTY.member, UsageOperation.__teaqlFields.OUTPUT_UNITS_PROPERTY.member, UsageOperation.__teaqlFields.RESULT_CODE_PROPERTY.member, UsageOperation.__teaqlFields.CREATE_TIME_PROPERTY.member, UsageOperation.__teaqlFields.UPDATE_TIME_PROPERTY.member, UsageOperation.__teaqlFields.VERSION_PROPERTY.member]);
        return this;
    }

    selectId(): this {
        this.query.select([UsageOperation.__teaqlFields.ID_PROPERTY.member]);
        return this;
    }



    selectIamTeamKey(): this {
        this.query.select([UsageOperation.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]);
        return this;
    }

    selectOperationKey(): this {
        this.query.select([UsageOperation.__teaqlFields.OPERATION_KEY_PROPERTY.member]);
        return this;
    }

    selectRequestFingerprint(): this {
        this.query.select([UsageOperation.__teaqlFields.REQUEST_FINGERPRINT_PROPERTY.member]);
        return this;
    }

    selectOperationKind(): this {
        this.query.select([UsageOperation.__teaqlFields.OPERATION_KIND_PROPERTY.member]);
        return this;
    }

    selectOperationStatus(): this {
        this.query.select([UsageOperation.__teaqlFields.OPERATION_STATUS_PROPERTY.member]);
        return this;
    }

    selectPolicyRevision(): this {
        this.query.select([UsageOperation.__teaqlFields.POLICY_REVISION_PROPERTY.member]);
        return this;
    }

    selectInputWeight(): this {
        this.query.select([UsageOperation.__teaqlFields.INPUT_WEIGHT_PROPERTY.member]);
        return this;
    }

    selectOutputWeight(): this {
        this.query.select([UsageOperation.__teaqlFields.OUTPUT_WEIGHT_PROPERTY.member]);
        return this;
    }

    selectReservedUnits(): this {
        this.query.select([UsageOperation.__teaqlFields.RESERVED_UNITS_PROPERTY.member]);
        return this;
    }

    selectChargedUnits(): this {
        this.query.select([UsageOperation.__teaqlFields.CHARGED_UNITS_PROPERTY.member]);
        return this;
    }

    selectInputUnits(): this {
        this.query.select([UsageOperation.__teaqlFields.INPUT_UNITS_PROPERTY.member]);
        return this;
    }

    selectOutputUnits(): this {
        this.query.select([UsageOperation.__teaqlFields.OUTPUT_UNITS_PROPERTY.member]);
        return this;
    }

    selectResultCode(): this {
        this.query.select([UsageOperation.__teaqlFields.RESULT_CODE_PROPERTY.member]);
        return this;
    }

    selectCreateTime(): this {
        this.query.select([UsageOperation.__teaqlFields.CREATE_TIME_PROPERTY.member]);
        return this;
    }

    selectUpdateTime(): this {
        this.query.select([UsageOperation.__teaqlFields.UPDATE_TIME_PROPERTY.member]);
        return this;
    }

    selectVersion(): this {
        this.query.select([UsageOperation.__teaqlFields.VERSION_PROPERTY.member]);
        return this;
    }


    selectUsageWindowWith(request: { readonly entityName: "UsageWindow"; toQuery(): SelectQuery }): this {
        this.query.select([UsageOperation.__teaqlFields.USAGE_WINDOW_PROPERTY.member]);
        this.query.relationQuery(
            UsageOperation.__teaqlFields.USAGE_WINDOW_PROPERTY.member, request.toQuery(), UsageOperation.__teaqlFields.USAGE_WINDOW_PROPERTY.member, "id", false,
            { kind: "relation-select", method: "selectUsageWindowWith", relation: UsageOperation.__teaqlFields.USAGE_WINDOW_PROPERTY.member });
        return this;
    }
    selectBillingPlatformWith(request: { readonly entityName: "BillingPlatform"; toQuery(): SelectQuery }): this {
        this.query.select([UsageOperation.__teaqlFields.BILLING_PLATFORM_PROPERTY.member]);
        this.query.relationQuery(
            UsageOperation.__teaqlFields.BILLING_PLATFORM_PROPERTY.member, request.toQuery(), UsageOperation.__teaqlFields.BILLING_PLATFORM_PROPERTY.member, "id", false,
            { kind: "relation-select", method: "selectBillingPlatformWith", relation: UsageOperation.__teaqlFields.BILLING_PLATFORM_PROPERTY.member });
        return this;
    }

    withUsageWindowMatching(request: { readonly entityName: "UsageWindow"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [UsageOperation.__teaqlFields.USAGE_WINDOW_PROPERTY.member]: {
                "$inSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }

    withoutUsageWindowMatching(request: { readonly entityName: "UsageWindow"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [UsageOperation.__teaqlFields.USAGE_WINDOW_PROPERTY.member]: {
                "$notInSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }
    withBillingPlatformMatching(request: { readonly entityName: "BillingPlatform"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [UsageOperation.__teaqlFields.BILLING_PLATFORM_PROPERTY.member]: {
                "$inSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }

    withoutBillingPlatformMatching(request: { readonly entityName: "BillingPlatform"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [UsageOperation.__teaqlFields.BILLING_PLATFORM_PROPERTY.member]: {
                "$notInSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }




        withIdIs(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.ID_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withIdIsNot(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.ID_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withIdIn(...vals: string[]): this {
            this.filters.push({ [UsageOperation.__teaqlFields.ID_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withIdNotIn(...vals: string[]): this {
            this.filters.push({ [UsageOperation.__teaqlFields.ID_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withIdGreaterThan(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.ID_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withIdGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.ID_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withIdLessThan(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.ID_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withIdLessThanOrEqualTo(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.ID_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withIdBetween(lower: string, upper: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.ID_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withIdIsKnown(): this {
            this.filters.push({ [UsageOperation.__teaqlFields.ID_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withIdIsUnknown(): this {
            this.filters.push({ [UsageOperation.__teaqlFields.ID_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        filterByUsageWindow(val: any): this {
            this.filters.push({ [UsageOperation.__teaqlFields.USAGE_WINDOW_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        filterByUsageWindowIn(...vals: any[]): this {
            this.filters.push({ [UsageOperation.__teaqlFields.USAGE_WINDOW_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withUsageWindowIsKnown(): this {
            this.filters.push({ [UsageOperation.__teaqlFields.USAGE_WINDOW_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withUsageWindowIsUnknown(): this {
            this.filters.push({ [UsageOperation.__teaqlFields.USAGE_WINDOW_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        filterByBillingPlatform(val: any): this {
            this.filters.push({ [UsageOperation.__teaqlFields.BILLING_PLATFORM_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        filterByBillingPlatformIn(...vals: any[]): this {
            this.filters.push({ [UsageOperation.__teaqlFields.BILLING_PLATFORM_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withBillingPlatformIsKnown(): this {
            this.filters.push({ [UsageOperation.__teaqlFields.BILLING_PLATFORM_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withBillingPlatformIsUnknown(): this {
            this.filters.push({ [UsageOperation.__teaqlFields.BILLING_PLATFORM_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withIamTeamKeyContaining(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withIamTeamKeyIs(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withIamTeamKeyIsNot(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withIamTeamKeyIn(...vals: string[]): this {
            this.filters.push({ [UsageOperation.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withIamTeamKeyNotIn(...vals: string[]): this {
            this.filters.push({ [UsageOperation.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withIamTeamKeyGreaterThan(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withIamTeamKeyGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withIamTeamKeyLessThan(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withIamTeamKeyLessThanOrEqualTo(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withIamTeamKeyBetween(lower: string, upper: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withIamTeamKeyIsKnown(): this {
            this.filters.push({ [UsageOperation.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withIamTeamKeyIsUnknown(): this {
            this.filters.push({ [UsageOperation.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withIamTeamKeyNotContaining(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withIamTeamKeyStartingWith(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withIamTeamKeyNotStartingWith(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withIamTeamKeyEndingWith(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withIamTeamKeyNotEndingWith(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withIamTeamKeySoundingLike(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withOperationKeyContaining(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OPERATION_KEY_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withOperationKeyIs(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OPERATION_KEY_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withOperationKeyIsNot(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OPERATION_KEY_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withOperationKeyIn(...vals: string[]): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OPERATION_KEY_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withOperationKeyNotIn(...vals: string[]): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OPERATION_KEY_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withOperationKeyGreaterThan(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OPERATION_KEY_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withOperationKeyGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OPERATION_KEY_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withOperationKeyLessThan(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OPERATION_KEY_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withOperationKeyLessThanOrEqualTo(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OPERATION_KEY_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withOperationKeyBetween(lower: string, upper: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OPERATION_KEY_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withOperationKeyIsKnown(): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OPERATION_KEY_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withOperationKeyIsUnknown(): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OPERATION_KEY_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withOperationKeyNotContaining(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OPERATION_KEY_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withOperationKeyStartingWith(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OPERATION_KEY_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withOperationKeyNotStartingWith(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OPERATION_KEY_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withOperationKeyEndingWith(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OPERATION_KEY_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withOperationKeyNotEndingWith(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OPERATION_KEY_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withOperationKeySoundingLike(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OPERATION_KEY_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withRequestFingerprintContaining(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.REQUEST_FINGERPRINT_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withRequestFingerprintIs(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.REQUEST_FINGERPRINT_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withRequestFingerprintIsNot(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.REQUEST_FINGERPRINT_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withRequestFingerprintIn(...vals: string[]): this {
            this.filters.push({ [UsageOperation.__teaqlFields.REQUEST_FINGERPRINT_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withRequestFingerprintNotIn(...vals: string[]): this {
            this.filters.push({ [UsageOperation.__teaqlFields.REQUEST_FINGERPRINT_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withRequestFingerprintGreaterThan(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.REQUEST_FINGERPRINT_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withRequestFingerprintGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.REQUEST_FINGERPRINT_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withRequestFingerprintLessThan(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.REQUEST_FINGERPRINT_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withRequestFingerprintLessThanOrEqualTo(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.REQUEST_FINGERPRINT_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withRequestFingerprintBetween(lower: string, upper: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.REQUEST_FINGERPRINT_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withRequestFingerprintIsKnown(): this {
            this.filters.push({ [UsageOperation.__teaqlFields.REQUEST_FINGERPRINT_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withRequestFingerprintIsUnknown(): this {
            this.filters.push({ [UsageOperation.__teaqlFields.REQUEST_FINGERPRINT_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withRequestFingerprintNotContaining(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.REQUEST_FINGERPRINT_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withRequestFingerprintStartingWith(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.REQUEST_FINGERPRINT_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withRequestFingerprintNotStartingWith(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.REQUEST_FINGERPRINT_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withRequestFingerprintEndingWith(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.REQUEST_FINGERPRINT_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withRequestFingerprintNotEndingWith(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.REQUEST_FINGERPRINT_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withRequestFingerprintSoundingLike(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.REQUEST_FINGERPRINT_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withOperationKindContaining(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OPERATION_KIND_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withOperationKindIs(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OPERATION_KIND_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withOperationKindIsNot(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OPERATION_KIND_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withOperationKindIn(...vals: string[]): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OPERATION_KIND_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withOperationKindNotIn(...vals: string[]): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OPERATION_KIND_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withOperationKindGreaterThan(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OPERATION_KIND_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withOperationKindGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OPERATION_KIND_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withOperationKindLessThan(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OPERATION_KIND_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withOperationKindLessThanOrEqualTo(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OPERATION_KIND_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withOperationKindBetween(lower: string, upper: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OPERATION_KIND_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withOperationKindIsKnown(): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OPERATION_KIND_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withOperationKindIsUnknown(): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OPERATION_KIND_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withOperationKindNotContaining(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OPERATION_KIND_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withOperationKindStartingWith(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OPERATION_KIND_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withOperationKindNotStartingWith(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OPERATION_KIND_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withOperationKindEndingWith(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OPERATION_KIND_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withOperationKindNotEndingWith(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OPERATION_KIND_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withOperationKindSoundingLike(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OPERATION_KIND_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withOperationStatusContaining(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OPERATION_STATUS_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withOperationStatusIs(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OPERATION_STATUS_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withOperationStatusIsNot(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OPERATION_STATUS_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withOperationStatusIn(...vals: string[]): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OPERATION_STATUS_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withOperationStatusNotIn(...vals: string[]): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OPERATION_STATUS_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withOperationStatusGreaterThan(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OPERATION_STATUS_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withOperationStatusGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OPERATION_STATUS_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withOperationStatusLessThan(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OPERATION_STATUS_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withOperationStatusLessThanOrEqualTo(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OPERATION_STATUS_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withOperationStatusBetween(lower: string, upper: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OPERATION_STATUS_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withOperationStatusIsKnown(): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OPERATION_STATUS_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withOperationStatusIsUnknown(): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OPERATION_STATUS_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withOperationStatusNotContaining(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OPERATION_STATUS_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withOperationStatusStartingWith(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OPERATION_STATUS_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withOperationStatusNotStartingWith(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OPERATION_STATUS_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withOperationStatusEndingWith(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OPERATION_STATUS_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withOperationStatusNotEndingWith(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OPERATION_STATUS_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withOperationStatusSoundingLike(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OPERATION_STATUS_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withPolicyRevisionContaining(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.POLICY_REVISION_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withPolicyRevisionIs(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.POLICY_REVISION_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withPolicyRevisionIsNot(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.POLICY_REVISION_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withPolicyRevisionIn(...vals: string[]): this {
            this.filters.push({ [UsageOperation.__teaqlFields.POLICY_REVISION_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withPolicyRevisionNotIn(...vals: string[]): this {
            this.filters.push({ [UsageOperation.__teaqlFields.POLICY_REVISION_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withPolicyRevisionGreaterThan(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.POLICY_REVISION_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withPolicyRevisionGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.POLICY_REVISION_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withPolicyRevisionLessThan(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.POLICY_REVISION_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withPolicyRevisionLessThanOrEqualTo(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.POLICY_REVISION_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withPolicyRevisionBetween(lower: string, upper: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.POLICY_REVISION_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withPolicyRevisionIsKnown(): this {
            this.filters.push({ [UsageOperation.__teaqlFields.POLICY_REVISION_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withPolicyRevisionIsUnknown(): this {
            this.filters.push({ [UsageOperation.__teaqlFields.POLICY_REVISION_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withPolicyRevisionNotContaining(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.POLICY_REVISION_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withPolicyRevisionStartingWith(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.POLICY_REVISION_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withPolicyRevisionNotStartingWith(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.POLICY_REVISION_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withPolicyRevisionEndingWith(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.POLICY_REVISION_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withPolicyRevisionNotEndingWith(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.POLICY_REVISION_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withPolicyRevisionSoundingLike(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.POLICY_REVISION_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withInputWeightIs(val: number): this {
            this.filters.push({ [UsageOperation.__teaqlFields.INPUT_WEIGHT_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withInputWeightIsNot(val: number): this {
            this.filters.push({ [UsageOperation.__teaqlFields.INPUT_WEIGHT_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withInputWeightIn(...vals: number[]): this {
            this.filters.push({ [UsageOperation.__teaqlFields.INPUT_WEIGHT_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withInputWeightNotIn(...vals: number[]): this {
            this.filters.push({ [UsageOperation.__teaqlFields.INPUT_WEIGHT_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withInputWeightGreaterThan(val: number): this {
            this.filters.push({ [UsageOperation.__teaqlFields.INPUT_WEIGHT_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withInputWeightGreaterThanOrEqualTo(val: number): this {
            this.filters.push({ [UsageOperation.__teaqlFields.INPUT_WEIGHT_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withInputWeightLessThan(val: number): this {
            this.filters.push({ [UsageOperation.__teaqlFields.INPUT_WEIGHT_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withInputWeightLessThanOrEqualTo(val: number): this {
            this.filters.push({ [UsageOperation.__teaqlFields.INPUT_WEIGHT_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withInputWeightBetween(lower: number, upper: number): this {
            this.filters.push({ [UsageOperation.__teaqlFields.INPUT_WEIGHT_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withInputWeightIsKnown(): this {
            this.filters.push({ [UsageOperation.__teaqlFields.INPUT_WEIGHT_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withInputWeightIsUnknown(): this {
            this.filters.push({ [UsageOperation.__teaqlFields.INPUT_WEIGHT_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withOutputWeightIs(val: number): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OUTPUT_WEIGHT_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withOutputWeightIsNot(val: number): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OUTPUT_WEIGHT_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withOutputWeightIn(...vals: number[]): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OUTPUT_WEIGHT_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withOutputWeightNotIn(...vals: number[]): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OUTPUT_WEIGHT_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withOutputWeightGreaterThan(val: number): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OUTPUT_WEIGHT_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withOutputWeightGreaterThanOrEqualTo(val: number): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OUTPUT_WEIGHT_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withOutputWeightLessThan(val: number): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OUTPUT_WEIGHT_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withOutputWeightLessThanOrEqualTo(val: number): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OUTPUT_WEIGHT_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withOutputWeightBetween(lower: number, upper: number): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OUTPUT_WEIGHT_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withOutputWeightIsKnown(): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OUTPUT_WEIGHT_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withOutputWeightIsUnknown(): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OUTPUT_WEIGHT_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withReservedUnitsIs(val: number): this {
            this.filters.push({ [UsageOperation.__teaqlFields.RESERVED_UNITS_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withReservedUnitsIsNot(val: number): this {
            this.filters.push({ [UsageOperation.__teaqlFields.RESERVED_UNITS_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withReservedUnitsIn(...vals: number[]): this {
            this.filters.push({ [UsageOperation.__teaqlFields.RESERVED_UNITS_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withReservedUnitsNotIn(...vals: number[]): this {
            this.filters.push({ [UsageOperation.__teaqlFields.RESERVED_UNITS_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withReservedUnitsGreaterThan(val: number): this {
            this.filters.push({ [UsageOperation.__teaqlFields.RESERVED_UNITS_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withReservedUnitsGreaterThanOrEqualTo(val: number): this {
            this.filters.push({ [UsageOperation.__teaqlFields.RESERVED_UNITS_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withReservedUnitsLessThan(val: number): this {
            this.filters.push({ [UsageOperation.__teaqlFields.RESERVED_UNITS_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withReservedUnitsLessThanOrEqualTo(val: number): this {
            this.filters.push({ [UsageOperation.__teaqlFields.RESERVED_UNITS_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withReservedUnitsBetween(lower: number, upper: number): this {
            this.filters.push({ [UsageOperation.__teaqlFields.RESERVED_UNITS_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withReservedUnitsIsKnown(): this {
            this.filters.push({ [UsageOperation.__teaqlFields.RESERVED_UNITS_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withReservedUnitsIsUnknown(): this {
            this.filters.push({ [UsageOperation.__teaqlFields.RESERVED_UNITS_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withChargedUnitsIs(val: number): this {
            this.filters.push({ [UsageOperation.__teaqlFields.CHARGED_UNITS_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withChargedUnitsIsNot(val: number): this {
            this.filters.push({ [UsageOperation.__teaqlFields.CHARGED_UNITS_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withChargedUnitsIn(...vals: number[]): this {
            this.filters.push({ [UsageOperation.__teaqlFields.CHARGED_UNITS_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withChargedUnitsNotIn(...vals: number[]): this {
            this.filters.push({ [UsageOperation.__teaqlFields.CHARGED_UNITS_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withChargedUnitsGreaterThan(val: number): this {
            this.filters.push({ [UsageOperation.__teaqlFields.CHARGED_UNITS_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withChargedUnitsGreaterThanOrEqualTo(val: number): this {
            this.filters.push({ [UsageOperation.__teaqlFields.CHARGED_UNITS_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withChargedUnitsLessThan(val: number): this {
            this.filters.push({ [UsageOperation.__teaqlFields.CHARGED_UNITS_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withChargedUnitsLessThanOrEqualTo(val: number): this {
            this.filters.push({ [UsageOperation.__teaqlFields.CHARGED_UNITS_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withChargedUnitsBetween(lower: number, upper: number): this {
            this.filters.push({ [UsageOperation.__teaqlFields.CHARGED_UNITS_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withChargedUnitsIsKnown(): this {
            this.filters.push({ [UsageOperation.__teaqlFields.CHARGED_UNITS_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withChargedUnitsIsUnknown(): this {
            this.filters.push({ [UsageOperation.__teaqlFields.CHARGED_UNITS_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withInputUnitsIs(val: number): this {
            this.filters.push({ [UsageOperation.__teaqlFields.INPUT_UNITS_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withInputUnitsIsNot(val: number): this {
            this.filters.push({ [UsageOperation.__teaqlFields.INPUT_UNITS_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withInputUnitsIn(...vals: number[]): this {
            this.filters.push({ [UsageOperation.__teaqlFields.INPUT_UNITS_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withInputUnitsNotIn(...vals: number[]): this {
            this.filters.push({ [UsageOperation.__teaqlFields.INPUT_UNITS_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withInputUnitsGreaterThan(val: number): this {
            this.filters.push({ [UsageOperation.__teaqlFields.INPUT_UNITS_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withInputUnitsGreaterThanOrEqualTo(val: number): this {
            this.filters.push({ [UsageOperation.__teaqlFields.INPUT_UNITS_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withInputUnitsLessThan(val: number): this {
            this.filters.push({ [UsageOperation.__teaqlFields.INPUT_UNITS_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withInputUnitsLessThanOrEqualTo(val: number): this {
            this.filters.push({ [UsageOperation.__teaqlFields.INPUT_UNITS_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withInputUnitsBetween(lower: number, upper: number): this {
            this.filters.push({ [UsageOperation.__teaqlFields.INPUT_UNITS_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withInputUnitsIsKnown(): this {
            this.filters.push({ [UsageOperation.__teaqlFields.INPUT_UNITS_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withInputUnitsIsUnknown(): this {
            this.filters.push({ [UsageOperation.__teaqlFields.INPUT_UNITS_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withOutputUnitsIs(val: number): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OUTPUT_UNITS_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withOutputUnitsIsNot(val: number): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OUTPUT_UNITS_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withOutputUnitsIn(...vals: number[]): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OUTPUT_UNITS_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withOutputUnitsNotIn(...vals: number[]): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OUTPUT_UNITS_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withOutputUnitsGreaterThan(val: number): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OUTPUT_UNITS_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withOutputUnitsGreaterThanOrEqualTo(val: number): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OUTPUT_UNITS_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withOutputUnitsLessThan(val: number): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OUTPUT_UNITS_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withOutputUnitsLessThanOrEqualTo(val: number): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OUTPUT_UNITS_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withOutputUnitsBetween(lower: number, upper: number): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OUTPUT_UNITS_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withOutputUnitsIsKnown(): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OUTPUT_UNITS_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withOutputUnitsIsUnknown(): this {
            this.filters.push({ [UsageOperation.__teaqlFields.OUTPUT_UNITS_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withResultCodeContaining(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.RESULT_CODE_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withResultCodeIs(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.RESULT_CODE_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withResultCodeIsNot(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.RESULT_CODE_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withResultCodeIn(...vals: string[]): this {
            this.filters.push({ [UsageOperation.__teaqlFields.RESULT_CODE_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withResultCodeNotIn(...vals: string[]): this {
            this.filters.push({ [UsageOperation.__teaqlFields.RESULT_CODE_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withResultCodeGreaterThan(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.RESULT_CODE_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withResultCodeGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.RESULT_CODE_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withResultCodeLessThan(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.RESULT_CODE_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withResultCodeLessThanOrEqualTo(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.RESULT_CODE_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withResultCodeBetween(lower: string, upper: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.RESULT_CODE_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withResultCodeIsKnown(): this {
            this.filters.push({ [UsageOperation.__teaqlFields.RESULT_CODE_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withResultCodeIsUnknown(): this {
            this.filters.push({ [UsageOperation.__teaqlFields.RESULT_CODE_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withResultCodeNotContaining(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.RESULT_CODE_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withResultCodeStartingWith(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.RESULT_CODE_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withResultCodeNotStartingWith(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.RESULT_CODE_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withResultCodeEndingWith(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.RESULT_CODE_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withResultCodeNotEndingWith(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.RESULT_CODE_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withResultCodeSoundingLike(val: string): this {
            this.filters.push({ [UsageOperation.__teaqlFields.RESULT_CODE_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withCreateTimeIs(val: unknown): this {
            this.filters.push({ [UsageOperation.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withCreateTimeIsNot(val: unknown): this {
            this.filters.push({ [UsageOperation.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withCreateTimeIn(...vals: unknown[]): this {
            this.filters.push({ [UsageOperation.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withCreateTimeNotIn(...vals: unknown[]): this {
            this.filters.push({ [UsageOperation.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withCreateTimeGreaterThan(val: unknown): this {
            this.filters.push({ [UsageOperation.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withCreateTimeGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [UsageOperation.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withCreateTimeLessThan(val: unknown): this {
            this.filters.push({ [UsageOperation.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withCreateTimeLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [UsageOperation.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withCreateTimeBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [UsageOperation.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withCreateTimeIsKnown(): this {
            this.filters.push({ [UsageOperation.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withCreateTimeIsUnknown(): this {
            this.filters.push({ [UsageOperation.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withUpdateTimeIs(val: unknown): this {
            this.filters.push({ [UsageOperation.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withUpdateTimeIsNot(val: unknown): this {
            this.filters.push({ [UsageOperation.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withUpdateTimeIn(...vals: unknown[]): this {
            this.filters.push({ [UsageOperation.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withUpdateTimeNotIn(...vals: unknown[]): this {
            this.filters.push({ [UsageOperation.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withUpdateTimeGreaterThan(val: unknown): this {
            this.filters.push({ [UsageOperation.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withUpdateTimeGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [UsageOperation.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withUpdateTimeLessThan(val: unknown): this {
            this.filters.push({ [UsageOperation.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withUpdateTimeLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [UsageOperation.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withUpdateTimeBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [UsageOperation.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withUpdateTimeIsKnown(): this {
            this.filters.push({ [UsageOperation.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withUpdateTimeIsUnknown(): this {
            this.filters.push({ [UsageOperation.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withVersionIs(val: unknown): this {
            this.filters.push({ [UsageOperation.__teaqlFields.VERSION_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withVersionIsNot(val: unknown): this {
            this.filters.push({ [UsageOperation.__teaqlFields.VERSION_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withVersionIn(...vals: unknown[]): this {
            this.filters.push({ [UsageOperation.__teaqlFields.VERSION_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withVersionNotIn(...vals: unknown[]): this {
            this.filters.push({ [UsageOperation.__teaqlFields.VERSION_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withVersionGreaterThan(val: unknown): this {
            this.filters.push({ [UsageOperation.__teaqlFields.VERSION_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withVersionGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [UsageOperation.__teaqlFields.VERSION_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withVersionLessThan(val: unknown): this {
            this.filters.push({ [UsageOperation.__teaqlFields.VERSION_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withVersionLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [UsageOperation.__teaqlFields.VERSION_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withVersionBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [UsageOperation.__teaqlFields.VERSION_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withVersionIsKnown(): this {
            this.filters.push({ [UsageOperation.__teaqlFields.VERSION_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withVersionIsUnknown(): this {
            this.filters.push({ [UsageOperation.__teaqlFields.VERSION_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

    orderByIdAscending(): this {
        this.query.orderBy(UsageOperation.__teaqlFields.ID_PROPERTY.member, "asc");
        return this;
    }

    orderByIdDescending(): this {
        this.query.orderBy(UsageOperation.__teaqlFields.ID_PROPERTY.member, "desc");
        return this;
    }



    orderByIamTeamKeyAscending(): this {
        this.query.orderBy(UsageOperation.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member, "asc");
        return this;
    }

    orderByIamTeamKeyDescending(): this {
        this.query.orderBy(UsageOperation.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member, "desc");
        return this;
    }

    orderByOperationKeyAscending(): this {
        this.query.orderBy(UsageOperation.__teaqlFields.OPERATION_KEY_PROPERTY.member, "asc");
        return this;
    }

    orderByOperationKeyDescending(): this {
        this.query.orderBy(UsageOperation.__teaqlFields.OPERATION_KEY_PROPERTY.member, "desc");
        return this;
    }

    orderByRequestFingerprintAscending(): this {
        this.query.orderBy(UsageOperation.__teaqlFields.REQUEST_FINGERPRINT_PROPERTY.member, "asc");
        return this;
    }

    orderByRequestFingerprintDescending(): this {
        this.query.orderBy(UsageOperation.__teaqlFields.REQUEST_FINGERPRINT_PROPERTY.member, "desc");
        return this;
    }

    orderByOperationKindAscending(): this {
        this.query.orderBy(UsageOperation.__teaqlFields.OPERATION_KIND_PROPERTY.member, "asc");
        return this;
    }

    orderByOperationKindDescending(): this {
        this.query.orderBy(UsageOperation.__teaqlFields.OPERATION_KIND_PROPERTY.member, "desc");
        return this;
    }

    orderByOperationStatusAscending(): this {
        this.query.orderBy(UsageOperation.__teaqlFields.OPERATION_STATUS_PROPERTY.member, "asc");
        return this;
    }

    orderByOperationStatusDescending(): this {
        this.query.orderBy(UsageOperation.__teaqlFields.OPERATION_STATUS_PROPERTY.member, "desc");
        return this;
    }

    orderByPolicyRevisionAscending(): this {
        this.query.orderBy(UsageOperation.__teaqlFields.POLICY_REVISION_PROPERTY.member, "asc");
        return this;
    }

    orderByPolicyRevisionDescending(): this {
        this.query.orderBy(UsageOperation.__teaqlFields.POLICY_REVISION_PROPERTY.member, "desc");
        return this;
    }

    orderByInputWeightAscending(): this {
        this.query.orderBy(UsageOperation.__teaqlFields.INPUT_WEIGHT_PROPERTY.member, "asc");
        return this;
    }

    orderByInputWeightDescending(): this {
        this.query.orderBy(UsageOperation.__teaqlFields.INPUT_WEIGHT_PROPERTY.member, "desc");
        return this;
    }

    orderByOutputWeightAscending(): this {
        this.query.orderBy(UsageOperation.__teaqlFields.OUTPUT_WEIGHT_PROPERTY.member, "asc");
        return this;
    }

    orderByOutputWeightDescending(): this {
        this.query.orderBy(UsageOperation.__teaqlFields.OUTPUT_WEIGHT_PROPERTY.member, "desc");
        return this;
    }

    orderByReservedUnitsAscending(): this {
        this.query.orderBy(UsageOperation.__teaqlFields.RESERVED_UNITS_PROPERTY.member, "asc");
        return this;
    }

    orderByReservedUnitsDescending(): this {
        this.query.orderBy(UsageOperation.__teaqlFields.RESERVED_UNITS_PROPERTY.member, "desc");
        return this;
    }

    orderByChargedUnitsAscending(): this {
        this.query.orderBy(UsageOperation.__teaqlFields.CHARGED_UNITS_PROPERTY.member, "asc");
        return this;
    }

    orderByChargedUnitsDescending(): this {
        this.query.orderBy(UsageOperation.__teaqlFields.CHARGED_UNITS_PROPERTY.member, "desc");
        return this;
    }

    orderByInputUnitsAscending(): this {
        this.query.orderBy(UsageOperation.__teaqlFields.INPUT_UNITS_PROPERTY.member, "asc");
        return this;
    }

    orderByInputUnitsDescending(): this {
        this.query.orderBy(UsageOperation.__teaqlFields.INPUT_UNITS_PROPERTY.member, "desc");
        return this;
    }

    orderByOutputUnitsAscending(): this {
        this.query.orderBy(UsageOperation.__teaqlFields.OUTPUT_UNITS_PROPERTY.member, "asc");
        return this;
    }

    orderByOutputUnitsDescending(): this {
        this.query.orderBy(UsageOperation.__teaqlFields.OUTPUT_UNITS_PROPERTY.member, "desc");
        return this;
    }

    orderByResultCodeAscending(): this {
        this.query.orderBy(UsageOperation.__teaqlFields.RESULT_CODE_PROPERTY.member, "asc");
        return this;
    }

    orderByResultCodeDescending(): this {
        this.query.orderBy(UsageOperation.__teaqlFields.RESULT_CODE_PROPERTY.member, "desc");
        return this;
    }

    orderByCreateTimeAscending(): this {
        this.query.orderBy(UsageOperation.__teaqlFields.CREATE_TIME_PROPERTY.member, "asc");
        return this;
    }

    orderByCreateTimeDescending(): this {
        this.query.orderBy(UsageOperation.__teaqlFields.CREATE_TIME_PROPERTY.member, "desc");
        return this;
    }

    orderByUpdateTimeAscending(): this {
        this.query.orderBy(UsageOperation.__teaqlFields.UPDATE_TIME_PROPERTY.member, "asc");
        return this;
    }

    orderByUpdateTimeDescending(): this {
        this.query.orderBy(UsageOperation.__teaqlFields.UPDATE_TIME_PROPERTY.member, "desc");
        return this;
    }

    orderByVersionAscending(): this {
        this.query.orderBy(UsageOperation.__teaqlFields.VERSION_PROPERTY.member, "asc");
        return this;
    }

    orderByVersionDescending(): this {
        this.query.orderBy(UsageOperation.__teaqlFields.VERSION_PROPERTY.member, "desc");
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

    minInputWeight(): this {
        return this.minInputWeightAs("minOfInputWeight");
    }

    minInputWeightAs(retName: string): this {
        this.query.aggregate("min", UsageOperation.__teaqlFields.INPUT_WEIGHT_PROPERTY.member, retName);
        return this;
    }
    maxInputWeight(): this {
        return this.maxInputWeightAs("maxOfInputWeight");
    }

    maxInputWeightAs(retName: string): this {
        this.query.aggregate("max", UsageOperation.__teaqlFields.INPUT_WEIGHT_PROPERTY.member, retName);
        return this;
    }
    sumInputWeight(): this {
        return this.sumInputWeightAs("sumOfInputWeight");
    }

    sumInputWeightAs(retName: string): this {
        this.query.aggregate("sum", UsageOperation.__teaqlFields.INPUT_WEIGHT_PROPERTY.member, retName);
        return this;
    }
    avgInputWeight(): this {
        return this.avgInputWeightAs("avgOfInputWeight");
    }

    avgInputWeightAs(retName: string): this {
        this.query.aggregate("avg", UsageOperation.__teaqlFields.INPUT_WEIGHT_PROPERTY.member, retName);
        return this;
    }
    standardDeviationInputWeight(): this {
        return this.standardDeviationInputWeightAs("standardDeviationOfInputWeight");
    }

    standardDeviationInputWeightAs(retName: string): this {
        this.query.aggregate("stddev", UsageOperation.__teaqlFields.INPUT_WEIGHT_PROPERTY.member, retName);
        return this;
    }
    squareRootOfPopulationStandardDeviationInputWeight(): this {
        return this.squareRootOfPopulationStandardDeviationInputWeightAs("squareRootOfPopulationStandardDeviationOfInputWeight");
    }

    squareRootOfPopulationStandardDeviationInputWeightAs(retName: string): this {
        this.query.aggregate("stddev_pop", UsageOperation.__teaqlFields.INPUT_WEIGHT_PROPERTY.member, retName);
        return this;
    }
    sampleVarianceInputWeight(): this {
        return this.sampleVarianceInputWeightAs("sampleVarianceOfInputWeight");
    }

    sampleVarianceInputWeightAs(retName: string): this {
        this.query.aggregate("var_samp", UsageOperation.__teaqlFields.INPUT_WEIGHT_PROPERTY.member, retName);
        return this;
    }
    samplePopulationVarianceInputWeight(): this {
        return this.samplePopulationVarianceInputWeightAs("samplePopulationVarianceOfInputWeight");
    }

    samplePopulationVarianceInputWeightAs(retName: string): this {
        this.query.aggregate("var_pop", UsageOperation.__teaqlFields.INPUT_WEIGHT_PROPERTY.member, retName);
        return this;
    }
    minOutputWeight(): this {
        return this.minOutputWeightAs("minOfOutputWeight");
    }

    minOutputWeightAs(retName: string): this {
        this.query.aggregate("min", UsageOperation.__teaqlFields.OUTPUT_WEIGHT_PROPERTY.member, retName);
        return this;
    }
    maxOutputWeight(): this {
        return this.maxOutputWeightAs("maxOfOutputWeight");
    }

    maxOutputWeightAs(retName: string): this {
        this.query.aggregate("max", UsageOperation.__teaqlFields.OUTPUT_WEIGHT_PROPERTY.member, retName);
        return this;
    }
    sumOutputWeight(): this {
        return this.sumOutputWeightAs("sumOfOutputWeight");
    }

    sumOutputWeightAs(retName: string): this {
        this.query.aggregate("sum", UsageOperation.__teaqlFields.OUTPUT_WEIGHT_PROPERTY.member, retName);
        return this;
    }
    avgOutputWeight(): this {
        return this.avgOutputWeightAs("avgOfOutputWeight");
    }

    avgOutputWeightAs(retName: string): this {
        this.query.aggregate("avg", UsageOperation.__teaqlFields.OUTPUT_WEIGHT_PROPERTY.member, retName);
        return this;
    }
    standardDeviationOutputWeight(): this {
        return this.standardDeviationOutputWeightAs("standardDeviationOfOutputWeight");
    }

    standardDeviationOutputWeightAs(retName: string): this {
        this.query.aggregate("stddev", UsageOperation.__teaqlFields.OUTPUT_WEIGHT_PROPERTY.member, retName);
        return this;
    }
    squareRootOfPopulationStandardDeviationOutputWeight(): this {
        return this.squareRootOfPopulationStandardDeviationOutputWeightAs("squareRootOfPopulationStandardDeviationOfOutputWeight");
    }

    squareRootOfPopulationStandardDeviationOutputWeightAs(retName: string): this {
        this.query.aggregate("stddev_pop", UsageOperation.__teaqlFields.OUTPUT_WEIGHT_PROPERTY.member, retName);
        return this;
    }
    sampleVarianceOutputWeight(): this {
        return this.sampleVarianceOutputWeightAs("sampleVarianceOfOutputWeight");
    }

    sampleVarianceOutputWeightAs(retName: string): this {
        this.query.aggregate("var_samp", UsageOperation.__teaqlFields.OUTPUT_WEIGHT_PROPERTY.member, retName);
        return this;
    }
    samplePopulationVarianceOutputWeight(): this {
        return this.samplePopulationVarianceOutputWeightAs("samplePopulationVarianceOfOutputWeight");
    }

    samplePopulationVarianceOutputWeightAs(retName: string): this {
        this.query.aggregate("var_pop", UsageOperation.__teaqlFields.OUTPUT_WEIGHT_PROPERTY.member, retName);
        return this;
    }
    minReservedUnits(): this {
        return this.minReservedUnitsAs("minOfReservedUnits");
    }

    minReservedUnitsAs(retName: string): this {
        this.query.aggregate("min", UsageOperation.__teaqlFields.RESERVED_UNITS_PROPERTY.member, retName);
        return this;
    }
    maxReservedUnits(): this {
        return this.maxReservedUnitsAs("maxOfReservedUnits");
    }

    maxReservedUnitsAs(retName: string): this {
        this.query.aggregate("max", UsageOperation.__teaqlFields.RESERVED_UNITS_PROPERTY.member, retName);
        return this;
    }
    sumReservedUnits(): this {
        return this.sumReservedUnitsAs("sumOfReservedUnits");
    }

    sumReservedUnitsAs(retName: string): this {
        this.query.aggregate("sum", UsageOperation.__teaqlFields.RESERVED_UNITS_PROPERTY.member, retName);
        return this;
    }
    avgReservedUnits(): this {
        return this.avgReservedUnitsAs("avgOfReservedUnits");
    }

    avgReservedUnitsAs(retName: string): this {
        this.query.aggregate("avg", UsageOperation.__teaqlFields.RESERVED_UNITS_PROPERTY.member, retName);
        return this;
    }
    standardDeviationReservedUnits(): this {
        return this.standardDeviationReservedUnitsAs("standardDeviationOfReservedUnits");
    }

    standardDeviationReservedUnitsAs(retName: string): this {
        this.query.aggregate("stddev", UsageOperation.__teaqlFields.RESERVED_UNITS_PROPERTY.member, retName);
        return this;
    }
    squareRootOfPopulationStandardDeviationReservedUnits(): this {
        return this.squareRootOfPopulationStandardDeviationReservedUnitsAs("squareRootOfPopulationStandardDeviationOfReservedUnits");
    }

    squareRootOfPopulationStandardDeviationReservedUnitsAs(retName: string): this {
        this.query.aggregate("stddev_pop", UsageOperation.__teaqlFields.RESERVED_UNITS_PROPERTY.member, retName);
        return this;
    }
    sampleVarianceReservedUnits(): this {
        return this.sampleVarianceReservedUnitsAs("sampleVarianceOfReservedUnits");
    }

    sampleVarianceReservedUnitsAs(retName: string): this {
        this.query.aggregate("var_samp", UsageOperation.__teaqlFields.RESERVED_UNITS_PROPERTY.member, retName);
        return this;
    }
    samplePopulationVarianceReservedUnits(): this {
        return this.samplePopulationVarianceReservedUnitsAs("samplePopulationVarianceOfReservedUnits");
    }

    samplePopulationVarianceReservedUnitsAs(retName: string): this {
        this.query.aggregate("var_pop", UsageOperation.__teaqlFields.RESERVED_UNITS_PROPERTY.member, retName);
        return this;
    }
    minChargedUnits(): this {
        return this.minChargedUnitsAs("minOfChargedUnits");
    }

    minChargedUnitsAs(retName: string): this {
        this.query.aggregate("min", UsageOperation.__teaqlFields.CHARGED_UNITS_PROPERTY.member, retName);
        return this;
    }
    maxChargedUnits(): this {
        return this.maxChargedUnitsAs("maxOfChargedUnits");
    }

    maxChargedUnitsAs(retName: string): this {
        this.query.aggregate("max", UsageOperation.__teaqlFields.CHARGED_UNITS_PROPERTY.member, retName);
        return this;
    }
    sumChargedUnits(): this {
        return this.sumChargedUnitsAs("sumOfChargedUnits");
    }

    sumChargedUnitsAs(retName: string): this {
        this.query.aggregate("sum", UsageOperation.__teaqlFields.CHARGED_UNITS_PROPERTY.member, retName);
        return this;
    }
    avgChargedUnits(): this {
        return this.avgChargedUnitsAs("avgOfChargedUnits");
    }

    avgChargedUnitsAs(retName: string): this {
        this.query.aggregate("avg", UsageOperation.__teaqlFields.CHARGED_UNITS_PROPERTY.member, retName);
        return this;
    }
    standardDeviationChargedUnits(): this {
        return this.standardDeviationChargedUnitsAs("standardDeviationOfChargedUnits");
    }

    standardDeviationChargedUnitsAs(retName: string): this {
        this.query.aggregate("stddev", UsageOperation.__teaqlFields.CHARGED_UNITS_PROPERTY.member, retName);
        return this;
    }
    squareRootOfPopulationStandardDeviationChargedUnits(): this {
        return this.squareRootOfPopulationStandardDeviationChargedUnitsAs("squareRootOfPopulationStandardDeviationOfChargedUnits");
    }

    squareRootOfPopulationStandardDeviationChargedUnitsAs(retName: string): this {
        this.query.aggregate("stddev_pop", UsageOperation.__teaqlFields.CHARGED_UNITS_PROPERTY.member, retName);
        return this;
    }
    sampleVarianceChargedUnits(): this {
        return this.sampleVarianceChargedUnitsAs("sampleVarianceOfChargedUnits");
    }

    sampleVarianceChargedUnitsAs(retName: string): this {
        this.query.aggregate("var_samp", UsageOperation.__teaqlFields.CHARGED_UNITS_PROPERTY.member, retName);
        return this;
    }
    samplePopulationVarianceChargedUnits(): this {
        return this.samplePopulationVarianceChargedUnitsAs("samplePopulationVarianceOfChargedUnits");
    }

    samplePopulationVarianceChargedUnitsAs(retName: string): this {
        this.query.aggregate("var_pop", UsageOperation.__teaqlFields.CHARGED_UNITS_PROPERTY.member, retName);
        return this;
    }
    minInputUnits(): this {
        return this.minInputUnitsAs("minOfInputUnits");
    }

    minInputUnitsAs(retName: string): this {
        this.query.aggregate("min", UsageOperation.__teaqlFields.INPUT_UNITS_PROPERTY.member, retName);
        return this;
    }
    maxInputUnits(): this {
        return this.maxInputUnitsAs("maxOfInputUnits");
    }

    maxInputUnitsAs(retName: string): this {
        this.query.aggregate("max", UsageOperation.__teaqlFields.INPUT_UNITS_PROPERTY.member, retName);
        return this;
    }
    sumInputUnits(): this {
        return this.sumInputUnitsAs("sumOfInputUnits");
    }

    sumInputUnitsAs(retName: string): this {
        this.query.aggregate("sum", UsageOperation.__teaqlFields.INPUT_UNITS_PROPERTY.member, retName);
        return this;
    }
    avgInputUnits(): this {
        return this.avgInputUnitsAs("avgOfInputUnits");
    }

    avgInputUnitsAs(retName: string): this {
        this.query.aggregate("avg", UsageOperation.__teaqlFields.INPUT_UNITS_PROPERTY.member, retName);
        return this;
    }
    standardDeviationInputUnits(): this {
        return this.standardDeviationInputUnitsAs("standardDeviationOfInputUnits");
    }

    standardDeviationInputUnitsAs(retName: string): this {
        this.query.aggregate("stddev", UsageOperation.__teaqlFields.INPUT_UNITS_PROPERTY.member, retName);
        return this;
    }
    squareRootOfPopulationStandardDeviationInputUnits(): this {
        return this.squareRootOfPopulationStandardDeviationInputUnitsAs("squareRootOfPopulationStandardDeviationOfInputUnits");
    }

    squareRootOfPopulationStandardDeviationInputUnitsAs(retName: string): this {
        this.query.aggregate("stddev_pop", UsageOperation.__teaqlFields.INPUT_UNITS_PROPERTY.member, retName);
        return this;
    }
    sampleVarianceInputUnits(): this {
        return this.sampleVarianceInputUnitsAs("sampleVarianceOfInputUnits");
    }

    sampleVarianceInputUnitsAs(retName: string): this {
        this.query.aggregate("var_samp", UsageOperation.__teaqlFields.INPUT_UNITS_PROPERTY.member, retName);
        return this;
    }
    samplePopulationVarianceInputUnits(): this {
        return this.samplePopulationVarianceInputUnitsAs("samplePopulationVarianceOfInputUnits");
    }

    samplePopulationVarianceInputUnitsAs(retName: string): this {
        this.query.aggregate("var_pop", UsageOperation.__teaqlFields.INPUT_UNITS_PROPERTY.member, retName);
        return this;
    }
    minOutputUnits(): this {
        return this.minOutputUnitsAs("minOfOutputUnits");
    }

    minOutputUnitsAs(retName: string): this {
        this.query.aggregate("min", UsageOperation.__teaqlFields.OUTPUT_UNITS_PROPERTY.member, retName);
        return this;
    }
    maxOutputUnits(): this {
        return this.maxOutputUnitsAs("maxOfOutputUnits");
    }

    maxOutputUnitsAs(retName: string): this {
        this.query.aggregate("max", UsageOperation.__teaqlFields.OUTPUT_UNITS_PROPERTY.member, retName);
        return this;
    }
    sumOutputUnits(): this {
        return this.sumOutputUnitsAs("sumOfOutputUnits");
    }

    sumOutputUnitsAs(retName: string): this {
        this.query.aggregate("sum", UsageOperation.__teaqlFields.OUTPUT_UNITS_PROPERTY.member, retName);
        return this;
    }
    avgOutputUnits(): this {
        return this.avgOutputUnitsAs("avgOfOutputUnits");
    }

    avgOutputUnitsAs(retName: string): this {
        this.query.aggregate("avg", UsageOperation.__teaqlFields.OUTPUT_UNITS_PROPERTY.member, retName);
        return this;
    }
    standardDeviationOutputUnits(): this {
        return this.standardDeviationOutputUnitsAs("standardDeviationOfOutputUnits");
    }

    standardDeviationOutputUnitsAs(retName: string): this {
        this.query.aggregate("stddev", UsageOperation.__teaqlFields.OUTPUT_UNITS_PROPERTY.member, retName);
        return this;
    }
    squareRootOfPopulationStandardDeviationOutputUnits(): this {
        return this.squareRootOfPopulationStandardDeviationOutputUnitsAs("squareRootOfPopulationStandardDeviationOfOutputUnits");
    }

    squareRootOfPopulationStandardDeviationOutputUnitsAs(retName: string): this {
        this.query.aggregate("stddev_pop", UsageOperation.__teaqlFields.OUTPUT_UNITS_PROPERTY.member, retName);
        return this;
    }
    sampleVarianceOutputUnits(): this {
        return this.sampleVarianceOutputUnitsAs("sampleVarianceOfOutputUnits");
    }

    sampleVarianceOutputUnitsAs(retName: string): this {
        this.query.aggregate("var_samp", UsageOperation.__teaqlFields.OUTPUT_UNITS_PROPERTY.member, retName);
        return this;
    }
    samplePopulationVarianceOutputUnits(): this {
        return this.samplePopulationVarianceOutputUnitsAs("samplePopulationVarianceOfOutputUnits");
    }

    samplePopulationVarianceOutputUnitsAs(retName: string): this {
        this.query.aggregate("var_pop", UsageOperation.__teaqlFields.OUTPUT_UNITS_PROPERTY.member, retName);
        return this;
    }

    // --- Group By ---
    groupById(): this {
        this.query.groupBy(UsageOperation.__teaqlFields.ID_PROPERTY.member);
        return this;
    }

    groupByIdAs(retName: string): this {
        this.query.groupBy(UsageOperation.__teaqlFields.ID_PROPERTY.member, retName);
        return this;
    }
    groupByUsageWindow(): this {
        this.query.groupBy(UsageOperation.__teaqlFields.USAGE_WINDOW_PROPERTY.member);
        return this;
    }

    groupByUsageWindowAs(retName: string): this {
        this.query.groupBy(UsageOperation.__teaqlFields.USAGE_WINDOW_PROPERTY.member, retName);
        return this;
    }
    groupByBillingPlatform(): this {
        this.query.groupBy(UsageOperation.__teaqlFields.BILLING_PLATFORM_PROPERTY.member);
        return this;
    }

    groupByBillingPlatformAs(retName: string): this {
        this.query.groupBy(UsageOperation.__teaqlFields.BILLING_PLATFORM_PROPERTY.member, retName);
        return this;
    }
    groupByIamTeamKey(): this {
        this.query.groupBy(UsageOperation.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member);
        return this;
    }

    groupByIamTeamKeyAs(retName: string): this {
        this.query.groupBy(UsageOperation.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member, retName);
        return this;
    }
    groupByOperationKey(): this {
        this.query.groupBy(UsageOperation.__teaqlFields.OPERATION_KEY_PROPERTY.member);
        return this;
    }

    groupByOperationKeyAs(retName: string): this {
        this.query.groupBy(UsageOperation.__teaqlFields.OPERATION_KEY_PROPERTY.member, retName);
        return this;
    }
    groupByRequestFingerprint(): this {
        this.query.groupBy(UsageOperation.__teaqlFields.REQUEST_FINGERPRINT_PROPERTY.member);
        return this;
    }

    groupByRequestFingerprintAs(retName: string): this {
        this.query.groupBy(UsageOperation.__teaqlFields.REQUEST_FINGERPRINT_PROPERTY.member, retName);
        return this;
    }
    groupByOperationKind(): this {
        this.query.groupBy(UsageOperation.__teaqlFields.OPERATION_KIND_PROPERTY.member);
        return this;
    }

    groupByOperationKindAs(retName: string): this {
        this.query.groupBy(UsageOperation.__teaqlFields.OPERATION_KIND_PROPERTY.member, retName);
        return this;
    }
    groupByOperationStatus(): this {
        this.query.groupBy(UsageOperation.__teaqlFields.OPERATION_STATUS_PROPERTY.member);
        return this;
    }

    groupByOperationStatusAs(retName: string): this {
        this.query.groupBy(UsageOperation.__teaqlFields.OPERATION_STATUS_PROPERTY.member, retName);
        return this;
    }
    groupByPolicyRevision(): this {
        this.query.groupBy(UsageOperation.__teaqlFields.POLICY_REVISION_PROPERTY.member);
        return this;
    }

    groupByPolicyRevisionAs(retName: string): this {
        this.query.groupBy(UsageOperation.__teaqlFields.POLICY_REVISION_PROPERTY.member, retName);
        return this;
    }
    groupByInputWeight(): this {
        this.query.groupBy(UsageOperation.__teaqlFields.INPUT_WEIGHT_PROPERTY.member);
        return this;
    }

    groupByInputWeightAs(retName: string): this {
        this.query.groupBy(UsageOperation.__teaqlFields.INPUT_WEIGHT_PROPERTY.member, retName);
        return this;
    }
    groupByOutputWeight(): this {
        this.query.groupBy(UsageOperation.__teaqlFields.OUTPUT_WEIGHT_PROPERTY.member);
        return this;
    }

    groupByOutputWeightAs(retName: string): this {
        this.query.groupBy(UsageOperation.__teaqlFields.OUTPUT_WEIGHT_PROPERTY.member, retName);
        return this;
    }
    groupByReservedUnits(): this {
        this.query.groupBy(UsageOperation.__teaqlFields.RESERVED_UNITS_PROPERTY.member);
        return this;
    }

    groupByReservedUnitsAs(retName: string): this {
        this.query.groupBy(UsageOperation.__teaqlFields.RESERVED_UNITS_PROPERTY.member, retName);
        return this;
    }
    groupByChargedUnits(): this {
        this.query.groupBy(UsageOperation.__teaqlFields.CHARGED_UNITS_PROPERTY.member);
        return this;
    }

    groupByChargedUnitsAs(retName: string): this {
        this.query.groupBy(UsageOperation.__teaqlFields.CHARGED_UNITS_PROPERTY.member, retName);
        return this;
    }
    groupByInputUnits(): this {
        this.query.groupBy(UsageOperation.__teaqlFields.INPUT_UNITS_PROPERTY.member);
        return this;
    }

    groupByInputUnitsAs(retName: string): this {
        this.query.groupBy(UsageOperation.__teaqlFields.INPUT_UNITS_PROPERTY.member, retName);
        return this;
    }
    groupByOutputUnits(): this {
        this.query.groupBy(UsageOperation.__teaqlFields.OUTPUT_UNITS_PROPERTY.member);
        return this;
    }

    groupByOutputUnitsAs(retName: string): this {
        this.query.groupBy(UsageOperation.__teaqlFields.OUTPUT_UNITS_PROPERTY.member, retName);
        return this;
    }
    groupByResultCode(): this {
        this.query.groupBy(UsageOperation.__teaqlFields.RESULT_CODE_PROPERTY.member);
        return this;
    }

    groupByResultCodeAs(retName: string): this {
        this.query.groupBy(UsageOperation.__teaqlFields.RESULT_CODE_PROPERTY.member, retName);
        return this;
    }
    groupByCreateTime(): this {
        this.query.groupBy(UsageOperation.__teaqlFields.CREATE_TIME_PROPERTY.member);
        return this;
    }

    groupByCreateTimeAs(retName: string): this {
        this.query.groupBy(UsageOperation.__teaqlFields.CREATE_TIME_PROPERTY.member, retName);
        return this;
    }
    groupByUpdateTime(): this {
        this.query.groupBy(UsageOperation.__teaqlFields.UPDATE_TIME_PROPERTY.member);
        return this;
    }

    groupByUpdateTimeAs(retName: string): this {
        this.query.groupBy(UsageOperation.__teaqlFields.UPDATE_TIME_PROPERTY.member, retName);
        return this;
    }
    groupByVersion(): this {
        this.query.groupBy(UsageOperation.__teaqlFields.VERSION_PROPERTY.member);
        return this;
    }

    groupByVersionAs(retName: string): this {
        this.query.groupBy(UsageOperation.__teaqlFields.VERSION_PROPERTY.member, retName);
        return this;
    }

    // --- Facets ---
    facetByUsageWindowAs(
        facetName: string,
        request: { readonly entityName: "UsageWindow"; toQuery(): SelectQuery },
        includeAllFacets = true,
    ): this {
        this.query.facetBy(facetName, UsageOperation.__teaqlFields.USAGE_WINDOW_PROPERTY.member, request, includeAllFacets,
            { kind: "facet", method: "facetByUsageWindowAs", relation: UsageOperation.__teaqlFields.USAGE_WINDOW_PROPERTY.member, alias: facetName });
        return this;
    }

    facetByBillingPlatformAs(
        facetName: string,
        request: { readonly entityName: "BillingPlatform"; toQuery(): SelectQuery },
        includeAllFacets = true,
    ): this {
        this.query.facetBy(facetName, UsageOperation.__teaqlFields.BILLING_PLATFORM_PROPERTY.member, request, includeAllFacets,
            { kind: "facet", method: "facetByBillingPlatformAs", relation: UsageOperation.__teaqlFields.BILLING_PLATFORM_PROPERTY.member, alias: facetName });
        return this;
    }


    private async executeForListInternal(context: UserContext): Promise<SmartList<UsageOperation>> {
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
            row instanceof UsageOperation
                ? row
                : UsageOperation.fromRecord(row as Record<string, unknown>, new EntityRoot()));
        const result = new SmartList<UsageOperation>(data);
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
    ): Promise<SmartList<UsageOperation>> {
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
        const data = new SmartList<UsageOperation>(aggregateOnly ? [] : rows.map((row: unknown) =>
            row instanceof UsageOperation
                ? row
                : UsageOperation.fromRecord(row as Record<string, unknown>, new EntityRoot())));
        if (aggregateOnly && rows[0]) Object.assign(data.aggregations, rows[0]);
        data.totalCount = totalCount;
        if (this._pageCountAlias !== undefined) data.aggregations[this._pageCountAlias] = totalCount;
        if (this.query.facets.length > 0) {
            data.facets = await executeRelationFacets(
                service, (query: any) => context.prepareQuery(query), preparedQuery, preparedQuery.facets);
        }
        return data;
    }

    private executeForStreamInternal(context: UserContext, chunkSize: number): AsyncIterable<UsageOperation> {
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
                    yield entity instanceof UsageOperation
                        ? entity
                        : UsageOperation.fromRecord(entity as Record<string, unknown>, new EntityRoot());
                }
            }
        })();
    }

    private ensureIntent(): void {
        // Runtime owns validation, Unicode whitespace rules and typed diagnostics.
        new QueryIntent(this._comment, this._purpose);
    }

}

export class ExecutableUsageOperationRequest {
    constructor(
        private readonly execute: (context: UserContext) => Promise<SmartList<UsageOperation>>,
        private readonly executeRows: (context: UserContext) => Promise<SmartList<Record<string, unknown>>>,
        private readonly stream: (context: UserContext, chunkSize: number) => AsyncIterable<UsageOperation>,
        private readonly limitOne: () => void,
        private readonly addComment: (comment: string) => void,
        private readonly ensureIntent: () => void,
    ) {}

    comment(c: string): this {
        this.addComment(c);
        return this;
    }

    async newEntity(context: UserContext): Promise<UsageOperation> {
        this.ensureIntent();
        if (!(context instanceof UserContext)) throw new TypeError("UserContext is required for creation");
        return UsageOperation.teaqlCreate(context);
    }

    executeForList(context: UserContext): Promise<SmartList<UsageOperation>> {
        this.ensureIntent();
        return this.execute(context);
    }

    executeForRows(context: UserContext): Promise<SmartList<Record<string, unknown>>> {
        this.ensureIntent();
        return this.executeRows(context);
    }

    executeForStream(context: UserContext, chunkSize = 1000): AsyncIterable<UsageOperation> {
        this.ensureIntent();
        return this.stream(context, chunkSize);
    }

    async executeForOne(context: UserContext): Promise<UsageOperation | undefined> {
        this.limitOne();
        return (await this.executeForList(context))[0];
    }
}