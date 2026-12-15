import { EntityRoot, SelectQuery, SmartList, TeaQLDataService, UserContext, executeRelationFacets } from '../../teaql-ts';
import { StorageAccount } from '../models/StorageAccount';
import { mergeGeneratedScalarSearch, DynamicSearchWarning, QueryIntent } from 'teaql-ts';
import type { Decimal, Long, LocalTime } from 'teaql-ts';
import { GENERATED_SEARCH_MODELS } from '../../generated-search-models';



export class StorageAccountRequest {
    private query: SelectQuery;
    private filters: any[] = [];
    private _purpose: string | undefined;
    private _comment: string | undefined;
    private _pageCountAlias: string | undefined;
    private _pageCountMethod: "count" | "countAs" | undefined;
    private _dynamicSearchWarnings: DynamicSearchWarning[] = [];

    constructor(minimal = false) {
        this.query = new SelectQuery("StorageAccount");
        this.filters.push({ version: { "$gte": 1 } });
        if (minimal) {
            this.selectId();
            this.selectVersion();
        }
        else this.selectSelfFields();
    }

    get entityName(): "StorageAccount" {
        return "StorageAccount";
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

    purpose(p: string): ExecutableStorageAccountRequest {
        this.query.purpose(p);
        this._purpose = p;
        return new ExecutableStorageAccountRequest(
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
        this.query.select([StorageAccount.__teaqlFields.ID_PROPERTY.member, StorageAccount.__teaqlFields.BILLING_PLATFORM_PROPERTY.member, StorageAccount.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member, StorageAccount.__teaqlFields.OCCUPIED_BYTES_PROPERTY.member, StorageAccount.__teaqlFields.CREATE_TIME_PROPERTY.member, StorageAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member, StorageAccount.__teaqlFields.VERSION_PROPERTY.member]);
        return this;
    }

    selectId(): this {
        this.query.select([StorageAccount.__teaqlFields.ID_PROPERTY.member]);
        return this;
    }


    selectIamTeamKey(): this {
        this.query.select([StorageAccount.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]);
        return this;
    }

    selectOccupiedBytes(): this {
        this.query.select([StorageAccount.__teaqlFields.OCCUPIED_BYTES_PROPERTY.member]);
        return this;
    }

    selectCreateTime(): this {
        this.query.select([StorageAccount.__teaqlFields.CREATE_TIME_PROPERTY.member]);
        return this;
    }

    selectUpdateTime(): this {
        this.query.select([StorageAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member]);
        return this;
    }

    selectVersion(): this {
        this.query.select([StorageAccount.__teaqlFields.VERSION_PROPERTY.member]);
        return this;
    }


    selectBillingPlatformWith(request: { readonly entityName: "BillingPlatform"; toQuery(): SelectQuery }): this {
        this.query.select([StorageAccount.__teaqlFields.BILLING_PLATFORM_PROPERTY.member]);
        this.query.relationQuery(
            StorageAccount.__teaqlFields.BILLING_PLATFORM_PROPERTY.member, request.toQuery(), StorageAccount.__teaqlFields.BILLING_PLATFORM_PROPERTY.member, "id", false,
            { kind: "relation-select", method: "selectBillingPlatformWith", relation: StorageAccount.__teaqlFields.BILLING_PLATFORM_PROPERTY.member });
        return this;
    }

    withBillingPlatformMatching(request: { readonly entityName: "BillingPlatform"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [StorageAccount.__teaqlFields.BILLING_PLATFORM_PROPERTY.member]: {
                "$inSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }

    withoutBillingPlatformMatching(request: { readonly entityName: "BillingPlatform"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [StorageAccount.__teaqlFields.BILLING_PLATFORM_PROPERTY.member]: {
                "$notInSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }

    selectStoredAssetListWith(request: { readonly entityName: "StoredAsset"; toQuery(): SelectQuery }): this {
        this.query.relationQuery(
            "storedAssetList", request.toQuery(), "id", "storageAccount", true,
            { kind: "relation-select", method: "selectStoredAssetListWith", relation: "storedAssetList" });
        return this;
    }

    haveStoredAssets(): this {
        return this.withStoredAssetListMatching({
            entityName: "StoredAsset",
            toQuery: () => new SelectQuery("StoredAsset"),
        });
    }

    haveNoStoredAssets(): this {
        return this.withoutStoredAssetListMatching({
            entityName: "StoredAsset",
            toQuery: () => new SelectQuery("StoredAsset"),
        });
    }

    withStoredAssetListMatching(request: { readonly entityName: "StoredAsset"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$inSubquery": {
                    query: request.toQuery(), field: "storageAccount",
                },
            },
        });
        return this;
    }

    withoutStoredAssetListMatching(request: { readonly entityName: "StoredAsset"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$notInSubquery": {
                    query: request.toQuery(), field: "storageAccount",
                },
            },
        });
        return this;
    }

    countStoredAssets(): this {
        return this.countStoredAssetsAs("countStoredAssets");
    }

    countStoredAssetsAs(alias: string): this {
        const query = new SelectQuery("StoredAsset").filter({ version: { "$gte": 1 } });
        this.countStoredAssetsWith(alias, { entityName: "StoredAsset", toQuery: () => query });
        this.query.relationAggregates[this.query.relationAggregates.length - 1].operation = {
            kind: "relation-count", method: "countStoredAssetsAs", relation: "storedAssetList", alias };
        return this;
    }

    countStoredAssetsWith(alias: string, child: { readonly entityName: "StoredAsset"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("Count", "id", alias);
        this.query.relationAggregate("storedAssetList", alias, query, true,
            { kind: "relation-count", method: "countStoredAssetsWith", relation: "storedAssetList", alias });
        return this;
    }

    minByteCountOfStoredAssets(): this {
        const query = new SelectQuery("StoredAsset").filter({ version: { "$gte": 1 } });
        return this.minByteCountOfStoredAssetsAs(
            "minOfByteCountOfStoredAssets", { entityName: "StoredAsset", toQuery: () => query });
    }

    minByteCountOfStoredAssetsAs(alias: string, child: { readonly entityName: "StoredAsset"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("min", "byteCount", alias);
        this.query.relationAggregate("storedAssetList", alias, query, true,
            { kind: "aggregate", method: "minByteCountOfStoredAssetsAs", relation: "storedAssetList", alias });
        return this;
    }
    maxByteCountOfStoredAssets(): this {
        const query = new SelectQuery("StoredAsset").filter({ version: { "$gte": 1 } });
        return this.maxByteCountOfStoredAssetsAs(
            "maxOfByteCountOfStoredAssets", { entityName: "StoredAsset", toQuery: () => query });
    }

    maxByteCountOfStoredAssetsAs(alias: string, child: { readonly entityName: "StoredAsset"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("max", "byteCount", alias);
        this.query.relationAggregate("storedAssetList", alias, query, true,
            { kind: "aggregate", method: "maxByteCountOfStoredAssetsAs", relation: "storedAssetList", alias });
        return this;
    }
    sumByteCountOfStoredAssets(): this {
        const query = new SelectQuery("StoredAsset").filter({ version: { "$gte": 1 } });
        return this.sumByteCountOfStoredAssetsAs(
            "sumOfByteCountOfStoredAssets", { entityName: "StoredAsset", toQuery: () => query });
    }

    sumByteCountOfStoredAssetsAs(alias: string, child: { readonly entityName: "StoredAsset"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("sum", "byteCount", alias);
        this.query.relationAggregate("storedAssetList", alias, query, true,
            { kind: "aggregate", method: "sumByteCountOfStoredAssetsAs", relation: "storedAssetList", alias });
        return this;
    }
    avgByteCountOfStoredAssets(): this {
        const query = new SelectQuery("StoredAsset").filter({ version: { "$gte": 1 } });
        return this.avgByteCountOfStoredAssetsAs(
            "avgOfByteCountOfStoredAssets", { entityName: "StoredAsset", toQuery: () => query });
    }

    avgByteCountOfStoredAssetsAs(alias: string, child: { readonly entityName: "StoredAsset"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("avg", "byteCount", alias);
        this.query.relationAggregate("storedAssetList", alias, query, true,
            { kind: "aggregate", method: "avgByteCountOfStoredAssetsAs", relation: "storedAssetList", alias });
        return this;
    }
    standardDeviationByteCountOfStoredAssets(): this {
        const query = new SelectQuery("StoredAsset").filter({ version: { "$gte": 1 } });
        return this.standardDeviationByteCountOfStoredAssetsAs(
            "standardDeviationOfByteCountOfStoredAssets", { entityName: "StoredAsset", toQuery: () => query });
    }

    standardDeviationByteCountOfStoredAssetsAs(alias: string, child: { readonly entityName: "StoredAsset"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev", "byteCount", alias);
        this.query.relationAggregate("storedAssetList", alias, query, true,
            { kind: "aggregate", method: "standardDeviationByteCountOfStoredAssetsAs", relation: "storedAssetList", alias });
        return this;
    }
    squareRootOfPopulationStandardDeviationByteCountOfStoredAssets(): this {
        const query = new SelectQuery("StoredAsset").filter({ version: { "$gte": 1 } });
        return this.squareRootOfPopulationStandardDeviationByteCountOfStoredAssetsAs(
            "squareRootOfPopulationStandardDeviationOfByteCountOfStoredAssets", { entityName: "StoredAsset", toQuery: () => query });
    }

    squareRootOfPopulationStandardDeviationByteCountOfStoredAssetsAs(alias: string, child: { readonly entityName: "StoredAsset"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev_pop", "byteCount", alias);
        this.query.relationAggregate("storedAssetList", alias, query, true,
            { kind: "aggregate", method: "squareRootOfPopulationStandardDeviationByteCountOfStoredAssetsAs", relation: "storedAssetList", alias });
        return this;
    }
    sampleVarianceByteCountOfStoredAssets(): this {
        const query = new SelectQuery("StoredAsset").filter({ version: { "$gte": 1 } });
        return this.sampleVarianceByteCountOfStoredAssetsAs(
            "sampleVarianceOfByteCountOfStoredAssets", { entityName: "StoredAsset", toQuery: () => query });
    }

    sampleVarianceByteCountOfStoredAssetsAs(alias: string, child: { readonly entityName: "StoredAsset"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_samp", "byteCount", alias);
        this.query.relationAggregate("storedAssetList", alias, query, true,
            { kind: "aggregate", method: "sampleVarianceByteCountOfStoredAssetsAs", relation: "storedAssetList", alias });
        return this;
    }
    samplePopulationVarianceByteCountOfStoredAssets(): this {
        const query = new SelectQuery("StoredAsset").filter({ version: { "$gte": 1 } });
        return this.samplePopulationVarianceByteCountOfStoredAssetsAs(
            "samplePopulationVarianceOfByteCountOfStoredAssets", { entityName: "StoredAsset", toQuery: () => query });
    }

    samplePopulationVarianceByteCountOfStoredAssetsAs(alias: string, child: { readonly entityName: "StoredAsset"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_pop", "byteCount", alias);
        this.query.relationAggregate("storedAssetList", alias, query, true,
            { kind: "aggregate", method: "samplePopulationVarianceByteCountOfStoredAssetsAs", relation: "storedAssetList", alias });
        return this;
    }

        withIdIs(val: string): this {
            this.filters.push({ [StorageAccount.__teaqlFields.ID_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withIdIsNot(val: string): this {
            this.filters.push({ [StorageAccount.__teaqlFields.ID_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withIdIn(...vals: string[]): this {
            this.filters.push({ [StorageAccount.__teaqlFields.ID_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withIdNotIn(...vals: string[]): this {
            this.filters.push({ [StorageAccount.__teaqlFields.ID_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withIdGreaterThan(val: string): this {
            this.filters.push({ [StorageAccount.__teaqlFields.ID_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withIdGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [StorageAccount.__teaqlFields.ID_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withIdLessThan(val: string): this {
            this.filters.push({ [StorageAccount.__teaqlFields.ID_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withIdLessThanOrEqualTo(val: string): this {
            this.filters.push({ [StorageAccount.__teaqlFields.ID_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withIdBetween(lower: string, upper: string): this {
            this.filters.push({ [StorageAccount.__teaqlFields.ID_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withIdIsKnown(): this {
            this.filters.push({ [StorageAccount.__teaqlFields.ID_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withIdIsUnknown(): this {
            this.filters.push({ [StorageAccount.__teaqlFields.ID_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        filterByBillingPlatform(val: any): this {
            this.filters.push({ [StorageAccount.__teaqlFields.BILLING_PLATFORM_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        filterByBillingPlatformIn(...vals: any[]): this {
            this.filters.push({ [StorageAccount.__teaqlFields.BILLING_PLATFORM_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withBillingPlatformIsKnown(): this {
            this.filters.push({ [StorageAccount.__teaqlFields.BILLING_PLATFORM_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withBillingPlatformIsUnknown(): this {
            this.filters.push({ [StorageAccount.__teaqlFields.BILLING_PLATFORM_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withIamTeamKeyContaining(val: string): this {
            this.filters.push({ [StorageAccount.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withIamTeamKeyIs(val: string): this {
            this.filters.push({ [StorageAccount.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withIamTeamKeyIsNot(val: string): this {
            this.filters.push({ [StorageAccount.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withIamTeamKeyIn(...vals: string[]): this {
            this.filters.push({ [StorageAccount.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withIamTeamKeyNotIn(...vals: string[]): this {
            this.filters.push({ [StorageAccount.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withIamTeamKeyGreaterThan(val: string): this {
            this.filters.push({ [StorageAccount.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withIamTeamKeyGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [StorageAccount.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withIamTeamKeyLessThan(val: string): this {
            this.filters.push({ [StorageAccount.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withIamTeamKeyLessThanOrEqualTo(val: string): this {
            this.filters.push({ [StorageAccount.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withIamTeamKeyBetween(lower: string, upper: string): this {
            this.filters.push({ [StorageAccount.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withIamTeamKeyIsKnown(): this {
            this.filters.push({ [StorageAccount.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withIamTeamKeyIsUnknown(): this {
            this.filters.push({ [StorageAccount.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withIamTeamKeyNotContaining(val: string): this {
            this.filters.push({ [StorageAccount.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withIamTeamKeyStartingWith(val: string): this {
            this.filters.push({ [StorageAccount.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withIamTeamKeyNotStartingWith(val: string): this {
            this.filters.push({ [StorageAccount.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withIamTeamKeyEndingWith(val: string): this {
            this.filters.push({ [StorageAccount.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withIamTeamKeyNotEndingWith(val: string): this {
            this.filters.push({ [StorageAccount.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withIamTeamKeySoundingLike(val: string): this {
            this.filters.push({ [StorageAccount.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withOccupiedBytesIs(val: number): this {
            this.filters.push({ [StorageAccount.__teaqlFields.OCCUPIED_BYTES_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withOccupiedBytesIsNot(val: number): this {
            this.filters.push({ [StorageAccount.__teaqlFields.OCCUPIED_BYTES_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withOccupiedBytesIn(...vals: number[]): this {
            this.filters.push({ [StorageAccount.__teaqlFields.OCCUPIED_BYTES_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withOccupiedBytesNotIn(...vals: number[]): this {
            this.filters.push({ [StorageAccount.__teaqlFields.OCCUPIED_BYTES_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withOccupiedBytesGreaterThan(val: number): this {
            this.filters.push({ [StorageAccount.__teaqlFields.OCCUPIED_BYTES_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withOccupiedBytesGreaterThanOrEqualTo(val: number): this {
            this.filters.push({ [StorageAccount.__teaqlFields.OCCUPIED_BYTES_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withOccupiedBytesLessThan(val: number): this {
            this.filters.push({ [StorageAccount.__teaqlFields.OCCUPIED_BYTES_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withOccupiedBytesLessThanOrEqualTo(val: number): this {
            this.filters.push({ [StorageAccount.__teaqlFields.OCCUPIED_BYTES_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withOccupiedBytesBetween(lower: number, upper: number): this {
            this.filters.push({ [StorageAccount.__teaqlFields.OCCUPIED_BYTES_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withOccupiedBytesIsKnown(): this {
            this.filters.push({ [StorageAccount.__teaqlFields.OCCUPIED_BYTES_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withOccupiedBytesIsUnknown(): this {
            this.filters.push({ [StorageAccount.__teaqlFields.OCCUPIED_BYTES_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withCreateTimeIs(val: unknown): this {
            this.filters.push({ [StorageAccount.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withCreateTimeIsNot(val: unknown): this {
            this.filters.push({ [StorageAccount.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withCreateTimeIn(...vals: unknown[]): this {
            this.filters.push({ [StorageAccount.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withCreateTimeNotIn(...vals: unknown[]): this {
            this.filters.push({ [StorageAccount.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withCreateTimeGreaterThan(val: unknown): this {
            this.filters.push({ [StorageAccount.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withCreateTimeGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [StorageAccount.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withCreateTimeLessThan(val: unknown): this {
            this.filters.push({ [StorageAccount.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withCreateTimeLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [StorageAccount.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withCreateTimeBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [StorageAccount.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withCreateTimeIsKnown(): this {
            this.filters.push({ [StorageAccount.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withCreateTimeIsUnknown(): this {
            this.filters.push({ [StorageAccount.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withUpdateTimeIs(val: unknown): this {
            this.filters.push({ [StorageAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withUpdateTimeIsNot(val: unknown): this {
            this.filters.push({ [StorageAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withUpdateTimeIn(...vals: unknown[]): this {
            this.filters.push({ [StorageAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withUpdateTimeNotIn(...vals: unknown[]): this {
            this.filters.push({ [StorageAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withUpdateTimeGreaterThan(val: unknown): this {
            this.filters.push({ [StorageAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withUpdateTimeGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [StorageAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withUpdateTimeLessThan(val: unknown): this {
            this.filters.push({ [StorageAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withUpdateTimeLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [StorageAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withUpdateTimeBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [StorageAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withUpdateTimeIsKnown(): this {
            this.filters.push({ [StorageAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withUpdateTimeIsUnknown(): this {
            this.filters.push({ [StorageAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withVersionIs(val: unknown): this {
            this.filters.push({ [StorageAccount.__teaqlFields.VERSION_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withVersionIsNot(val: unknown): this {
            this.filters.push({ [StorageAccount.__teaqlFields.VERSION_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withVersionIn(...vals: unknown[]): this {
            this.filters.push({ [StorageAccount.__teaqlFields.VERSION_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withVersionNotIn(...vals: unknown[]): this {
            this.filters.push({ [StorageAccount.__teaqlFields.VERSION_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withVersionGreaterThan(val: unknown): this {
            this.filters.push({ [StorageAccount.__teaqlFields.VERSION_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withVersionGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [StorageAccount.__teaqlFields.VERSION_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withVersionLessThan(val: unknown): this {
            this.filters.push({ [StorageAccount.__teaqlFields.VERSION_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withVersionLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [StorageAccount.__teaqlFields.VERSION_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withVersionBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [StorageAccount.__teaqlFields.VERSION_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withVersionIsKnown(): this {
            this.filters.push({ [StorageAccount.__teaqlFields.VERSION_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withVersionIsUnknown(): this {
            this.filters.push({ [StorageAccount.__teaqlFields.VERSION_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

    orderByIdAscending(): this {
        this.query.orderBy(StorageAccount.__teaqlFields.ID_PROPERTY.member, "asc");
        return this;
    }

    orderByIdDescending(): this {
        this.query.orderBy(StorageAccount.__teaqlFields.ID_PROPERTY.member, "desc");
        return this;
    }


    orderByIamTeamKeyAscending(): this {
        this.query.orderBy(StorageAccount.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member, "asc");
        return this;
    }

    orderByIamTeamKeyDescending(): this {
        this.query.orderBy(StorageAccount.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member, "desc");
        return this;
    }

    orderByOccupiedBytesAscending(): this {
        this.query.orderBy(StorageAccount.__teaqlFields.OCCUPIED_BYTES_PROPERTY.member, "asc");
        return this;
    }

    orderByOccupiedBytesDescending(): this {
        this.query.orderBy(StorageAccount.__teaqlFields.OCCUPIED_BYTES_PROPERTY.member, "desc");
        return this;
    }

    orderByCreateTimeAscending(): this {
        this.query.orderBy(StorageAccount.__teaqlFields.CREATE_TIME_PROPERTY.member, "asc");
        return this;
    }

    orderByCreateTimeDescending(): this {
        this.query.orderBy(StorageAccount.__teaqlFields.CREATE_TIME_PROPERTY.member, "desc");
        return this;
    }

    orderByUpdateTimeAscending(): this {
        this.query.orderBy(StorageAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member, "asc");
        return this;
    }

    orderByUpdateTimeDescending(): this {
        this.query.orderBy(StorageAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member, "desc");
        return this;
    }

    orderByVersionAscending(): this {
        this.query.orderBy(StorageAccount.__teaqlFields.VERSION_PROPERTY.member, "asc");
        return this;
    }

    orderByVersionDescending(): this {
        this.query.orderBy(StorageAccount.__teaqlFields.VERSION_PROPERTY.member, "desc");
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

    minOccupiedBytes(): this {
        return this.minOccupiedBytesAs("minOfOccupiedBytes");
    }

    minOccupiedBytesAs(retName: string): this {
        this.query.aggregate("min", StorageAccount.__teaqlFields.OCCUPIED_BYTES_PROPERTY.member, retName);
        return this;
    }
    maxOccupiedBytes(): this {
        return this.maxOccupiedBytesAs("maxOfOccupiedBytes");
    }

    maxOccupiedBytesAs(retName: string): this {
        this.query.aggregate("max", StorageAccount.__teaqlFields.OCCUPIED_BYTES_PROPERTY.member, retName);
        return this;
    }
    sumOccupiedBytes(): this {
        return this.sumOccupiedBytesAs("sumOfOccupiedBytes");
    }

    sumOccupiedBytesAs(retName: string): this {
        this.query.aggregate("sum", StorageAccount.__teaqlFields.OCCUPIED_BYTES_PROPERTY.member, retName);
        return this;
    }
    avgOccupiedBytes(): this {
        return this.avgOccupiedBytesAs("avgOfOccupiedBytes");
    }

    avgOccupiedBytesAs(retName: string): this {
        this.query.aggregate("avg", StorageAccount.__teaqlFields.OCCUPIED_BYTES_PROPERTY.member, retName);
        return this;
    }
    standardDeviationOccupiedBytes(): this {
        return this.standardDeviationOccupiedBytesAs("standardDeviationOfOccupiedBytes");
    }

    standardDeviationOccupiedBytesAs(retName: string): this {
        this.query.aggregate("stddev", StorageAccount.__teaqlFields.OCCUPIED_BYTES_PROPERTY.member, retName);
        return this;
    }
    squareRootOfPopulationStandardDeviationOccupiedBytes(): this {
        return this.squareRootOfPopulationStandardDeviationOccupiedBytesAs("squareRootOfPopulationStandardDeviationOfOccupiedBytes");
    }

    squareRootOfPopulationStandardDeviationOccupiedBytesAs(retName: string): this {
        this.query.aggregate("stddev_pop", StorageAccount.__teaqlFields.OCCUPIED_BYTES_PROPERTY.member, retName);
        return this;
    }
    sampleVarianceOccupiedBytes(): this {
        return this.sampleVarianceOccupiedBytesAs("sampleVarianceOfOccupiedBytes");
    }

    sampleVarianceOccupiedBytesAs(retName: string): this {
        this.query.aggregate("var_samp", StorageAccount.__teaqlFields.OCCUPIED_BYTES_PROPERTY.member, retName);
        return this;
    }
    samplePopulationVarianceOccupiedBytes(): this {
        return this.samplePopulationVarianceOccupiedBytesAs("samplePopulationVarianceOfOccupiedBytes");
    }

    samplePopulationVarianceOccupiedBytesAs(retName: string): this {
        this.query.aggregate("var_pop", StorageAccount.__teaqlFields.OCCUPIED_BYTES_PROPERTY.member, retName);
        return this;
    }

    // --- Group By ---
    groupById(): this {
        this.query.groupBy(StorageAccount.__teaqlFields.ID_PROPERTY.member);
        return this;
    }

    groupByIdAs(retName: string): this {
        this.query.groupBy(StorageAccount.__teaqlFields.ID_PROPERTY.member, retName);
        return this;
    }
    groupByBillingPlatform(): this {
        this.query.groupBy(StorageAccount.__teaqlFields.BILLING_PLATFORM_PROPERTY.member);
        return this;
    }

    groupByBillingPlatformAs(retName: string): this {
        this.query.groupBy(StorageAccount.__teaqlFields.BILLING_PLATFORM_PROPERTY.member, retName);
        return this;
    }
    groupByIamTeamKey(): this {
        this.query.groupBy(StorageAccount.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member);
        return this;
    }

    groupByIamTeamKeyAs(retName: string): this {
        this.query.groupBy(StorageAccount.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member, retName);
        return this;
    }
    groupByOccupiedBytes(): this {
        this.query.groupBy(StorageAccount.__teaqlFields.OCCUPIED_BYTES_PROPERTY.member);
        return this;
    }

    groupByOccupiedBytesAs(retName: string): this {
        this.query.groupBy(StorageAccount.__teaqlFields.OCCUPIED_BYTES_PROPERTY.member, retName);
        return this;
    }
    groupByCreateTime(): this {
        this.query.groupBy(StorageAccount.__teaqlFields.CREATE_TIME_PROPERTY.member);
        return this;
    }

    groupByCreateTimeAs(retName: string): this {
        this.query.groupBy(StorageAccount.__teaqlFields.CREATE_TIME_PROPERTY.member, retName);
        return this;
    }
    groupByUpdateTime(): this {
        this.query.groupBy(StorageAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member);
        return this;
    }

    groupByUpdateTimeAs(retName: string): this {
        this.query.groupBy(StorageAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member, retName);
        return this;
    }
    groupByVersion(): this {
        this.query.groupBy(StorageAccount.__teaqlFields.VERSION_PROPERTY.member);
        return this;
    }

    groupByVersionAs(retName: string): this {
        this.query.groupBy(StorageAccount.__teaqlFields.VERSION_PROPERTY.member, retName);
        return this;
    }

    // --- Facets ---
    facetByBillingPlatformAs(
        facetName: string,
        request: { readonly entityName: "BillingPlatform"; toQuery(): SelectQuery },
        includeAllFacets = true,
    ): this {
        this.query.facetBy(facetName, StorageAccount.__teaqlFields.BILLING_PLATFORM_PROPERTY.member, request, includeAllFacets,
            { kind: "facet", method: "facetByBillingPlatformAs", relation: StorageAccount.__teaqlFields.BILLING_PLATFORM_PROPERTY.member, alias: facetName });
        return this;
    }


    private async executeForListInternal(context: UserContext): Promise<SmartList<StorageAccount>> {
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
            row instanceof StorageAccount
                ? row
                : StorageAccount.fromRecord(row as Record<string, unknown>, new EntityRoot()));
        const result = new SmartList<StorageAccount>(data);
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
    ): Promise<SmartList<StorageAccount>> {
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
        const data = new SmartList<StorageAccount>(aggregateOnly ? [] : rows.map((row: unknown) =>
            row instanceof StorageAccount
                ? row
                : StorageAccount.fromRecord(row as Record<string, unknown>, new EntityRoot())));
        if (aggregateOnly && rows[0]) Object.assign(data.aggregations, rows[0]);
        data.totalCount = totalCount;
        if (this._pageCountAlias !== undefined) data.aggregations[this._pageCountAlias] = totalCount;
        if (this.query.facets.length > 0) {
            data.facets = await executeRelationFacets(
                service, (query: any) => context.prepareQuery(query), preparedQuery, preparedQuery.facets);
        }
        return data;
    }

    private executeForStreamInternal(context: UserContext, chunkSize: number): AsyncIterable<StorageAccount> {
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
                    yield entity instanceof StorageAccount
                        ? entity
                        : StorageAccount.fromRecord(entity as Record<string, unknown>, new EntityRoot());
                }
            }
        })();
    }

    private ensureIntent(): void {
        // Runtime owns validation, Unicode whitespace rules and typed diagnostics.
        new QueryIntent(this._comment, this._purpose);
    }

}

export class ExecutableStorageAccountRequest {
    constructor(
        private readonly execute: (context: UserContext) => Promise<SmartList<StorageAccount>>,
        private readonly executeRows: (context: UserContext) => Promise<SmartList<Record<string, unknown>>>,
        private readonly stream: (context: UserContext, chunkSize: number) => AsyncIterable<StorageAccount>,
        private readonly limitOne: () => void,
        private readonly addComment: (comment: string) => void,
        private readonly ensureIntent: () => void,
    ) {}

    comment(c: string): this {
        this.addComment(c);
        return this;
    }

    async newEntity(context: UserContext): Promise<StorageAccount> {
        this.ensureIntent();
        if (!(context instanceof UserContext)) throw new TypeError("UserContext is required for creation");
        return StorageAccount.teaqlCreate(context);
    }

    executeForList(context: UserContext): Promise<SmartList<StorageAccount>> {
        this.ensureIntent();
        return this.execute(context);
    }

    executeForRows(context: UserContext): Promise<SmartList<Record<string, unknown>>> {
        this.ensureIntent();
        return this.executeRows(context);
    }

    executeForStream(context: UserContext, chunkSize = 1000): AsyncIterable<StorageAccount> {
        this.ensureIntent();
        return this.stream(context, chunkSize);
    }

    async executeForOne(context: UserContext): Promise<StorageAccount | undefined> {
        this.limitOne();
        return (await this.executeForList(context))[0];
    }
}