import { EntityRoot, SelectQuery, SmartList, TeaQLDataService, UserContext, executeRelationFacets } from '../../teaql-ts';
import { SubscriptionRecord } from '../models/SubscriptionRecord';
import { mergeGeneratedScalarSearch, DynamicSearchWarning, QueryIntent } from 'teaql-ts';
import type { Decimal, Long, LocalTime } from 'teaql-ts';
import { GENERATED_SEARCH_MODELS } from '../../generated-search-models';



export class SubscriptionRecordRequest {
    private query: SelectQuery;
    private filters: any[] = [];
    private _purpose: string | undefined;
    private _comment: string | undefined;
    private _pageCountAlias: string | undefined;
    private _pageCountMethod: "count" | "countAs" | undefined;
    private _dynamicSearchWarnings: DynamicSearchWarning[] = [];

    constructor(minimal = false) {
        this.query = new SelectQuery("SubscriptionRecord");
        this.filters.push({ version: { "$gte": 1 } });
        if (minimal) {
            this.selectId();
            this.selectVersion();
        }
        else this.selectSelfFields();
    }

    get entityName(): "SubscriptionRecord" {
        return "SubscriptionRecord";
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

    purpose(p: string): ExecutableSubscriptionRecordRequest {
        this.query.purpose(p);
        this._purpose = p;
        return new ExecutableSubscriptionRecordRequest(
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
        this.query.select([SubscriptionRecord.__teaqlFields.ID_PROPERTY.member, SubscriptionRecord.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member, SubscriptionRecord.__teaqlFields.PROVIDER_SUBSCRIPTION_KEY_PROPERTY.member, SubscriptionRecord.__teaqlFields.PROVIDER_CUSTOMER_KEY_PROPERTY.member, SubscriptionRecord.__teaqlFields.PRICE_KEY_PROPERTY.member, SubscriptionRecord.__teaqlFields.PLAN_TIER_PROPERTY.member, SubscriptionRecord.__teaqlFields.LAST_TRANSACTION_KEY_PROPERTY.member, SubscriptionRecord.__teaqlFields.CREATE_TIME_PROPERTY.member, SubscriptionRecord.__teaqlFields.UPDATE_TIME_PROPERTY.member, SubscriptionRecord.__teaqlFields.PROVIDER_CLOSED_FLAG_PROPERTY.member, SubscriptionRecord.__teaqlFields.VERSION_PROPERTY.member]);
        return this;
    }

    selectId(): this {
        this.query.select([SubscriptionRecord.__teaqlFields.ID_PROPERTY.member]);
        return this;
    }


    selectProviderSubscriptionKey(): this {
        this.query.select([SubscriptionRecord.__teaqlFields.PROVIDER_SUBSCRIPTION_KEY_PROPERTY.member]);
        return this;
    }

    selectProviderCustomerKey(): this {
        this.query.select([SubscriptionRecord.__teaqlFields.PROVIDER_CUSTOMER_KEY_PROPERTY.member]);
        return this;
    }

    selectPriceKey(): this {
        this.query.select([SubscriptionRecord.__teaqlFields.PRICE_KEY_PROPERTY.member]);
        return this;
    }


    selectLastTransactionKey(): this {
        this.query.select([SubscriptionRecord.__teaqlFields.LAST_TRANSACTION_KEY_PROPERTY.member]);
        return this;
    }

    selectCreateTime(): this {
        this.query.select([SubscriptionRecord.__teaqlFields.CREATE_TIME_PROPERTY.member]);
        return this;
    }

    selectUpdateTime(): this {
        this.query.select([SubscriptionRecord.__teaqlFields.UPDATE_TIME_PROPERTY.member]);
        return this;
    }

    selectProviderClosedFlag(): this {
        this.query.select([SubscriptionRecord.__teaqlFields.PROVIDER_CLOSED_FLAG_PROPERTY.member]);
        return this;
    }

    selectVersion(): this {
        this.query.select([SubscriptionRecord.__teaqlFields.VERSION_PROPERTY.member]);
        return this;
    }


    selectOrganizationAccountWith(request: { readonly entityName: "OrganizationAccount"; toQuery(): SelectQuery }): this {
        this.query.select([SubscriptionRecord.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member]);
        this.query.relationQuery(
            SubscriptionRecord.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member, request.toQuery(), SubscriptionRecord.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member, "id", false,
            { kind: "relation-select", method: "selectOrganizationAccountWith", relation: SubscriptionRecord.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member });
        return this;
    }
    selectPlanTierWith(request: { readonly entityName: "PlanTier"; toQuery(): SelectQuery }): this {
        this.query.select([SubscriptionRecord.__teaqlFields.PLAN_TIER_PROPERTY.member]);
        this.query.relationQuery(
            SubscriptionRecord.__teaqlFields.PLAN_TIER_PROPERTY.member, request.toQuery(), SubscriptionRecord.__teaqlFields.PLAN_TIER_PROPERTY.member, "id", false,
            { kind: "relation-select", method: "selectPlanTierWith", relation: SubscriptionRecord.__teaqlFields.PLAN_TIER_PROPERTY.member });
        return this;
    }

    withOrganizationAccountMatching(request: { readonly entityName: "OrganizationAccount"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [SubscriptionRecord.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member]: {
                "$inSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }

    withoutOrganizationAccountMatching(request: { readonly entityName: "OrganizationAccount"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [SubscriptionRecord.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member]: {
                "$notInSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }
    withPlanTierMatching(request: { readonly entityName: "PlanTier"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [SubscriptionRecord.__teaqlFields.PLAN_TIER_PROPERTY.member]: {
                "$inSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }

    withoutPlanTierMatching(request: { readonly entityName: "PlanTier"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [SubscriptionRecord.__teaqlFields.PLAN_TIER_PROPERTY.member]: {
                "$notInSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }

    selectOrganizationEntitlementListWith(request: { readonly entityName: "OrganizationEntitlement"; toQuery(): SelectQuery }): this {
        this.query.relationQuery(
            "organizationEntitlementList", request.toQuery(), "id", "subscriptionRecord", true,
            { kind: "relation-select", method: "selectOrganizationEntitlementListWith", relation: "organizationEntitlementList" });
        return this;
    }
    selectCancellationCommandListWith(request: { readonly entityName: "CancellationCommand"; toQuery(): SelectQuery }): this {
        this.query.relationQuery(
            "cancellationCommandList", request.toQuery(), "id", "subscriptionRecord", true,
            { kind: "relation-select", method: "selectCancellationCommandListWith", relation: "cancellationCommandList" });
        return this;
    }
    selectRefundRequestListWith(request: { readonly entityName: "RefundRequest"; toQuery(): SelectQuery }): this {
        this.query.relationQuery(
            "refundRequestList", request.toQuery(), "id", "subscriptionRecord", true,
            { kind: "relation-select", method: "selectRefundRequestListWith", relation: "refundRequestList" });
        return this;
    }
    selectPlanChangeCommandListWith(request: { readonly entityName: "PlanChangeCommand"; toQuery(): SelectQuery }): this {
        this.query.relationQuery(
            "planChangeCommandList", request.toQuery(), "id", "subscriptionRecord", true,
            { kind: "relation-select", method: "selectPlanChangeCommandListWith", relation: "planChangeCommandList" });
        return this;
    }

    haveOrganizationEntitlements(): this {
        return this.withOrganizationEntitlementListMatching({
            entityName: "OrganizationEntitlement",
            toQuery: () => new SelectQuery("OrganizationEntitlement"),
        });
    }

    haveNoOrganizationEntitlements(): this {
        return this.withoutOrganizationEntitlementListMatching({
            entityName: "OrganizationEntitlement",
            toQuery: () => new SelectQuery("OrganizationEntitlement"),
        });
    }

    withOrganizationEntitlementListMatching(request: { readonly entityName: "OrganizationEntitlement"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$inSubquery": {
                    query: request.toQuery(), field: "subscriptionRecord",
                },
            },
        });
        return this;
    }

    withoutOrganizationEntitlementListMatching(request: { readonly entityName: "OrganizationEntitlement"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$notInSubquery": {
                    query: request.toQuery(), field: "subscriptionRecord",
                },
            },
        });
        return this;
    }
    haveCancellationCommands(): this {
        return this.withCancellationCommandListMatching({
            entityName: "CancellationCommand",
            toQuery: () => new SelectQuery("CancellationCommand"),
        });
    }

    haveNoCancellationCommands(): this {
        return this.withoutCancellationCommandListMatching({
            entityName: "CancellationCommand",
            toQuery: () => new SelectQuery("CancellationCommand"),
        });
    }

    withCancellationCommandListMatching(request: { readonly entityName: "CancellationCommand"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$inSubquery": {
                    query: request.toQuery(), field: "subscriptionRecord",
                },
            },
        });
        return this;
    }

    withoutCancellationCommandListMatching(request: { readonly entityName: "CancellationCommand"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$notInSubquery": {
                    query: request.toQuery(), field: "subscriptionRecord",
                },
            },
        });
        return this;
    }
    haveRefundRequests(): this {
        return this.withRefundRequestListMatching({
            entityName: "RefundRequest",
            toQuery: () => new SelectQuery("RefundRequest"),
        });
    }

    haveNoRefundRequests(): this {
        return this.withoutRefundRequestListMatching({
            entityName: "RefundRequest",
            toQuery: () => new SelectQuery("RefundRequest"),
        });
    }

    withRefundRequestListMatching(request: { readonly entityName: "RefundRequest"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$inSubquery": {
                    query: request.toQuery(), field: "subscriptionRecord",
                },
            },
        });
        return this;
    }

    withoutRefundRequestListMatching(request: { readonly entityName: "RefundRequest"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$notInSubquery": {
                    query: request.toQuery(), field: "subscriptionRecord",
                },
            },
        });
        return this;
    }
    havePlanChangeCommands(): this {
        return this.withPlanChangeCommandListMatching({
            entityName: "PlanChangeCommand",
            toQuery: () => new SelectQuery("PlanChangeCommand"),
        });
    }

    haveNoPlanChangeCommands(): this {
        return this.withoutPlanChangeCommandListMatching({
            entityName: "PlanChangeCommand",
            toQuery: () => new SelectQuery("PlanChangeCommand"),
        });
    }

    withPlanChangeCommandListMatching(request: { readonly entityName: "PlanChangeCommand"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$inSubquery": {
                    query: request.toQuery(), field: "subscriptionRecord",
                },
            },
        });
        return this;
    }

    withoutPlanChangeCommandListMatching(request: { readonly entityName: "PlanChangeCommand"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$notInSubquery": {
                    query: request.toQuery(), field: "subscriptionRecord",
                },
            },
        });
        return this;
    }

    countOrganizationEntitlements(): this {
        return this.countOrganizationEntitlementsAs("countOrganizationEntitlements");
    }

    countOrganizationEntitlementsAs(alias: string): this {
        const query = new SelectQuery("OrganizationEntitlement").filter({ version: { "$gte": 1 } });
        this.countOrganizationEntitlementsWith(alias, { entityName: "OrganizationEntitlement", toQuery: () => query });
        this.query.relationAggregates[this.query.relationAggregates.length - 1].operation = {
            kind: "relation-count", method: "countOrganizationEntitlementsAs", relation: "organizationEntitlementList", alias };
        return this;
    }

    countOrganizationEntitlementsWith(alias: string, child: { readonly entityName: "OrganizationEntitlement"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("Count", "id", alias);
        this.query.relationAggregate("organizationEntitlementList", alias, query, true,
            { kind: "relation-count", method: "countOrganizationEntitlementsWith", relation: "organizationEntitlementList", alias });
        return this;
    }


    countCancellationCommands(): this {
        return this.countCancellationCommandsAs("countCancellationCommands");
    }

    countCancellationCommandsAs(alias: string): this {
        const query = new SelectQuery("CancellationCommand").filter({ version: { "$gte": 1 } });
        this.countCancellationCommandsWith(alias, { entityName: "CancellationCommand", toQuery: () => query });
        this.query.relationAggregates[this.query.relationAggregates.length - 1].operation = {
            kind: "relation-count", method: "countCancellationCommandsAs", relation: "cancellationCommandList", alias };
        return this;
    }

    countCancellationCommandsWith(alias: string, child: { readonly entityName: "CancellationCommand"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("Count", "id", alias);
        this.query.relationAggregate("cancellationCommandList", alias, query, true,
            { kind: "relation-count", method: "countCancellationCommandsWith", relation: "cancellationCommandList", alias });
        return this;
    }


    countRefundRequests(): this {
        return this.countRefundRequestsAs("countRefundRequests");
    }

    countRefundRequestsAs(alias: string): this {
        const query = new SelectQuery("RefundRequest").filter({ version: { "$gte": 1 } });
        this.countRefundRequestsWith(alias, { entityName: "RefundRequest", toQuery: () => query });
        this.query.relationAggregates[this.query.relationAggregates.length - 1].operation = {
            kind: "relation-count", method: "countRefundRequestsAs", relation: "refundRequestList", alias };
        return this;
    }

    countRefundRequestsWith(alias: string, child: { readonly entityName: "RefundRequest"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("Count", "id", alias);
        this.query.relationAggregate("refundRequestList", alias, query, true,
            { kind: "relation-count", method: "countRefundRequestsWith", relation: "refundRequestList", alias });
        return this;
    }

    minAmountMinorOfRefundRequests(): this {
        const query = new SelectQuery("RefundRequest").filter({ version: { "$gte": 1 } });
        return this.minAmountMinorOfRefundRequestsAs(
            "minOfAmountMinorOfRefundRequests", { entityName: "RefundRequest", toQuery: () => query });
    }

    minAmountMinorOfRefundRequestsAs(alias: string, child: { readonly entityName: "RefundRequest"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("min", "amountMinor", alias);
        this.query.relationAggregate("refundRequestList", alias, query, true,
            { kind: "aggregate", method: "minAmountMinorOfRefundRequestsAs", relation: "refundRequestList", alias });
        return this;
    }
    maxAmountMinorOfRefundRequests(): this {
        const query = new SelectQuery("RefundRequest").filter({ version: { "$gte": 1 } });
        return this.maxAmountMinorOfRefundRequestsAs(
            "maxOfAmountMinorOfRefundRequests", { entityName: "RefundRequest", toQuery: () => query });
    }

    maxAmountMinorOfRefundRequestsAs(alias: string, child: { readonly entityName: "RefundRequest"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("max", "amountMinor", alias);
        this.query.relationAggregate("refundRequestList", alias, query, true,
            { kind: "aggregate", method: "maxAmountMinorOfRefundRequestsAs", relation: "refundRequestList", alias });
        return this;
    }
    sumAmountMinorOfRefundRequests(): this {
        const query = new SelectQuery("RefundRequest").filter({ version: { "$gte": 1 } });
        return this.sumAmountMinorOfRefundRequestsAs(
            "sumOfAmountMinorOfRefundRequests", { entityName: "RefundRequest", toQuery: () => query });
    }

    sumAmountMinorOfRefundRequestsAs(alias: string, child: { readonly entityName: "RefundRequest"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("sum", "amountMinor", alias);
        this.query.relationAggregate("refundRequestList", alias, query, true,
            { kind: "aggregate", method: "sumAmountMinorOfRefundRequestsAs", relation: "refundRequestList", alias });
        return this;
    }
    avgAmountMinorOfRefundRequests(): this {
        const query = new SelectQuery("RefundRequest").filter({ version: { "$gte": 1 } });
        return this.avgAmountMinorOfRefundRequestsAs(
            "avgOfAmountMinorOfRefundRequests", { entityName: "RefundRequest", toQuery: () => query });
    }

    avgAmountMinorOfRefundRequestsAs(alias: string, child: { readonly entityName: "RefundRequest"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("avg", "amountMinor", alias);
        this.query.relationAggregate("refundRequestList", alias, query, true,
            { kind: "aggregate", method: "avgAmountMinorOfRefundRequestsAs", relation: "refundRequestList", alias });
        return this;
    }
    standardDeviationAmountMinorOfRefundRequests(): this {
        const query = new SelectQuery("RefundRequest").filter({ version: { "$gte": 1 } });
        return this.standardDeviationAmountMinorOfRefundRequestsAs(
            "standardDeviationOfAmountMinorOfRefundRequests", { entityName: "RefundRequest", toQuery: () => query });
    }

    standardDeviationAmountMinorOfRefundRequestsAs(alias: string, child: { readonly entityName: "RefundRequest"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev", "amountMinor", alias);
        this.query.relationAggregate("refundRequestList", alias, query, true,
            { kind: "aggregate", method: "standardDeviationAmountMinorOfRefundRequestsAs", relation: "refundRequestList", alias });
        return this;
    }
    squareRootOfPopulationStandardDeviationAmountMinorOfRefundRequests(): this {
        const query = new SelectQuery("RefundRequest").filter({ version: { "$gte": 1 } });
        return this.squareRootOfPopulationStandardDeviationAmountMinorOfRefundRequestsAs(
            "squareRootOfPopulationStandardDeviationOfAmountMinorOfRefundRequests", { entityName: "RefundRequest", toQuery: () => query });
    }

    squareRootOfPopulationStandardDeviationAmountMinorOfRefundRequestsAs(alias: string, child: { readonly entityName: "RefundRequest"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev_pop", "amountMinor", alias);
        this.query.relationAggregate("refundRequestList", alias, query, true,
            { kind: "aggregate", method: "squareRootOfPopulationStandardDeviationAmountMinorOfRefundRequestsAs", relation: "refundRequestList", alias });
        return this;
    }
    sampleVarianceAmountMinorOfRefundRequests(): this {
        const query = new SelectQuery("RefundRequest").filter({ version: { "$gte": 1 } });
        return this.sampleVarianceAmountMinorOfRefundRequestsAs(
            "sampleVarianceOfAmountMinorOfRefundRequests", { entityName: "RefundRequest", toQuery: () => query });
    }

    sampleVarianceAmountMinorOfRefundRequestsAs(alias: string, child: { readonly entityName: "RefundRequest"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_samp", "amountMinor", alias);
        this.query.relationAggregate("refundRequestList", alias, query, true,
            { kind: "aggregate", method: "sampleVarianceAmountMinorOfRefundRequestsAs", relation: "refundRequestList", alias });
        return this;
    }
    samplePopulationVarianceAmountMinorOfRefundRequests(): this {
        const query = new SelectQuery("RefundRequest").filter({ version: { "$gte": 1 } });
        return this.samplePopulationVarianceAmountMinorOfRefundRequestsAs(
            "samplePopulationVarianceOfAmountMinorOfRefundRequests", { entityName: "RefundRequest", toQuery: () => query });
    }

    samplePopulationVarianceAmountMinorOfRefundRequestsAs(alias: string, child: { readonly entityName: "RefundRequest"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_pop", "amountMinor", alias);
        this.query.relationAggregate("refundRequestList", alias, query, true,
            { kind: "aggregate", method: "samplePopulationVarianceAmountMinorOfRefundRequestsAs", relation: "refundRequestList", alias });
        return this;
    }
    countPlanChangeCommands(): this {
        return this.countPlanChangeCommandsAs("countPlanChangeCommands");
    }

    countPlanChangeCommandsAs(alias: string): this {
        const query = new SelectQuery("PlanChangeCommand").filter({ version: { "$gte": 1 } });
        this.countPlanChangeCommandsWith(alias, { entityName: "PlanChangeCommand", toQuery: () => query });
        this.query.relationAggregates[this.query.relationAggregates.length - 1].operation = {
            kind: "relation-count", method: "countPlanChangeCommandsAs", relation: "planChangeCommandList", alias };
        return this;
    }

    countPlanChangeCommandsWith(alias: string, child: { readonly entityName: "PlanChangeCommand"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("Count", "id", alias);
        this.query.relationAggregate("planChangeCommandList", alias, query, true,
            { kind: "relation-count", method: "countPlanChangeCommandsWith", relation: "planChangeCommandList", alias });
        return this;
    }

    minExpectedAmountMinorOfPlanChangeCommands(): this {
        const query = new SelectQuery("PlanChangeCommand").filter({ version: { "$gte": 1 } });
        return this.minExpectedAmountMinorOfPlanChangeCommandsAs(
            "minOfExpectedAmountMinorOfPlanChangeCommands", { entityName: "PlanChangeCommand", toQuery: () => query });
    }

    minExpectedAmountMinorOfPlanChangeCommandsAs(alias: string, child: { readonly entityName: "PlanChangeCommand"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("min", "expectedAmountMinor", alias);
        this.query.relationAggregate("planChangeCommandList", alias, query, true,
            { kind: "aggregate", method: "minExpectedAmountMinorOfPlanChangeCommandsAs", relation: "planChangeCommandList", alias });
        return this;
    }
    maxExpectedAmountMinorOfPlanChangeCommands(): this {
        const query = new SelectQuery("PlanChangeCommand").filter({ version: { "$gte": 1 } });
        return this.maxExpectedAmountMinorOfPlanChangeCommandsAs(
            "maxOfExpectedAmountMinorOfPlanChangeCommands", { entityName: "PlanChangeCommand", toQuery: () => query });
    }

    maxExpectedAmountMinorOfPlanChangeCommandsAs(alias: string, child: { readonly entityName: "PlanChangeCommand"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("max", "expectedAmountMinor", alias);
        this.query.relationAggregate("planChangeCommandList", alias, query, true,
            { kind: "aggregate", method: "maxExpectedAmountMinorOfPlanChangeCommandsAs", relation: "planChangeCommandList", alias });
        return this;
    }
    sumExpectedAmountMinorOfPlanChangeCommands(): this {
        const query = new SelectQuery("PlanChangeCommand").filter({ version: { "$gte": 1 } });
        return this.sumExpectedAmountMinorOfPlanChangeCommandsAs(
            "sumOfExpectedAmountMinorOfPlanChangeCommands", { entityName: "PlanChangeCommand", toQuery: () => query });
    }

    sumExpectedAmountMinorOfPlanChangeCommandsAs(alias: string, child: { readonly entityName: "PlanChangeCommand"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("sum", "expectedAmountMinor", alias);
        this.query.relationAggregate("planChangeCommandList", alias, query, true,
            { kind: "aggregate", method: "sumExpectedAmountMinorOfPlanChangeCommandsAs", relation: "planChangeCommandList", alias });
        return this;
    }
    avgExpectedAmountMinorOfPlanChangeCommands(): this {
        const query = new SelectQuery("PlanChangeCommand").filter({ version: { "$gte": 1 } });
        return this.avgExpectedAmountMinorOfPlanChangeCommandsAs(
            "avgOfExpectedAmountMinorOfPlanChangeCommands", { entityName: "PlanChangeCommand", toQuery: () => query });
    }

    avgExpectedAmountMinorOfPlanChangeCommandsAs(alias: string, child: { readonly entityName: "PlanChangeCommand"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("avg", "expectedAmountMinor", alias);
        this.query.relationAggregate("planChangeCommandList", alias, query, true,
            { kind: "aggregate", method: "avgExpectedAmountMinorOfPlanChangeCommandsAs", relation: "planChangeCommandList", alias });
        return this;
    }
    standardDeviationExpectedAmountMinorOfPlanChangeCommands(): this {
        const query = new SelectQuery("PlanChangeCommand").filter({ version: { "$gte": 1 } });
        return this.standardDeviationExpectedAmountMinorOfPlanChangeCommandsAs(
            "standardDeviationOfExpectedAmountMinorOfPlanChangeCommands", { entityName: "PlanChangeCommand", toQuery: () => query });
    }

    standardDeviationExpectedAmountMinorOfPlanChangeCommandsAs(alias: string, child: { readonly entityName: "PlanChangeCommand"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev", "expectedAmountMinor", alias);
        this.query.relationAggregate("planChangeCommandList", alias, query, true,
            { kind: "aggregate", method: "standardDeviationExpectedAmountMinorOfPlanChangeCommandsAs", relation: "planChangeCommandList", alias });
        return this;
    }
    squareRootOfPopulationStandardDeviationExpectedAmountMinorOfPlanChangeCommands(): this {
        const query = new SelectQuery("PlanChangeCommand").filter({ version: { "$gte": 1 } });
        return this.squareRootOfPopulationStandardDeviationExpectedAmountMinorOfPlanChangeCommandsAs(
            "squareRootOfPopulationStandardDeviationOfExpectedAmountMinorOfPlanChangeCommands", { entityName: "PlanChangeCommand", toQuery: () => query });
    }

    squareRootOfPopulationStandardDeviationExpectedAmountMinorOfPlanChangeCommandsAs(alias: string, child: { readonly entityName: "PlanChangeCommand"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("stddev_pop", "expectedAmountMinor", alias);
        this.query.relationAggregate("planChangeCommandList", alias, query, true,
            { kind: "aggregate", method: "squareRootOfPopulationStandardDeviationExpectedAmountMinorOfPlanChangeCommandsAs", relation: "planChangeCommandList", alias });
        return this;
    }
    sampleVarianceExpectedAmountMinorOfPlanChangeCommands(): this {
        const query = new SelectQuery("PlanChangeCommand").filter({ version: { "$gte": 1 } });
        return this.sampleVarianceExpectedAmountMinorOfPlanChangeCommandsAs(
            "sampleVarianceOfExpectedAmountMinorOfPlanChangeCommands", { entityName: "PlanChangeCommand", toQuery: () => query });
    }

    sampleVarianceExpectedAmountMinorOfPlanChangeCommandsAs(alias: string, child: { readonly entityName: "PlanChangeCommand"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_samp", "expectedAmountMinor", alias);
        this.query.relationAggregate("planChangeCommandList", alias, query, true,
            { kind: "aggregate", method: "sampleVarianceExpectedAmountMinorOfPlanChangeCommandsAs", relation: "planChangeCommandList", alias });
        return this;
    }
    samplePopulationVarianceExpectedAmountMinorOfPlanChangeCommands(): this {
        const query = new SelectQuery("PlanChangeCommand").filter({ version: { "$gte": 1 } });
        return this.samplePopulationVarianceExpectedAmountMinorOfPlanChangeCommandsAs(
            "samplePopulationVarianceOfExpectedAmountMinorOfPlanChangeCommands", { entityName: "PlanChangeCommand", toQuery: () => query });
    }

    samplePopulationVarianceExpectedAmountMinorOfPlanChangeCommandsAs(alias: string, child: { readonly entityName: "PlanChangeCommand"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("var_pop", "expectedAmountMinor", alias);
        this.query.relationAggregate("planChangeCommandList", alias, query, true,
            { kind: "aggregate", method: "samplePopulationVarianceExpectedAmountMinorOfPlanChangeCommandsAs", relation: "planChangeCommandList", alias });
        return this;
    }

        withIdIs(val: string): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.ID_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withIdIsNot(val: string): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.ID_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withIdIn(...vals: string[]): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.ID_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withIdNotIn(...vals: string[]): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.ID_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withIdGreaterThan(val: string): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.ID_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withIdGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.ID_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withIdLessThan(val: string): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.ID_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withIdLessThanOrEqualTo(val: string): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.ID_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withIdBetween(lower: string, upper: string): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.ID_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withIdIsKnown(): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.ID_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withIdIsUnknown(): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.ID_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        filterByOrganizationAccount(val: any): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        filterByOrganizationAccountIn(...vals: any[]): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withOrganizationAccountIsKnown(): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withOrganizationAccountIsUnknown(): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withProviderSubscriptionKeyContaining(val: string): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PROVIDER_SUBSCRIPTION_KEY_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withProviderSubscriptionKeyIs(val: string): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PROVIDER_SUBSCRIPTION_KEY_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withProviderSubscriptionKeyIsNot(val: string): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PROVIDER_SUBSCRIPTION_KEY_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withProviderSubscriptionKeyIn(...vals: string[]): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PROVIDER_SUBSCRIPTION_KEY_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withProviderSubscriptionKeyNotIn(...vals: string[]): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PROVIDER_SUBSCRIPTION_KEY_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withProviderSubscriptionKeyGreaterThan(val: string): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PROVIDER_SUBSCRIPTION_KEY_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withProviderSubscriptionKeyGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PROVIDER_SUBSCRIPTION_KEY_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withProviderSubscriptionKeyLessThan(val: string): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PROVIDER_SUBSCRIPTION_KEY_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withProviderSubscriptionKeyLessThanOrEqualTo(val: string): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PROVIDER_SUBSCRIPTION_KEY_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withProviderSubscriptionKeyBetween(lower: string, upper: string): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PROVIDER_SUBSCRIPTION_KEY_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withProviderSubscriptionKeyIsKnown(): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PROVIDER_SUBSCRIPTION_KEY_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withProviderSubscriptionKeyIsUnknown(): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PROVIDER_SUBSCRIPTION_KEY_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withProviderSubscriptionKeyNotContaining(val: string): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PROVIDER_SUBSCRIPTION_KEY_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withProviderSubscriptionKeyStartingWith(val: string): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PROVIDER_SUBSCRIPTION_KEY_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withProviderSubscriptionKeyNotStartingWith(val: string): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PROVIDER_SUBSCRIPTION_KEY_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withProviderSubscriptionKeyEndingWith(val: string): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PROVIDER_SUBSCRIPTION_KEY_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withProviderSubscriptionKeyNotEndingWith(val: string): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PROVIDER_SUBSCRIPTION_KEY_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withProviderSubscriptionKeySoundingLike(val: string): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PROVIDER_SUBSCRIPTION_KEY_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withProviderCustomerKeyContaining(val: string): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PROVIDER_CUSTOMER_KEY_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withProviderCustomerKeyIs(val: string): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PROVIDER_CUSTOMER_KEY_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withProviderCustomerKeyIsNot(val: string): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PROVIDER_CUSTOMER_KEY_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withProviderCustomerKeyIn(...vals: string[]): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PROVIDER_CUSTOMER_KEY_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withProviderCustomerKeyNotIn(...vals: string[]): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PROVIDER_CUSTOMER_KEY_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withProviderCustomerKeyGreaterThan(val: string): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PROVIDER_CUSTOMER_KEY_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withProviderCustomerKeyGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PROVIDER_CUSTOMER_KEY_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withProviderCustomerKeyLessThan(val: string): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PROVIDER_CUSTOMER_KEY_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withProviderCustomerKeyLessThanOrEqualTo(val: string): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PROVIDER_CUSTOMER_KEY_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withProviderCustomerKeyBetween(lower: string, upper: string): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PROVIDER_CUSTOMER_KEY_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withProviderCustomerKeyIsKnown(): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PROVIDER_CUSTOMER_KEY_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withProviderCustomerKeyIsUnknown(): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PROVIDER_CUSTOMER_KEY_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withProviderCustomerKeyNotContaining(val: string): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PROVIDER_CUSTOMER_KEY_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withProviderCustomerKeyStartingWith(val: string): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PROVIDER_CUSTOMER_KEY_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withProviderCustomerKeyNotStartingWith(val: string): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PROVIDER_CUSTOMER_KEY_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withProviderCustomerKeyEndingWith(val: string): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PROVIDER_CUSTOMER_KEY_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withProviderCustomerKeyNotEndingWith(val: string): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PROVIDER_CUSTOMER_KEY_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withProviderCustomerKeySoundingLike(val: string): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PROVIDER_CUSTOMER_KEY_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withPriceKeyContaining(val: string): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PRICE_KEY_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withPriceKeyIs(val: string): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PRICE_KEY_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withPriceKeyIsNot(val: string): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PRICE_KEY_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withPriceKeyIn(...vals: string[]): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PRICE_KEY_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withPriceKeyNotIn(...vals: string[]): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PRICE_KEY_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withPriceKeyGreaterThan(val: string): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PRICE_KEY_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withPriceKeyGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PRICE_KEY_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withPriceKeyLessThan(val: string): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PRICE_KEY_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withPriceKeyLessThanOrEqualTo(val: string): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PRICE_KEY_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withPriceKeyBetween(lower: string, upper: string): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PRICE_KEY_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withPriceKeyIsKnown(): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PRICE_KEY_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withPriceKeyIsUnknown(): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PRICE_KEY_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withPriceKeyNotContaining(val: string): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PRICE_KEY_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withPriceKeyStartingWith(val: string): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PRICE_KEY_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withPriceKeyNotStartingWith(val: string): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PRICE_KEY_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withPriceKeyEndingWith(val: string): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PRICE_KEY_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withPriceKeyNotEndingWith(val: string): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PRICE_KEY_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withPriceKeySoundingLike(val: string): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PRICE_KEY_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        filterByPlanTier(val: any): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PLAN_TIER_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        filterByPlanTierIn(...vals: any[]): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PLAN_TIER_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withPlanTierIsKnown(): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PLAN_TIER_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withPlanTierIsUnknown(): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PLAN_TIER_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withPlanTierIsFree(): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PLAN_TIER_PROPERTY.member]: { "$eq": "1001" } });
            return this;
        }
        withPlanTierIsPlus(): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PLAN_TIER_PROPERTY.member]: { "$eq": "1002" } });
            return this;
        }
        withPlanTierIsPro(): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PLAN_TIER_PROPERTY.member]: { "$eq": "1003" } });
            return this;
        }
        withPlanTierIsMax(): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PLAN_TIER_PROPERTY.member]: { "$eq": "1004" } });
            return this;
        }

        withLastTransactionKeyContaining(val: string): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.LAST_TRANSACTION_KEY_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withLastTransactionKeyIs(val: string): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.LAST_TRANSACTION_KEY_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withLastTransactionKeyIsNot(val: string): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.LAST_TRANSACTION_KEY_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withLastTransactionKeyIn(...vals: string[]): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.LAST_TRANSACTION_KEY_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withLastTransactionKeyNotIn(...vals: string[]): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.LAST_TRANSACTION_KEY_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withLastTransactionKeyGreaterThan(val: string): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.LAST_TRANSACTION_KEY_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withLastTransactionKeyGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.LAST_TRANSACTION_KEY_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withLastTransactionKeyLessThan(val: string): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.LAST_TRANSACTION_KEY_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withLastTransactionKeyLessThanOrEqualTo(val: string): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.LAST_TRANSACTION_KEY_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withLastTransactionKeyBetween(lower: string, upper: string): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.LAST_TRANSACTION_KEY_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withLastTransactionKeyIsKnown(): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.LAST_TRANSACTION_KEY_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withLastTransactionKeyIsUnknown(): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.LAST_TRANSACTION_KEY_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withLastTransactionKeyNotContaining(val: string): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.LAST_TRANSACTION_KEY_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withLastTransactionKeyStartingWith(val: string): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.LAST_TRANSACTION_KEY_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withLastTransactionKeyNotStartingWith(val: string): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.LAST_TRANSACTION_KEY_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withLastTransactionKeyEndingWith(val: string): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.LAST_TRANSACTION_KEY_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withLastTransactionKeyNotEndingWith(val: string): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.LAST_TRANSACTION_KEY_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withLastTransactionKeySoundingLike(val: string): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.LAST_TRANSACTION_KEY_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withCreateTimeIs(val: unknown): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withCreateTimeIsNot(val: unknown): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withCreateTimeIn(...vals: unknown[]): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withCreateTimeNotIn(...vals: unknown[]): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withCreateTimeGreaterThan(val: unknown): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withCreateTimeGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withCreateTimeLessThan(val: unknown): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withCreateTimeLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withCreateTimeBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withCreateTimeIsKnown(): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withCreateTimeIsUnknown(): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withUpdateTimeIs(val: unknown): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withUpdateTimeIsNot(val: unknown): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withUpdateTimeIn(...vals: unknown[]): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withUpdateTimeNotIn(...vals: unknown[]): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withUpdateTimeGreaterThan(val: unknown): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withUpdateTimeGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withUpdateTimeLessThan(val: unknown): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withUpdateTimeLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withUpdateTimeBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withUpdateTimeIsKnown(): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withUpdateTimeIsUnknown(): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        whichAreProviderClosedFlag(): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PROVIDER_CLOSED_FLAG_PROPERTY.member]: { "$eq": true } });
            return this;
        }

        whichAreNotProviderClosedFlag(): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PROVIDER_CLOSED_FLAG_PROPERTY.member]: { "$eq": false } });
            return this;
        }
        withProviderClosedFlagIsNot(val: boolean): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PROVIDER_CLOSED_FLAG_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withProviderClosedFlagIn(...vals: boolean[]): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PROVIDER_CLOSED_FLAG_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withProviderClosedFlagNotIn(...vals: boolean[]): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PROVIDER_CLOSED_FLAG_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withProviderClosedFlagGreaterThan(val: boolean): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PROVIDER_CLOSED_FLAG_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withProviderClosedFlagGreaterThanOrEqualTo(val: boolean): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PROVIDER_CLOSED_FLAG_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withProviderClosedFlagLessThan(val: boolean): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PROVIDER_CLOSED_FLAG_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withProviderClosedFlagLessThanOrEqualTo(val: boolean): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PROVIDER_CLOSED_FLAG_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withProviderClosedFlagBetween(lower: boolean, upper: boolean): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PROVIDER_CLOSED_FLAG_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withProviderClosedFlagIsKnown(): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PROVIDER_CLOSED_FLAG_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withProviderClosedFlagIsUnknown(): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.PROVIDER_CLOSED_FLAG_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withVersionIs(val: unknown): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.VERSION_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withVersionIsNot(val: unknown): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.VERSION_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withVersionIn(...vals: unknown[]): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.VERSION_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withVersionNotIn(...vals: unknown[]): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.VERSION_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withVersionGreaterThan(val: unknown): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.VERSION_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withVersionGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.VERSION_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withVersionLessThan(val: unknown): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.VERSION_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withVersionLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.VERSION_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withVersionBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.VERSION_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withVersionIsKnown(): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.VERSION_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withVersionIsUnknown(): this {
            this.filters.push({ [SubscriptionRecord.__teaqlFields.VERSION_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

    orderByIdAscending(): this {
        this.query.orderBy(SubscriptionRecord.__teaqlFields.ID_PROPERTY.member, "asc");
        return this;
    }

    orderByIdDescending(): this {
        this.query.orderBy(SubscriptionRecord.__teaqlFields.ID_PROPERTY.member, "desc");
        return this;
    }


    orderByProviderSubscriptionKeyAscending(): this {
        this.query.orderBy(SubscriptionRecord.__teaqlFields.PROVIDER_SUBSCRIPTION_KEY_PROPERTY.member, "asc");
        return this;
    }

    orderByProviderSubscriptionKeyDescending(): this {
        this.query.orderBy(SubscriptionRecord.__teaqlFields.PROVIDER_SUBSCRIPTION_KEY_PROPERTY.member, "desc");
        return this;
    }

    orderByProviderCustomerKeyAscending(): this {
        this.query.orderBy(SubscriptionRecord.__teaqlFields.PROVIDER_CUSTOMER_KEY_PROPERTY.member, "asc");
        return this;
    }

    orderByProviderCustomerKeyDescending(): this {
        this.query.orderBy(SubscriptionRecord.__teaqlFields.PROVIDER_CUSTOMER_KEY_PROPERTY.member, "desc");
        return this;
    }

    orderByPriceKeyAscending(): this {
        this.query.orderBy(SubscriptionRecord.__teaqlFields.PRICE_KEY_PROPERTY.member, "asc");
        return this;
    }

    orderByPriceKeyDescending(): this {
        this.query.orderBy(SubscriptionRecord.__teaqlFields.PRICE_KEY_PROPERTY.member, "desc");
        return this;
    }


    orderByLastTransactionKeyAscending(): this {
        this.query.orderBy(SubscriptionRecord.__teaqlFields.LAST_TRANSACTION_KEY_PROPERTY.member, "asc");
        return this;
    }

    orderByLastTransactionKeyDescending(): this {
        this.query.orderBy(SubscriptionRecord.__teaqlFields.LAST_TRANSACTION_KEY_PROPERTY.member, "desc");
        return this;
    }

    orderByCreateTimeAscending(): this {
        this.query.orderBy(SubscriptionRecord.__teaqlFields.CREATE_TIME_PROPERTY.member, "asc");
        return this;
    }

    orderByCreateTimeDescending(): this {
        this.query.orderBy(SubscriptionRecord.__teaqlFields.CREATE_TIME_PROPERTY.member, "desc");
        return this;
    }

    orderByUpdateTimeAscending(): this {
        this.query.orderBy(SubscriptionRecord.__teaqlFields.UPDATE_TIME_PROPERTY.member, "asc");
        return this;
    }

    orderByUpdateTimeDescending(): this {
        this.query.orderBy(SubscriptionRecord.__teaqlFields.UPDATE_TIME_PROPERTY.member, "desc");
        return this;
    }

    orderByProviderClosedFlagAscending(): this {
        this.query.orderBy(SubscriptionRecord.__teaqlFields.PROVIDER_CLOSED_FLAG_PROPERTY.member, "asc");
        return this;
    }

    orderByProviderClosedFlagDescending(): this {
        this.query.orderBy(SubscriptionRecord.__teaqlFields.PROVIDER_CLOSED_FLAG_PROPERTY.member, "desc");
        return this;
    }

    orderByVersionAscending(): this {
        this.query.orderBy(SubscriptionRecord.__teaqlFields.VERSION_PROPERTY.member, "asc");
        return this;
    }

    orderByVersionDescending(): this {
        this.query.orderBy(SubscriptionRecord.__teaqlFields.VERSION_PROPERTY.member, "desc");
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
        this.query.groupBy(SubscriptionRecord.__teaqlFields.ID_PROPERTY.member);
        return this;
    }

    groupByIdAs(retName: string): this {
        this.query.groupBy(SubscriptionRecord.__teaqlFields.ID_PROPERTY.member, retName);
        return this;
    }
    groupByOrganizationAccount(): this {
        this.query.groupBy(SubscriptionRecord.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member);
        return this;
    }

    groupByOrganizationAccountAs(retName: string): this {
        this.query.groupBy(SubscriptionRecord.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member, retName);
        return this;
    }
    groupByProviderSubscriptionKey(): this {
        this.query.groupBy(SubscriptionRecord.__teaqlFields.PROVIDER_SUBSCRIPTION_KEY_PROPERTY.member);
        return this;
    }

    groupByProviderSubscriptionKeyAs(retName: string): this {
        this.query.groupBy(SubscriptionRecord.__teaqlFields.PROVIDER_SUBSCRIPTION_KEY_PROPERTY.member, retName);
        return this;
    }
    groupByProviderCustomerKey(): this {
        this.query.groupBy(SubscriptionRecord.__teaqlFields.PROVIDER_CUSTOMER_KEY_PROPERTY.member);
        return this;
    }

    groupByProviderCustomerKeyAs(retName: string): this {
        this.query.groupBy(SubscriptionRecord.__teaqlFields.PROVIDER_CUSTOMER_KEY_PROPERTY.member, retName);
        return this;
    }
    groupByPriceKey(): this {
        this.query.groupBy(SubscriptionRecord.__teaqlFields.PRICE_KEY_PROPERTY.member);
        return this;
    }

    groupByPriceKeyAs(retName: string): this {
        this.query.groupBy(SubscriptionRecord.__teaqlFields.PRICE_KEY_PROPERTY.member, retName);
        return this;
    }
    groupByPlanTier(): this {
        this.query.groupBy(SubscriptionRecord.__teaqlFields.PLAN_TIER_PROPERTY.member);
        return this;
    }

    groupByPlanTierAs(retName: string): this {
        this.query.groupBy(SubscriptionRecord.__teaqlFields.PLAN_TIER_PROPERTY.member, retName);
        return this;
    }
    groupByLastTransactionKey(): this {
        this.query.groupBy(SubscriptionRecord.__teaqlFields.LAST_TRANSACTION_KEY_PROPERTY.member);
        return this;
    }

    groupByLastTransactionKeyAs(retName: string): this {
        this.query.groupBy(SubscriptionRecord.__teaqlFields.LAST_TRANSACTION_KEY_PROPERTY.member, retName);
        return this;
    }
    groupByCreateTime(): this {
        this.query.groupBy(SubscriptionRecord.__teaqlFields.CREATE_TIME_PROPERTY.member);
        return this;
    }

    groupByCreateTimeAs(retName: string): this {
        this.query.groupBy(SubscriptionRecord.__teaqlFields.CREATE_TIME_PROPERTY.member, retName);
        return this;
    }
    groupByUpdateTime(): this {
        this.query.groupBy(SubscriptionRecord.__teaqlFields.UPDATE_TIME_PROPERTY.member);
        return this;
    }

    groupByUpdateTimeAs(retName: string): this {
        this.query.groupBy(SubscriptionRecord.__teaqlFields.UPDATE_TIME_PROPERTY.member, retName);
        return this;
    }
    groupByProviderClosedFlag(): this {
        this.query.groupBy(SubscriptionRecord.__teaqlFields.PROVIDER_CLOSED_FLAG_PROPERTY.member);
        return this;
    }

    groupByProviderClosedFlagAs(retName: string): this {
        this.query.groupBy(SubscriptionRecord.__teaqlFields.PROVIDER_CLOSED_FLAG_PROPERTY.member, retName);
        return this;
    }
    groupByVersion(): this {
        this.query.groupBy(SubscriptionRecord.__teaqlFields.VERSION_PROPERTY.member);
        return this;
    }

    groupByVersionAs(retName: string): this {
        this.query.groupBy(SubscriptionRecord.__teaqlFields.VERSION_PROPERTY.member, retName);
        return this;
    }

    // --- Facets ---
    facetByOrganizationAccountAs(
        facetName: string,
        request: { readonly entityName: "OrganizationAccount"; toQuery(): SelectQuery },
        includeAllFacets = true,
    ): this {
        this.query.facetBy(facetName, SubscriptionRecord.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member, request, includeAllFacets,
            { kind: "facet", method: "facetByOrganizationAccountAs", relation: SubscriptionRecord.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member, alias: facetName });
        return this;
    }

    facetByPlanTierAs(
        facetName: string,
        request: { readonly entityName: "PlanTier"; toQuery(): SelectQuery },
        includeAllFacets = true,
    ): this {
        this.query.facetBy(facetName, SubscriptionRecord.__teaqlFields.PLAN_TIER_PROPERTY.member, request, includeAllFacets,
            { kind: "facet", method: "facetByPlanTierAs", relation: SubscriptionRecord.__teaqlFields.PLAN_TIER_PROPERTY.member, alias: facetName });
        return this;
    }


    private async executeForListInternal(context: UserContext): Promise<SmartList<SubscriptionRecord>> {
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
            row instanceof SubscriptionRecord
                ? row
                : SubscriptionRecord.fromRecord(row as Record<string, unknown>, new EntityRoot()));
        const result = new SmartList<SubscriptionRecord>(data);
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
    ): Promise<SmartList<SubscriptionRecord>> {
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
        const data = new SmartList<SubscriptionRecord>(aggregateOnly ? [] : rows.map((row: unknown) =>
            row instanceof SubscriptionRecord
                ? row
                : SubscriptionRecord.fromRecord(row as Record<string, unknown>, new EntityRoot())));
        if (aggregateOnly && rows[0]) Object.assign(data.aggregations, rows[0]);
        data.totalCount = totalCount;
        if (this._pageCountAlias !== undefined) data.aggregations[this._pageCountAlias] = totalCount;
        if (this.query.facets.length > 0) {
            data.facets = await executeRelationFacets(
                service, (query: any) => context.prepareQuery(query), preparedQuery, preparedQuery.facets);
        }
        return data;
    }

    private executeForStreamInternal(context: UserContext, chunkSize: number): AsyncIterable<SubscriptionRecord> {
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
                    yield entity instanceof SubscriptionRecord
                        ? entity
                        : SubscriptionRecord.fromRecord(entity as Record<string, unknown>, new EntityRoot());
                }
            }
        })();
    }

    private ensureIntent(): void {
        // Runtime owns validation, Unicode whitespace rules and typed diagnostics.
        new QueryIntent(this._comment, this._purpose);
    }

}

