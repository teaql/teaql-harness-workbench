import { EntityRoot, SelectQuery, SmartList, TeaQLDataService, UserContext, executeRelationFacets } from '../../teaql-ts';
import { UsageWindow } from '../models/UsageWindow';
import { mergeGeneratedScalarSearch, DynamicSearchWarning, QueryIntent } from 'teaql-ts';
import type { Decimal, Long, LocalTime } from 'teaql-ts';
import { GENERATED_SEARCH_MODELS } from '../../generated-search-models';



export class UsageWindowRequest {
    private query: SelectQuery;
    private filters: any[] = [];
    private _purpose: string | undefined;
    private _comment: string | undefined;
    private _pageCountAlias: string | undefined;
    private _pageCountMethod: "count" | "countAs" | undefined;
    private _dynamicSearchWarnings: DynamicSearchWarning[] = [];

    constructor(minimal = false) {
        this.query = new SelectQuery("UsageWindow");
        this.filters.push({ version: { "$gte": 1 } });
        if (minimal) {
            this.selectId();
            this.selectVersion();
        }
        else this.selectSelfFields();
    }

    get entityName(): "UsageWindow" {
        return "UsageWindow";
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

    purpose(p: string): ExecutableUsageWindowRequest {
        this.query.purpose(p);
        this._purpose = p;
        return new ExecutableUsageWindowRequest(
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
        this.query.select([UsageWindow.__teaqlFields.ID_PROPERTY.member, UsageWindow.__teaqlFields.BILLING_PLATFORM_PROPERTY.member, UsageWindow.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member, UsageWindow.__teaqlFields.WINDOW_KEY_PROPERTY.member, UsageWindow.__teaqlFields.PERIOD_START_PROPERTY.member, UsageWindow.__teaqlFields.PERIOD_END_PROPERTY.member, UsageWindow.__teaqlFields.CHARGED_UNITS_PROPERTY.member, UsageWindow.__teaqlFields.RESERVED_UNITS_PROPERTY.member, UsageWindow.__teaqlFields.CREATE_TIME_PROPERTY.member, UsageWindow.__teaqlFields.UPDATE_TIME_PROPERTY.member, UsageWindow.__teaqlFields.VERSION_PROPERTY.member]);
        return this;
    }

    selectId(): this {
        this.query.select([UsageWindow.__teaqlFields.ID_PROPERTY.member]);
        return this;
    }


    selectIamTeamKey(): this {
        this.query.select([UsageWindow.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]);
        return this;
    }

    selectWindowKey(): this {
        this.query.select([UsageWindow.__teaqlFields.WINDOW_KEY_PROPERTY.member]);
        return this;
    }

    selectPeriodStart(): this {
        this.query.select([UsageWindow.__teaqlFields.PERIOD_START_PROPERTY.member]);
        return this;
    }

    selectPeriodEnd(): this {
        this.query.select([UsageWindow.__teaqlFields.PERIOD_END_PROPERTY.member]);
        return this;
    }

    selectChargedUnits(): this {
        this.query.select([UsageWindow.__teaqlFields.CHARGED_UNITS_PROPERTY.member]);
        return this;
    }

    selectReservedUnits(): this {
        this.query.select([UsageWindow.__teaqlFields.RESERVED_UNITS_PROPERTY.member]);
        return this;
    }

    selectCreateTime(): this {
        this.query.select([UsageWindow.__teaqlFields.CREATE_TIME_PROPERTY.member]);
        return this;
    }

    selectUpdateTime(): this {
        this.query.select([UsageWindow.__teaqlFields.UPDATE_TIME_PROPERTY.member]);
        return this;
    }

    selectVersion(): this {
        this.query.select([UsageWindow.__teaqlFields.VERSION_PROPERTY.member]);
        return this;
    }


    selectBillingPlatformWith(request: { readonly entityName: "BillingPlatform"; toQuery(): SelectQuery }): this {
        this.query.select([UsageWindow.__teaqlFields.BILLING_PLATFORM_PROPERTY.member]);
        this.query.relationQuery(
            UsageWindow.__teaqlFields.BILLING_PLATFORM_PROPERTY.member, request.toQuery(), UsageWindow.__teaqlFields.BILLING_PLATFORM_PROPERTY.member, "id", false,
            { kind: "relation-select", method: "selectBillingPlatformWith", relation: UsageWindow.__teaqlFields.BILLING_PLATFORM_PROPERTY.member });
        return this;
    }

    withBillingPlatformMatching(request: { readonly entityName: "BillingPlatform"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [UsageWindow.__teaqlFields.BILLING_PLATFORM_PROPERTY.member]: {
                "$inSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }

    withoutBillingPlatformMatching(request: { readonly entityName: "BillingPlatform"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [UsageWindow.__teaqlFields.BILLING_PLATFORM_PROPERTY.member]: {
                "$notInSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }

    selectUsageOperationListWith(request: { readonly entityName: "UsageOperation"; toQuery(): SelectQuery }): this {
        this.query.relationQuery(
            "usageOperationList", request.toQuery(), "id", "usageWindow", true,
            { kind: "relation-select", method: "selectUsageOperationListWith", relation: "usageOperationList" });
        return this;
    }

    haveUsageOperations(): this {
        return this.withUsageOperationListMatching({
            entityName: "UsageOperation",
            toQuery: () => new SelectQuery("UsageOperation"),
        });
    }

    haveNoUsageOperations(): this {
        return this.withoutUsageOperationListMatching({
            entityName: "UsageOperation",
            toQuery: () => new SelectQuery("UsageOperation"),
        });
    }

    withUsageOperationListMatching(request: { readonly entityName: "UsageOperation"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$inSubquery": {
                    query: request.toQuery(), field: "usageWindow",
                },
            },
        });
        return this;
    }

    withoutUsageOperationListMatching(request: { readonly entityName: "UsageOperation"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$notInSubquery": {
                    query: request.toQuery(), field: "usageWindow",
                },
            },
        });
        return this;
    }

    countUsageOperations(): this {
        return this.countUsageOperationsAs("countUsageOperations");
    }

    countUsageOperationsAs(alias: string): this {
        const query = new SelectQuery("UsageOperation").filter({ version: { "$gte": 1 } });
        this.countUsageOperationsWith(alias, { entityName: "UsageOperation", toQuery: () => query });
        this.query.relationAggregates[this.query.relationAggregates.length - 1].operation = {
            kind: "relation-count", method: "countUsageOperationsAs", relation: "usageOperationList", alias };
        return this;
    }

    countUsageOperationsWith(alias: string, child: { readonly entityName: "UsageOperation"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("Count", "id", alias);
        this.query.relationAggregate("usageOperationList", alias, query, true,
            { kind: "relation-count", method: "countUsageOperationsWith", relation: "usageOperationList", alias });
        return this;
    }

    minInputWeightOfUsageOperations(): this {
        const query = new SelectQuery("UsageOperation").filter({ version: { "$gte": 1 } });
        return this.minInputWeightOfUsageOperationsAs(
            "minOfInputWeightOfUsageOperations", { entityName: "UsageOperation", toQuery: () => query });
    }

    minInputWeightOfUsageOperationsAs(alias: string, child: { readonly entityName: "UsageOperation"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("min", "inputWeight", alias);
        this.query.relationAggregate("usageOperationList", alias, query, true,
            { kind: "aggregate", method: "minInputWeightOfUsageOperationsAs", relation: "usageOperationList", alias });
        return this;
    }
    maxInputWeightOfUsageOperations(): this {
        const query = new SelectQuery("UsageOperation").filter({ version: { "$gte": 1 } });
        return this.maxInputWeightOfUsageOperationsAs(
            "maxOfInputWeightOfUsageOperations", { entityName: "UsageOperation", toQuery: () => query });
    }

    maxInputWeightOfUsageOperationsAs(alias: string, child: { readonly entityName: "UsageOperation"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("max", "inputWeight", alias);
        this.query.relationAggregate("usageOperationList", alias, query, true,
            { kind: "aggregate", method: "maxInputWeightOfUsageOperationsAs", relation: "usageOperationList", alias });
        return this;
    }
    sumInputWeightOfUsageOperations(): this {
        const query = new SelectQuery("UsageOperation").filter({ version: { "$gte": 1 } });
        return this.sumInputWeightOfUsageOperationsAs(
            "sumOfInputWeightOfUsageOperations", { entityName: "UsageOperation", toQuery: () => query });
    }

    sumInputWeightOfUsageOperationsAs(alias: string, child: { readonly entityName: "UsageOperation"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("sum", "inputWeight", alias);
        this.query.relationAggregate("usageOperationList", alias, query, true,
            { kind: "aggregate", method: "sumInputWeightOfUsageOperationsAs", relation: "usageOperationList", alias });
        return this;
    }
    avgInputWeightOfUsageOperations(): this {
        const query = new SelectQuery("UsageOperation").filter({ version: { "$gte": 1 } });
        return this.avgInputWeightOfUsageOperationsAs(
            "avgOfInputWeightOfUsageOperations", { entityName: "UsageOperation", toQuery: () => query });
    }

    avgInputWeightOfUsageOperationsAs(alias: string, child: { readonly entityName: "UsageOperation"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("avg", "inputWeight", alias);
        this.query.relationAggregate("usageOperationList", alias, query, true,
            { kind: "aggregate", method: "avgInputWeightOfUsageOperationsAs", relation: "usageOperationList", alias });
        return this;
    }
    standardDeviationInputWeightOfUsageOperations(): this {
        const query = new SelectQuery("UsageOperation").filter({ version: { "$gte": 1 } });
        return this.standardDeviationInputWeightOfUsageOperationsAs(
            "standardDeviationOfInputWeightOfUsageOperations", { entityName: "UsageOperation", toQuery: () => query });
    }

    standardDeviationInputWeightOfUsageOperationsAs(alias: string, child: { readonly entityName: "UsageOperation"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev", "inputWeight", alias);
        this.query.relationAggregate("usageOperationList", alias, query, true,
            { kind: "aggregate", method: "standardDeviationInputWeightOfUsageOperationsAs", relation: "usageOperationList", alias });
        return this;
    }
    squareRootOfPopulationStandardDeviationInputWeightOfUsageOperations(): this {
        const query = new SelectQuery("UsageOperation").filter({ version: { "$gte": 1 } });
        return this.squareRootOfPopulationStandardDeviationInputWeightOfUsageOperationsAs(
            "squareRootOfPopulationStandardDeviationOfInputWeightOfUsageOperations", { entityName: "UsageOperation", toQuery: () => query });
    }

    squareRootOfPopulationStandardDeviationInputWeightOfUsageOperationsAs(alias: string, child: { readonly entityName: "UsageOperation"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev_pop", "inputWeight", alias);
        this.query.relationAggregate("usageOperationList", alias, query, true,
            { kind: "aggregate", method: "squareRootOfPopulationStandardDeviationInputWeightOfUsageOperationsAs", relation: "usageOperationList", alias });
        return this;
    }
    sampleVarianceInputWeightOfUsageOperations(): this {
        const query = new SelectQuery("UsageOperation").filter({ version: { "$gte": 1 } });
        return this.sampleVarianceInputWeightOfUsageOperationsAs(
            "sampleVarianceOfInputWeightOfUsageOperations", { entityName: "UsageOperation", toQuery: () => query });
    }

    sampleVarianceInputWeightOfUsageOperationsAs(alias: string, child: { readonly entityName: "UsageOperation"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_samp", "inputWeight", alias);
        this.query.relationAggregate("usageOperationList", alias, query, true,
            { kind: "aggregate", method: "sampleVarianceInputWeightOfUsageOperationsAs", relation: "usageOperationList", alias });
        return this;
    }
    samplePopulationVarianceInputWeightOfUsageOperations(): this {
        const query = new SelectQuery("UsageOperation").filter({ version: { "$gte": 1 } });
        return this.samplePopulationVarianceInputWeightOfUsageOperationsAs(
            "samplePopulationVarianceOfInputWeightOfUsageOperations", { entityName: "UsageOperation", toQuery: () => query });
    }

    samplePopulationVarianceInputWeightOfUsageOperationsAs(alias: string, child: { readonly entityName: "UsageOperation"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_pop", "inputWeight", alias);
        this.query.relationAggregate("usageOperationList", alias, query, true,
            { kind: "aggregate", method: "samplePopulationVarianceInputWeightOfUsageOperationsAs", relation: "usageOperationList", alias });
        return this;
    }
    minOutputWeightOfUsageOperations(): this {
        const query = new SelectQuery("UsageOperation").filter({ version: { "$gte": 1 } });
        return this.minOutputWeightOfUsageOperationsAs(
            "minOfOutputWeightOfUsageOperations", { entityName: "UsageOperation", toQuery: () => query });
    }

    minOutputWeightOfUsageOperationsAs(alias: string, child: { readonly entityName: "UsageOperation"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("min", "outputWeight", alias);
        this.query.relationAggregate("usageOperationList", alias, query, true,
            { kind: "aggregate", method: "minOutputWeightOfUsageOperationsAs", relation: "usageOperationList", alias });
        return this;
    }
    maxOutputWeightOfUsageOperations(): this {
        const query = new SelectQuery("UsageOperation").filter({ version: { "$gte": 1 } });
        return this.maxOutputWeightOfUsageOperationsAs(
            "maxOfOutputWeightOfUsageOperations", { entityName: "UsageOperation", toQuery: () => query });
    }

    maxOutputWeightOfUsageOperationsAs(alias: string, child: { readonly entityName: "UsageOperation"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("max", "outputWeight", alias);
        this.query.relationAggregate("usageOperationList", alias, query, true,
            { kind: "aggregate", method: "maxOutputWeightOfUsageOperationsAs", relation: "usageOperationList", alias });
        return this;
    }
    sumOutputWeightOfUsageOperations(): this {
        const query = new SelectQuery("UsageOperation").filter({ version: { "$gte": 1 } });
        return this.sumOutputWeightOfUsageOperationsAs(
            "sumOfOutputWeightOfUsageOperations", { entityName: "UsageOperation", toQuery: () => query });
    }

    sumOutputWeightOfUsageOperationsAs(alias: string, child: { readonly entityName: "UsageOperation"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("sum", "outputWeight", alias);
        this.query.relationAggregate("usageOperationList", alias, query, true,
            { kind: "aggregate", method: "sumOutputWeightOfUsageOperationsAs", relation: "usageOperationList", alias });
        return this;
    }
    avgOutputWeightOfUsageOperations(): this {
        const query = new SelectQuery("UsageOperation").filter({ version: { "$gte": 1 } });
        return this.avgOutputWeightOfUsageOperationsAs(
            "avgOfOutputWeightOfUsageOperations", { entityName: "UsageOperation", toQuery: () => query });
    }

    avgOutputWeightOfUsageOperationsAs(alias: string, child: { readonly entityName: "UsageOperation"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("avg", "outputWeight", alias);
        this.query.relationAggregate("usageOperationList", alias, query, true,
            { kind: "aggregate", method: "avgOutputWeightOfUsageOperationsAs", relation: "usageOperationList", alias });
        return this;
    }
    standardDeviationOutputWeightOfUsageOperations(): this {
        const query = new SelectQuery("UsageOperation").filter({ version: { "$gte": 1 } });
        return this.standardDeviationOutputWeightOfUsageOperationsAs(
            "standardDeviationOfOutputWeightOfUsageOperations", { entityName: "UsageOperation", toQuery: () => query });
    }

    standardDeviationOutputWeightOfUsageOperationsAs(alias: string, child: { readonly entityName: "UsageOperation"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev", "outputWeight", alias);
        this.query.relationAggregate("usageOperationList", alias, query, true,
            { kind: "aggregate", method: "standardDeviationOutputWeightOfUsageOperationsAs", relation: "usageOperationList", alias });
        return this;
    }
    squareRootOfPopulationStandardDeviationOutputWeightOfUsageOperations(): this {
        const query = new SelectQuery("UsageOperation").filter({ version: { "$gte": 1 } });
        return this.squareRootOfPopulationStandardDeviationOutputWeightOfUsageOperationsAs(
            "squareRootOfPopulationStandardDeviationOfOutputWeightOfUsageOperations", { entityName: "UsageOperation", toQuery: () => query });
    }

    squareRootOfPopulationStandardDeviationOutputWeightOfUsageOperationsAs(alias: string, child: { readonly entityName: "UsageOperation"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev_pop", "outputWeight", alias);
        this.query.relationAggregate("usageOperationList", alias, query, true,
            { kind: "aggregate", method: "squareRootOfPopulationStandardDeviationOutputWeightOfUsageOperationsAs", relation: "usageOperationList", alias });
        return this;
    }
    sampleVarianceOutputWeightOfUsageOperations(): this {
        const query = new SelectQuery("UsageOperation").filter({ version: { "$gte": 1 } });
        return this.sampleVarianceOutputWeightOfUsageOperationsAs(
            "sampleVarianceOfOutputWeightOfUsageOperations", { entityName: "UsageOperation", toQuery: () => query });
    }

    sampleVarianceOutputWeightOfUsageOperationsAs(alias: string, child: { readonly entityName: "UsageOperation"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_samp", "outputWeight", alias);
        this.query.relationAggregate("usageOperationList", alias, query, true,
            { kind: "aggregate", method: "sampleVarianceOutputWeightOfUsageOperationsAs", relation: "usageOperationList", alias });
        return this;
    }
    samplePopulationVarianceOutputWeightOfUsageOperations(): this {
        const query = new SelectQuery("UsageOperation").filter({ version: { "$gte": 1 } });
        return this.samplePopulationVarianceOutputWeightOfUsageOperationsAs(
            "samplePopulationVarianceOfOutputWeightOfUsageOperations", { entityName: "UsageOperation", toQuery: () => query });
    }

    samplePopulationVarianceOutputWeightOfUsageOperationsAs(alias: string, child: { readonly entityName: "UsageOperation"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_pop", "outputWeight", alias);
        this.query.relationAggregate("usageOperationList", alias, query, true,
            { kind: "aggregate", method: "samplePopulationVarianceOutputWeightOfUsageOperationsAs", relation: "usageOperationList", alias });
        return this;
    }
    minReservedUnitsOfUsageOperations(): this {
        const query = new SelectQuery("UsageOperation").filter({ version: { "$gte": 1 } });
        return this.minReservedUnitsOfUsageOperationsAs(
            "minOfReservedUnitsOfUsageOperations", { entityName: "UsageOperation", toQuery: () => query });
    }

    minReservedUnitsOfUsageOperationsAs(alias: string, child: { readonly entityName: "UsageOperation"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("min", "reservedUnits", alias);
        this.query.relationAggregate("usageOperationList", alias, query, true,
            { kind: "aggregate", method: "minReservedUnitsOfUsageOperationsAs", relation: "usageOperationList", alias });
        return this;
    }
    maxReservedUnitsOfUsageOperations(): this {
        const query = new SelectQuery("UsageOperation").filter({ version: { "$gte": 1 } });
        return this.maxReservedUnitsOfUsageOperationsAs(
            "maxOfReservedUnitsOfUsageOperations", { entityName: "UsageOperation", toQuery: () => query });
    }

    maxReservedUnitsOfUsageOperationsAs(alias: string, child: { readonly entityName: "UsageOperation"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("max", "reservedUnits", alias);
        this.query.relationAggregate("usageOperationList", alias, query, true,
            { kind: "aggregate", method: "maxReservedUnitsOfUsageOperationsAs", relation: "usageOperationList", alias });
        return this;
    }
    sumReservedUnitsOfUsageOperations(): this {
        const query = new SelectQuery("UsageOperation").filter({ version: { "$gte": 1 } });
        return this.sumReservedUnitsOfUsageOperationsAs(
            "sumOfReservedUnitsOfUsageOperations", { entityName: "UsageOperation", toQuery: () => query });
    }

    sumReservedUnitsOfUsageOperationsAs(alias: string, child: { readonly entityName: "UsageOperation"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("sum", "reservedUnits", alias);
        this.query.relationAggregate("usageOperationList", alias, query, true,
            { kind: "aggregate", method: "sumReservedUnitsOfUsageOperationsAs", relation: "usageOperationList", alias });
        return this;
    }
    avgReservedUnitsOfUsageOperations(): this {
        const query = new SelectQuery("UsageOperation").filter({ version: { "$gte": 1 } });
        return this.avgReservedUnitsOfUsageOperationsAs(
            "avgOfReservedUnitsOfUsageOperations", { entityName: "UsageOperation", toQuery: () => query });
    }

    avgReservedUnitsOfUsageOperationsAs(alias: string, child: { readonly entityName: "UsageOperation"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("avg", "reservedUnits", alias);
        this.query.relationAggregate("usageOperationList", alias, query, true,
            { kind: "aggregate", method: "avgReservedUnitsOfUsageOperationsAs", relation: "usageOperationList", alias });
        return this;
    }
    standardDeviationReservedUnitsOfUsageOperations(): this {
        const query = new SelectQuery("UsageOperation").filter({ version: { "$gte": 1 } });
        return this.standardDeviationReservedUnitsOfUsageOperationsAs(
            "standardDeviationOfReservedUnitsOfUsageOperations", { entityName: "UsageOperation", toQuery: () => query });
    }

    standardDeviationReservedUnitsOfUsageOperationsAs(alias: string, child: { readonly entityName: "UsageOperation"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev", "reservedUnits", alias);
        this.query.relationAggregate("usageOperationList", alias, query, true,
            { kind: "aggregate", method: "standardDeviationReservedUnitsOfUsageOperationsAs", relation: "usageOperationList", alias });
        return this;
    }
    squareRootOfPopulationStandardDeviationReservedUnitsOfUsageOperations(): this {
        const query = new SelectQuery("UsageOperation").filter({ version: { "$gte": 1 } });
        return this.squareRootOfPopulationStandardDeviationReservedUnitsOfUsageOperationsAs(
            "squareRootOfPopulationStandardDeviationOfReservedUnitsOfUsageOperations", { entityName: "UsageOperation", toQuery: () => query });
    }

    squareRootOfPopulationStandardDeviationReservedUnitsOfUsageOperationsAs(alias: string, child: { readonly entityName: "UsageOperation"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev_pop", "reservedUnits", alias);
        this.query.relationAggregate("usageOperationList", alias, query, true,
            { kind: "aggregate", method: "squareRootOfPopulationStandardDeviationReservedUnitsOfUsageOperationsAs", relation: "usageOperationList", alias });
        return this;
    }
    sampleVarianceReservedUnitsOfUsageOperations(): this {
        const query = new SelectQuery("UsageOperation").filter({ version: { "$gte": 1 } });
        return this.sampleVarianceReservedUnitsOfUsageOperationsAs(
            "sampleVarianceOfReservedUnitsOfUsageOperations", { entityName: "UsageOperation", toQuery: () => query });
    }

    sampleVarianceReservedUnitsOfUsageOperationsAs(alias: string, child: { readonly entityName: "UsageOperation"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_samp", "reservedUnits", alias);
        this.query.relationAggregate("usageOperationList", alias, query, true,
            { kind: "aggregate", method: "sampleVarianceReservedUnitsOfUsageOperationsAs", relation: "usageOperationList", alias });
        return this;
    }
    samplePopulationVarianceReservedUnitsOfUsageOperations(): this {
        const query = new SelectQuery("UsageOperation").filter({ version: { "$gte": 1 } });
        return this.samplePopulationVarianceReservedUnitsOfUsageOperationsAs(
            "samplePopulationVarianceOfReservedUnitsOfUsageOperations", { entityName: "UsageOperation", toQuery: () => query });
    }

    samplePopulationVarianceReservedUnitsOfUsageOperationsAs(alias: string, child: { readonly entityName: "UsageOperation"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_pop", "reservedUnits", alias);
        this.query.relationAggregate("usageOperationList", alias, query, true,
            { kind: "aggregate", method: "samplePopulationVarianceReservedUnitsOfUsageOperationsAs", relation: "usageOperationList", alias });
        return this;
    }
    minChargedUnitsOfUsageOperations(): this {
        const query = new SelectQuery("UsageOperation").filter({ version: { "$gte": 1 } });
        return this.minChargedUnitsOfUsageOperationsAs(
            "minOfChargedUnitsOfUsageOperations", { entityName: "UsageOperation", toQuery: () => query });
    }

    minChargedUnitsOfUsageOperationsAs(alias: string, child: { readonly entityName: "UsageOperation"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("min", "chargedUnits", alias);
        this.query.relationAggregate("usageOperationList", alias, query, true,
            { kind: "aggregate", method: "minChargedUnitsOfUsageOperationsAs", relation: "usageOperationList", alias });
        return this;
    }
    maxChargedUnitsOfUsageOperations(): this {
        const query = new SelectQuery("UsageOperation").filter({ version: { "$gte": 1 } });
        return this.maxChargedUnitsOfUsageOperationsAs(
            "maxOfChargedUnitsOfUsageOperations", { entityName: "UsageOperation", toQuery: () => query });
    }

    maxChargedUnitsOfUsageOperationsAs(alias: string, child: { readonly entityName: "UsageOperation"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("max", "chargedUnits", alias);
        this.query.relationAggregate("usageOperationList", alias, query, true,
            { kind: "aggregate", method: "maxChargedUnitsOfUsageOperationsAs", relation: "usageOperationList", alias });
        return this;
    }
    sumChargedUnitsOfUsageOperations(): this {
        const query = new SelectQuery("UsageOperation").filter({ version: { "$gte": 1 } });
        return this.sumChargedUnitsOfUsageOperationsAs(
            "sumOfChargedUnitsOfUsageOperations", { entityName: "UsageOperation", toQuery: () => query });
    }

    sumChargedUnitsOfUsageOperationsAs(alias: string, child: { readonly entityName: "UsageOperation"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("sum", "chargedUnits", alias);
        this.query.relationAggregate("usageOperationList", alias, query, true,
            { kind: "aggregate", method: "sumChargedUnitsOfUsageOperationsAs", relation: "usageOperationList", alias });
        return this;
    }
    avgChargedUnitsOfUsageOperations(): this {
        const query = new SelectQuery("UsageOperation").filter({ version: { "$gte": 1 } });
        return this.avgChargedUnitsOfUsageOperationsAs(
            "avgOfChargedUnitsOfUsageOperations", { entityName: "UsageOperation", toQuery: () => query });
    }

    avgChargedUnitsOfUsageOperationsAs(alias: string, child: { readonly entityName: "UsageOperation"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("avg", "chargedUnits", alias);
        this.query.relationAggregate("usageOperationList", alias, query, true,
            { kind: "aggregate", method: "avgChargedUnitsOfUsageOperationsAs", relation: "usageOperationList", alias });
        return this;
    }
    standardDeviationChargedUnitsOfUsageOperations(): this {
        const query = new SelectQuery("UsageOperation").filter({ version: { "$gte": 1 } });
        return this.standardDeviationChargedUnitsOfUsageOperationsAs(
            "standardDeviationOfChargedUnitsOfUsageOperations", { entityName: "UsageOperation", toQuery: () => query });
    }

    standardDeviationChargedUnitsOfUsageOperationsAs(alias: string, child: { readonly entityName: "UsageOperation"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev", "chargedUnits", alias);
        this.query.relationAggregate("usageOperationList", alias, query, true,
            { kind: "aggregate", method: "standardDeviationChargedUnitsOfUsageOperationsAs", relation: "usageOperationList", alias });
        return this;
    }
    squareRootOfPopulationStandardDeviationChargedUnitsOfUsageOperations(): this {
        const query = new SelectQuery("UsageOperation").filter({ version: { "$gte": 1 } });
        return this.squareRootOfPopulationStandardDeviationChargedUnitsOfUsageOperationsAs(
            "squareRootOfPopulationStandardDeviationOfChargedUnitsOfUsageOperations", { entityName: "UsageOperation", toQuery: () => query });
    }

    squareRootOfPopulationStandardDeviationChargedUnitsOfUsageOperationsAs(alias: string, child: { readonly entityName: "UsageOperation"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev_pop", "chargedUnits", alias);
        this.query.relationAggregate("usageOperationList", alias, query, true,
            { kind: "aggregate", method: "squareRootOfPopulationStandardDeviationChargedUnitsOfUsageOperationsAs", relation: "usageOperationList", alias });
        return this;
    }
    sampleVarianceChargedUnitsOfUsageOperations(): this {
        const query = new SelectQuery("UsageOperation").filter({ version: { "$gte": 1 } });
        return this.sampleVarianceChargedUnitsOfUsageOperationsAs(
            "sampleVarianceOfChargedUnitsOfUsageOperations", { entityName: "UsageOperation", toQuery: () => query });
    }

    sampleVarianceChargedUnitsOfUsageOperationsAs(alias: string, child: { readonly entityName: "UsageOperation"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_samp", "chargedUnits", alias);
        this.query.relationAggregate("usageOperationList", alias, query, true,
            { kind: "aggregate", method: "sampleVarianceChargedUnitsOfUsageOperationsAs", relation: "usageOperationList", alias });
        return this;
    }
    samplePopulationVarianceChargedUnitsOfUsageOperations(): this {
        const query = new SelectQuery("UsageOperation").filter({ version: { "$gte": 1 } });
        return this.samplePopulationVarianceChargedUnitsOfUsageOperationsAs(
            "samplePopulationVarianceOfChargedUnitsOfUsageOperations", { entityName: "UsageOperation", toQuery: () => query });
    }

    samplePopulationVarianceChargedUnitsOfUsageOperationsAs(alias: string, child: { readonly entityName: "UsageOperation"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_pop", "chargedUnits", alias);
        this.query.relationAggregate("usageOperationList", alias, query, true,
            { kind: "aggregate", method: "samplePopulationVarianceChargedUnitsOfUsageOperationsAs", relation: "usageOperationList", alias });
        return this;
    }
    minInputUnitsOfUsageOperations(): this {
        const query = new SelectQuery("UsageOperation").filter({ version: { "$gte": 1 } });
        return this.minInputUnitsOfUsageOperationsAs(
            "minOfInputUnitsOfUsageOperations", { entityName: "UsageOperation", toQuery: () => query });
    }

    minInputUnitsOfUsageOperationsAs(alias: string, child: { readonly entityName: "UsageOperation"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("min", "inputUnits", alias);
        this.query.relationAggregate("usageOperationList", alias, query, true,
            { kind: "aggregate", method: "minInputUnitsOfUsageOperationsAs", relation: "usageOperationList", alias });
        return this;
    }
    maxInputUnitsOfUsageOperations(): this {
        const query = new SelectQuery("UsageOperation").filter({ version: { "$gte": 1 } });
        return this.maxInputUnitsOfUsageOperationsAs(
            "maxOfInputUnitsOfUsageOperations", { entityName: "UsageOperation", toQuery: () => query });
    }

    maxInputUnitsOfUsageOperationsAs(alias: string, child: { readonly entityName: "UsageOperation"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("max", "inputUnits", alias);
        this.query.relationAggregate("usageOperationList", alias, query, true,
            { kind: "aggregate", method: "maxInputUnitsOfUsageOperationsAs", relation: "usageOperationList", alias });
        return this;
    }
    sumInputUnitsOfUsageOperations(): this {
        const query = new SelectQuery("UsageOperation").filter({ version: { "$gte": 1 } });
        return this.sumInputUnitsOfUsageOperationsAs(
            "sumOfInputUnitsOfUsageOperations", { entityName: "UsageOperation", toQuery: () => query });
    }

    sumInputUnitsOfUsageOperationsAs(alias: string, child: { readonly entityName: "UsageOperation"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("sum", "inputUnits", alias);
        this.query.relationAggregate("usageOperationList", alias, query, true,
            { kind: "aggregate", method: "sumInputUnitsOfUsageOperationsAs", relation: "usageOperationList", alias });
        return this;
    }
    avgInputUnitsOfUsageOperations(): this {
        const query = new SelectQuery("UsageOperation").filter({ version: { "$gte": 1 } });
        return this.avgInputUnitsOfUsageOperationsAs(
            "avgOfInputUnitsOfUsageOperations", { entityName: "UsageOperation", toQuery: () => query });
    }

    avgInputUnitsOfUsageOperationsAs(alias: string, child: { readonly entityName: "UsageOperation"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("avg", "inputUnits", alias);
        this.query.relationAggregate("usageOperationList", alias, query, true,
            { kind: "aggregate", method: "avgInputUnitsOfUsageOperationsAs", relation: "usageOperationList", alias });
        return this;
    }
    standardDeviationInputUnitsOfUsageOperations(): this {
        const query = new SelectQuery("UsageOperation").filter({ version: { "$gte": 1 } });
        return this.standardDeviationInputUnitsOfUsageOperationsAs(
            "standardDeviationOfInputUnitsOfUsageOperations", { entityName: "UsageOperation", toQuery: () => query });
    }

    standardDeviationInputUnitsOfUsageOperationsAs(alias: string, child: { readonly entityName: "UsageOperation"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev", "inputUnits", alias);
        this.query.relationAggregate("usageOperationList", alias, query, true,
            { kind: "aggregate", method: "standardDeviationInputUnitsOfUsageOperationsAs", relation: "usageOperationList", alias });
        return this;
    }
    squareRootOfPopulationStandardDeviationInputUnitsOfUsageOperations(): this {
        const query = new SelectQuery("UsageOperation").filter({ version: { "$gte": 1 } });
        return this.squareRootOfPopulationStandardDeviationInputUnitsOfUsageOperationsAs(
            "squareRootOfPopulationStandardDeviationOfInputUnitsOfUsageOperations", { entityName: "UsageOperation", toQuery: () => query });
    }

    squareRootOfPopulationStandardDeviationInputUnitsOfUsageOperationsAs(alias: string, child: { readonly entityName: "UsageOperation"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev_pop", "inputUnits", alias);
        this.query.relationAggregate("usageOperationList", alias, query, true,
            { kind: "aggregate", method: "squareRootOfPopulationStandardDeviationInputUnitsOfUsageOperationsAs", relation: "usageOperationList", alias });
        return this;
    }
    sampleVarianceInputUnitsOfUsageOperations(): this {
        const query = new SelectQuery("UsageOperation").filter({ version: { "$gte": 1 } });
        return this.sampleVarianceInputUnitsOfUsageOperationsAs(
            "sampleVarianceOfInputUnitsOfUsageOperations", { entityName: "UsageOperation", toQuery: () => query });
    }

    sampleVarianceInputUnitsOfUsageOperationsAs(alias: string, child: { readonly entityName: "UsageOperation"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_samp", "inputUnits", alias);
        this.query.relationAggregate("usageOperationList", alias, query, true,
            { kind: "aggregate", method: "sampleVarianceInputUnitsOfUsageOperationsAs", relation: "usageOperationList", alias });
        return this;
    }
    samplePopulationVarianceInputUnitsOfUsageOperations(): this {
        const query = new SelectQuery("UsageOperation").filter({ version: { "$gte": 1 } });
        return this.samplePopulationVarianceInputUnitsOfUsageOperationsAs(
            "samplePopulationVarianceOfInputUnitsOfUsageOperations", { entityName: "UsageOperation", toQuery: () => query });
    }

    samplePopulationVarianceInputUnitsOfUsageOperationsAs(alias: string, child: { readonly entityName: "UsageOperation"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_pop", "inputUnits", alias);
        this.query.relationAggregate("usageOperationList", alias, query, true,
            { kind: "aggregate", method: "samplePopulationVarianceInputUnitsOfUsageOperationsAs", relation: "usageOperationList", alias });
        return this;
    }
    minOutputUnitsOfUsageOperations(): this {
        const query = new SelectQuery("UsageOperation").filter({ version: { "$gte": 1 } });
        return this.minOutputUnitsOfUsageOperationsAs(
            "minOfOutputUnitsOfUsageOperations", { entityName: "UsageOperation", toQuery: () => query });
    }

    minOutputUnitsOfUsageOperationsAs(alias: string, child: { readonly entityName: "UsageOperation"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("min", "outputUnits", alias);
        this.query.relationAggregate("usageOperationList", alias, query, true,
            { kind: "aggregate", method: "minOutputUnitsOfUsageOperationsAs", relation: "usageOperationList", alias });
        return this;
    }
    maxOutputUnitsOfUsageOperations(): this {
        const query = new SelectQuery("UsageOperation").filter({ version: { "$gte": 1 } });
        return this.maxOutputUnitsOfUsageOperationsAs(
            "maxOfOutputUnitsOfUsageOperations", { entityName: "UsageOperation", toQuery: () => query });
    }

    maxOutputUnitsOfUsageOperationsAs(alias: string, child: { readonly entityName: "UsageOperation"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("max", "outputUnits", alias);
        this.query.relationAggregate("usageOperationList", alias, query, true,
            { kind: "aggregate", method: "maxOutputUnitsOfUsageOperationsAs", relation: "usageOperationList", alias });
        return this;
    }
    sumOutputUnitsOfUsageOperations(): this {
        const query = new SelectQuery("UsageOperation").filter({ version: { "$gte": 1 } });
        return this.sumOutputUnitsOfUsageOperationsAs(
            "sumOfOutputUnitsOfUsageOperations", { entityName: "UsageOperation", toQuery: () => query });
    }

    sumOutputUnitsOfUsageOperationsAs(alias: string, child: { readonly entityName: "UsageOperation"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("sum", "outputUnits", alias);
        this.query.relationAggregate("usageOperationList", alias, query, true,
            { kind: "aggregate", method: "sumOutputUnitsOfUsageOperationsAs", relation: "usageOperationList", alias });
        return this;
    }
    avgOutputUnitsOfUsageOperations(): this {
        const query = new SelectQuery("UsageOperation").filter({ version: { "$gte": 1 } });
        return this.avgOutputUnitsOfUsageOperationsAs(
            "avgOfOutputUnitsOfUsageOperations", { entityName: "UsageOperation", toQuery: () => query });
    }

    avgOutputUnitsOfUsageOperationsAs(alias: string, child: { readonly entityName: "UsageOperation"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("avg", "outputUnits", alias);
        this.query.relationAggregate("usageOperationList", alias, query, true,
            { kind: "aggregate", method: "avgOutputUnitsOfUsageOperationsAs", relation: "usageOperationList", alias });
        return this;
    }
    standardDeviationOutputUnitsOfUsageOperations(): this {
        const query = new SelectQuery("UsageOperation").filter({ version: { "$gte": 1 } });
        return this.standardDeviationOutputUnitsOfUsageOperationsAs(
            "standardDeviationOfOutputUnitsOfUsageOperations", { entityName: "UsageOperation", toQuery: () => query });
    }

    standardDeviationOutputUnitsOfUsageOperationsAs(alias: string, child: { readonly entityName: "UsageOperation"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev", "outputUnits", alias);
        this.query.relationAggregate("usageOperationList", alias, query, true,
            { kind: "aggregate", method: "standardDeviationOutputUnitsOfUsageOperationsAs", relation: "usageOperationList", alias });
        return this;
    }
    squareRootOfPopulationStandardDeviationOutputUnitsOfUsageOperations(): this {
        const query = new SelectQuery("UsageOperation").filter({ version: { "$gte": 1 } });
        return this.squareRootOfPopulationStandardDeviationOutputUnitsOfUsageOperationsAs(
            "squareRootOfPopulationStandardDeviationOfOutputUnitsOfUsageOperations", { entityName: "UsageOperation", toQuery: () => query });
    }

    squareRootOfPopulationStandardDeviationOutputUnitsOfUsageOperationsAs(alias: string, child: { readonly entityName: "UsageOperation"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev_pop", "outputUnits", alias);
        this.query.relationAggregate("usageOperationList", alias, query, true,
            { kind: "aggregate", method: "squareRootOfPopulationStandardDeviationOutputUnitsOfUsageOperationsAs", relation: "usageOperationList", alias });
        return this;
    }
    sampleVarianceOutputUnitsOfUsageOperations(): this {
        const query = new SelectQuery("UsageOperation").filter({ version: { "$gte": 1 } });
        return this.sampleVarianceOutputUnitsOfUsageOperationsAs(
            "sampleVarianceOfOutputUnitsOfUsageOperations", { entityName: "UsageOperation", toQuery: () => query });
    }

    sampleVarianceOutputUnitsOfUsageOperationsAs(alias: string, child: { readonly entityName: "UsageOperation"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_samp", "outputUnits", alias);
        this.query.relationAggregate("usageOperationList", alias, query, true,
            { kind: "aggregate", method: "sampleVarianceOutputUnitsOfUsageOperationsAs", relation: "usageOperationList", alias });
        return this;
    }
    samplePopulationVarianceOutputUnitsOfUsageOperations(): this {
        const query = new SelectQuery("UsageOperation").filter({ version: { "$gte": 1 } });
        return this.samplePopulationVarianceOutputUnitsOfUsageOperationsAs(
            "samplePopulationVarianceOfOutputUnitsOfUsageOperations", { entityName: "UsageOperation", toQuery: () => query });
    }

    samplePopulationVarianceOutputUnitsOfUsageOperationsAs(alias: string, child: { readonly entityName: "UsageOperation"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_pop", "outputUnits", alias);
        this.query.relationAggregate("usageOperationList", alias, query, true,
            { kind: "aggregate", method: "samplePopulationVarianceOutputUnitsOfUsageOperationsAs", relation: "usageOperationList", alias });
        return this;
    }

        withIdIs(val: string): this {
            this.filters.push({ [UsageWindow.__teaqlFields.ID_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withIdIsNot(val: string): this {
            this.filters.push({ [UsageWindow.__teaqlFields.ID_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withIdIn(...vals: string[]): this {
            this.filters.push({ [UsageWindow.__teaqlFields.ID_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withIdNotIn(...vals: string[]): this {
            this.filters.push({ [UsageWindow.__teaqlFields.ID_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withIdGreaterThan(val: string): this {
            this.filters.push({ [UsageWindow.__teaqlFields.ID_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withIdGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [UsageWindow.__teaqlFields.ID_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withIdLessThan(val: string): this {
            this.filters.push({ [UsageWindow.__teaqlFields.ID_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withIdLessThanOrEqualTo(val: string): this {
            this.filters.push({ [UsageWindow.__teaqlFields.ID_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withIdBetween(lower: string, upper: string): this {
            this.filters.push({ [UsageWindow.__teaqlFields.ID_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withIdIsKnown(): this {
            this.filters.push({ [UsageWindow.__teaqlFields.ID_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withIdIsUnknown(): this {
            this.filters.push({ [UsageWindow.__teaqlFields.ID_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        filterByBillingPlatform(val: any): this {
            this.filters.push({ [UsageWindow.__teaqlFields.BILLING_PLATFORM_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        filterByBillingPlatformIn(...vals: any[]): this {
            this.filters.push({ [UsageWindow.__teaqlFields.BILLING_PLATFORM_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withBillingPlatformIsKnown(): this {
            this.filters.push({ [UsageWindow.__teaqlFields.BILLING_PLATFORM_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withBillingPlatformIsUnknown(): this {
            this.filters.push({ [UsageWindow.__teaqlFields.BILLING_PLATFORM_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withIamTeamKeyContaining(val: string): this {
            this.filters.push({ [UsageWindow.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withIamTeamKeyIs(val: string): this {
            this.filters.push({ [UsageWindow.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withIamTeamKeyIsNot(val: string): this {
            this.filters.push({ [UsageWindow.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withIamTeamKeyIn(...vals: string[]): this {
            this.filters.push({ [UsageWindow.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withIamTeamKeyNotIn(...vals: string[]): this {
            this.filters.push({ [UsageWindow.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withIamTeamKeyGreaterThan(val: string): this {
            this.filters.push({ [UsageWindow.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withIamTeamKeyGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [UsageWindow.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withIamTeamKeyLessThan(val: string): this {
            this.filters.push({ [UsageWindow.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withIamTeamKeyLessThanOrEqualTo(val: string): this {
            this.filters.push({ [UsageWindow.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withIamTeamKeyBetween(lower: string, upper: string): this {
            this.filters.push({ [UsageWindow.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withIamTeamKeyIsKnown(): this {
            this.filters.push({ [UsageWindow.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withIamTeamKeyIsUnknown(): this {
            this.filters.push({ [UsageWindow.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withIamTeamKeyNotContaining(val: string): this {
            this.filters.push({ [UsageWindow.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withIamTeamKeyStartingWith(val: string): this {
            this.filters.push({ [UsageWindow.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withIamTeamKeyNotStartingWith(val: string): this {
            this.filters.push({ [UsageWindow.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withIamTeamKeyEndingWith(val: string): this {
            this.filters.push({ [UsageWindow.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withIamTeamKeyNotEndingWith(val: string): this {
            this.filters.push({ [UsageWindow.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withIamTeamKeySoundingLike(val: string): this {
            this.filters.push({ [UsageWindow.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withWindowKeyContaining(val: string): this {
            this.filters.push({ [UsageWindow.__teaqlFields.WINDOW_KEY_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withWindowKeyIs(val: string): this {
            this.filters.push({ [UsageWindow.__teaqlFields.WINDOW_KEY_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withWindowKeyIsNot(val: string): this {
            this.filters.push({ [UsageWindow.__teaqlFields.WINDOW_KEY_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withWindowKeyIn(...vals: string[]): this {
            this.filters.push({ [UsageWindow.__teaqlFields.WINDOW_KEY_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withWindowKeyNotIn(...vals: string[]): this {
            this.filters.push({ [UsageWindow.__teaqlFields.WINDOW_KEY_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withWindowKeyGreaterThan(val: string): this {
            this.filters.push({ [UsageWindow.__teaqlFields.WINDOW_KEY_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withWindowKeyGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [UsageWindow.__teaqlFields.WINDOW_KEY_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withWindowKeyLessThan(val: string): this {
            this.filters.push({ [UsageWindow.__teaqlFields.WINDOW_KEY_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withWindowKeyLessThanOrEqualTo(val: string): this {
            this.filters.push({ [UsageWindow.__teaqlFields.WINDOW_KEY_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withWindowKeyBetween(lower: string, upper: string): this {
            this.filters.push({ [UsageWindow.__teaqlFields.WINDOW_KEY_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withWindowKeyIsKnown(): this {
            this.filters.push({ [UsageWindow.__teaqlFields.WINDOW_KEY_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withWindowKeyIsUnknown(): this {
            this.filters.push({ [UsageWindow.__teaqlFields.WINDOW_KEY_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withWindowKeyNotContaining(val: string): this {
            this.filters.push({ [UsageWindow.__teaqlFields.WINDOW_KEY_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withWindowKeyStartingWith(val: string): this {
            this.filters.push({ [UsageWindow.__teaqlFields.WINDOW_KEY_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withWindowKeyNotStartingWith(val: string): this {
            this.filters.push({ [UsageWindow.__teaqlFields.WINDOW_KEY_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withWindowKeyEndingWith(val: string): this {
            this.filters.push({ [UsageWindow.__teaqlFields.WINDOW_KEY_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withWindowKeyNotEndingWith(val: string): this {
            this.filters.push({ [UsageWindow.__teaqlFields.WINDOW_KEY_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withWindowKeySoundingLike(val: string): this {
            this.filters.push({ [UsageWindow.__teaqlFields.WINDOW_KEY_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withPeriodStartContaining(val: string): this {
            this.filters.push({ [UsageWindow.__teaqlFields.PERIOD_START_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withPeriodStartIs(val: string): this {
            this.filters.push({ [UsageWindow.__teaqlFields.PERIOD_START_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withPeriodStartIsNot(val: string): this {
            this.filters.push({ [UsageWindow.__teaqlFields.PERIOD_START_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withPeriodStartIn(...vals: string[]): this {
            this.filters.push({ [UsageWindow.__teaqlFields.PERIOD_START_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withPeriodStartNotIn(...vals: string[]): this {
            this.filters.push({ [UsageWindow.__teaqlFields.PERIOD_START_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withPeriodStartGreaterThan(val: string): this {
            this.filters.push({ [UsageWindow.__teaqlFields.PERIOD_START_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withPeriodStartGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [UsageWindow.__teaqlFields.PERIOD_START_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withPeriodStartLessThan(val: string): this {
            this.filters.push({ [UsageWindow.__teaqlFields.PERIOD_START_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withPeriodStartLessThanOrEqualTo(val: string): this {
            this.filters.push({ [UsageWindow.__teaqlFields.PERIOD_START_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withPeriodStartBetween(lower: string, upper: string): this {
            this.filters.push({ [UsageWindow.__teaqlFields.PERIOD_START_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withPeriodStartIsKnown(): this {
            this.filters.push({ [UsageWindow.__teaqlFields.PERIOD_START_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withPeriodStartIsUnknown(): this {
            this.filters.push({ [UsageWindow.__teaqlFields.PERIOD_START_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withPeriodStartNotContaining(val: string): this {
            this.filters.push({ [UsageWindow.__teaqlFields.PERIOD_START_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withPeriodStartStartingWith(val: string): this {
            this.filters.push({ [UsageWindow.__teaqlFields.PERIOD_START_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withPeriodStartNotStartingWith(val: string): this {
            this.filters.push({ [UsageWindow.__teaqlFields.PERIOD_START_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withPeriodStartEndingWith(val: string): this {
            this.filters.push({ [UsageWindow.__teaqlFields.PERIOD_START_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withPeriodStartNotEndingWith(val: string): this {
            this.filters.push({ [UsageWindow.__teaqlFields.PERIOD_START_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withPeriodStartSoundingLike(val: string): this {
            this.filters.push({ [UsageWindow.__teaqlFields.PERIOD_START_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withPeriodEndContaining(val: string): this {
            this.filters.push({ [UsageWindow.__teaqlFields.PERIOD_END_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withPeriodEndIs(val: string): this {
            this.filters.push({ [UsageWindow.__teaqlFields.PERIOD_END_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withPeriodEndIsNot(val: string): this {
            this.filters.push({ [UsageWindow.__teaqlFields.PERIOD_END_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withPeriodEndIn(...vals: string[]): this {
            this.filters.push({ [UsageWindow.__teaqlFields.PERIOD_END_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withPeriodEndNotIn(...vals: string[]): this {
            this.filters.push({ [UsageWindow.__teaqlFields.PERIOD_END_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withPeriodEndGreaterThan(val: string): this {
            this.filters.push({ [UsageWindow.__teaqlFields.PERIOD_END_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withPeriodEndGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [UsageWindow.__teaqlFields.PERIOD_END_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withPeriodEndLessThan(val: string): this {
            this.filters.push({ [UsageWindow.__teaqlFields.PERIOD_END_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withPeriodEndLessThanOrEqualTo(val: string): this {
            this.filters.push({ [UsageWindow.__teaqlFields.PERIOD_END_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withPeriodEndBetween(lower: string, upper: string): this {
            this.filters.push({ [UsageWindow.__teaqlFields.PERIOD_END_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withPeriodEndIsKnown(): this {
            this.filters.push({ [UsageWindow.__teaqlFields.PERIOD_END_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withPeriodEndIsUnknown(): this {
            this.filters.push({ [UsageWindow.__teaqlFields.PERIOD_END_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withPeriodEndNotContaining(val: string): this {
            this.filters.push({ [UsageWindow.__teaqlFields.PERIOD_END_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withPeriodEndStartingWith(val: string): this {
            this.filters.push({ [UsageWindow.__teaqlFields.PERIOD_END_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withPeriodEndNotStartingWith(val: string): this {
            this.filters.push({ [UsageWindow.__teaqlFields.PERIOD_END_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withPeriodEndEndingWith(val: string): this {
            this.filters.push({ [UsageWindow.__teaqlFields.PERIOD_END_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withPeriodEndNotEndingWith(val: string): this {
            this.filters.push({ [UsageWindow.__teaqlFields.PERIOD_END_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withPeriodEndSoundingLike(val: string): this {
            this.filters.push({ [UsageWindow.__teaqlFields.PERIOD_END_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withChargedUnitsIs(val: number): this {
            this.filters.push({ [UsageWindow.__teaqlFields.CHARGED_UNITS_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withChargedUnitsIsNot(val: number): this {
            this.filters.push({ [UsageWindow.__teaqlFields.CHARGED_UNITS_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withChargedUnitsIn(...vals: number[]): this {
            this.filters.push({ [UsageWindow.__teaqlFields.CHARGED_UNITS_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withChargedUnitsNotIn(...vals: number[]): this {
            this.filters.push({ [UsageWindow.__teaqlFields.CHARGED_UNITS_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withChargedUnitsGreaterThan(val: number): this {
            this.filters.push({ [UsageWindow.__teaqlFields.CHARGED_UNITS_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withChargedUnitsGreaterThanOrEqualTo(val: number): this {
            this.filters.push({ [UsageWindow.__teaqlFields.CHARGED_UNITS_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withChargedUnitsLessThan(val: number): this {
            this.filters.push({ [UsageWindow.__teaqlFields.CHARGED_UNITS_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withChargedUnitsLessThanOrEqualTo(val: number): this {
            this.filters.push({ [UsageWindow.__teaqlFields.CHARGED_UNITS_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withChargedUnitsBetween(lower: number, upper: number): this {
            this.filters.push({ [UsageWindow.__teaqlFields.CHARGED_UNITS_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withChargedUnitsIsKnown(): this {
            this.filters.push({ [UsageWindow.__teaqlFields.CHARGED_UNITS_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withChargedUnitsIsUnknown(): this {
            this.filters.push({ [UsageWindow.__teaqlFields.CHARGED_UNITS_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withReservedUnitsIs(val: number): this {
            this.filters.push({ [UsageWindow.__teaqlFields.RESERVED_UNITS_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withReservedUnitsIsNot(val: number): this {
            this.filters.push({ [UsageWindow.__teaqlFields.RESERVED_UNITS_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withReservedUnitsIn(...vals: number[]): this {
            this.filters.push({ [UsageWindow.__teaqlFields.RESERVED_UNITS_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withReservedUnitsNotIn(...vals: number[]): this {
            this.filters.push({ [UsageWindow.__teaqlFields.RESERVED_UNITS_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withReservedUnitsGreaterThan(val: number): this {
            this.filters.push({ [UsageWindow.__teaqlFields.RESERVED_UNITS_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withReservedUnitsGreaterThanOrEqualTo(val: number): this {
            this.filters.push({ [UsageWindow.__teaqlFields.RESERVED_UNITS_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withReservedUnitsLessThan(val: number): this {
            this.filters.push({ [UsageWindow.__teaqlFields.RESERVED_UNITS_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withReservedUnitsLessThanOrEqualTo(val: number): this {
            this.filters.push({ [UsageWindow.__teaqlFields.RESERVED_UNITS_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withReservedUnitsBetween(lower: number, upper: number): this {
            this.filters.push({ [UsageWindow.__teaqlFields.RESERVED_UNITS_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withReservedUnitsIsKnown(): this {
            this.filters.push({ [UsageWindow.__teaqlFields.RESERVED_UNITS_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withReservedUnitsIsUnknown(): this {
            this.filters.push({ [UsageWindow.__teaqlFields.RESERVED_UNITS_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withCreateTimeIs(val: unknown): this {
            this.filters.push({ [UsageWindow.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withCreateTimeIsNot(val: unknown): this {
            this.filters.push({ [UsageWindow.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withCreateTimeIn(...vals: unknown[]): this {
            this.filters.push({ [UsageWindow.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withCreateTimeNotIn(...vals: unknown[]): this {
            this.filters.push({ [UsageWindow.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withCreateTimeGreaterThan(val: unknown): this {
            this.filters.push({ [UsageWindow.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withCreateTimeGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [UsageWindow.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withCreateTimeLessThan(val: unknown): this {
            this.filters.push({ [UsageWindow.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withCreateTimeLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [UsageWindow.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withCreateTimeBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [UsageWindow.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withCreateTimeIsKnown(): this {
            this.filters.push({ [UsageWindow.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withCreateTimeIsUnknown(): this {
            this.filters.push({ [UsageWindow.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withUpdateTimeIs(val: unknown): this {
            this.filters.push({ [UsageWindow.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withUpdateTimeIsNot(val: unknown): this {
            this.filters.push({ [UsageWindow.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withUpdateTimeIn(...vals: unknown[]): this {
            this.filters.push({ [UsageWindow.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withUpdateTimeNotIn(...vals: unknown[]): this {
            this.filters.push({ [UsageWindow.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withUpdateTimeGreaterThan(val: unknown): this {
            this.filters.push({ [UsageWindow.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withUpdateTimeGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [UsageWindow.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withUpdateTimeLessThan(val: unknown): this {
            this.filters.push({ [UsageWindow.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withUpdateTimeLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [UsageWindow.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withUpdateTimeBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [UsageWindow.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withUpdateTimeIsKnown(): this {
            this.filters.push({ [UsageWindow.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withUpdateTimeIsUnknown(): this {
            this.filters.push({ [UsageWindow.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withVersionIs(val: unknown): this {
            this.filters.push({ [UsageWindow.__teaqlFields.VERSION_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withVersionIsNot(val: unknown): this {
            this.filters.push({ [UsageWindow.__teaqlFields.VERSION_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withVersionIn(...vals: unknown[]): this {
            this.filters.push({ [UsageWindow.__teaqlFields.VERSION_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withVersionNotIn(...vals: unknown[]): this {
            this.filters.push({ [UsageWindow.__teaqlFields.VERSION_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withVersionGreaterThan(val: unknown): this {
            this.filters.push({ [UsageWindow.__teaqlFields.VERSION_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withVersionGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [UsageWindow.__teaqlFields.VERSION_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withVersionLessThan(val: unknown): this {
            this.filters.push({ [UsageWindow.__teaqlFields.VERSION_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withVersionLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [UsageWindow.__teaqlFields.VERSION_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withVersionBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [UsageWindow.__teaqlFields.VERSION_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withVersionIsKnown(): this {
            this.filters.push({ [UsageWindow.__teaqlFields.VERSION_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withVersionIsUnknown(): this {
            this.filters.push({ [UsageWindow.__teaqlFields.VERSION_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

    orderByIdAscending(): this {
        this.query.orderBy(UsageWindow.__teaqlFields.ID_PROPERTY.member, "asc");
        return this;
    }

    orderByIdDescending(): this {
        this.query.orderBy(UsageWindow.__teaqlFields.ID_PROPERTY.member, "desc");
        return this;
    }


    orderByIamTeamKeyAscending(): this {
        this.query.orderBy(UsageWindow.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member, "asc");
        return this;
    }

    orderByIamTeamKeyDescending(): this {
        this.query.orderBy(UsageWindow.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member, "desc");
        return this;
    }

    orderByWindowKeyAscending(): this {
        this.query.orderBy(UsageWindow.__teaqlFields.WINDOW_KEY_PROPERTY.member, "asc");
        return this;
    }

    orderByWindowKeyDescending(): this {
        this.query.orderBy(UsageWindow.__teaqlFields.WINDOW_KEY_PROPERTY.member, "desc");
        return this;
    }

    orderByPeriodStartAscending(): this {
        this.query.orderBy(UsageWindow.__teaqlFields.PERIOD_START_PROPERTY.member, "asc");
        return this;
    }

    orderByPeriodStartDescending(): this {
        this.query.orderBy(UsageWindow.__teaqlFields.PERIOD_START_PROPERTY.member, "desc");
        return this;
    }

    orderByPeriodEndAscending(): this {
        this.query.orderBy(UsageWindow.__teaqlFields.PERIOD_END_PROPERTY.member, "asc");
        return this;
    }

    orderByPeriodEndDescending(): this {
        this.query.orderBy(UsageWindow.__teaqlFields.PERIOD_END_PROPERTY.member, "desc");
        return this;
    }

    orderByChargedUnitsAscending(): this {
        this.query.orderBy(UsageWindow.__teaqlFields.CHARGED_UNITS_PROPERTY.member, "asc");
        return this;
    }

    orderByChargedUnitsDescending(): this {
        this.query.orderBy(UsageWindow.__teaqlFields.CHARGED_UNITS_PROPERTY.member, "desc");
        return this;
    }

    orderByReservedUnitsAscending(): this {
        this.query.orderBy(UsageWindow.__teaqlFields.RESERVED_UNITS_PROPERTY.member, "asc");
        return this;
    }

    orderByReservedUnitsDescending(): this {
        this.query.orderBy(UsageWindow.__teaqlFields.RESERVED_UNITS_PROPERTY.member, "desc");
        return this;
    }

    orderByCreateTimeAscending(): this {
        this.query.orderBy(UsageWindow.__teaqlFields.CREATE_TIME_PROPERTY.member, "asc");
        return this;
    }

    orderByCreateTimeDescending(): this {
        this.query.orderBy(UsageWindow.__teaqlFields.CREATE_TIME_PROPERTY.member, "desc");
        return this;
    }

    orderByUpdateTimeAscending(): this {
        this.query.orderBy(UsageWindow.__teaqlFields.UPDATE_TIME_PROPERTY.member, "asc");
        return this;
    }

    orderByUpdateTimeDescending(): this {
        this.query.orderBy(UsageWindow.__teaqlFields.UPDATE_TIME_PROPERTY.member, "desc");
        return this;
    }

    orderByVersionAscending(): this {
        this.query.orderBy(UsageWindow.__teaqlFields.VERSION_PROPERTY.member, "asc");
        return this;
    }

    orderByVersionDescending(): this {
        this.query.orderBy(UsageWindow.__teaqlFields.VERSION_PROPERTY.member, "desc");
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

    minChargedUnits(): this {
        return this.minChargedUnitsAs("minOfChargedUnits");
    }

    minChargedUnitsAs(retName: string): this {
        this.query.aggregate("min", UsageWindow.__teaqlFields.CHARGED_UNITS_PROPERTY.member, retName);
        return this;
    }
    maxChargedUnits(): this {
        return this.maxChargedUnitsAs("maxOfChargedUnits");
    }

    maxChargedUnitsAs(retName: string): this {
        this.query.aggregate("max", UsageWindow.__teaqlFields.CHARGED_UNITS_PROPERTY.member, retName);
        return this;
    }
    sumChargedUnits(): this {
        return this.sumChargedUnitsAs("sumOfChargedUnits");
    }

    sumChargedUnitsAs(retName: string): this {
        this.query.aggregate("sum", UsageWindow.__teaqlFields.CHARGED_UNITS_PROPERTY.member, retName);
        return this;
    }
    avgChargedUnits(): this {
        return this.avgChargedUnitsAs("avgOfChargedUnits");
    }

    avgChargedUnitsAs(retName: string): this {
        this.query.aggregate("avg", UsageWindow.__teaqlFields.CHARGED_UNITS_PROPERTY.member, retName);
        return this;
    }
    standardDeviationChargedUnits(): this {
        return this.standardDeviationChargedUnitsAs("standardDeviationOfChargedUnits");
    }

    standardDeviationChargedUnitsAs(retName: string): this {
        this.query.aggregate("stddev", UsageWindow.__teaqlFields.CHARGED_UNITS_PROPERTY.member, retName);
        return this;
    }
    squareRootOfPopulationStandardDeviationChargedUnits(): this {
        return this.squareRootOfPopulationStandardDeviationChargedUnitsAs("squareRootOfPopulationStandardDeviationOfChargedUnits");
    }

    squareRootOfPopulationStandardDeviationChargedUnitsAs(retName: string): this {
        this.query.aggregate("stddev_pop", UsageWindow.__teaqlFields.CHARGED_UNITS_PROPERTY.member, retName);
        return this;
    }
    sampleVarianceChargedUnits(): this {
        return this.sampleVarianceChargedUnitsAs("sampleVarianceOfChargedUnits");
    }

    sampleVarianceChargedUnitsAs(retName: string): this {
        this.query.aggregate("var_samp", UsageWindow.__teaqlFields.CHARGED_UNITS_PROPERTY.member, retName);
        return this;
    }
    samplePopulationVarianceChargedUnits(): this {
        return this.samplePopulationVarianceChargedUnitsAs("samplePopulationVarianceOfChargedUnits");
    }

    samplePopulationVarianceChargedUnitsAs(retName: string): this {
        this.query.aggregate("var_pop", UsageWindow.__teaqlFields.CHARGED_UNITS_PROPERTY.member, retName);
        return this;
    }
    minReservedUnits(): this {
        return this.minReservedUnitsAs("minOfReservedUnits");
    }

    minReservedUnitsAs(retName: string): this {
        this.query.aggregate("min", UsageWindow.__teaqlFields.RESERVED_UNITS_PROPERTY.member, retName);
        return this;
    }
    maxReservedUnits(): this {
        return this.maxReservedUnitsAs("maxOfReservedUnits");
    }

    maxReservedUnitsAs(retName: string): this {
        this.query.aggregate("max", UsageWindow.__teaqlFields.RESERVED_UNITS_PROPERTY.member, retName);
        return this;
    }
    sumReservedUnits(): this {
        return this.sumReservedUnitsAs("sumOfReservedUnits");
    }

    sumReservedUnitsAs(retName: string): this {
        this.query.aggregate("sum", UsageWindow.__teaqlFields.RESERVED_UNITS_PROPERTY.member, retName);
        return this;
    }
    avgReservedUnits(): this {
        return this.avgReservedUnitsAs("avgOfReservedUnits");
    }

    avgReservedUnitsAs(retName: string): this {
        this.query.aggregate("avg", UsageWindow.__teaqlFields.RESERVED_UNITS_PROPERTY.member, retName);
        return this;
    }
    standardDeviationReservedUnits(): this {
        return this.standardDeviationReservedUnitsAs("standardDeviationOfReservedUnits");
    }

    standardDeviationReservedUnitsAs(retName: string): this {
        this.query.aggregate("stddev", UsageWindow.__teaqlFields.RESERVED_UNITS_PROPERTY.member, retName);
        return this;
    }
    squareRootOfPopulationStandardDeviationReservedUnits(): this {
        return this.squareRootOfPopulationStandardDeviationReservedUnitsAs("squareRootOfPopulationStandardDeviationOfReservedUnits");
    }

    squareRootOfPopulationStandardDeviationReservedUnitsAs(retName: string): this {
        this.query.aggregate("stddev_pop", UsageWindow.__teaqlFields.RESERVED_UNITS_PROPERTY.member, retName);
        return this;
    }
    sampleVarianceReservedUnits(): this {
        return this.sampleVarianceReservedUnitsAs("sampleVarianceOfReservedUnits");
    }

    sampleVarianceReservedUnitsAs(retName: string): this {
        this.query.aggregate("var_samp", UsageWindow.__teaqlFields.RESERVED_UNITS_PROPERTY.member, retName);
        return this;
    }
    samplePopulationVarianceReservedUnits(): this {
        return this.samplePopulationVarianceReservedUnitsAs("samplePopulationVarianceOfReservedUnits");
    }

    samplePopulationVarianceReservedUnitsAs(retName: string): this {
        this.query.aggregate("var_pop", UsageWindow.__teaqlFields.RESERVED_UNITS_PROPERTY.member, retName);
        return this;
    }

    // --- Group By ---
    groupById(): this {
        this.query.groupBy(UsageWindow.__teaqlFields.ID_PROPERTY.member);
        return this;
    }

    groupByIdAs(retName: string): this {
        this.query.groupBy(UsageWindow.__teaqlFields.ID_PROPERTY.member, retName);
        return this;
    }
    groupByBillingPlatform(): this {
        this.query.groupBy(UsageWindow.__teaqlFields.BILLING_PLATFORM_PROPERTY.member);
        return this;
    }

    groupByBillingPlatformAs(retName: string): this {
        this.query.groupBy(UsageWindow.__teaqlFields.BILLING_PLATFORM_PROPERTY.member, retName);
        return this;
    }
    groupByIamTeamKey(): this {
        this.query.groupBy(UsageWindow.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member);
        return this;
    }

    groupByIamTeamKeyAs(retName: string): this {
        this.query.groupBy(UsageWindow.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member, retName);
        return this;
    }
    groupByWindowKey(): this {
        this.query.groupBy(UsageWindow.__teaqlFields.WINDOW_KEY_PROPERTY.member);
        return this;
    }

    groupByWindowKeyAs(retName: string): this {
        this.query.groupBy(UsageWindow.__teaqlFields.WINDOW_KEY_PROPERTY.member, retName);
        return this;
    }
    groupByPeriodStart(): this {
        this.query.groupBy(UsageWindow.__teaqlFields.PERIOD_START_PROPERTY.member);
        return this;
    }

    groupByPeriodStartAs(retName: string): this {
        this.query.groupBy(UsageWindow.__teaqlFields.PERIOD_START_PROPERTY.member, retName);
        return this;
    }
    groupByPeriodEnd(): this {
        this.query.groupBy(UsageWindow.__teaqlFields.PERIOD_END_PROPERTY.member);
        return this;
    }

    groupByPeriodEndAs(retName: string): this {
        this.query.groupBy(UsageWindow.__teaqlFields.PERIOD_END_PROPERTY.member, retName);
        return this;
    }
    groupByChargedUnits(): this {
        this.query.groupBy(UsageWindow.__teaqlFields.CHARGED_UNITS_PROPERTY.member);
        return this;
    }

    groupByChargedUnitsAs(retName: string): this {
        this.query.groupBy(UsageWindow.__teaqlFields.CHARGED_UNITS_PROPERTY.member, retName);
        return this;
    }
    groupByReservedUnits(): this {
        this.query.groupBy(UsageWindow.__teaqlFields.RESERVED_UNITS_PROPERTY.member);
        return this;
    }

    groupByReservedUnitsAs(retName: string): this {
        this.query.groupBy(UsageWindow.__teaqlFields.RESERVED_UNITS_PROPERTY.member, retName);
        return this;
    }
    groupByCreateTime(): this {
        this.query.groupBy(UsageWindow.__teaqlFields.CREATE_TIME_PROPERTY.member);
        return this;
    }

    groupByCreateTimeAs(retName: string): this {
        this.query.groupBy(UsageWindow.__teaqlFields.CREATE_TIME_PROPERTY.member, retName);
        return this;
    }
    groupByUpdateTime(): this {
        this.query.groupBy(UsageWindow.__teaqlFields.UPDATE_TIME_PROPERTY.member);
        return this;
    }

    groupByUpdateTimeAs(retName: string): this {
        this.query.groupBy(UsageWindow.__teaqlFields.UPDATE_TIME_PROPERTY.member, retName);
        return this;
    }
    groupByVersion(): this {
        this.query.groupBy(UsageWindow.__teaqlFields.VERSION_PROPERTY.member);
        return this;
    }

    groupByVersionAs(retName: string): this {
        this.query.groupBy(UsageWindow.__teaqlFields.VERSION_PROPERTY.member, retName);
        return this;
    }

    // --- Facets ---
    facetByBillingPlatformAs(
        facetName: string,
        request: { readonly entityName: "BillingPlatform"; toQuery(): SelectQuery },
        includeAllFacets = true,
    ): this {
        this.query.facetBy(facetName, UsageWindow.__teaqlFields.BILLING_PLATFORM_PROPERTY.member, request, includeAllFacets,
            { kind: "facet", method: "facetByBillingPlatformAs", relation: UsageWindow.__teaqlFields.BILLING_PLATFORM_PROPERTY.member, alias: facetName });
        return this;
    }


    private async executeForListInternal(context: UserContext): Promise<SmartList<UsageWindow>> {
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
            row instanceof UsageWindow
                ? row
                : UsageWindow.fromRecord(row as Record<string, unknown>, new EntityRoot()));
        const result = new SmartList<UsageWindow>(data);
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
    ): Promise<SmartList<UsageWindow>> {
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
        const data = new SmartList<UsageWindow>(aggregateOnly ? [] : rows.map((row: unknown) =>
            row instanceof UsageWindow
                ? row
                : UsageWindow.fromRecord(row as Record<string, unknown>, new EntityRoot())));
        if (aggregateOnly && rows[0]) Object.assign(data.aggregations, rows[0]);
        data.totalCount = totalCount;
        if (this._pageCountAlias !== undefined) data.aggregations[this._pageCountAlias] = totalCount;
        if (this.query.facets.length > 0) {
            data.facets = await executeRelationFacets(
                service, (query: any) => context.prepareQuery(query), preparedQuery, preparedQuery.facets);
        }
        return data;
    }

    private executeForStreamInternal(context: UserContext, chunkSize: number): AsyncIterable<UsageWindow> {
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
                    yield entity instanceof UsageWindow
                        ? entity
                        : UsageWindow.fromRecord(entity as Record<string, unknown>, new EntityRoot());
                }
            }
        })();
    }

    private ensureIntent(): void {
        // Runtime owns validation, Unicode whitespace rules and typed diagnostics.
        new QueryIntent(this._comment, this._purpose);
    }

}

export class ExecutableUsageWindowRequest {
    constructor(
        private readonly execute: (context: UserContext) => Promise<SmartList<UsageWindow>>,
        private readonly executeRows: (context: UserContext) => Promise<SmartList<Record<string, unknown>>>,
        private readonly stream: (context: UserContext, chunkSize: number) => AsyncIterable<UsageWindow>,
        private readonly limitOne: () => void,
        private readonly addComment: (comment: string) => void,
        private readonly ensureIntent: () => void,
    ) {}

    comment(c: string): this {
        this.addComment(c);
        return this;
    }

    async newEntity(context: UserContext): Promise<UsageWindow> {
        this.ensureIntent();
        if (!(context instanceof UserContext)) throw new TypeError("UserContext is required for creation");
        return UsageWindow.teaqlCreate(context);
    }

    executeForList(context: UserContext): Promise<SmartList<UsageWindow>> {
        this.ensureIntent();
        return this.execute(context);
    }

    executeForRows(context: UserContext): Promise<SmartList<Record<string, unknown>>> {
        this.ensureIntent();
        return this.executeRows(context);
    }

    executeForStream(context: UserContext, chunkSize = 1000): AsyncIterable<UsageWindow> {
        this.ensureIntent();
        return this.stream(context, chunkSize);
    }

    async executeForOne(context: UserContext): Promise<UsageWindow | undefined> {
        this.limitOne();
        return (await this.executeForList(context))[0];
    }
}