import { EntityRoot, SelectQuery, SmartList, TeaQLDataService, UserContext, executeRelationFacets } from '../../teaql-ts';
import { StoredAsset } from '../models/StoredAsset';
import { mergeGeneratedScalarSearch, DynamicSearchWarning, QueryIntent } from 'teaql-ts';
import type { Decimal, Long, LocalTime } from 'teaql-ts';
import { GENERATED_SEARCH_MODELS } from '../../generated-search-models';



export class StoredAssetRequest {
    private query: SelectQuery;
    private filters: any[] = [];
    private _purpose: string | undefined;
    private _comment: string | undefined;
    private _pageCountAlias: string | undefined;
    private _pageCountMethod: "count" | "countAs" | undefined;
    private _dynamicSearchWarnings: DynamicSearchWarning[] = [];

    constructor(minimal = false) {
        this.query = new SelectQuery("StoredAsset");
        this.filters.push({ version: { "$gte": 1 } });
        if (minimal) {
            this.selectId();
            this.selectVersion();
        }
        else this.selectSelfFields();
    }

    get entityName(): "StoredAsset" {
        return "StoredAsset";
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

    purpose(p: string): ExecutableStoredAssetRequest {
        this.query.purpose(p);
        this._purpose = p;
        return new ExecutableStoredAssetRequest(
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
        this.query.select([StoredAsset.__teaqlFields.ID_PROPERTY.member, StoredAsset.__teaqlFields.STORAGE_ACCOUNT_PROPERTY.member, StoredAsset.__teaqlFields.BILLING_PLATFORM_PROPERTY.member, StoredAsset.__teaqlFields.OBJECT_KEY_PROPERTY.member, StoredAsset.__teaqlFields.CONTENT_KIND_PROPERTY.member, StoredAsset.__teaqlFields.BYTE_COUNT_PROPERTY.member, StoredAsset.__teaqlFields.RETENTION_STATE_PROPERTY.member, StoredAsset.__teaqlFields.RECOVER_UNTIL_PROPERTY.member, StoredAsset.__teaqlFields.CREATE_TIME_PROPERTY.member, StoredAsset.__teaqlFields.UPDATE_TIME_PROPERTY.member, StoredAsset.__teaqlFields.VERSION_PROPERTY.member]);
        return this;
    }

    selectId(): this {
        this.query.select([StoredAsset.__teaqlFields.ID_PROPERTY.member]);
        return this;
    }



    selectObjectKey(): this {
        this.query.select([StoredAsset.__teaqlFields.OBJECT_KEY_PROPERTY.member]);
        return this;
    }

    selectContentKind(): this {
        this.query.select([StoredAsset.__teaqlFields.CONTENT_KIND_PROPERTY.member]);
        return this;
    }

    selectByteCount(): this {
        this.query.select([StoredAsset.__teaqlFields.BYTE_COUNT_PROPERTY.member]);
        return this;
    }

    selectRetentionState(): this {
        this.query.select([StoredAsset.__teaqlFields.RETENTION_STATE_PROPERTY.member]);
        return this;
    }

    selectRecoverUntil(): this {
        this.query.select([StoredAsset.__teaqlFields.RECOVER_UNTIL_PROPERTY.member]);
        return this;
    }

    selectCreateTime(): this {
        this.query.select([StoredAsset.__teaqlFields.CREATE_TIME_PROPERTY.member]);
        return this;
    }

    selectUpdateTime(): this {
        this.query.select([StoredAsset.__teaqlFields.UPDATE_TIME_PROPERTY.member]);
        return this;
    }

    selectVersion(): this {
        this.query.select([StoredAsset.__teaqlFields.VERSION_PROPERTY.member]);
        return this;
    }


    selectStorageAccountWith(request: { readonly entityName: "StorageAccount"; toQuery(): SelectQuery }): this {
        this.query.select([StoredAsset.__teaqlFields.STORAGE_ACCOUNT_PROPERTY.member]);
        this.query.relationQuery(
            StoredAsset.__teaqlFields.STORAGE_ACCOUNT_PROPERTY.member, request.toQuery(), StoredAsset.__teaqlFields.STORAGE_ACCOUNT_PROPERTY.member, "id", false,
            { kind: "relation-select", method: "selectStorageAccountWith", relation: StoredAsset.__teaqlFields.STORAGE_ACCOUNT_PROPERTY.member });
        return this;
    }
    selectBillingPlatformWith(request: { readonly entityName: "BillingPlatform"; toQuery(): SelectQuery }): this {
        this.query.select([StoredAsset.__teaqlFields.BILLING_PLATFORM_PROPERTY.member]);
        this.query.relationQuery(
            StoredAsset.__teaqlFields.BILLING_PLATFORM_PROPERTY.member, request.toQuery(), StoredAsset.__teaqlFields.BILLING_PLATFORM_PROPERTY.member, "id", false,
            { kind: "relation-select", method: "selectBillingPlatformWith", relation: StoredAsset.__teaqlFields.BILLING_PLATFORM_PROPERTY.member });
        return this;
    }

    withStorageAccountMatching(request: { readonly entityName: "StorageAccount"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [StoredAsset.__teaqlFields.STORAGE_ACCOUNT_PROPERTY.member]: {
                "$inSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }

    withoutStorageAccountMatching(request: { readonly entityName: "StorageAccount"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [StoredAsset.__teaqlFields.STORAGE_ACCOUNT_PROPERTY.member]: {
                "$notInSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }
    withBillingPlatformMatching(request: { readonly entityName: "BillingPlatform"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [StoredAsset.__teaqlFields.BILLING_PLATFORM_PROPERTY.member]: {
                "$inSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }

    withoutBillingPlatformMatching(request: { readonly entityName: "BillingPlatform"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [StoredAsset.__teaqlFields.BILLING_PLATFORM_PROPERTY.member]: {
                "$notInSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }




        withIdIs(val: string): this {
            this.filters.push({ [StoredAsset.__teaqlFields.ID_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withIdIsNot(val: string): this {
            this.filters.push({ [StoredAsset.__teaqlFields.ID_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withIdIn(...vals: string[]): this {
            this.filters.push({ [StoredAsset.__teaqlFields.ID_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withIdNotIn(...vals: string[]): this {
            this.filters.push({ [StoredAsset.__teaqlFields.ID_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withIdGreaterThan(val: string): this {
            this.filters.push({ [StoredAsset.__teaqlFields.ID_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withIdGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [StoredAsset.__teaqlFields.ID_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withIdLessThan(val: string): this {
            this.filters.push({ [StoredAsset.__teaqlFields.ID_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withIdLessThanOrEqualTo(val: string): this {
            this.filters.push({ [StoredAsset.__teaqlFields.ID_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withIdBetween(lower: string, upper: string): this {
            this.filters.push({ [StoredAsset.__teaqlFields.ID_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withIdIsKnown(): this {
            this.filters.push({ [StoredAsset.__teaqlFields.ID_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withIdIsUnknown(): this {
            this.filters.push({ [StoredAsset.__teaqlFields.ID_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        filterByStorageAccount(val: any): this {
            this.filters.push({ [StoredAsset.__teaqlFields.STORAGE_ACCOUNT_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        filterByStorageAccountIn(...vals: any[]): this {
            this.filters.push({ [StoredAsset.__teaqlFields.STORAGE_ACCOUNT_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withStorageAccountIsKnown(): this {
            this.filters.push({ [StoredAsset.__teaqlFields.STORAGE_ACCOUNT_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withStorageAccountIsUnknown(): this {
            this.filters.push({ [StoredAsset.__teaqlFields.STORAGE_ACCOUNT_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        filterByBillingPlatform(val: any): this {
            this.filters.push({ [StoredAsset.__teaqlFields.BILLING_PLATFORM_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        filterByBillingPlatformIn(...vals: any[]): this {
            this.filters.push({ [StoredAsset.__teaqlFields.BILLING_PLATFORM_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withBillingPlatformIsKnown(): this {
            this.filters.push({ [StoredAsset.__teaqlFields.BILLING_PLATFORM_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withBillingPlatformIsUnknown(): this {
            this.filters.push({ [StoredAsset.__teaqlFields.BILLING_PLATFORM_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withObjectKeyContaining(val: string): this {
            this.filters.push({ [StoredAsset.__teaqlFields.OBJECT_KEY_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withObjectKeyIs(val: string): this {
            this.filters.push({ [StoredAsset.__teaqlFields.OBJECT_KEY_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withObjectKeyIsNot(val: string): this {
            this.filters.push({ [StoredAsset.__teaqlFields.OBJECT_KEY_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withObjectKeyIn(...vals: string[]): this {
            this.filters.push({ [StoredAsset.__teaqlFields.OBJECT_KEY_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withObjectKeyNotIn(...vals: string[]): this {
            this.filters.push({ [StoredAsset.__teaqlFields.OBJECT_KEY_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withObjectKeyGreaterThan(val: string): this {
            this.filters.push({ [StoredAsset.__teaqlFields.OBJECT_KEY_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withObjectKeyGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [StoredAsset.__teaqlFields.OBJECT_KEY_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withObjectKeyLessThan(val: string): this {
            this.filters.push({ [StoredAsset.__teaqlFields.OBJECT_KEY_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withObjectKeyLessThanOrEqualTo(val: string): this {
            this.filters.push({ [StoredAsset.__teaqlFields.OBJECT_KEY_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withObjectKeyBetween(lower: string, upper: string): this {
            this.filters.push({ [StoredAsset.__teaqlFields.OBJECT_KEY_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withObjectKeyIsKnown(): this {
            this.filters.push({ [StoredAsset.__teaqlFields.OBJECT_KEY_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withObjectKeyIsUnknown(): this {
            this.filters.push({ [StoredAsset.__teaqlFields.OBJECT_KEY_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withObjectKeyNotContaining(val: string): this {
            this.filters.push({ [StoredAsset.__teaqlFields.OBJECT_KEY_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withObjectKeyStartingWith(val: string): this {
            this.filters.push({ [StoredAsset.__teaqlFields.OBJECT_KEY_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withObjectKeyNotStartingWith(val: string): this {
            this.filters.push({ [StoredAsset.__teaqlFields.OBJECT_KEY_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withObjectKeyEndingWith(val: string): this {
            this.filters.push({ [StoredAsset.__teaqlFields.OBJECT_KEY_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withObjectKeyNotEndingWith(val: string): this {
            this.filters.push({ [StoredAsset.__teaqlFields.OBJECT_KEY_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withObjectKeySoundingLike(val: string): this {
            this.filters.push({ [StoredAsset.__teaqlFields.OBJECT_KEY_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withContentKindContaining(val: string): this {
            this.filters.push({ [StoredAsset.__teaqlFields.CONTENT_KIND_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withContentKindIs(val: string): this {
            this.filters.push({ [StoredAsset.__teaqlFields.CONTENT_KIND_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withContentKindIsNot(val: string): this {
            this.filters.push({ [StoredAsset.__teaqlFields.CONTENT_KIND_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withContentKindIn(...vals: string[]): this {
            this.filters.push({ [StoredAsset.__teaqlFields.CONTENT_KIND_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withContentKindNotIn(...vals: string[]): this {
            this.filters.push({ [StoredAsset.__teaqlFields.CONTENT_KIND_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withContentKindGreaterThan(val: string): this {
            this.filters.push({ [StoredAsset.__teaqlFields.CONTENT_KIND_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withContentKindGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [StoredAsset.__teaqlFields.CONTENT_KIND_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withContentKindLessThan(val: string): this {
            this.filters.push({ [StoredAsset.__teaqlFields.CONTENT_KIND_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withContentKindLessThanOrEqualTo(val: string): this {
            this.filters.push({ [StoredAsset.__teaqlFields.CONTENT_KIND_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withContentKindBetween(lower: string, upper: string): this {
            this.filters.push({ [StoredAsset.__teaqlFields.CONTENT_KIND_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withContentKindIsKnown(): this {
            this.filters.push({ [StoredAsset.__teaqlFields.CONTENT_KIND_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withContentKindIsUnknown(): this {
            this.filters.push({ [StoredAsset.__teaqlFields.CONTENT_KIND_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withContentKindNotContaining(val: string): this {
            this.filters.push({ [StoredAsset.__teaqlFields.CONTENT_KIND_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withContentKindStartingWith(val: string): this {
            this.filters.push({ [StoredAsset.__teaqlFields.CONTENT_KIND_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withContentKindNotStartingWith(val: string): this {
            this.filters.push({ [StoredAsset.__teaqlFields.CONTENT_KIND_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withContentKindEndingWith(val: string): this {
            this.filters.push({ [StoredAsset.__teaqlFields.CONTENT_KIND_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withContentKindNotEndingWith(val: string): this {
            this.filters.push({ [StoredAsset.__teaqlFields.CONTENT_KIND_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withContentKindSoundingLike(val: string): this {
            this.filters.push({ [StoredAsset.__teaqlFields.CONTENT_KIND_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withByteCountIs(val: number): this {
            this.filters.push({ [StoredAsset.__teaqlFields.BYTE_COUNT_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withByteCountIsNot(val: number): this {
            this.filters.push({ [StoredAsset.__teaqlFields.BYTE_COUNT_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withByteCountIn(...vals: number[]): this {
            this.filters.push({ [StoredAsset.__teaqlFields.BYTE_COUNT_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withByteCountNotIn(...vals: number[]): this {
            this.filters.push({ [StoredAsset.__teaqlFields.BYTE_COUNT_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withByteCountGreaterThan(val: number): this {
            this.filters.push({ [StoredAsset.__teaqlFields.BYTE_COUNT_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withByteCountGreaterThanOrEqualTo(val: number): this {
            this.filters.push({ [StoredAsset.__teaqlFields.BYTE_COUNT_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withByteCountLessThan(val: number): this {
            this.filters.push({ [StoredAsset.__teaqlFields.BYTE_COUNT_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withByteCountLessThanOrEqualTo(val: number): this {
            this.filters.push({ [StoredAsset.__teaqlFields.BYTE_COUNT_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withByteCountBetween(lower: number, upper: number): this {
            this.filters.push({ [StoredAsset.__teaqlFields.BYTE_COUNT_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withByteCountIsKnown(): this {
            this.filters.push({ [StoredAsset.__teaqlFields.BYTE_COUNT_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withByteCountIsUnknown(): this {
            this.filters.push({ [StoredAsset.__teaqlFields.BYTE_COUNT_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withRetentionStateContaining(val: string): this {
            this.filters.push({ [StoredAsset.__teaqlFields.RETENTION_STATE_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withRetentionStateIs(val: string): this {
            this.filters.push({ [StoredAsset.__teaqlFields.RETENTION_STATE_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withRetentionStateIsNot(val: string): this {
            this.filters.push({ [StoredAsset.__teaqlFields.RETENTION_STATE_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withRetentionStateIn(...vals: string[]): this {
            this.filters.push({ [StoredAsset.__teaqlFields.RETENTION_STATE_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withRetentionStateNotIn(...vals: string[]): this {
            this.filters.push({ [StoredAsset.__teaqlFields.RETENTION_STATE_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withRetentionStateGreaterThan(val: string): this {
            this.filters.push({ [StoredAsset.__teaqlFields.RETENTION_STATE_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withRetentionStateGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [StoredAsset.__teaqlFields.RETENTION_STATE_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withRetentionStateLessThan(val: string): this {
            this.filters.push({ [StoredAsset.__teaqlFields.RETENTION_STATE_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withRetentionStateLessThanOrEqualTo(val: string): this {
            this.filters.push({ [StoredAsset.__teaqlFields.RETENTION_STATE_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withRetentionStateBetween(lower: string, upper: string): this {
            this.filters.push({ [StoredAsset.__teaqlFields.RETENTION_STATE_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withRetentionStateIsKnown(): this {
            this.filters.push({ [StoredAsset.__teaqlFields.RETENTION_STATE_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withRetentionStateIsUnknown(): this {
            this.filters.push({ [StoredAsset.__teaqlFields.RETENTION_STATE_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withRetentionStateNotContaining(val: string): this {
            this.filters.push({ [StoredAsset.__teaqlFields.RETENTION_STATE_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withRetentionStateStartingWith(val: string): this {
            this.filters.push({ [StoredAsset.__teaqlFields.RETENTION_STATE_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withRetentionStateNotStartingWith(val: string): this {
            this.filters.push({ [StoredAsset.__teaqlFields.RETENTION_STATE_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withRetentionStateEndingWith(val: string): this {
            this.filters.push({ [StoredAsset.__teaqlFields.RETENTION_STATE_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withRetentionStateNotEndingWith(val: string): this {
            this.filters.push({ [StoredAsset.__teaqlFields.RETENTION_STATE_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withRetentionStateSoundingLike(val: string): this {
            this.filters.push({ [StoredAsset.__teaqlFields.RETENTION_STATE_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withRecoverUntilContaining(val: string): this {
            this.filters.push({ [StoredAsset.__teaqlFields.RECOVER_UNTIL_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withRecoverUntilIs(val: string): this {
            this.filters.push({ [StoredAsset.__teaqlFields.RECOVER_UNTIL_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withRecoverUntilIsNot(val: string): this {
            this.filters.push({ [StoredAsset.__teaqlFields.RECOVER_UNTIL_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withRecoverUntilIn(...vals: string[]): this {
            this.filters.push({ [StoredAsset.__teaqlFields.RECOVER_UNTIL_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withRecoverUntilNotIn(...vals: string[]): this {
            this.filters.push({ [StoredAsset.__teaqlFields.RECOVER_UNTIL_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withRecoverUntilGreaterThan(val: string): this {
            this.filters.push({ [StoredAsset.__teaqlFields.RECOVER_UNTIL_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withRecoverUntilGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [StoredAsset.__teaqlFields.RECOVER_UNTIL_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withRecoverUntilLessThan(val: string): this {
            this.filters.push({ [StoredAsset.__teaqlFields.RECOVER_UNTIL_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withRecoverUntilLessThanOrEqualTo(val: string): this {
            this.filters.push({ [StoredAsset.__teaqlFields.RECOVER_UNTIL_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withRecoverUntilBetween(lower: string, upper: string): this {
            this.filters.push({ [StoredAsset.__teaqlFields.RECOVER_UNTIL_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withRecoverUntilIsKnown(): this {
            this.filters.push({ [StoredAsset.__teaqlFields.RECOVER_UNTIL_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withRecoverUntilIsUnknown(): this {
            this.filters.push({ [StoredAsset.__teaqlFields.RECOVER_UNTIL_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withRecoverUntilNotContaining(val: string): this {
            this.filters.push({ [StoredAsset.__teaqlFields.RECOVER_UNTIL_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withRecoverUntilStartingWith(val: string): this {
            this.filters.push({ [StoredAsset.__teaqlFields.RECOVER_UNTIL_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withRecoverUntilNotStartingWith(val: string): this {
            this.filters.push({ [StoredAsset.__teaqlFields.RECOVER_UNTIL_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withRecoverUntilEndingWith(val: string): this {
            this.filters.push({ [StoredAsset.__teaqlFields.RECOVER_UNTIL_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withRecoverUntilNotEndingWith(val: string): this {
            this.filters.push({ [StoredAsset.__teaqlFields.RECOVER_UNTIL_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withRecoverUntilSoundingLike(val: string): this {
            this.filters.push({ [StoredAsset.__teaqlFields.RECOVER_UNTIL_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withCreateTimeIs(val: unknown): this {
            this.filters.push({ [StoredAsset.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withCreateTimeIsNot(val: unknown): this {
            this.filters.push({ [StoredAsset.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withCreateTimeIn(...vals: unknown[]): this {
            this.filters.push({ [StoredAsset.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withCreateTimeNotIn(...vals: unknown[]): this {
            this.filters.push({ [StoredAsset.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withCreateTimeGreaterThan(val: unknown): this {
            this.filters.push({ [StoredAsset.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withCreateTimeGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [StoredAsset.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withCreateTimeLessThan(val: unknown): this {
            this.filters.push({ [StoredAsset.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withCreateTimeLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [StoredAsset.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withCreateTimeBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [StoredAsset.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withCreateTimeIsKnown(): this {
            this.filters.push({ [StoredAsset.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withCreateTimeIsUnknown(): this {
            this.filters.push({ [StoredAsset.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withUpdateTimeIs(val: unknown): this {
            this.filters.push({ [StoredAsset.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withUpdateTimeIsNot(val: unknown): this {
            this.filters.push({ [StoredAsset.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withUpdateTimeIn(...vals: unknown[]): this {
            this.filters.push({ [StoredAsset.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withUpdateTimeNotIn(...vals: unknown[]): this {
            this.filters.push({ [StoredAsset.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withUpdateTimeGreaterThan(val: unknown): this {
            this.filters.push({ [StoredAsset.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withUpdateTimeGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [StoredAsset.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withUpdateTimeLessThan(val: unknown): this {
            this.filters.push({ [StoredAsset.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withUpdateTimeLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [StoredAsset.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withUpdateTimeBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [StoredAsset.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withUpdateTimeIsKnown(): this {
            this.filters.push({ [StoredAsset.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withUpdateTimeIsUnknown(): this {
            this.filters.push({ [StoredAsset.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withVersionIs(val: unknown): this {
            this.filters.push({ [StoredAsset.__teaqlFields.VERSION_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withVersionIsNot(val: unknown): this {
            this.filters.push({ [StoredAsset.__teaqlFields.VERSION_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withVersionIn(...vals: unknown[]): this {
            this.filters.push({ [StoredAsset.__teaqlFields.VERSION_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withVersionNotIn(...vals: unknown[]): this {
            this.filters.push({ [StoredAsset.__teaqlFields.VERSION_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withVersionGreaterThan(val: unknown): this {
            this.filters.push({ [StoredAsset.__teaqlFields.VERSION_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withVersionGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [StoredAsset.__teaqlFields.VERSION_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withVersionLessThan(val: unknown): this {
            this.filters.push({ [StoredAsset.__teaqlFields.VERSION_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withVersionLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [StoredAsset.__teaqlFields.VERSION_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withVersionBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [StoredAsset.__teaqlFields.VERSION_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withVersionIsKnown(): this {
            this.filters.push({ [StoredAsset.__teaqlFields.VERSION_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withVersionIsUnknown(): this {
            this.filters.push({ [StoredAsset.__teaqlFields.VERSION_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

    orderByIdAscending(): this {
        this.query.orderBy(StoredAsset.__teaqlFields.ID_PROPERTY.member, "asc");
        return this;
    }

    orderByIdDescending(): this {
        this.query.orderBy(StoredAsset.__teaqlFields.ID_PROPERTY.member, "desc");
        return this;
    }



    orderByObjectKeyAscending(): this {
        this.query.orderBy(StoredAsset.__teaqlFields.OBJECT_KEY_PROPERTY.member, "asc");
        return this;
    }

    orderByObjectKeyDescending(): this {
        this.query.orderBy(StoredAsset.__teaqlFields.OBJECT_KEY_PROPERTY.member, "desc");
        return this;
    }

    orderByContentKindAscending(): this {
        this.query.orderBy(StoredAsset.__teaqlFields.CONTENT_KIND_PROPERTY.member, "asc");
        return this;
    }

    orderByContentKindDescending(): this {
        this.query.orderBy(StoredAsset.__teaqlFields.CONTENT_KIND_PROPERTY.member, "desc");
        return this;
    }

    orderByByteCountAscending(): this {
        this.query.orderBy(StoredAsset.__teaqlFields.BYTE_COUNT_PROPERTY.member, "asc");
        return this;
    }

    orderByByteCountDescending(): this {
        this.query.orderBy(StoredAsset.__teaqlFields.BYTE_COUNT_PROPERTY.member, "desc");
        return this;
    }

    orderByRetentionStateAscending(): this {
        this.query.orderBy(StoredAsset.__teaqlFields.RETENTION_STATE_PROPERTY.member, "asc");
        return this;
    }

    orderByRetentionStateDescending(): this {
        this.query.orderBy(StoredAsset.__teaqlFields.RETENTION_STATE_PROPERTY.member, "desc");
        return this;
    }

    orderByRecoverUntilAscending(): this {
        this.query.orderBy(StoredAsset.__teaqlFields.RECOVER_UNTIL_PROPERTY.member, "asc");
        return this;
    }

    orderByRecoverUntilDescending(): this {
        this.query.orderBy(StoredAsset.__teaqlFields.RECOVER_UNTIL_PROPERTY.member, "desc");
        return this;
    }

    orderByCreateTimeAscending(): this {
        this.query.orderBy(StoredAsset.__teaqlFields.CREATE_TIME_PROPERTY.member, "asc");
        return this;
    }

    orderByCreateTimeDescending(): this {
        this.query.orderBy(StoredAsset.__teaqlFields.CREATE_TIME_PROPERTY.member, "desc");
        return this;
    }

    orderByUpdateTimeAscending(): this {
        this.query.orderBy(StoredAsset.__teaqlFields.UPDATE_TIME_PROPERTY.member, "asc");
        return this;
    }

    orderByUpdateTimeDescending(): this {
        this.query.orderBy(StoredAsset.__teaqlFields.UPDATE_TIME_PROPERTY.member, "desc");
        return this;
    }

    orderByVersionAscending(): this {
        this.query.orderBy(StoredAsset.__teaqlFields.VERSION_PROPERTY.member, "asc");
        return this;
    }

    orderByVersionDescending(): this {
        this.query.orderBy(StoredAsset.__teaqlFields.VERSION_PROPERTY.member, "desc");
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

    minByteCount(): this {
        return this.minByteCountAs("minOfByteCount");
    }

    minByteCountAs(retName: string): this {
        this.query.aggregate("min", StoredAsset.__teaqlFields.BYTE_COUNT_PROPERTY.member, retName);
        return this;
    }
    maxByteCount(): this {
        return this.maxByteCountAs("maxOfByteCount");
    }

    maxByteCountAs(retName: string): this {
        this.query.aggregate("max", StoredAsset.__teaqlFields.BYTE_COUNT_PROPERTY.member, retName);
        return this;
    }
    sumByteCount(): this {
        return this.sumByteCountAs("sumOfByteCount");
    }

    sumByteCountAs(retName: string): this {
        this.query.aggregate("sum", StoredAsset.__teaqlFields.BYTE_COUNT_PROPERTY.member, retName);
        return this;
    }
    avgByteCount(): this {
        return this.avgByteCountAs("avgOfByteCount");
    }

    avgByteCountAs(retName: string): this {
        this.query.aggregate("avg", StoredAsset.__teaqlFields.BYTE_COUNT_PROPERTY.member, retName);
        return this;
    }
    standardDeviationByteCount(): this {
        return this.standardDeviationByteCountAs("standardDeviationOfByteCount");
    }

    standardDeviationByteCountAs(retName: string): this {
        this.query.aggregate("stddev", StoredAsset.__teaqlFields.BYTE_COUNT_PROPERTY.member, retName);
        return this;
    }
    squareRootOfPopulationStandardDeviationByteCount(): this {
        return this.squareRootOfPopulationStandardDeviationByteCountAs("squareRootOfPopulationStandardDeviationOfByteCount");
    }

    squareRootOfPopulationStandardDeviationByteCountAs(retName: string): this {
        this.query.aggregate("stddev_pop", StoredAsset.__teaqlFields.BYTE_COUNT_PROPERTY.member, retName);
        return this;
    }
    sampleVarianceByteCount(): this {
        return this.sampleVarianceByteCountAs("sampleVarianceOfByteCount");
    }

    sampleVarianceByteCountAs(retName: string): this {
        this.query.aggregate("var_samp", StoredAsset.__teaqlFields.BYTE_COUNT_PROPERTY.member, retName);
        return this;
    }
    samplePopulationVarianceByteCount(): this {
        return this.samplePopulationVarianceByteCountAs("samplePopulationVarianceOfByteCount");
    }

    samplePopulationVarianceByteCountAs(retName: string): this {
        this.query.aggregate("var_pop", StoredAsset.__teaqlFields.BYTE_COUNT_PROPERTY.member, retName);
        return this;
    }

    // --- Group By ---
    groupById(): this {
        this.query.groupBy(StoredAsset.__teaqlFields.ID_PROPERTY.member);
        return this;
    }

    groupByIdAs(retName: string): this {
        this.query.groupBy(StoredAsset.__teaqlFields.ID_PROPERTY.member, retName);
        return this;
    }
    groupByStorageAccount(): this {
        this.query.groupBy(StoredAsset.__teaqlFields.STORAGE_ACCOUNT_PROPERTY.member);
        return this;
    }

    groupByStorageAccountAs(retName: string): this {
        this.query.groupBy(StoredAsset.__teaqlFields.STORAGE_ACCOUNT_PROPERTY.member, retName);
        return this;
    }
    groupByBillingPlatform(): this {
        this.query.groupBy(StoredAsset.__teaqlFields.BILLING_PLATFORM_PROPERTY.member);
        return this;
    }

    groupByBillingPlatformAs(retName: string): this {
        this.query.groupBy(StoredAsset.__teaqlFields.BILLING_PLATFORM_PROPERTY.member, retName);
        return this;
    }
    groupByObjectKey(): this {
        this.query.groupBy(StoredAsset.__teaqlFields.OBJECT_KEY_PROPERTY.member);
        return this;
    }

    groupByObjectKeyAs(retName: string): this {
        this.query.groupBy(StoredAsset.__teaqlFields.OBJECT_KEY_PROPERTY.member, retName);
        return this;
    }
    groupByContentKind(): this {
        this.query.groupBy(StoredAsset.__teaqlFields.CONTENT_KIND_PROPERTY.member);
        return this;
    }

    groupByContentKindAs(retName: string): this {
        this.query.groupBy(StoredAsset.__teaqlFields.CONTENT_KIND_PROPERTY.member, retName);
        return this;
    }
    groupByByteCount(): this {
        this.query.groupBy(StoredAsset.__teaqlFields.BYTE_COUNT_PROPERTY.member);
        return this;
    }

    groupByByteCountAs(retName: string): this {
        this.query.groupBy(StoredAsset.__teaqlFields.BYTE_COUNT_PROPERTY.member, retName);
        return this;
    }
    groupByRetentionState(): this {
        this.query.groupBy(StoredAsset.__teaqlFields.RETENTION_STATE_PROPERTY.member);
        return this;
    }

    groupByRetentionStateAs(retName: string): this {
        this.query.groupBy(StoredAsset.__teaqlFields.RETENTION_STATE_PROPERTY.member, retName);
        return this;
    }
    groupByRecoverUntil(): this {
        this.query.groupBy(StoredAsset.__teaqlFields.RECOVER_UNTIL_PROPERTY.member);
        return this;
    }

    groupByRecoverUntilAs(retName: string): this {
        this.query.groupBy(StoredAsset.__teaqlFields.RECOVER_UNTIL_PROPERTY.member, retName);
        return this;
    }
    groupByCreateTime(): this {
        this.query.groupBy(StoredAsset.__teaqlFields.CREATE_TIME_PROPERTY.member);
        return this;
    }

    groupByCreateTimeAs(retName: string): this {
        this.query.groupBy(StoredAsset.__teaqlFields.CREATE_TIME_PROPERTY.member, retName);
        return this;
    }
    groupByUpdateTime(): this {
        this.query.groupBy(StoredAsset.__teaqlFields.UPDATE_TIME_PROPERTY.member);
        return this;
    }

    groupByUpdateTimeAs(retName: string): this {
        this.query.groupBy(StoredAsset.__teaqlFields.UPDATE_TIME_PROPERTY.member, retName);
        return this;
    }
    groupByVersion(): this {
        this.query.groupBy(StoredAsset.__teaqlFields.VERSION_PROPERTY.member);
        return this;
    }

    groupByVersionAs(retName: string): this {
        this.query.groupBy(StoredAsset.__teaqlFields.VERSION_PROPERTY.member, retName);
        return this;
    }

    // --- Facets ---
    facetByStorageAccountAs(
        facetName: string,
        request: { readonly entityName: "StorageAccount"; toQuery(): SelectQuery },
        includeAllFacets = true,
    ): this {
        this.query.facetBy(facetName, StoredAsset.__teaqlFields.STORAGE_ACCOUNT_PROPERTY.member, request, includeAllFacets,
            { kind: "facet", method: "facetByStorageAccountAs", relation: StoredAsset.__teaqlFields.STORAGE_ACCOUNT_PROPERTY.member, alias: facetName });
        return this;
    }

    facetByBillingPlatformAs(
        facetName: string,
        request: { readonly entityName: "BillingPlatform"; toQuery(): SelectQuery },
        includeAllFacets = true,
    ): this {
        this.query.facetBy(facetName, StoredAsset.__teaqlFields.BILLING_PLATFORM_PROPERTY.member, request, includeAllFacets,
            { kind: "facet", method: "facetByBillingPlatformAs", relation: StoredAsset.__teaqlFields.BILLING_PLATFORM_PROPERTY.member, alias: facetName });
        return this;
    }


    private async executeForListInternal(context: UserContext): Promise<SmartList<StoredAsset>> {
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
            row instanceof StoredAsset
                ? row
                : StoredAsset.fromRecord(row as Record<string, unknown>, new EntityRoot()));
        const result = new SmartList<StoredAsset>(data);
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
    ): Promise<SmartList<StoredAsset>> {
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
        const data = new SmartList<StoredAsset>(aggregateOnly ? [] : rows.map((row: unknown) =>
            row instanceof StoredAsset
                ? row
                : StoredAsset.fromRecord(row as Record<string, unknown>, new EntityRoot())));
        if (aggregateOnly && rows[0]) Object.assign(data.aggregations, rows[0]);
        data.totalCount = totalCount;
        if (this._pageCountAlias !== undefined) data.aggregations[this._pageCountAlias] = totalCount;
        if (this.query.facets.length > 0) {
            data.facets = await executeRelationFacets(
                service, (query: any) => context.prepareQuery(query), preparedQuery, preparedQuery.facets);
        }
        return data;
    }

    private executeForStreamInternal(context: UserContext, chunkSize: number): AsyncIterable<StoredAsset> {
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
                    yield entity instanceof StoredAsset
                        ? entity
                        : StoredAsset.fromRecord(entity as Record<string, unknown>, new EntityRoot());
                }
            }
        })();
    }

    private ensureIntent(): void {
        // Runtime owns validation, Unicode whitespace rules and typed diagnostics.
        new QueryIntent(this._comment, this._purpose);
    }

}

export class ExecutableStoredAssetRequest {
    constructor(
        private readonly execute: (context: UserContext) => Promise<SmartList<StoredAsset>>,
        private readonly executeRows: (context: UserContext) => Promise<SmartList<Record<string, unknown>>>,
        private readonly stream: (context: UserContext, chunkSize: number) => AsyncIterable<StoredAsset>,
        private readonly limitOne: () => void,
        private readonly addComment: (comment: string) => void,
        private readonly ensureIntent: () => void,
    ) {}

    comment(c: string): this {
        this.addComment(c);
        return this;
    }

    async newEntity(context: UserContext): Promise<StoredAsset> {
        this.ensureIntent();
        if (!(context instanceof UserContext)) throw new TypeError("UserContext is required for creation");
        return StoredAsset.teaqlCreate(context);
    }

    executeForList(context: UserContext): Promise<SmartList<StoredAsset>> {
        this.ensureIntent();
        return this.execute(context);
    }

    executeForRows(context: UserContext): Promise<SmartList<Record<string, unknown>>> {
        this.ensureIntent();
        return this.executeRows(context);
    }

    executeForStream(context: UserContext, chunkSize = 1000): AsyncIterable<StoredAsset> {
        this.ensureIntent();
        return this.stream(context, chunkSize);
    }

    async executeForOne(context: UserContext): Promise<StoredAsset | undefined> {
        this.limitOne();
        return (await this.executeForList(context))[0];
    }
}