export class ExecutableSubscriptionRecordRequest {
    constructor(
        private readonly execute: (context: UserContext) => Promise<SmartList<SubscriptionRecord>>,
        private readonly executeRows: (context: UserContext) => Promise<SmartList<Record<string, unknown>>>,
        private readonly stream: (context: UserContext, chunkSize: number) => AsyncIterable<SubscriptionRecord>,
        private readonly limitOne: () => void,
        private readonly addComment: (comment: string) => void,
        private readonly ensureIntent: () => void,
    ) {}

    comment(c: string): this {
        this.addComment(c);
        return this;
    }

    async newEntity(context: UserContext): Promise<SubscriptionRecord> {
        this.ensureIntent();
        if (!(context instanceof UserContext)) throw new TypeError("UserContext is required for creation");
        return SubscriptionRecord.teaqlCreate(context);
    }

    executeForList(context: UserContext): Promise<SmartList<SubscriptionRecord>> {
        this.ensureIntent();
        return this.execute(context);
    }

    executeForRows(context: UserContext): Promise<SmartList<Record<string, unknown>>> {
        this.ensureIntent();
        return this.executeRows(context);
    }

    executeForStream(context: UserContext, chunkSize = 1000): AsyncIterable<SubscriptionRecord> {
        this.ensureIntent();
        return this.stream(context, chunkSize);
    }

    async executeForOne(context: UserContext): Promise<SubscriptionRecord | undefined> {
        this.limitOne();
        return (await this.executeForList(context))[0];
    }
}