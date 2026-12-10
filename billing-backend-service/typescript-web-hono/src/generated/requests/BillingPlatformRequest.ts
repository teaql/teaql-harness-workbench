import { EntityRoot, SelectQuery, SmartList, TeaQLDataService, UserContext, executeRelationFacets } from '../../teaql-ts';
import { BillingPlatform } from '../models/BillingPlatform';
import { mergeGeneratedScalarSearch, DynamicSearchWarning, QueryIntent } from 'teaql-ts';
import type { Decimal, Long, LocalTime } from 'teaql-ts';
import { GENERATED_SEARCH_MODELS } from '../../generated-search-models';



export class BillingPlatformRequest {
    private query: SelectQuery;
    private filters: any[] = [];
    private _purpose: string | undefined;
    private _comment: string | undefined;
    private _pageCountAlias: string | undefined;
    private _pageCountMethod: "count" | "countAs" | undefined;
    private _dynamicSearchWarnings: DynamicSearchWarning[] = [];

    constructor(minimal = false) {
        this.query = new SelectQuery("BillingPlatform");
        this.filters.push({ version: { "$gte": 1 } });
        if (minimal) {
            this.selectId();
            this.selectVersion();
        }
        else this.selectSelfFields();
    }

    get entityName(): "BillingPlatform" {
        return "BillingPlatform";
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

    purpose(p: string): ExecutableBillingPlatformRequest {
        this.query.purpose(p);
        this._purpose = p;
        return new ExecutableBillingPlatformRequest(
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
        this.query.select([BillingPlatform.__teaqlFields.ID_PROPERTY.member, BillingPlatform.__teaqlFields.PLATFORM_NAME_PROPERTY.member, BillingPlatform.__teaqlFields.CREATE_TIME_PROPERTY.member, BillingPlatform.__teaqlFields.UPDATE_TIME_PROPERTY.member, BillingPlatform.__teaqlFields.VERSION_PROPERTY.member]);
        return this;
    }

    selectId(): this {
        this.query.select([BillingPlatform.__teaqlFields.ID_PROPERTY.member]);
        return this;
    }

    selectPlatformName(): this {
        this.query.select([BillingPlatform.__teaqlFields.PLATFORM_NAME_PROPERTY.member]);
        return this;
    }

    selectCreateTime(): this {
        this.query.select([BillingPlatform.__teaqlFields.CREATE_TIME_PROPERTY.member]);
        return this;
    }

    selectUpdateTime(): this {
        this.query.select([BillingPlatform.__teaqlFields.UPDATE_TIME_PROPERTY.member]);
        return this;
    }

    selectVersion(): this {
        this.query.select([BillingPlatform.__teaqlFields.VERSION_PROPERTY.member]);
        return this;
    }




    selectPlanTierListWith(request: { readonly entityName: "PlanTier"; toQuery(): SelectQuery }): this {
        this.query.relationQuery(
            "planTierList", request.toQuery(), "id", "billingPlatform", true,
            { kind: "relation-select", method: "selectPlanTierListWith", relation: "planTierList" });
        return this;
    }
    selectCheckoutStateListWith(request: { readonly entityName: "CheckoutState"; toQuery(): SelectQuery }): this {
        this.query.relationQuery(
            "checkoutStateList", request.toQuery(), "id", "billingPlatform", true,
            { kind: "relation-select", method: "selectCheckoutStateListWith", relation: "checkoutStateList" });
        return this;
    }
    selectOrganizationAccountListWith(request: { readonly entityName: "OrganizationAccount"; toQuery(): SelectQuery }): this {
        this.query.relationQuery(
            "organizationAccountList", request.toQuery(), "id", "billingPlatform", true,
            { kind: "relation-select", method: "selectOrganizationAccountListWith", relation: "organizationAccountList" });
        return this;
    }
    selectCommandStateListWith(request: { readonly entityName: "CommandState"; toQuery(): SelectQuery }): this {
        this.query.relationQuery(
            "commandStateList", request.toQuery(), "id", "billingPlatform", true,
            { kind: "relation-select", method: "selectCommandStateListWith", relation: "commandStateList" });
        return this;
    }

    havePlanTiers(): this {
        return this.withPlanTierListMatching({
            entityName: "PlanTier",
            toQuery: () => new SelectQuery("PlanTier"),
        });
    }

    haveNoPlanTiers(): this {
        return this.withoutPlanTierListMatching({
            entityName: "PlanTier",
            toQuery: () => new SelectQuery("PlanTier"),
        });
    }

    withPlanTierListMatching(request: { readonly entityName: "PlanTier"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$inSubquery": {
                    query: request.toQuery(), field: "billingPlatform",
                },
            },
        });
        return this;
    }

    withoutPlanTierListMatching(request: { readonly entityName: "PlanTier"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$notInSubquery": {
                    query: request.toQuery(), field: "billingPlatform",
                },
            },
        });
        return this;
    }
    haveCheckoutStates(): this {
        return this.withCheckoutStateListMatching({
            entityName: "CheckoutState",
            toQuery: () => new SelectQuery("CheckoutState"),
        });
    }

    haveNoCheckoutStates(): this {
        return this.withoutCheckoutStateListMatching({
            entityName: "CheckoutState",
            toQuery: () => new SelectQuery("CheckoutState"),
        });
    }

    withCheckoutStateListMatching(request: { readonly entityName: "CheckoutState"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$inSubquery": {
                    query: request.toQuery(), field: "billingPlatform",
                },
            },
        });
        return this;
    }

    withoutCheckoutStateListMatching(request: { readonly entityName: "CheckoutState"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$notInSubquery": {
                    query: request.toQuery(), field: "billingPlatform",
                },
            },
        });
        return this;
    }
    haveOrganizationAccounts(): this {
        return this.withOrganizationAccountListMatching({
            entityName: "OrganizationAccount",
            toQuery: () => new SelectQuery("OrganizationAccount"),
        });
    }

    haveNoOrganizationAccounts(): this {
        return this.withoutOrganizationAccountListMatching({
            entityName: "OrganizationAccount",
            toQuery: () => new SelectQuery("OrganizationAccount"),
        });
    }

    withOrganizationAccountListMatching(request: { readonly entityName: "OrganizationAccount"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$inSubquery": {
                    query: request.toQuery(), field: "billingPlatform",
                },
            },
        });
        return this;
    }

    withoutOrganizationAccountListMatching(request: { readonly entityName: "OrganizationAccount"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$notInSubquery": {
                    query: request.toQuery(), field: "billingPlatform",
                },
            },
        });
        return this;
    }
    haveCommandStates(): this {
        return this.withCommandStateListMatching({
            entityName: "CommandState",
            toQuery: () => new SelectQuery("CommandState"),
        });
    }

    haveNoCommandStates(): this {
        return this.withoutCommandStateListMatching({
            entityName: "CommandState",
            toQuery: () => new SelectQuery("CommandState"),
        });
    }

    withCommandStateListMatching(request: { readonly entityName: "CommandState"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$inSubquery": {
                    query: request.toQuery(), field: "billingPlatform",
                },
            },
        });
        return this;
    }

    withoutCommandStateListMatching(request: { readonly entityName: "CommandState"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$notInSubquery": {
                    query: request.toQuery(), field: "billingPlatform",
                },
            },
        });
        return this;
    }

    countPlanTiers(): this {
        return this.countPlanTiersAs("countPlanTiers");
    }

    countPlanTiersAs(alias: string): this {
        const query = new SelectQuery("PlanTier").filter({ version: { "$gte": 1 } });
        this.countPlanTiersWith(alias, { entityName: "PlanTier", toQuery: () => query });
        this.query.relationAggregates[this.query.relationAggregates.length - 1].operation = {
            kind: "relation-count", method: "countPlanTiersAs", relation: "planTierList", alias };
        return this;
    }

    countPlanTiersWith(alias: string, child: { readonly entityName: "PlanTier"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("Count", "id", alias);
        this.query.relationAggregate("planTierList", alias, query, true,
            { kind: "relation-count", method: "countPlanTiersWith", relation: "planTierList", alias });
        return this;
    }

    minDisplayOrderOfPlanTiers(): this {
        const query = new SelectQuery("PlanTier").filter({ version: { "$gte": 1 } });
        return this.minDisplayOrderOfPlanTiersAs(
            "minOfDisplayOrderOfPlanTiers", { entityName: "PlanTier", toQuery: () => query });
    }

    minDisplayOrderOfPlanTiersAs(alias: string, child: { readonly entityName: "PlanTier"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("min", "displayOrder", alias);
        this.query.relationAggregate("planTierList", alias, query, true,
            { kind: "aggregate", method: "minDisplayOrderOfPlanTiersAs", relation: "planTierList", alias });
        return this;
    }
    maxDisplayOrderOfPlanTiers(): this {
        const query = new SelectQuery("PlanTier").filter({ version: { "$gte": 1 } });
        return this.maxDisplayOrderOfPlanTiersAs(
            "maxOfDisplayOrderOfPlanTiers", { entityName: "PlanTier", toQuery: () => query });
    }

    maxDisplayOrderOfPlanTiersAs(alias: string, child: { readonly entityName: "PlanTier"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("max", "displayOrder", alias);
        this.query.relationAggregate("planTierList", alias, query, true,
            { kind: "aggregate", method: "maxDisplayOrderOfPlanTiersAs", relation: "planTierList", alias });
        return this;
    }
    sumDisplayOrderOfPlanTiers(): this {
        const query = new SelectQuery("PlanTier").filter({ version: { "$gte": 1 } });
        return this.sumDisplayOrderOfPlanTiersAs(
            "sumOfDisplayOrderOfPlanTiers", { entityName: "PlanTier", toQuery: () => query });
    }

    sumDisplayOrderOfPlanTiersAs(alias: string, child: { readonly entityName: "PlanTier"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("sum", "displayOrder", alias);
        this.query.relationAggregate("planTierList", alias, query, true,
            { kind: "aggregate", method: "sumDisplayOrderOfPlanTiersAs", relation: "planTierList", alias });
        return this;
    }
    avgDisplayOrderOfPlanTiers(): this {
        const query = new SelectQuery("PlanTier").filter({ version: { "$gte": 1 } });
        return this.avgDisplayOrderOfPlanTiersAs(
            "avgOfDisplayOrderOfPlanTiers", { entityName: "PlanTier", toQuery: () => query });
    }

    avgDisplayOrderOfPlanTiersAs(alias: string, child: { readonly entityName: "PlanTier"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("avg", "displayOrder", alias);
        this.query.relationAggregate("planTierList", alias, query, true,
            { kind: "aggregate", method: "avgDisplayOrderOfPlanTiersAs", relation: "planTierList", alias });
        return this;
    }
    standardDeviationDisplayOrderOfPlanTiers(): this {
        const query = new SelectQuery("PlanTier").filter({ version: { "$gte": 1 } });
        return this.standardDeviationDisplayOrderOfPlanTiersAs(
            "standardDeviationOfDisplayOrderOfPlanTiers", { entityName: "PlanTier", toQuery: () => query });
    }

    standardDeviationDisplayOrderOfPlanTiersAs(alias: string, child: { readonly entityName: "PlanTier"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev", "displayOrder", alias);
        this.query.relationAggregate("planTierList", alias, query, true,
            { kind: "aggregate", method: "standardDeviationDisplayOrderOfPlanTiersAs", relation: "planTierList", alias });
        return this;
    }
    squareRootOfPopulationStandardDeviationDisplayOrderOfPlanTiers(): this {
        const query = new SelectQuery("PlanTier").filter({ version: { "$gte": 1 } });
        return this.squareRootOfPopulationStandardDeviationDisplayOrderOfPlanTiersAs(
            "squareRootOfPopulationStandardDeviationOfDisplayOrderOfPlanTiers", { entityName: "PlanTier", toQuery: () => query });
    }

    squareRootOfPopulationStandardDeviationDisplayOrderOfPlanTiersAs(alias: string, child: { readonly entityName: "PlanTier"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev_pop", "displayOrder", alias);
        this.query.relationAggregate("planTierList", alias, query, true,
            { kind: "aggregate", method: "squareRootOfPopulationStandardDeviationDisplayOrderOfPlanTiersAs", relation: "planTierList", alias });
        return this;
    }
    sampleVarianceDisplayOrderOfPlanTiers(): this {
        const query = new SelectQuery("PlanTier").filter({ version: { "$gte": 1 } });
        return this.sampleVarianceDisplayOrderOfPlanTiersAs(
            "sampleVarianceOfDisplayOrderOfPlanTiers", { entityName: "PlanTier", toQuery: () => query });
    }

    sampleVarianceDisplayOrderOfPlanTiersAs(alias: string, child: { readonly entityName: "PlanTier"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_samp", "displayOrder", alias);
        this.query.relationAggregate("planTierList", alias, query, true,
            { kind: "aggregate", method: "sampleVarianceDisplayOrderOfPlanTiersAs", relation: "planTierList", alias });
        return this;
    }
    samplePopulationVarianceDisplayOrderOfPlanTiers(): this {
        const query = new SelectQuery("PlanTier").filter({ version: { "$gte": 1 } });
        return this.samplePopulationVarianceDisplayOrderOfPlanTiersAs(
            "samplePopulationVarianceOfDisplayOrderOfPlanTiers", { entityName: "PlanTier", toQuery: () => query });
    }

    samplePopulationVarianceDisplayOrderOfPlanTiersAs(alias: string, child: { readonly entityName: "PlanTier"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_pop", "displayOrder", alias);
        this.query.relationAggregate("planTierList", alias, query, true,
            { kind: "aggregate", method: "samplePopulationVarianceDisplayOrderOfPlanTiersAs", relation: "planTierList", alias });
        return this;
    }
    minProgressOfPlanTiers(): this {
        const query = new SelectQuery("PlanTier").filter({ version: { "$gte": 1 } });
        return this.minProgressOfPlanTiersAs(
            "minOfProgressOfPlanTiers", { entityName: "PlanTier", toQuery: () => query });
    }

    minProgressOfPlanTiersAs(alias: string, child: { readonly entityName: "PlanTier"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("min", "progress", alias);
        this.query.relationAggregate("planTierList", alias, query, true,
            { kind: "aggregate", method: "minProgressOfPlanTiersAs", relation: "planTierList", alias });
        return this;
    }
    maxProgressOfPlanTiers(): this {
        const query = new SelectQuery("PlanTier").filter({ version: { "$gte": 1 } });
        return this.maxProgressOfPlanTiersAs(
            "maxOfProgressOfPlanTiers", { entityName: "PlanTier", toQuery: () => query });
    }

    maxProgressOfPlanTiersAs(alias: string, child: { readonly entityName: "PlanTier"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("max", "progress", alias);
        this.query.relationAggregate("planTierList", alias, query, true,
            { kind: "aggregate", method: "maxProgressOfPlanTiersAs", relation: "planTierList", alias });
        return this;
    }
    sumProgressOfPlanTiers(): this {
        const query = new SelectQuery("PlanTier").filter({ version: { "$gte": 1 } });
        return this.sumProgressOfPlanTiersAs(
            "sumOfProgressOfPlanTiers", { entityName: "PlanTier", toQuery: () => query });
    }

    sumProgressOfPlanTiersAs(alias: string, child: { readonly entityName: "PlanTier"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("sum", "progress", alias);
        this.query.relationAggregate("planTierList", alias, query, true,
            { kind: "aggregate", method: "sumProgressOfPlanTiersAs", relation: "planTierList", alias });
        return this;
    }
    avgProgressOfPlanTiers(): this {
        const query = new SelectQuery("PlanTier").filter({ version: { "$gte": 1 } });
        return this.avgProgressOfPlanTiersAs(
            "avgOfProgressOfPlanTiers", { entityName: "PlanTier", toQuery: () => query });
    }

    avgProgressOfPlanTiersAs(alias: string, child: { readonly entityName: "PlanTier"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("avg", "progress", alias);
        this.query.relationAggregate("planTierList", alias, query, true,
            { kind: "aggregate", method: "avgProgressOfPlanTiersAs", relation: "planTierList", alias });
        return this;
    }
    standardDeviationProgressOfPlanTiers(): this {
        const query = new SelectQuery("PlanTier").filter({ version: { "$gte": 1 } });
        return this.standardDeviationProgressOfPlanTiersAs(
            "standardDeviationOfProgressOfPlanTiers", { entityName: "PlanTier", toQuery: () => query });
    }

    standardDeviationProgressOfPlanTiersAs(alias: string, child: { readonly entityName: "PlanTier"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev", "progress", alias);
        this.query.relationAggregate("planTierList", alias, query, true,
            { kind: "aggregate", method: "standardDeviationProgressOfPlanTiersAs", relation: "planTierList", alias });
        return this;
    }
    squareRootOfPopulationStandardDeviationProgressOfPlanTiers(): this {
        const query = new SelectQuery("PlanTier").filter({ version: { "$gte": 1 } });
        return this.squareRootOfPopulationStandardDeviationProgressOfPlanTiersAs(
            "squareRootOfPopulationStandardDeviationOfProgressOfPlanTiers", { entityName: "PlanTier", toQuery: () => query });
    }

    squareRootOfPopulationStandardDeviationProgressOfPlanTiersAs(alias: string, child: { readonly entityName: "PlanTier"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev_pop", "progress", alias);
        this.query.relationAggregate("planTierList", alias, query, true,
            { kind: "aggregate", method: "squareRootOfPopulationStandardDeviationProgressOfPlanTiersAs", relation: "planTierList", alias });
        return this;
    }
    sampleVarianceProgressOfPlanTiers(): this {
        const query = new SelectQuery("PlanTier").filter({ version: { "$gte": 1 } });
        return this.sampleVarianceProgressOfPlanTiersAs(
            "sampleVarianceOfProgressOfPlanTiers", { entityName: "PlanTier", toQuery: () => query });
    }

    sampleVarianceProgressOfPlanTiersAs(alias: string, child: { readonly entityName: "PlanTier"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_samp", "progress", alias);
        this.query.relationAggregate("planTierList", alias, query, true,
            { kind: "aggregate", method: "sampleVarianceProgressOfPlanTiersAs", relation: "planTierList", alias });
        return this;
    }
    samplePopulationVarianceProgressOfPlanTiers(): this {
        const query = new SelectQuery("PlanTier").filter({ version: { "$gte": 1 } });
        return this.samplePopulationVarianceProgressOfPlanTiersAs(
            "samplePopulationVarianceOfProgressOfPlanTiers", { entityName: "PlanTier", toQuery: () => query });
    }

    samplePopulationVarianceProgressOfPlanTiersAs(alias: string, child: { readonly entityName: "PlanTier"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_pop", "progress", alias);
        this.query.relationAggregate("planTierList", alias, query, true,
            { kind: "aggregate", method: "samplePopulationVarianceProgressOfPlanTiersAs", relation: "planTierList", alias });
        return this;
    }
    countCheckoutStates(): this {
        return this.countCheckoutStatesAs("countCheckoutStates");
    }

    countCheckoutStatesAs(alias: string): this {
        const query = new SelectQuery("CheckoutState").filter({ version: { "$gte": 1 } });
        this.countCheckoutStatesWith(alias, { entityName: "CheckoutState", toQuery: () => query });
        this.query.relationAggregates[this.query.relationAggregates.length - 1].operation = {
            kind: "relation-count", method: "countCheckoutStatesAs", relation: "checkoutStateList", alias };
        return this;
    }

    countCheckoutStatesWith(alias: string, child: { readonly entityName: "CheckoutState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("Count", "id", alias);
        this.query.relationAggregate("checkoutStateList", alias, query, true,
            { kind: "relation-count", method: "countCheckoutStatesWith", relation: "checkoutStateList", alias });
        return this;
    }

    minDisplayOrderOfCheckoutStates(): this {
        const query = new SelectQuery("CheckoutState").filter({ version: { "$gte": 1 } });
        return this.minDisplayOrderOfCheckoutStatesAs(
            "minOfDisplayOrderOfCheckoutStates", { entityName: "CheckoutState", toQuery: () => query });
    }

    minDisplayOrderOfCheckoutStatesAs(alias: string, child: { readonly entityName: "CheckoutState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("min", "displayOrder", alias);
        this.query.relationAggregate("checkoutStateList", alias, query, true,
            { kind: "aggregate", method: "minDisplayOrderOfCheckoutStatesAs", relation: "checkoutStateList", alias });
        return this;
    }
    maxDisplayOrderOfCheckoutStates(): this {
        const query = new SelectQuery("CheckoutState").filter({ version: { "$gte": 1 } });
        return this.maxDisplayOrderOfCheckoutStatesAs(
            "maxOfDisplayOrderOfCheckoutStates", { entityName: "CheckoutState", toQuery: () => query });
    }

    maxDisplayOrderOfCheckoutStatesAs(alias: string, child: { readonly entityName: "CheckoutState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("max", "displayOrder", alias);
        this.query.relationAggregate("checkoutStateList", alias, query, true,
            { kind: "aggregate", method: "maxDisplayOrderOfCheckoutStatesAs", relation: "checkoutStateList", alias });
        return this;
    }
    sumDisplayOrderOfCheckoutStates(): this {
        const query = new SelectQuery("CheckoutState").filter({ version: { "$gte": 1 } });
        return this.sumDisplayOrderOfCheckoutStatesAs(
            "sumOfDisplayOrderOfCheckoutStates", { entityName: "CheckoutState", toQuery: () => query });
    }

    sumDisplayOrderOfCheckoutStatesAs(alias: string, child: { readonly entityName: "CheckoutState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("sum", "displayOrder", alias);
        this.query.relationAggregate("checkoutStateList", alias, query, true,
            { kind: "aggregate", method: "sumDisplayOrderOfCheckoutStatesAs", relation: "checkoutStateList", alias });
        return this;
    }
    avgDisplayOrderOfCheckoutStates(): this {
        const query = new SelectQuery("CheckoutState").filter({ version: { "$gte": 1 } });
        return this.avgDisplayOrderOfCheckoutStatesAs(
            "avgOfDisplayOrderOfCheckoutStates", { entityName: "CheckoutState", toQuery: () => query });
    }

    avgDisplayOrderOfCheckoutStatesAs(alias: string, child: { readonly entityName: "CheckoutState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("avg", "displayOrder", alias);
        this.query.relationAggregate("checkoutStateList", alias, query, true,
            { kind: "aggregate", method: "avgDisplayOrderOfCheckoutStatesAs", relation: "checkoutStateList", alias });
        return this;
    }
    standardDeviationDisplayOrderOfCheckoutStates(): this {
        const query = new SelectQuery("CheckoutState").filter({ version: { "$gte": 1 } });
        return this.standardDeviationDisplayOrderOfCheckoutStatesAs(
            "standardDeviationOfDisplayOrderOfCheckoutStates", { entityName: "CheckoutState", toQuery: () => query });
    }

    standardDeviationDisplayOrderOfCheckoutStatesAs(alias: string, child: { readonly entityName: "CheckoutState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev", "displayOrder", alias);
        this.query.relationAggregate("checkoutStateList", alias, query, true,
            { kind: "aggregate", method: "standardDeviationDisplayOrderOfCheckoutStatesAs", relation: "checkoutStateList", alias });
        return this;
    }
    squareRootOfPopulationStandardDeviationDisplayOrderOfCheckoutStates(): this {
        const query = new SelectQuery("CheckoutState").filter({ version: { "$gte": 1 } });
        return this.squareRootOfPopulationStandardDeviationDisplayOrderOfCheckoutStatesAs(
            "squareRootOfPopulationStandardDeviationOfDisplayOrderOfCheckoutStates", { entityName: "CheckoutState", toQuery: () => query });
    }

    squareRootOfPopulationStandardDeviationDisplayOrderOfCheckoutStatesAs(alias: string, child: { readonly entityName: "CheckoutState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev_pop", "displayOrder", alias);
        this.query.relationAggregate("checkoutStateList", alias, query, true,
            { kind: "aggregate", method: "squareRootOfPopulationStandardDeviationDisplayOrderOfCheckoutStatesAs", relation: "checkoutStateList", alias });
        return this;
    }
    sampleVarianceDisplayOrderOfCheckoutStates(): this {
        const query = new SelectQuery("CheckoutState").filter({ version: { "$gte": 1 } });
        return this.sampleVarianceDisplayOrderOfCheckoutStatesAs(
            "sampleVarianceOfDisplayOrderOfCheckoutStates", { entityName: "CheckoutState", toQuery: () => query });
    }

    sampleVarianceDisplayOrderOfCheckoutStatesAs(alias: string, child: { readonly entityName: "CheckoutState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_samp", "displayOrder", alias);
        this.query.relationAggregate("checkoutStateList", alias, query, true,
            { kind: "aggregate", method: "sampleVarianceDisplayOrderOfCheckoutStatesAs", relation: "checkoutStateList", alias });
        return this;
    }
    samplePopulationVarianceDisplayOrderOfCheckoutStates(): this {
        const query = new SelectQuery("CheckoutState").filter({ version: { "$gte": 1 } });
        return this.samplePopulationVarianceDisplayOrderOfCheckoutStatesAs(
            "samplePopulationVarianceOfDisplayOrderOfCheckoutStates", { entityName: "CheckoutState", toQuery: () => query });
    }

    samplePopulationVarianceDisplayOrderOfCheckoutStatesAs(alias: string, child: { readonly entityName: "CheckoutState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_pop", "displayOrder", alias);
        this.query.relationAggregate("checkoutStateList", alias, query, true,
            { kind: "aggregate", method: "samplePopulationVarianceDisplayOrderOfCheckoutStatesAs", relation: "checkoutStateList", alias });
        return this;
    }
    minProgressOfCheckoutStates(): this {
        const query = new SelectQuery("CheckoutState").filter({ version: { "$gte": 1 } });
        return this.minProgressOfCheckoutStatesAs(
            "minOfProgressOfCheckoutStates", { entityName: "CheckoutState", toQuery: () => query });
    }

    minProgressOfCheckoutStatesAs(alias: string, child: { readonly entityName: "CheckoutState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("min", "progress", alias);
        this.query.relationAggregate("checkoutStateList", alias, query, true,
            { kind: "aggregate", method: "minProgressOfCheckoutStatesAs", relation: "checkoutStateList", alias });
        return this;
    }
    maxProgressOfCheckoutStates(): this {
        const query = new SelectQuery("CheckoutState").filter({ version: { "$gte": 1 } });
        return this.maxProgressOfCheckoutStatesAs(
            "maxOfProgressOfCheckoutStates", { entityName: "CheckoutState", toQuery: () => query });
    }

    maxProgressOfCheckoutStatesAs(alias: string, child: { readonly entityName: "CheckoutState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("max", "progress", alias);
        this.query.relationAggregate("checkoutStateList", alias, query, true,
            { kind: "aggregate", method: "maxProgressOfCheckoutStatesAs", relation: "checkoutStateList", alias });
        return this;
    }
    sumProgressOfCheckoutStates(): this {
        const query = new SelectQuery("CheckoutState").filter({ version: { "$gte": 1 } });
        return this.sumProgressOfCheckoutStatesAs(
            "sumOfProgressOfCheckoutStates", { entityName: "CheckoutState", toQuery: () => query });
    }

    sumProgressOfCheckoutStatesAs(alias: string, child: { readonly entityName: "CheckoutState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("sum", "progress", alias);
        this.query.relationAggregate("checkoutStateList", alias, query, true,
            { kind: "aggregate", method: "sumProgressOfCheckoutStatesAs", relation: "checkoutStateList", alias });
        return this;
    }
    avgProgressOfCheckoutStates(): this {
        const query = new SelectQuery("CheckoutState").filter({ version: { "$gte": 1 } });
        return this.avgProgressOfCheckoutStatesAs(
            "avgOfProgressOfCheckoutStates", { entityName: "CheckoutState", toQuery: () => query });
    }

    avgProgressOfCheckoutStatesAs(alias: string, child: { readonly entityName: "CheckoutState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("avg", "progress", alias);
        this.query.relationAggregate("checkoutStateList", alias, query, true,
            { kind: "aggregate", method: "avgProgressOfCheckoutStatesAs", relation: "checkoutStateList", alias });
        return this;
    }
    standardDeviationProgressOfCheckoutStates(): this {
        const query = new SelectQuery("CheckoutState").filter({ version: { "$gte": 1 } });
        return this.standardDeviationProgressOfCheckoutStatesAs(
            "standardDeviationOfProgressOfCheckoutStates", { entityName: "CheckoutState", toQuery: () => query });
    }

    standardDeviationProgressOfCheckoutStatesAs(alias: string, child: { readonly entityName: "CheckoutState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev", "progress", alias);
        this.query.relationAggregate("checkoutStateList", alias, query, true,
            { kind: "aggregate", method: "standardDeviationProgressOfCheckoutStatesAs", relation: "checkoutStateList", alias });
        return this;
    }
    squareRootOfPopulationStandardDeviationProgressOfCheckoutStates(): this {
        const query = new SelectQuery("CheckoutState").filter({ version: { "$gte": 1 } });
        return this.squareRootOfPopulationStandardDeviationProgressOfCheckoutStatesAs(
            "squareRootOfPopulationStandardDeviationOfProgressOfCheckoutStates", { entityName: "CheckoutState", toQuery: () => query });
    }

    squareRootOfPopulationStandardDeviationProgressOfCheckoutStatesAs(alias: string, child: { readonly entityName: "CheckoutState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev_pop", "progress", alias);
        this.query.relationAggregate("checkoutStateList", alias, query, true,
            { kind: "aggregate", method: "squareRootOfPopulationStandardDeviationProgressOfCheckoutStatesAs", relation: "checkoutStateList", alias });
        return this;
    }
    sampleVarianceProgressOfCheckoutStates(): this {
        const query = new SelectQuery("CheckoutState").filter({ version: { "$gte": 1 } });
        return this.sampleVarianceProgressOfCheckoutStatesAs(
            "sampleVarianceOfProgressOfCheckoutStates", { entityName: "CheckoutState", toQuery: () => query });
    }

    sampleVarianceProgressOfCheckoutStatesAs(alias: string, child: { readonly entityName: "CheckoutState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_samp", "progress", alias);
        this.query.relationAggregate("checkoutStateList", alias, query, true,
            { kind: "aggregate", method: "sampleVarianceProgressOfCheckoutStatesAs", relation: "checkoutStateList", alias });
        return this;
    }
    samplePopulationVarianceProgressOfCheckoutStates(): this {
        const query = new SelectQuery("CheckoutState").filter({ version: { "$gte": 1 } });
        return this.samplePopulationVarianceProgressOfCheckoutStatesAs(
            "samplePopulationVarianceOfProgressOfCheckoutStates", { entityName: "CheckoutState", toQuery: () => query });
    }

    samplePopulationVarianceProgressOfCheckoutStatesAs(alias: string, child: { readonly entityName: "CheckoutState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_pop", "progress", alias);
        this.query.relationAggregate("checkoutStateList", alias, query, true,
            { kind: "aggregate", method: "samplePopulationVarianceProgressOfCheckoutStatesAs", relation: "checkoutStateList", alias });
        return this;
    }
    countOrganizationAccounts(): this {
        return this.countOrganizationAccountsAs("countOrganizationAccounts");
    }

    countOrganizationAccountsAs(alias: string): this {
        const query = new SelectQuery("OrganizationAccount").filter({ version: { "$gte": 1 } });
        this.countOrganizationAccountsWith(alias, { entityName: "OrganizationAccount", toQuery: () => query });
        this.query.relationAggregates[this.query.relationAggregates.length - 1].operation = {
            kind: "relation-count", method: "countOrganizationAccountsAs", relation: "organizationAccountList", alias };
        return this;
    }

    countOrganizationAccountsWith(alias: string, child: { readonly entityName: "OrganizationAccount"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("Count", "id", alias);
        this.query.relationAggregate("organizationAccountList", alias, query, true,
            { kind: "relation-count", method: "countOrganizationAccountsWith", relation: "organizationAccountList", alias });
        return this;
    }


    countCommandStates(): this {
        return this.countCommandStatesAs("countCommandStates");
    }

    countCommandStatesAs(alias: string): this {
        const query = new SelectQuery("CommandState").filter({ version: { "$gte": 1 } });
        this.countCommandStatesWith(alias, { entityName: "CommandState", toQuery: () => query });
        this.query.relationAggregates[this.query.relationAggregates.length - 1].operation = {
            kind: "relation-count", method: "countCommandStatesAs", relation: "commandStateList", alias };
        return this;
    }

    countCommandStatesWith(alias: string, child: { readonly entityName: "CommandState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("Count", "id", alias);
        this.query.relationAggregate("commandStateList", alias, query, true,
            { kind: "relation-count", method: "countCommandStatesWith", relation: "commandStateList", alias });
        return this;
    }

    minDisplayOrderOfCommandStates(): this {
        const query = new SelectQuery("CommandState").filter({ version: { "$gte": 1 } });
        return this.minDisplayOrderOfCommandStatesAs(
            "minOfDisplayOrderOfCommandStates", { entityName: "CommandState", toQuery: () => query });
    }

    minDisplayOrderOfCommandStatesAs(alias: string, child: { readonly entityName: "CommandState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("min", "displayOrder", alias);
        this.query.relationAggregate("commandStateList", alias, query, true,
            { kind: "aggregate", method: "minDisplayOrderOfCommandStatesAs", relation: "commandStateList", alias });
        return this;
    }
    maxDisplayOrderOfCommandStates(): this {
        const query = new SelectQuery("CommandState").filter({ version: { "$gte": 1 } });
        return this.maxDisplayOrderOfCommandStatesAs(
            "maxOfDisplayOrderOfCommandStates", { entityName: "CommandState", toQuery: () => query });
    }

    maxDisplayOrderOfCommandStatesAs(alias: string, child: { readonly entityName: "CommandState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("max", "displayOrder", alias);
        this.query.relationAggregate("commandStateList", alias, query, true,
            { kind: "aggregate", method: "maxDisplayOrderOfCommandStatesAs", relation: "commandStateList", alias });
        return this;
    }
    sumDisplayOrderOfCommandStates(): this {
        const query = new SelectQuery("CommandState").filter({ version: { "$gte": 1 } });
        return this.sumDisplayOrderOfCommandStatesAs(
            "sumOfDisplayOrderOfCommandStates", { entityName: "CommandState", toQuery: () => query });
    }

    sumDisplayOrderOfCommandStatesAs(alias: string, child: { readonly entityName: "CommandState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("sum", "displayOrder", alias);
        this.query.relationAggregate("commandStateList", alias, query, true,
            { kind: "aggregate", method: "sumDisplayOrderOfCommandStatesAs", relation: "commandStateList", alias });
        return this;
    }
    avgDisplayOrderOfCommandStates(): this {
        const query = new SelectQuery("CommandState").filter({ version: { "$gte": 1 } });
        return this.avgDisplayOrderOfCommandStatesAs(
            "avgOfDisplayOrderOfCommandStates", { entityName: "CommandState", toQuery: () => query });
    }

    avgDisplayOrderOfCommandStatesAs(alias: string, child: { readonly entityName: "CommandState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("avg", "displayOrder", alias);
        this.query.relationAggregate("commandStateList", alias, query, true,
            { kind: "aggregate", method: "avgDisplayOrderOfCommandStatesAs", relation: "commandStateList", alias });
        return this;
    }
    standardDeviationDisplayOrderOfCommandStates(): this {
        const query = new SelectQuery("CommandState").filter({ version: { "$gte": 1 } });
        return this.standardDeviationDisplayOrderOfCommandStatesAs(
            "standardDeviationOfDisplayOrderOfCommandStates", { entityName: "CommandState", toQuery: () => query });
    }

    standardDeviationDisplayOrderOfCommandStatesAs(alias: string, child: { readonly entityName: "CommandState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev", "displayOrder", alias);
        this.query.relationAggregate("commandStateList", alias, query, true,
            { kind: "aggregate", method: "standardDeviationDisplayOrderOfCommandStatesAs", relation: "commandStateList", alias });
        return this;
    }
    squareRootOfPopulationStandardDeviationDisplayOrderOfCommandStates(): this {
        const query = new SelectQuery("CommandState").filter({ version: { "$gte": 1 } });
        return this.squareRootOfPopulationStandardDeviationDisplayOrderOfCommandStatesAs(
            "squareRootOfPopulationStandardDeviationOfDisplayOrderOfCommandStates", { entityName: "CommandState", toQuery: () => query });
    }

    squareRootOfPopulationStandardDeviationDisplayOrderOfCommandStatesAs(alias: string, child: { readonly entityName: "CommandState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev_pop", "displayOrder", alias);
        this.query.relationAggregate("commandStateList", alias, query, true,
            { kind: "aggregate", method: "squareRootOfPopulationStandardDeviationDisplayOrderOfCommandStatesAs", relation: "commandStateList", alias });
        return this;
    }
    sampleVarianceDisplayOrderOfCommandStates(): this {
        const query = new SelectQuery("CommandState").filter({ version: { "$gte": 1 } });
        return this.sampleVarianceDisplayOrderOfCommandStatesAs(
            "sampleVarianceOfDisplayOrderOfCommandStates", { entityName: "CommandState", toQuery: () => query });
    }

    sampleVarianceDisplayOrderOfCommandStatesAs(alias: string, child: { readonly entityName: "CommandState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_samp", "displayOrder", alias);
        this.query.relationAggregate("commandStateList", alias, query, true,
            { kind: "aggregate", method: "sampleVarianceDisplayOrderOfCommandStatesAs", relation: "commandStateList", alias });
        return this;
    }
    samplePopulationVarianceDisplayOrderOfCommandStates(): this {
        const query = new SelectQuery("CommandState").filter({ version: { "$gte": 1 } });
        return this.samplePopulationVarianceDisplayOrderOfCommandStatesAs(
            "samplePopulationVarianceOfDisplayOrderOfCommandStates", { entityName: "CommandState", toQuery: () => query });
    }

    samplePopulationVarianceDisplayOrderOfCommandStatesAs(alias: string, child: { readonly entityName: "CommandState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_pop", "displayOrder", alias);
        this.query.relationAggregate("commandStateList", alias, query, true,
            { kind: "aggregate", method: "samplePopulationVarianceDisplayOrderOfCommandStatesAs", relation: "commandStateList", alias });
        return this;
    }
    minProgressOfCommandStates(): this {
        const query = new SelectQuery("CommandState").filter({ version: { "$gte": 1 } });
        return this.minProgressOfCommandStatesAs(
            "minOfProgressOfCommandStates", { entityName: "CommandState", toQuery: () => query });
    }

    minProgressOfCommandStatesAs(alias: string, child: { readonly entityName: "CommandState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("min", "progress", alias);
        this.query.relationAggregate("commandStateList", alias, query, true,
            { kind: "aggregate", method: "minProgressOfCommandStatesAs", relation: "commandStateList", alias });
        return this;
    }
    maxProgressOfCommandStates(): this {
        const query = new SelectQuery("CommandState").filter({ version: { "$gte": 1 } });
        return this.maxProgressOfCommandStatesAs(
            "maxOfProgressOfCommandStates", { entityName: "CommandState", toQuery: () => query });
    }

    maxProgressOfCommandStatesAs(alias: string, child: { readonly entityName: "CommandState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("max", "progress", alias);
        this.query.relationAggregate("commandStateList", alias, query, true,
            { kind: "aggregate", method: "maxProgressOfCommandStatesAs", relation: "commandStateList", alias });
        return this;
    }
    sumProgressOfCommandStates(): this {
        const query = new SelectQuery("CommandState").filter({ version: { "$gte": 1 } });
        return this.sumProgressOfCommandStatesAs(
            "sumOfProgressOfCommandStates", { entityName: "CommandState", toQuery: () => query });
    }

    sumProgressOfCommandStatesAs(alias: string, child: { readonly entityName: "CommandState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("sum", "progress", alias);
        this.query.relationAggregate("commandStateList", alias, query, true,
            { kind: "aggregate", method: "sumProgressOfCommandStatesAs", relation: "commandStateList", alias });
        return this;
    }
    avgProgressOfCommandStates(): this {
        const query = new SelectQuery("CommandState").filter({ version: { "$gte": 1 } });
        return this.avgProgressOfCommandStatesAs(
            "avgOfProgressOfCommandStates", { entityName: "CommandState", toQuery: () => query });
    }

    avgProgressOfCommandStatesAs(alias: string, child: { readonly entityName: "CommandState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("avg", "progress", alias);
        this.query.relationAggregate("commandStateList", alias, query, true,
            { kind: "aggregate", method: "avgProgressOfCommandStatesAs", relation: "commandStateList", alias });
        return this;
    }
    standardDeviationProgressOfCommandStates(): this {
        const query = new SelectQuery("CommandState").filter({ version: { "$gte": 1 } });
        return this.standardDeviationProgressOfCommandStatesAs(
            "standardDeviationOfProgressOfCommandStates", { entityName: "CommandState", toQuery: () => query });
    }

    standardDeviationProgressOfCommandStatesAs(alias: string, child: { readonly entityName: "CommandState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev", "progress", alias);
        this.query.relationAggregate("commandStateList", alias, query, true,
            { kind: "aggregate", method: "standardDeviationProgressOfCommandStatesAs", relation: "commandStateList", alias });
        return this;
    }
    squareRootOfPopulationStandardDeviationProgressOfCommandStates(): this {
        const query = new SelectQuery("CommandState").filter({ version: { "$gte": 1 } });
        return this.squareRootOfPopulationStandardDeviationProgressOfCommandStatesAs(
            "squareRootOfPopulationStandardDeviationOfProgressOfCommandStates", { entityName: "CommandState", toQuery: () => query });
    }

    squareRootOfPopulationStandardDeviationProgressOfCommandStatesAs(alias: string, child: { readonly entityName: "CommandState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev_pop", "progress", alias);
        this.query.relationAggregate("commandStateList", alias, query, true,
            { kind: "aggregate", method: "squareRootOfPopulationStandardDeviationProgressOfCommandStatesAs", relation: "commandStateList", alias });
        return this;
    }
    sampleVarianceProgressOfCommandStates(): this {
        const query = new SelectQuery("CommandState").filter({ version: { "$gte": 1 } });
        return this.sampleVarianceProgressOfCommandStatesAs(
            "sampleVarianceOfProgressOfCommandStates", { entityName: "CommandState", toQuery: () => query });
    }

    sampleVarianceProgressOfCommandStatesAs(alias: string, child: { readonly entityName: "CommandState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_samp", "progress", alias);
        this.query.relationAggregate("commandStateList", alias, query, true,
            { kind: "aggregate", method: "sampleVarianceProgressOfCommandStatesAs", relation: "commandStateList", alias });
        return this;
    }
    samplePopulationVarianceProgressOfCommandStates(): this {
        const query = new SelectQuery("CommandState").filter({ version: { "$gte": 1 } });
        return this.samplePopulationVarianceProgressOfCommandStatesAs(
            "samplePopulationVarianceOfProgressOfCommandStates", { entityName: "CommandState", toQuery: () => query });
    }

    samplePopulationVarianceProgressOfCommandStatesAs(alias: string, child: { readonly entityName: "CommandState"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_pop", "progress", alias);
        this.query.relationAggregate("commandStateList", alias, query, true,
            { kind: "aggregate", method: "samplePopulationVarianceProgressOfCommandStatesAs", relation: "commandStateList", alias });
        return this;
    }

        withIdIs(val: string): this {
            this.filters.push({ [BillingPlatform.__teaqlFields.ID_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withIdIsNot(val: string): this {
            this.filters.push({ [BillingPlatform.__teaqlFields.ID_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withIdIn(...vals: string[]): this {
            this.filters.push({ [BillingPlatform.__teaqlFields.ID_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withIdNotIn(...vals: string[]): this {
            this.filters.push({ [BillingPlatform.__teaqlFields.ID_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withIdGreaterThan(val: string): this {
            this.filters.push({ [BillingPlatform.__teaqlFields.ID_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withIdGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [BillingPlatform.__teaqlFields.ID_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withIdLessThan(val: string): this {
            this.filters.push({ [BillingPlatform.__teaqlFields.ID_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withIdLessThanOrEqualTo(val: string): this {
            this.filters.push({ [BillingPlatform.__teaqlFields.ID_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withIdBetween(lower: string, upper: string): this {
            this.filters.push({ [BillingPlatform.__teaqlFields.ID_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withIdIsKnown(): this {
            this.filters.push({ [BillingPlatform.__teaqlFields.ID_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withIdIsUnknown(): this {
            this.filters.push({ [BillingPlatform.__teaqlFields.ID_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withPlatformNameContaining(val: string): this {
            this.filters.push({ [BillingPlatform.__teaqlFields.PLATFORM_NAME_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withPlatformNameIs(val: string): this {
            this.filters.push({ [BillingPlatform.__teaqlFields.PLATFORM_NAME_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withPlatformNameIsNot(val: string): this {
            this.filters.push({ [BillingPlatform.__teaqlFields.PLATFORM_NAME_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withPlatformNameIn(...vals: string[]): this {
            this.filters.push({ [BillingPlatform.__teaqlFields.PLATFORM_NAME_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withPlatformNameNotIn(...vals: string[]): this {
            this.filters.push({ [BillingPlatform.__teaqlFields.PLATFORM_NAME_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withPlatformNameGreaterThan(val: string): this {
            this.filters.push({ [BillingPlatform.__teaqlFields.PLATFORM_NAME_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withPlatformNameGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [BillingPlatform.__teaqlFields.PLATFORM_NAME_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withPlatformNameLessThan(val: string): this {
            this.filters.push({ [BillingPlatform.__teaqlFields.PLATFORM_NAME_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withPlatformNameLessThanOrEqualTo(val: string): this {
            this.filters.push({ [BillingPlatform.__teaqlFields.PLATFORM_NAME_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withPlatformNameBetween(lower: string, upper: string): this {
            this.filters.push({ [BillingPlatform.__teaqlFields.PLATFORM_NAME_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withPlatformNameIsKnown(): this {
            this.filters.push({ [BillingPlatform.__teaqlFields.PLATFORM_NAME_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withPlatformNameIsUnknown(): this {
            this.filters.push({ [BillingPlatform.__teaqlFields.PLATFORM_NAME_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withPlatformNameNotContaining(val: string): this {
            this.filters.push({ [BillingPlatform.__teaqlFields.PLATFORM_NAME_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withPlatformNameStartingWith(val: string): this {
            this.filters.push({ [BillingPlatform.__teaqlFields.PLATFORM_NAME_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withPlatformNameNotStartingWith(val: string): this {
            this.filters.push({ [BillingPlatform.__teaqlFields.PLATFORM_NAME_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withPlatformNameEndingWith(val: string): this {
            this.filters.push({ [BillingPlatform.__teaqlFields.PLATFORM_NAME_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withPlatformNameNotEndingWith(val: string): this {
            this.filters.push({ [BillingPlatform.__teaqlFields.PLATFORM_NAME_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withPlatformNameSoundingLike(val: string): this {
            this.filters.push({ [BillingPlatform.__teaqlFields.PLATFORM_NAME_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withCreateTimeIs(val: unknown): this {
            this.filters.push({ [BillingPlatform.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withCreateTimeIsNot(val: unknown): this {
            this.filters.push({ [BillingPlatform.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withCreateTimeIn(...vals: unknown[]): this {
            this.filters.push({ [BillingPlatform.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withCreateTimeNotIn(...vals: unknown[]): this {
            this.filters.push({ [BillingPlatform.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withCreateTimeGreaterThan(val: unknown): this {
            this.filters.push({ [BillingPlatform.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withCreateTimeGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [BillingPlatform.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withCreateTimeLessThan(val: unknown): this {
            this.filters.push({ [BillingPlatform.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withCreateTimeLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [BillingPlatform.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withCreateTimeBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [BillingPlatform.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withCreateTimeIsKnown(): this {
            this.filters.push({ [BillingPlatform.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withCreateTimeIsUnknown(): this {
            this.filters.push({ [BillingPlatform.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withUpdateTimeIs(val: unknown): this {
            this.filters.push({ [BillingPlatform.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withUpdateTimeIsNot(val: unknown): this {
            this.filters.push({ [BillingPlatform.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withUpdateTimeIn(...vals: unknown[]): this {
            this.filters.push({ [BillingPlatform.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withUpdateTimeNotIn(...vals: unknown[]): this {
            this.filters.push({ [BillingPlatform.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withUpdateTimeGreaterThan(val: unknown): this {
            this.filters.push({ [BillingPlatform.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withUpdateTimeGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [BillingPlatform.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withUpdateTimeLessThan(val: unknown): this {
            this.filters.push({ [BillingPlatform.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withUpdateTimeLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [BillingPlatform.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withUpdateTimeBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [BillingPlatform.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withUpdateTimeIsKnown(): this {
            this.filters.push({ [BillingPlatform.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withUpdateTimeIsUnknown(): this {
            this.filters.push({ [BillingPlatform.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withVersionIs(val: unknown): this {
            this.filters.push({ [BillingPlatform.__teaqlFields.VERSION_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withVersionIsNot(val: unknown): this {
            this.filters.push({ [BillingPlatform.__teaqlFields.VERSION_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withVersionIn(...vals: unknown[]): this {
            this.filters.push({ [BillingPlatform.__teaqlFields.VERSION_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withVersionNotIn(...vals: unknown[]): this {
            this.filters.push({ [BillingPlatform.__teaqlFields.VERSION_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withVersionGreaterThan(val: unknown): this {
            this.filters.push({ [BillingPlatform.__teaqlFields.VERSION_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withVersionGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [BillingPlatform.__teaqlFields.VERSION_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withVersionLessThan(val: unknown): this {
            this.filters.push({ [BillingPlatform.__teaqlFields.VERSION_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withVersionLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [BillingPlatform.__teaqlFields.VERSION_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withVersionBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [BillingPlatform.__teaqlFields.VERSION_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withVersionIsKnown(): this {
            this.filters.push({ [BillingPlatform.__teaqlFields.VERSION_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withVersionIsUnknown(): this {
            this.filters.push({ [BillingPlatform.__teaqlFields.VERSION_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

    orderByIdAscending(): this {
        this.query.orderBy(BillingPlatform.__teaqlFields.ID_PROPERTY.member, "asc");
        return this;
    }

    orderByIdDescending(): this {
        this.query.orderBy(BillingPlatform.__teaqlFields.ID_PROPERTY.member, "desc");
        return this;
    }

    orderByPlatformNameAscending(): this {
        this.query.orderBy(BillingPlatform.__teaqlFields.PLATFORM_NAME_PROPERTY.member, "asc");
        return this;
    }

    orderByPlatformNameDescending(): this {
        this.query.orderBy(BillingPlatform.__teaqlFields.PLATFORM_NAME_PROPERTY.member, "desc");
        return this;
    }

    orderByCreateTimeAscending(): this {
        this.query.orderBy(BillingPlatform.__teaqlFields.CREATE_TIME_PROPERTY.member, "asc");
        return this;
    }

    orderByCreateTimeDescending(): this {
        this.query.orderBy(BillingPlatform.__teaqlFields.CREATE_TIME_PROPERTY.member, "desc");
        return this;
    }

    orderByUpdateTimeAscending(): this {
        this.query.orderBy(BillingPlatform.__teaqlFields.UPDATE_TIME_PROPERTY.member, "asc");
        return this;
    }

    orderByUpdateTimeDescending(): this {
        this.query.orderBy(BillingPlatform.__teaqlFields.UPDATE_TIME_PROPERTY.member, "desc");
        return this;
    }

    orderByVersionAscending(): this {
        this.query.orderBy(BillingPlatform.__teaqlFields.VERSION_PROPERTY.member, "asc");
        return this;
    }

    orderByVersionDescending(): this {
        this.query.orderBy(BillingPlatform.__teaqlFields.VERSION_PROPERTY.member, "desc");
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
        this.query.groupBy(BillingPlatform.__teaqlFields.ID_PROPERTY.member);
        return this;
    }

    groupByIdAs(retName: string): this {
        this.query.groupBy(BillingPlatform.__teaqlFields.ID_PROPERTY.member, retName);
        return this;
    }
    groupByPlatformName(): this {
        this.query.groupBy(BillingPlatform.__teaqlFields.PLATFORM_NAME_PROPERTY.member);
        return this;
    }

    groupByPlatformNameAs(retName: string): this {
        this.query.groupBy(BillingPlatform.__teaqlFields.PLATFORM_NAME_PROPERTY.member, retName);
        return this;
    }
    groupByCreateTime(): this {
        this.query.groupBy(BillingPlatform.__teaqlFields.CREATE_TIME_PROPERTY.member);
        return this;
    }

    groupByCreateTimeAs(retName: string): this {
        this.query.groupBy(BillingPlatform.__teaqlFields.CREATE_TIME_PROPERTY.member, retName);
        return this;
    }
    groupByUpdateTime(): this {
        this.query.groupBy(BillingPlatform.__teaqlFields.UPDATE_TIME_PROPERTY.member);
        return this;
    }

    groupByUpdateTimeAs(retName: string): this {
        this.query.groupBy(BillingPlatform.__teaqlFields.UPDATE_TIME_PROPERTY.member, retName);
        return this;
    }
    groupByVersion(): this {
        this.query.groupBy(BillingPlatform.__teaqlFields.VERSION_PROPERTY.member);
        return this;
    }

    groupByVersionAs(retName: string): this {
        this.query.groupBy(BillingPlatform.__teaqlFields.VERSION_PROPERTY.member, retName);
        return this;
    }

    // --- Facets ---

    private async executeForListInternal(context: UserContext): Promise<SmartList<BillingPlatform>> {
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
            row instanceof BillingPlatform
                ? row
                : BillingPlatform.fromRecord(row as Record<string, unknown>, new EntityRoot()));
        const result = new SmartList<BillingPlatform>(data);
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
    ): Promise<SmartList<BillingPlatform>> {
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
        const data = new SmartList<BillingPlatform>(aggregateOnly ? [] : rows.map((row: unknown) =>
            row instanceof BillingPlatform
                ? row
                : BillingPlatform.fromRecord(row as Record<string, unknown>, new EntityRoot())));
        if (aggregateOnly && rows[0]) Object.assign(data.aggregations, rows[0]);
        data.totalCount = totalCount;
        if (this._pageCountAlias !== undefined) data.aggregations[this._pageCountAlias] = totalCount;
        if (this.query.facets.length > 0) {
            data.facets = await executeRelationFacets(
                service, (query: any) => context.prepareQuery(query), preparedQuery, preparedQuery.facets);
        }
        return data;
    }

    private executeForStreamInternal(context: UserContext, chunkSize: number): AsyncIterable<BillingPlatform> {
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
                    yield entity instanceof BillingPlatform
                        ? entity
                        : BillingPlatform.fromRecord(entity as Record<string, unknown>, new EntityRoot());
                }
            }
        })();
    }

    private ensureIntent(): void {
        // Runtime owns validation, Unicode whitespace rules and typed diagnostics.
        new QueryIntent(this._comment, this._purpose);
    }

}

export class ExecutableBillingPlatformRequest {
    constructor(
        private readonly execute: (context: UserContext) => Promise<SmartList<BillingPlatform>>,
        private readonly executeRows: (context: UserContext) => Promise<SmartList<Record<string, unknown>>>,
        private readonly stream: (context: UserContext, chunkSize: number) => AsyncIterable<BillingPlatform>,
        private readonly limitOne: () => void,
        private readonly addComment: (comment: string) => void,
        private readonly ensureIntent: () => void,
    ) {}

    comment(c: string): this {
        this.addComment(c);
        return this;
    }

    async newEntity(context: UserContext): Promise<BillingPlatform> {
        this.ensureIntent();
        if (!(context instanceof UserContext)) throw new TypeError("UserContext is required for creation");
        return BillingPlatform.teaqlCreate(context);
    }

    executeForList(context: UserContext): Promise<SmartList<BillingPlatform>> {
        this.ensureIntent();
        return this.execute(context);
    }

    executeForRows(context: UserContext): Promise<SmartList<Record<string, unknown>>> {
        this.ensureIntent();
        return this.executeRows(context);
    }

    executeForStream(context: UserContext, chunkSize = 1000): AsyncIterable<BillingPlatform> {
        this.ensureIntent();
        return this.stream(context, chunkSize);
    }

    async executeForOne(context: UserContext): Promise<BillingPlatform | undefined> {
        this.limitOne();
        return (await this.executeForList(context))[0];
    }
}