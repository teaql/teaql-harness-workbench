import { EntityRoot, SelectQuery, SmartList, TeaQLDataService, UserContext, executeRelationFacets } from '../../teaql-ts';
import { OrganizationAccount } from '../models/OrganizationAccount';
import { mergeGeneratedScalarSearch, DynamicSearchWarning, QueryIntent } from 'teaql-ts';
import type { Decimal, Long, LocalTime } from 'teaql-ts';
import { GENERATED_SEARCH_MODELS } from '../../generated-search-models';



export class OrganizationAccountRequest {
    private query: SelectQuery;
    private filters: any[] = [];
    private _purpose: string | undefined;
    private _comment: string | undefined;
    private _pageCountAlias: string | undefined;
    private _pageCountMethod: "count" | "countAs" | undefined;
    private _dynamicSearchWarnings: DynamicSearchWarning[] = [];

    constructor(minimal = false) {
        this.query = new SelectQuery("OrganizationAccount");
        this.filters.push({ version: { "$gte": 1 } });
        if (minimal) {
            this.selectId();
            this.selectVersion();
        }
        else this.selectSelfFields();
    }

    get entityName(): "OrganizationAccount" {
        return "OrganizationAccount";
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

    purpose(p: string): ExecutableOrganizationAccountRequest {
        this.query.purpose(p);
        this._purpose = p;
        return new ExecutableOrganizationAccountRequest(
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
        this.query.select([OrganizationAccount.__teaqlFields.ID_PROPERTY.member, OrganizationAccount.__teaqlFields.BILLING_PLATFORM_PROPERTY.member, OrganizationAccount.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member, OrganizationAccount.__teaqlFields.CREATE_TIME_PROPERTY.member, OrganizationAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member, OrganizationAccount.__teaqlFields.VERSION_PROPERTY.member]);
        return this;
    }

    selectId(): this {
        this.query.select([OrganizationAccount.__teaqlFields.ID_PROPERTY.member]);
        return this;
    }


    selectIamTeamKey(): this {
        this.query.select([OrganizationAccount.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]);
        return this;
    }

    selectCreateTime(): this {
        this.query.select([OrganizationAccount.__teaqlFields.CREATE_TIME_PROPERTY.member]);
        return this;
    }

    selectUpdateTime(): this {
        this.query.select([OrganizationAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member]);
        return this;
    }

    selectVersion(): this {
        this.query.select([OrganizationAccount.__teaqlFields.VERSION_PROPERTY.member]);
        return this;
    }


    selectBillingPlatformWith(request: { readonly entityName: "BillingPlatform"; toQuery(): SelectQuery }): this {
        this.query.select([OrganizationAccount.__teaqlFields.BILLING_PLATFORM_PROPERTY.member]);
        this.query.relationQuery(
            OrganizationAccount.__teaqlFields.BILLING_PLATFORM_PROPERTY.member, request.toQuery(), OrganizationAccount.__teaqlFields.BILLING_PLATFORM_PROPERTY.member, "id", false,
            { kind: "relation-select", method: "selectBillingPlatformWith", relation: OrganizationAccount.__teaqlFields.BILLING_PLATFORM_PROPERTY.member });
        return this;
    }

    withBillingPlatformMatching(request: { readonly entityName: "BillingPlatform"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [OrganizationAccount.__teaqlFields.BILLING_PLATFORM_PROPERTY.member]: {
                "$inSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }

    withoutBillingPlatformMatching(request: { readonly entityName: "BillingPlatform"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [OrganizationAccount.__teaqlFields.BILLING_PLATFORM_PROPERTY.member]: {
                "$notInSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }

    selectCheckoutIntentListWith(request: { readonly entityName: "CheckoutIntent"; toQuery(): SelectQuery }): this {
        this.query.relationQuery(
            "checkoutIntentList", request.toQuery(), "id", "organizationAccount", true,
            { kind: "relation-select", method: "selectCheckoutIntentListWith", relation: "checkoutIntentList" });
        return this;
    }
    selectSubscriptionRecordListWith(request: { readonly entityName: "SubscriptionRecord"; toQuery(): SelectQuery }): this {
        this.query.relationQuery(
            "subscriptionRecordList", request.toQuery(), "id", "organizationAccount", true,
            { kind: "relation-select", method: "selectSubscriptionRecordListWith", relation: "subscriptionRecordList" });
        return this;
    }
    selectOrganizationEntitlementListWith(request: { readonly entityName: "OrganizationEntitlement"; toQuery(): SelectQuery }): this {
        this.query.relationQuery(
            "organizationEntitlementList", request.toQuery(), "id", "organizationAccount", true,
            { kind: "relation-select", method: "selectOrganizationEntitlementListWith", relation: "organizationEntitlementList" });
        return this;
    }
    selectWebhookReceiptListWith(request: { readonly entityName: "WebhookReceipt"; toQuery(): SelectQuery }): this {
        this.query.relationQuery(
            "webhookReceiptList", request.toQuery(), "id", "organizationAccount", true,
            { kind: "relation-select", method: "selectWebhookReceiptListWith", relation: "webhookReceiptList" });
        return this;
    }
    selectCancellationCommandListWith(request: { readonly entityName: "CancellationCommand"; toQuery(): SelectQuery }): this {
        this.query.relationQuery(
            "cancellationCommandList", request.toQuery(), "id", "organizationAccount", true,
            { kind: "relation-select", method: "selectCancellationCommandListWith", relation: "cancellationCommandList" });
        return this;
    }
    selectRefundRequestListWith(request: { readonly entityName: "RefundRequest"; toQuery(): SelectQuery }): this {
        this.query.relationQuery(
            "refundRequestList", request.toQuery(), "id", "organizationAccount", true,
            { kind: "relation-select", method: "selectRefundRequestListWith", relation: "refundRequestList" });
        return this;
    }
    selectPlanChangeCommandListWith(request: { readonly entityName: "PlanChangeCommand"; toQuery(): SelectQuery }): this {
        this.query.relationQuery(
            "planChangeCommandList", request.toQuery(), "id", "organizationAccount", true,
            { kind: "relation-select", method: "selectPlanChangeCommandListWith", relation: "planChangeCommandList" });
        return this;
    }

    haveCheckoutIntents(): this {
        return this.withCheckoutIntentListMatching({
            entityName: "CheckoutIntent",
            toQuery: () => new SelectQuery("CheckoutIntent"),
        });
    }

    haveNoCheckoutIntents(): this {
        return this.withoutCheckoutIntentListMatching({
            entityName: "CheckoutIntent",
            toQuery: () => new SelectQuery("CheckoutIntent"),
        });
    }

    withCheckoutIntentListMatching(request: { readonly entityName: "CheckoutIntent"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$inSubquery": {
                    query: request.toQuery(), field: "organizationAccount",
                },
            },
        });
        return this;
    }

    withoutCheckoutIntentListMatching(request: { readonly entityName: "CheckoutIntent"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$notInSubquery": {
                    query: request.toQuery(), field: "organizationAccount",
                },
            },
        });
        return this;
    }
    haveSubscriptionRecords(): this {
        return this.withSubscriptionRecordListMatching({
            entityName: "SubscriptionRecord",
            toQuery: () => new SelectQuery("SubscriptionRecord"),
        });
    }

    haveNoSubscriptionRecords(): this {
        return this.withoutSubscriptionRecordListMatching({
            entityName: "SubscriptionRecord",
            toQuery: () => new SelectQuery("SubscriptionRecord"),
        });
    }

    withSubscriptionRecordListMatching(request: { readonly entityName: "SubscriptionRecord"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$inSubquery": {
                    query: request.toQuery(), field: "organizationAccount",
                },
            },
        });
        return this;
    }

    withoutSubscriptionRecordListMatching(request: { readonly entityName: "SubscriptionRecord"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$notInSubquery": {
                    query: request.toQuery(), field: "organizationAccount",
                },
            },
        });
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
                    query: request.toQuery(), field: "organizationAccount",
                },
            },
        });
        return this;
    }

    withoutOrganizationEntitlementListMatching(request: { readonly entityName: "OrganizationEntitlement"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$notInSubquery": {
                    query: request.toQuery(), field: "organizationAccount",
                },
            },
        });
        return this;
    }
    haveWebhookReceipts(): this {
        return this.withWebhookReceiptListMatching({
            entityName: "WebhookReceipt",
            toQuery: () => new SelectQuery("WebhookReceipt"),
        });
    }

    haveNoWebhookReceipts(): this {
        return this.withoutWebhookReceiptListMatching({
            entityName: "WebhookReceipt",
            toQuery: () => new SelectQuery("WebhookReceipt"),
        });
    }

    withWebhookReceiptListMatching(request: { readonly entityName: "WebhookReceipt"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$inSubquery": {
                    query: request.toQuery(), field: "organizationAccount",
                },
            },
        });
        return this;
    }

    withoutWebhookReceiptListMatching(request: { readonly entityName: "WebhookReceipt"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$notInSubquery": {
                    query: request.toQuery(), field: "organizationAccount",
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
                    query: request.toQuery(), field: "organizationAccount",
                },
            },
        });
        return this;
    }

    withoutCancellationCommandListMatching(request: { readonly entityName: "CancellationCommand"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$notInSubquery": {
                    query: request.toQuery(), field: "organizationAccount",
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
                    query: request.toQuery(), field: "organizationAccount",
                },
            },
        });
        return this;
    }

    withoutRefundRequestListMatching(request: { readonly entityName: "RefundRequest"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$notInSubquery": {
                    query: request.toQuery(), field: "organizationAccount",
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
                    query: request.toQuery(), field: "organizationAccount",
                },
            },
        });
        return this;
    }

    withoutPlanChangeCommandListMatching(request: { readonly entityName: "PlanChangeCommand"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$notInSubquery": {
                    query: request.toQuery(), field: "organizationAccount",
                },
            },
        });
        return this;
    }

    countCheckoutIntents(): this {
        return this.countCheckoutIntentsAs("countCheckoutIntents");
    }

    countCheckoutIntentsAs(alias: string): this {
        const query = new SelectQuery("CheckoutIntent").filter({ version: { "$gte": 1 } });
        this.countCheckoutIntentsWith(alias, { entityName: "CheckoutIntent", toQuery: () => query });
        this.query.relationAggregates[this.query.relationAggregates.length - 1].operation = {
            kind: "relation-count", method: "countCheckoutIntentsAs", relation: "checkoutIntentList", alias };
        return this;
    }

    countCheckoutIntentsWith(alias: string, child: { readonly entityName: "CheckoutIntent"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("Count", "id", alias);
        this.query.relationAggregate("checkoutIntentList", alias, query, true,
            { kind: "relation-count", method: "countCheckoutIntentsWith", relation: "checkoutIntentList", alias });
        return this;
    }


    countSubscriptionRecords(): this {
        return this.countSubscriptionRecordsAs("countSubscriptionRecords");
    }

    countSubscriptionRecordsAs(alias: string): this {
        const query = new SelectQuery("SubscriptionRecord").filter({ version: { "$gte": 1 } });
        this.countSubscriptionRecordsWith(alias, { entityName: "SubscriptionRecord", toQuery: () => query });
        this.query.relationAggregates[this.query.relationAggregates.length - 1].operation = {
            kind: "relation-count", method: "countSubscriptionRecordsAs", relation: "subscriptionRecordList", alias };
        return this;
    }

    countSubscriptionRecordsWith(alias: string, child: { readonly entityName: "SubscriptionRecord"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("Count", "id", alias);
        this.query.relationAggregate("subscriptionRecordList", alias, query, true,
            { kind: "relation-count", method: "countSubscriptionRecordsWith", relation: "subscriptionRecordList", alias });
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


    countWebhookReceipts(): this {
        return this.countWebhookReceiptsAs("countWebhookReceipts");
    }

    countWebhookReceiptsAs(alias: string): this {
        const query = new SelectQuery("WebhookReceipt").filter({ version: { "$gte": 1 } });
        this.countWebhookReceiptsWith(alias, { entityName: "WebhookReceipt", toQuery: () => query });
        this.query.relationAggregates[this.query.relationAggregates.length - 1].operation = {
            kind: "relation-count", method: "countWebhookReceiptsAs", relation: "webhookReceiptList", alias };
        return this;
    }

    countWebhookReceiptsWith(alias: string, child: { readonly entityName: "WebhookReceipt"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("Count", "id", alias);
        this.query.relationAggregate("webhookReceiptList", alias, query, true,
            { kind: "relation-count", method: "countWebhookReceiptsWith", relation: "webhookReceiptList", alias });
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
            this.filters.push({ [OrganizationAccount.__teaqlFields.ID_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withIdIsNot(val: string): this {
            this.filters.push({ [OrganizationAccount.__teaqlFields.ID_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withIdIn(...vals: string[]): this {
            this.filters.push({ [OrganizationAccount.__teaqlFields.ID_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withIdNotIn(...vals: string[]): this {
            this.filters.push({ [OrganizationAccount.__teaqlFields.ID_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withIdGreaterThan(val: string): this {
            this.filters.push({ [OrganizationAccount.__teaqlFields.ID_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withIdGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [OrganizationAccount.__teaqlFields.ID_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withIdLessThan(val: string): this {
            this.filters.push({ [OrganizationAccount.__teaqlFields.ID_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withIdLessThanOrEqualTo(val: string): this {
            this.filters.push({ [OrganizationAccount.__teaqlFields.ID_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withIdBetween(lower: string, upper: string): this {
            this.filters.push({ [OrganizationAccount.__teaqlFields.ID_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withIdIsKnown(): this {
            this.filters.push({ [OrganizationAccount.__teaqlFields.ID_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withIdIsUnknown(): this {
            this.filters.push({ [OrganizationAccount.__teaqlFields.ID_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        filterByBillingPlatform(val: any): this {
            this.filters.push({ [OrganizationAccount.__teaqlFields.BILLING_PLATFORM_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        filterByBillingPlatformIn(...vals: any[]): this {
            this.filters.push({ [OrganizationAccount.__teaqlFields.BILLING_PLATFORM_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withBillingPlatformIsKnown(): this {
            this.filters.push({ [OrganizationAccount.__teaqlFields.BILLING_PLATFORM_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withBillingPlatformIsUnknown(): this {
            this.filters.push({ [OrganizationAccount.__teaqlFields.BILLING_PLATFORM_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withIamTeamKeyContaining(val: string): this {
            this.filters.push({ [OrganizationAccount.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withIamTeamKeyIs(val: string): this {
            this.filters.push({ [OrganizationAccount.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withIamTeamKeyIsNot(val: string): this {
            this.filters.push({ [OrganizationAccount.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withIamTeamKeyIn(...vals: string[]): this {
            this.filters.push({ [OrganizationAccount.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withIamTeamKeyNotIn(...vals: string[]): this {
            this.filters.push({ [OrganizationAccount.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withIamTeamKeyGreaterThan(val: string): this {
            this.filters.push({ [OrganizationAccount.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withIamTeamKeyGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [OrganizationAccount.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withIamTeamKeyLessThan(val: string): this {
            this.filters.push({ [OrganizationAccount.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withIamTeamKeyLessThanOrEqualTo(val: string): this {
            this.filters.push({ [OrganizationAccount.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withIamTeamKeyBetween(lower: string, upper: string): this {
            this.filters.push({ [OrganizationAccount.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withIamTeamKeyIsKnown(): this {
            this.filters.push({ [OrganizationAccount.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withIamTeamKeyIsUnknown(): this {
            this.filters.push({ [OrganizationAccount.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withIamTeamKeyNotContaining(val: string): this {
            this.filters.push({ [OrganizationAccount.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withIamTeamKeyStartingWith(val: string): this {
            this.filters.push({ [OrganizationAccount.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withIamTeamKeyNotStartingWith(val: string): this {
            this.filters.push({ [OrganizationAccount.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withIamTeamKeyEndingWith(val: string): this {
            this.filters.push({ [OrganizationAccount.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withIamTeamKeyNotEndingWith(val: string): this {
            this.filters.push({ [OrganizationAccount.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withIamTeamKeySoundingLike(val: string): this {
            this.filters.push({ [OrganizationAccount.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withCreateTimeIs(val: unknown): this {
            this.filters.push({ [OrganizationAccount.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withCreateTimeIsNot(val: unknown): this {
            this.filters.push({ [OrganizationAccount.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withCreateTimeIn(...vals: unknown[]): this {
            this.filters.push({ [OrganizationAccount.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withCreateTimeNotIn(...vals: unknown[]): this {
            this.filters.push({ [OrganizationAccount.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withCreateTimeGreaterThan(val: unknown): this {
            this.filters.push({ [OrganizationAccount.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withCreateTimeGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [OrganizationAccount.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withCreateTimeLessThan(val: unknown): this {
            this.filters.push({ [OrganizationAccount.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withCreateTimeLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [OrganizationAccount.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withCreateTimeBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [OrganizationAccount.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withCreateTimeIsKnown(): this {
            this.filters.push({ [OrganizationAccount.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withCreateTimeIsUnknown(): this {
            this.filters.push({ [OrganizationAccount.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withUpdateTimeIs(val: unknown): this {
            this.filters.push({ [OrganizationAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withUpdateTimeIsNot(val: unknown): this {
            this.filters.push({ [OrganizationAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withUpdateTimeIn(...vals: unknown[]): this {
            this.filters.push({ [OrganizationAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withUpdateTimeNotIn(...vals: unknown[]): this {
            this.filters.push({ [OrganizationAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withUpdateTimeGreaterThan(val: unknown): this {
            this.filters.push({ [OrganizationAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withUpdateTimeGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [OrganizationAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withUpdateTimeLessThan(val: unknown): this {
            this.filters.push({ [OrganizationAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withUpdateTimeLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [OrganizationAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withUpdateTimeBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [OrganizationAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withUpdateTimeIsKnown(): this {
            this.filters.push({ [OrganizationAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withUpdateTimeIsUnknown(): this {
            this.filters.push({ [OrganizationAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withVersionIs(val: unknown): this {
            this.filters.push({ [OrganizationAccount.__teaqlFields.VERSION_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withVersionIsNot(val: unknown): this {
            this.filters.push({ [OrganizationAccount.__teaqlFields.VERSION_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withVersionIn(...vals: unknown[]): this {
            this.filters.push({ [OrganizationAccount.__teaqlFields.VERSION_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withVersionNotIn(...vals: unknown[]): this {
            this.filters.push({ [OrganizationAccount.__teaqlFields.VERSION_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withVersionGreaterThan(val: unknown): this {
            this.filters.push({ [OrganizationAccount.__teaqlFields.VERSION_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withVersionGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [OrganizationAccount.__teaqlFields.VERSION_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withVersionLessThan(val: unknown): this {
            this.filters.push({ [OrganizationAccount.__teaqlFields.VERSION_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withVersionLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [OrganizationAccount.__teaqlFields.VERSION_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withVersionBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [OrganizationAccount.__teaqlFields.VERSION_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withVersionIsKnown(): this {
            this.filters.push({ [OrganizationAccount.__teaqlFields.VERSION_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withVersionIsUnknown(): this {
            this.filters.push({ [OrganizationAccount.__teaqlFields.VERSION_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

    orderByIdAscending(): this {
        this.query.orderBy(OrganizationAccount.__teaqlFields.ID_PROPERTY.member, "asc");
        return this;
    }

    orderByIdDescending(): this {
        this.query.orderBy(OrganizationAccount.__teaqlFields.ID_PROPERTY.member, "desc");
        return this;
    }


    orderByIamTeamKeyAscending(): this {
        this.query.orderBy(OrganizationAccount.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member, "asc");
        return this;
    }

    orderByIamTeamKeyDescending(): this {
        this.query.orderBy(OrganizationAccount.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member, "desc");
        return this;
    }

    orderByCreateTimeAscending(): this {
        this.query.orderBy(OrganizationAccount.__teaqlFields.CREATE_TIME_PROPERTY.member, "asc");
        return this;
    }

    orderByCreateTimeDescending(): this {
        this.query.orderBy(OrganizationAccount.__teaqlFields.CREATE_TIME_PROPERTY.member, "desc");
        return this;
    }

    orderByUpdateTimeAscending(): this {
        this.query.orderBy(OrganizationAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member, "asc");
        return this;
    }

    orderByUpdateTimeDescending(): this {
        this.query.orderBy(OrganizationAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member, "desc");
        return this;
    }

    orderByVersionAscending(): this {
        this.query.orderBy(OrganizationAccount.__teaqlFields.VERSION_PROPERTY.member, "asc");
        return this;
    }

    orderByVersionDescending(): this {
        this.query.orderBy(OrganizationAccount.__teaqlFields.VERSION_PROPERTY.member, "desc");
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
        this.query.groupBy(OrganizationAccount.__teaqlFields.ID_PROPERTY.member);
        return this;
    }

    groupByIdAs(retName: string): this {
        this.query.groupBy(OrganizationAccount.__teaqlFields.ID_PROPERTY.member, retName);
        return this;
    }
    groupByBillingPlatform(): this {
        this.query.groupBy(OrganizationAccount.__teaqlFields.BILLING_PLATFORM_PROPERTY.member);
        return this;
    }

    groupByBillingPlatformAs(retName: string): this {
        this.query.groupBy(OrganizationAccount.__teaqlFields.BILLING_PLATFORM_PROPERTY.member, retName);
        return this;
    }
    groupByIamTeamKey(): this {
        this.query.groupBy(OrganizationAccount.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member);
        return this;
    }

    groupByIamTeamKeyAs(retName: string): this {
        this.query.groupBy(OrganizationAccount.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member, retName);
        return this;
    }
    groupByCreateTime(): this {
        this.query.groupBy(OrganizationAccount.__teaqlFields.CREATE_TIME_PROPERTY.member);
        return this;
    }

    groupByCreateTimeAs(retName: string): this {
        this.query.groupBy(OrganizationAccount.__teaqlFields.CREATE_TIME_PROPERTY.member, retName);
        return this;
    }
    groupByUpdateTime(): this {
        this.query.groupBy(OrganizationAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member);
        return this;
    }

    groupByUpdateTimeAs(retName: string): this {
        this.query.groupBy(OrganizationAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member, retName);
        return this;
    }
    groupByVersion(): this {
        this.query.groupBy(OrganizationAccount.__teaqlFields.VERSION_PROPERTY.member);
        return this;
    }

    groupByVersionAs(retName: string): this {
        this.query.groupBy(OrganizationAccount.__teaqlFields.VERSION_PROPERTY.member, retName);
        return this;
    }

    // --- Facets ---
    facetByBillingPlatformAs(
        facetName: string,
        request: { readonly entityName: "BillingPlatform"; toQuery(): SelectQuery },
        includeAllFacets = true,
    ): this {
        this.query.facetBy(facetName, OrganizationAccount.__teaqlFields.BILLING_PLATFORM_PROPERTY.member, request, includeAllFacets,
            { kind: "facet", method: "facetByBillingPlatformAs", relation: OrganizationAccount.__teaqlFields.BILLING_PLATFORM_PROPERTY.member, alias: facetName });
        return this;
    }


    private async executeForListInternal(context: UserContext): Promise<SmartList<OrganizationAccount>> {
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
            row instanceof OrganizationAccount
                ? row
                : OrganizationAccount.fromRecord(row as Record<string, unknown>, new EntityRoot()));
        const result = new SmartList<OrganizationAccount>(data);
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
    ): Promise<SmartList<OrganizationAccount>> {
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
        const data = new SmartList<OrganizationAccount>(aggregateOnly ? [] : rows.map((row: unknown) =>
            row instanceof OrganizationAccount
                ? row
                : OrganizationAccount.fromRecord(row as Record<string, unknown>, new EntityRoot())));
        if (aggregateOnly && rows[0]) Object.assign(data.aggregations, rows[0]);
        data.totalCount = totalCount;
        if (this._pageCountAlias !== undefined) data.aggregations[this._pageCountAlias] = totalCount;
        if (this.query.facets.length > 0) {
            data.facets = await executeRelationFacets(
                service, (query: any) => context.prepareQuery(query), preparedQuery, preparedQuery.facets);
        }
        return data;
    }

    private executeForStreamInternal(context: UserContext, chunkSize: number): AsyncIterable<OrganizationAccount> {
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
                    yield entity instanceof OrganizationAccount
                        ? entity
                        : OrganizationAccount.fromRecord(entity as Record<string, unknown>, new EntityRoot());
                }
            }
        })();
    }

    private ensureIntent(): void {
        // Runtime owns validation, Unicode whitespace rules and typed diagnostics.
        new QueryIntent(this._comment, this._purpose);
    }

}

export class ExecutableOrganizationAccountRequest {
    constructor(
        private readonly execute: (context: UserContext) => Promise<SmartList<OrganizationAccount>>,
        private readonly executeRows: (context: UserContext) => Promise<SmartList<Record<string, unknown>>>,
        private readonly stream: (context: UserContext, chunkSize: number) => AsyncIterable<OrganizationAccount>,
        private readonly limitOne: () => void,
        private readonly addComment: (comment: string) => void,
        private readonly ensureIntent: () => void,
    ) {}

    comment(c: string): this {
        this.addComment(c);
        return this;
    }

    async newEntity(context: UserContext): Promise<OrganizationAccount> {
        this.ensureIntent();
        if (!(context instanceof UserContext)) throw new TypeError("UserContext is required for creation");
        return OrganizationAccount.teaqlCreate(context);
    }

    executeForList(context: UserContext): Promise<SmartList<OrganizationAccount>> {
        this.ensureIntent();
        return this.execute(context);
    }

    executeForRows(context: UserContext): Promise<SmartList<Record<string, unknown>>> {
        this.ensureIntent();
        return this.executeRows(context);
    }

    executeForStream(context: UserContext, chunkSize = 1000): AsyncIterable<OrganizationAccount> {
        this.ensureIntent();
        return this.stream(context, chunkSize);
    }

    async executeForOne(context: UserContext): Promise<OrganizationAccount | undefined> {
        this.limitOne();
        return (await this.executeForList(context))[0];
    }
}