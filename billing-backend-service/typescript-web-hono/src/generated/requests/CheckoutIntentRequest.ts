import { EntityRoot, SelectQuery, SmartList, TeaQLDataService, UserContext, executeRelationFacets } from '../../teaql-ts';
import { CheckoutIntent } from '../models/CheckoutIntent';
import { mergeGeneratedScalarSearch, DynamicSearchWarning, QueryIntent } from 'teaql-ts';
import type { Decimal, Long, LocalTime } from 'teaql-ts';
import { GENERATED_SEARCH_MODELS } from '../../generated-search-models';



export class CheckoutIntentRequest {
    private query: SelectQuery;
    private filters: any[] = [];
    private _purpose: string | undefined;
    private _comment: string | undefined;
    private _pageCountAlias: string | undefined;
    private _pageCountMethod: "count" | "countAs" | undefined;
    private _dynamicSearchWarnings: DynamicSearchWarning[] = [];

    constructor(minimal = false) {
        this.query = new SelectQuery("CheckoutIntent");
        this.filters.push({ version: { "$gte": 1 } });
        if (minimal) {
            this.selectId();
            this.selectVersion();
        }
        else this.selectSelfFields();
    }

    get entityName(): "CheckoutIntent" {
        return "CheckoutIntent";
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

    purpose(p: string): ExecutableCheckoutIntentRequest {
        this.query.purpose(p);
        this._purpose = p;
        return new ExecutableCheckoutIntentRequest(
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
        this.query.select([CheckoutIntent.__teaqlFields.ID_PROPERTY.member, CheckoutIntent.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member, CheckoutIntent.__teaqlFields.REQUESTER_SUBJECT_PROPERTY.member, CheckoutIntent.__teaqlFields.CORRELATION_KEY_PROPERTY.member, CheckoutIntent.__teaqlFields.PLAN_TIER_PROPERTY.member, CheckoutIntent.__teaqlFields.CHECKOUT_STATE_PROPERTY.member, CheckoutIntent.__teaqlFields.PRICE_KEY_PROPERTY.member, CheckoutIntent.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.member, CheckoutIntent.__teaqlFields.CREATE_TIME_PROPERTY.member, CheckoutIntent.__teaqlFields.UPDATE_TIME_PROPERTY.member, CheckoutIntent.__teaqlFields.VERSION_PROPERTY.member]);
        return this;
    }

    selectId(): this {
        this.query.select([CheckoutIntent.__teaqlFields.ID_PROPERTY.member]);
        return this;
    }


    selectRequesterSubject(): this {
        this.query.select([CheckoutIntent.__teaqlFields.REQUESTER_SUBJECT_PROPERTY.member]);
        return this;
    }

    selectCorrelationKey(): this {
        this.query.select([CheckoutIntent.__teaqlFields.CORRELATION_KEY_PROPERTY.member]);
        return this;
    }



    selectPriceKey(): this {
        this.query.select([CheckoutIntent.__teaqlFields.PRICE_KEY_PROPERTY.member]);
        return this;
    }

    selectProviderTransactionKey(): this {
        this.query.select([CheckoutIntent.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.member]);
        return this;
    }

    selectCreateTime(): this {
        this.query.select([CheckoutIntent.__teaqlFields.CREATE_TIME_PROPERTY.member]);
        return this;
    }

    selectUpdateTime(): this {
        this.query.select([CheckoutIntent.__teaqlFields.UPDATE_TIME_PROPERTY.member]);
        return this;
    }

    selectVersion(): this {
        this.query.select([CheckoutIntent.__teaqlFields.VERSION_PROPERTY.member]);
        return this;
    }


    selectOrganizationAccountWith(request: { readonly entityName: "OrganizationAccount"; toQuery(): SelectQuery }): this {
        this.query.select([CheckoutIntent.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member]);
        this.query.relationQuery(
            CheckoutIntent.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member, request.toQuery(), CheckoutIntent.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member, "id", false,
            { kind: "relation-select", method: "selectOrganizationAccountWith", relation: CheckoutIntent.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member });
        return this;
    }
    selectPlanTierWith(request: { readonly entityName: "PlanTier"; toQuery(): SelectQuery }): this {
        this.query.select([CheckoutIntent.__teaqlFields.PLAN_TIER_PROPERTY.member]);
        this.query.relationQuery(
            CheckoutIntent.__teaqlFields.PLAN_TIER_PROPERTY.member, request.toQuery(), CheckoutIntent.__teaqlFields.PLAN_TIER_PROPERTY.member, "id", false,
            { kind: "relation-select", method: "selectPlanTierWith", relation: CheckoutIntent.__teaqlFields.PLAN_TIER_PROPERTY.member });
        return this;
    }
    selectCheckoutStateWith(request: { readonly entityName: "CheckoutState"; toQuery(): SelectQuery }): this {
        this.query.select([CheckoutIntent.__teaqlFields.CHECKOUT_STATE_PROPERTY.member]);
        this.query.relationQuery(
            CheckoutIntent.__teaqlFields.CHECKOUT_STATE_PROPERTY.member, request.toQuery(), CheckoutIntent.__teaqlFields.CHECKOUT_STATE_PROPERTY.member, "id", false,
            { kind: "relation-select", method: "selectCheckoutStateWith", relation: CheckoutIntent.__teaqlFields.CHECKOUT_STATE_PROPERTY.member });
        return this;
    }

    withOrganizationAccountMatching(request: { readonly entityName: "OrganizationAccount"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [CheckoutIntent.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member]: {
                "$inSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }

    withoutOrganizationAccountMatching(request: { readonly entityName: "OrganizationAccount"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [CheckoutIntent.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member]: {
                "$notInSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }
    withPlanTierMatching(request: { readonly entityName: "PlanTier"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [CheckoutIntent.__teaqlFields.PLAN_TIER_PROPERTY.member]: {
                "$inSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }

    withoutPlanTierMatching(request: { readonly entityName: "PlanTier"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [CheckoutIntent.__teaqlFields.PLAN_TIER_PROPERTY.member]: {
                "$notInSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }
    withCheckoutStateMatching(request: { readonly entityName: "CheckoutState"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [CheckoutIntent.__teaqlFields.CHECKOUT_STATE_PROPERTY.member]: {
                "$inSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }

    withoutCheckoutStateMatching(request: { readonly entityName: "CheckoutState"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [CheckoutIntent.__teaqlFields.CHECKOUT_STATE_PROPERTY.member]: {
                "$notInSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }

    selectWebhookReceiptListWith(request: { readonly entityName: "WebhookReceipt"; toQuery(): SelectQuery }): this {
        this.query.relationQuery(
            "webhookReceiptList", request.toQuery(), "id", "checkoutIntent", true,
            { kind: "relation-select", method: "selectWebhookReceiptListWith", relation: "webhookReceiptList" });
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
                    query: request.toQuery(), field: "checkoutIntent",
                },
            },
        });
        return this;
    }

    withoutWebhookReceiptListMatching(request: { readonly entityName: "WebhookReceipt"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$notInSubquery": {
                    query: request.toQuery(), field: "checkoutIntent",
                },
            },
        });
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



        withIdIs(val: string): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.ID_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withIdIsNot(val: string): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.ID_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withIdIn(...vals: string[]): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.ID_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withIdNotIn(...vals: string[]): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.ID_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withIdGreaterThan(val: string): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.ID_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withIdGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.ID_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withIdLessThan(val: string): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.ID_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withIdLessThanOrEqualTo(val: string): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.ID_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withIdBetween(lower: string, upper: string): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.ID_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withIdIsKnown(): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.ID_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withIdIsUnknown(): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.ID_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        filterByOrganizationAccount(val: any): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        filterByOrganizationAccountIn(...vals: any[]): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withOrganizationAccountIsKnown(): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withOrganizationAccountIsUnknown(): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withRequesterSubjectContaining(val: string): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.REQUESTER_SUBJECT_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withRequesterSubjectIs(val: string): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.REQUESTER_SUBJECT_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withRequesterSubjectIsNot(val: string): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.REQUESTER_SUBJECT_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withRequesterSubjectIn(...vals: string[]): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.REQUESTER_SUBJECT_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withRequesterSubjectNotIn(...vals: string[]): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.REQUESTER_SUBJECT_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withRequesterSubjectGreaterThan(val: string): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.REQUESTER_SUBJECT_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withRequesterSubjectGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.REQUESTER_SUBJECT_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withRequesterSubjectLessThan(val: string): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.REQUESTER_SUBJECT_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withRequesterSubjectLessThanOrEqualTo(val: string): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.REQUESTER_SUBJECT_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withRequesterSubjectBetween(lower: string, upper: string): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.REQUESTER_SUBJECT_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withRequesterSubjectIsKnown(): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.REQUESTER_SUBJECT_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withRequesterSubjectIsUnknown(): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.REQUESTER_SUBJECT_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withRequesterSubjectNotContaining(val: string): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.REQUESTER_SUBJECT_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withRequesterSubjectStartingWith(val: string): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.REQUESTER_SUBJECT_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withRequesterSubjectNotStartingWith(val: string): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.REQUESTER_SUBJECT_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withRequesterSubjectEndingWith(val: string): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.REQUESTER_SUBJECT_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withRequesterSubjectNotEndingWith(val: string): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.REQUESTER_SUBJECT_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withRequesterSubjectSoundingLike(val: string): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.REQUESTER_SUBJECT_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withCorrelationKeyContaining(val: string): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.CORRELATION_KEY_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withCorrelationKeyIs(val: string): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.CORRELATION_KEY_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withCorrelationKeyIsNot(val: string): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.CORRELATION_KEY_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withCorrelationKeyIn(...vals: string[]): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.CORRELATION_KEY_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withCorrelationKeyNotIn(...vals: string[]): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.CORRELATION_KEY_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withCorrelationKeyGreaterThan(val: string): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.CORRELATION_KEY_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withCorrelationKeyGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.CORRELATION_KEY_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withCorrelationKeyLessThan(val: string): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.CORRELATION_KEY_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withCorrelationKeyLessThanOrEqualTo(val: string): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.CORRELATION_KEY_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withCorrelationKeyBetween(lower: string, upper: string): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.CORRELATION_KEY_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withCorrelationKeyIsKnown(): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.CORRELATION_KEY_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withCorrelationKeyIsUnknown(): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.CORRELATION_KEY_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withCorrelationKeyNotContaining(val: string): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.CORRELATION_KEY_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withCorrelationKeyStartingWith(val: string): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.CORRELATION_KEY_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withCorrelationKeyNotStartingWith(val: string): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.CORRELATION_KEY_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withCorrelationKeyEndingWith(val: string): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.CORRELATION_KEY_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withCorrelationKeyNotEndingWith(val: string): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.CORRELATION_KEY_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withCorrelationKeySoundingLike(val: string): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.CORRELATION_KEY_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        filterByPlanTier(val: any): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.PLAN_TIER_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        filterByPlanTierIn(...vals: any[]): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.PLAN_TIER_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withPlanTierIsKnown(): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.PLAN_TIER_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withPlanTierIsUnknown(): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.PLAN_TIER_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withPlanTierIsFree(): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.PLAN_TIER_PROPERTY.member]: { "$eq": "1001" } });
            return this;
        }
        withPlanTierIsPlus(): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.PLAN_TIER_PROPERTY.member]: { "$eq": "1002" } });
            return this;
        }
        withPlanTierIsPro(): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.PLAN_TIER_PROPERTY.member]: { "$eq": "1003" } });
            return this;
        }
        withPlanTierIsMax(): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.PLAN_TIER_PROPERTY.member]: { "$eq": "1004" } });
            return this;
        }

        filterByCheckoutState(val: any): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.CHECKOUT_STATE_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        filterByCheckoutStateIn(...vals: any[]): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.CHECKOUT_STATE_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withCheckoutStateIsKnown(): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.CHECKOUT_STATE_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withCheckoutStateIsUnknown(): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.CHECKOUT_STATE_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withCheckoutStateIsPending(): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.CHECKOUT_STATE_PROPERTY.member]: { "$eq": "1001" } });
            return this;
        }
        withCheckoutStateIsReady(): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.CHECKOUT_STATE_PROPERTY.member]: { "$eq": "1002" } });
            return this;
        }
        withCheckoutStateIsCompleted(): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.CHECKOUT_STATE_PROPERTY.member]: { "$eq": "1003" } });
            return this;
        }
        withCheckoutStateIsClosed(): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.CHECKOUT_STATE_PROPERTY.member]: { "$eq": "1004" } });
            return this;
        }

        withPriceKeyContaining(val: string): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.PRICE_KEY_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withPriceKeyIs(val: string): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.PRICE_KEY_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withPriceKeyIsNot(val: string): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.PRICE_KEY_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withPriceKeyIn(...vals: string[]): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.PRICE_KEY_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withPriceKeyNotIn(...vals: string[]): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.PRICE_KEY_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withPriceKeyGreaterThan(val: string): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.PRICE_KEY_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withPriceKeyGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.PRICE_KEY_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withPriceKeyLessThan(val: string): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.PRICE_KEY_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withPriceKeyLessThanOrEqualTo(val: string): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.PRICE_KEY_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withPriceKeyBetween(lower: string, upper: string): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.PRICE_KEY_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withPriceKeyIsKnown(): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.PRICE_KEY_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withPriceKeyIsUnknown(): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.PRICE_KEY_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withPriceKeyNotContaining(val: string): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.PRICE_KEY_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withPriceKeyStartingWith(val: string): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.PRICE_KEY_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withPriceKeyNotStartingWith(val: string): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.PRICE_KEY_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withPriceKeyEndingWith(val: string): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.PRICE_KEY_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withPriceKeyNotEndingWith(val: string): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.PRICE_KEY_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withPriceKeySoundingLike(val: string): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.PRICE_KEY_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withProviderTransactionKeyContaining(val: string): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withProviderTransactionKeyIs(val: string): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withProviderTransactionKeyIsNot(val: string): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withProviderTransactionKeyIn(...vals: string[]): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withProviderTransactionKeyNotIn(...vals: string[]): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withProviderTransactionKeyGreaterThan(val: string): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withProviderTransactionKeyGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withProviderTransactionKeyLessThan(val: string): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withProviderTransactionKeyLessThanOrEqualTo(val: string): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withProviderTransactionKeyBetween(lower: string, upper: string): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withProviderTransactionKeyIsKnown(): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withProviderTransactionKeyIsUnknown(): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withProviderTransactionKeyNotContaining(val: string): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withProviderTransactionKeyStartingWith(val: string): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withProviderTransactionKeyNotStartingWith(val: string): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withProviderTransactionKeyEndingWith(val: string): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withProviderTransactionKeyNotEndingWith(val: string): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withProviderTransactionKeySoundingLike(val: string): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withCreateTimeIs(val: unknown): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withCreateTimeIsNot(val: unknown): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withCreateTimeIn(...vals: unknown[]): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withCreateTimeNotIn(...vals: unknown[]): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withCreateTimeGreaterThan(val: unknown): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withCreateTimeGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withCreateTimeLessThan(val: unknown): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withCreateTimeLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withCreateTimeBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withCreateTimeIsKnown(): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withCreateTimeIsUnknown(): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withUpdateTimeIs(val: unknown): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withUpdateTimeIsNot(val: unknown): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withUpdateTimeIn(...vals: unknown[]): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withUpdateTimeNotIn(...vals: unknown[]): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withUpdateTimeGreaterThan(val: unknown): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withUpdateTimeGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withUpdateTimeLessThan(val: unknown): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withUpdateTimeLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withUpdateTimeBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withUpdateTimeIsKnown(): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withUpdateTimeIsUnknown(): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withVersionIs(val: unknown): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.VERSION_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withVersionIsNot(val: unknown): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.VERSION_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withVersionIn(...vals: unknown[]): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.VERSION_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withVersionNotIn(...vals: unknown[]): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.VERSION_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withVersionGreaterThan(val: unknown): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.VERSION_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withVersionGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.VERSION_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withVersionLessThan(val: unknown): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.VERSION_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withVersionLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.VERSION_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withVersionBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.VERSION_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withVersionIsKnown(): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.VERSION_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withVersionIsUnknown(): this {
            this.filters.push({ [CheckoutIntent.__teaqlFields.VERSION_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

    orderByIdAscending(): this {
        this.query.orderBy(CheckoutIntent.__teaqlFields.ID_PROPERTY.member, "asc");
        return this;
    }

    orderByIdDescending(): this {
        this.query.orderBy(CheckoutIntent.__teaqlFields.ID_PROPERTY.member, "desc");
        return this;
    }


    orderByRequesterSubjectAscending(): this {
        this.query.orderBy(CheckoutIntent.__teaqlFields.REQUESTER_SUBJECT_PROPERTY.member, "asc");
        return this;
    }

    orderByRequesterSubjectDescending(): this {
        this.query.orderBy(CheckoutIntent.__teaqlFields.REQUESTER_SUBJECT_PROPERTY.member, "desc");
        return this;
    }

    orderByCorrelationKeyAscending(): this {
        this.query.orderBy(CheckoutIntent.__teaqlFields.CORRELATION_KEY_PROPERTY.member, "asc");
        return this;
    }

    orderByCorrelationKeyDescending(): this {
        this.query.orderBy(CheckoutIntent.__teaqlFields.CORRELATION_KEY_PROPERTY.member, "desc");
        return this;
    }



    orderByPriceKeyAscending(): this {
        this.query.orderBy(CheckoutIntent.__teaqlFields.PRICE_KEY_PROPERTY.member, "asc");
        return this;
    }

    orderByPriceKeyDescending(): this {
        this.query.orderBy(CheckoutIntent.__teaqlFields.PRICE_KEY_PROPERTY.member, "desc");
        return this;
    }

    orderByProviderTransactionKeyAscending(): this {
        this.query.orderBy(CheckoutIntent.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.member, "asc");
        return this;
    }

    orderByProviderTransactionKeyDescending(): this {
        this.query.orderBy(CheckoutIntent.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.member, "desc");
        return this;
    }

    orderByCreateTimeAscending(): this {
        this.query.orderBy(CheckoutIntent.__teaqlFields.CREATE_TIME_PROPERTY.member, "asc");
        return this;
    }

    orderByCreateTimeDescending(): this {
        this.query.orderBy(CheckoutIntent.__teaqlFields.CREATE_TIME_PROPERTY.member, "desc");
        return this;
    }

    orderByUpdateTimeAscending(): this {
        this.query.orderBy(CheckoutIntent.__teaqlFields.UPDATE_TIME_PROPERTY.member, "asc");
        return this;
    }

    orderByUpdateTimeDescending(): this {
        this.query.orderBy(CheckoutIntent.__teaqlFields.UPDATE_TIME_PROPERTY.member, "desc");
        return this;
    }

    orderByVersionAscending(): this {
        this.query.orderBy(CheckoutIntent.__teaqlFields.VERSION_PROPERTY.member, "asc");
        return this;
    }

    orderByVersionDescending(): this {
        this.query.orderBy(CheckoutIntent.__teaqlFields.VERSION_PROPERTY.member, "desc");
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
        this.query.groupBy(CheckoutIntent.__teaqlFields.ID_PROPERTY.member);
        return this;
    }

    groupByIdAs(retName: string): this {
        this.query.groupBy(CheckoutIntent.__teaqlFields.ID_PROPERTY.member, retName);
        return this;
    }
    groupByOrganizationAccount(): this {
        this.query.groupBy(CheckoutIntent.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member);
        return this;
    }

    groupByOrganizationAccountAs(retName: string): this {
        this.query.groupBy(CheckoutIntent.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member, retName);
        return this;
    }
    groupByRequesterSubject(): this {
        this.query.groupBy(CheckoutIntent.__teaqlFields.REQUESTER_SUBJECT_PROPERTY.member);
        return this;
    }

    groupByRequesterSubjectAs(retName: string): this {
        this.query.groupBy(CheckoutIntent.__teaqlFields.REQUESTER_SUBJECT_PROPERTY.member, retName);
        return this;
    }
    groupByCorrelationKey(): this {
        this.query.groupBy(CheckoutIntent.__teaqlFields.CORRELATION_KEY_PROPERTY.member);
        return this;
    }

    groupByCorrelationKeyAs(retName: string): this {
        this.query.groupBy(CheckoutIntent.__teaqlFields.CORRELATION_KEY_PROPERTY.member, retName);
        return this;
    }
    groupByPlanTier(): this {
        this.query.groupBy(CheckoutIntent.__teaqlFields.PLAN_TIER_PROPERTY.member);
        return this;
    }

    groupByPlanTierAs(retName: string): this {
        this.query.groupBy(CheckoutIntent.__teaqlFields.PLAN_TIER_PROPERTY.member, retName);
        return this;
    }
    groupByCheckoutState(): this {
        this.query.groupBy(CheckoutIntent.__teaqlFields.CHECKOUT_STATE_PROPERTY.member);
        return this;
    }

    groupByCheckoutStateAs(retName: string): this {
        this.query.groupBy(CheckoutIntent.__teaqlFields.CHECKOUT_STATE_PROPERTY.member, retName);
        return this;
    }
    groupByPriceKey(): this {
        this.query.groupBy(CheckoutIntent.__teaqlFields.PRICE_KEY_PROPERTY.member);
        return this;
    }

    groupByPriceKeyAs(retName: string): this {
        this.query.groupBy(CheckoutIntent.__teaqlFields.PRICE_KEY_PROPERTY.member, retName);
        return this;
    }
    groupByProviderTransactionKey(): this {
        this.query.groupBy(CheckoutIntent.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.member);
        return this;
    }

    groupByProviderTransactionKeyAs(retName: string): this {
        this.query.groupBy(CheckoutIntent.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.member, retName);
        return this;
    }
    groupByCreateTime(): this {
        this.query.groupBy(CheckoutIntent.__teaqlFields.CREATE_TIME_PROPERTY.member);
        return this;
    }

    groupByCreateTimeAs(retName: string): this {
        this.query.groupBy(CheckoutIntent.__teaqlFields.CREATE_TIME_PROPERTY.member, retName);
        return this;
    }
    groupByUpdateTime(): this {
        this.query.groupBy(CheckoutIntent.__teaqlFields.UPDATE_TIME_PROPERTY.member);
        return this;
    }

    groupByUpdateTimeAs(retName: string): this {
        this.query.groupBy(CheckoutIntent.__teaqlFields.UPDATE_TIME_PROPERTY.member, retName);
        return this;
    }
    groupByVersion(): this {
        this.query.groupBy(CheckoutIntent.__teaqlFields.VERSION_PROPERTY.member);
        return this;
    }

    groupByVersionAs(retName: string): this {
        this.query.groupBy(CheckoutIntent.__teaqlFields.VERSION_PROPERTY.member, retName);
        return this;
    }

    // --- Facets ---
    facetByOrganizationAccountAs(
        facetName: string,
        request: { readonly entityName: "OrganizationAccount"; toQuery(): SelectQuery },
        includeAllFacets = true,
    ): this {
        this.query.facetBy(facetName, CheckoutIntent.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member, request, includeAllFacets,
            { kind: "facet", method: "facetByOrganizationAccountAs", relation: CheckoutIntent.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member, alias: facetName });
        return this;
    }

    facetByPlanTierAs(
        facetName: string,
        request: { readonly entityName: "PlanTier"; toQuery(): SelectQuery },
        includeAllFacets = true,
    ): this {
        this.query.facetBy(facetName, CheckoutIntent.__teaqlFields.PLAN_TIER_PROPERTY.member, request, includeAllFacets,
            { kind: "facet", method: "facetByPlanTierAs", relation: CheckoutIntent.__teaqlFields.PLAN_TIER_PROPERTY.member, alias: facetName });
        return this;
    }

    facetByCheckoutStateAs(
        facetName: string,
        request: { readonly entityName: "CheckoutState"; toQuery(): SelectQuery },
        includeAllFacets = true,
    ): this {
        this.query.facetBy(facetName, CheckoutIntent.__teaqlFields.CHECKOUT_STATE_PROPERTY.member, request, includeAllFacets,
            { kind: "facet", method: "facetByCheckoutStateAs", relation: CheckoutIntent.__teaqlFields.CHECKOUT_STATE_PROPERTY.member, alias: facetName });
        return this;
    }


    private async executeForListInternal(context: UserContext): Promise<SmartList<CheckoutIntent>> {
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
            row instanceof CheckoutIntent
                ? row
                : CheckoutIntent.fromRecord(row as Record<string, unknown>, new EntityRoot()));
        const result = new SmartList<CheckoutIntent>(data);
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
    ): Promise<SmartList<CheckoutIntent>> {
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
        const data = new SmartList<CheckoutIntent>(aggregateOnly ? [] : rows.map((row: unknown) =>
            row instanceof CheckoutIntent
                ? row
                : CheckoutIntent.fromRecord(row as Record<string, unknown>, new EntityRoot())));
        if (aggregateOnly && rows[0]) Object.assign(data.aggregations, rows[0]);
        data.totalCount = totalCount;
        if (this._pageCountAlias !== undefined) data.aggregations[this._pageCountAlias] = totalCount;
        if (this.query.facets.length > 0) {
            data.facets = await executeRelationFacets(
                service, (query: any) => context.prepareQuery(query), preparedQuery, preparedQuery.facets);
        }
        return data;
    }

    private executeForStreamInternal(context: UserContext, chunkSize: number): AsyncIterable<CheckoutIntent> {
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
                    yield entity instanceof CheckoutIntent
                        ? entity
                        : CheckoutIntent.fromRecord(entity as Record<string, unknown>, new EntityRoot());
                }
            }
        })();
    }

    private ensureIntent(): void {
        // Runtime owns validation, Unicode whitespace rules and typed diagnostics.
        new QueryIntent(this._comment, this._purpose);
    }

}

export class ExecutableCheckoutIntentRequest {
    constructor(
        private readonly execute: (context: UserContext) => Promise<SmartList<CheckoutIntent>>,
        private readonly executeRows: (context: UserContext) => Promise<SmartList<Record<string, unknown>>>,
        private readonly stream: (context: UserContext, chunkSize: number) => AsyncIterable<CheckoutIntent>,
        private readonly limitOne: () => void,
        private readonly addComment: (comment: string) => void,
        private readonly ensureIntent: () => void,
    ) {}

    comment(c: string): this {
        this.addComment(c);
        return this;
    }

    async newEntity(context: UserContext): Promise<CheckoutIntent> {
        this.ensureIntent();
        if (!(context instanceof UserContext)) throw new TypeError("UserContext is required for creation");
        return CheckoutIntent.teaqlCreate(context);
    }

    executeForList(context: UserContext): Promise<SmartList<CheckoutIntent>> {
        this.ensureIntent();
        return this.execute(context);
    }

    executeForRows(context: UserContext): Promise<SmartList<Record<string, unknown>>> {
        this.ensureIntent();
        return this.executeRows(context);
    }

    executeForStream(context: UserContext, chunkSize = 1000): AsyncIterable<CheckoutIntent> {
        this.ensureIntent();
        return this.stream(context, chunkSize);
    }

    async executeForOne(context: UserContext): Promise<CheckoutIntent | undefined> {
        this.limitOne();
        return (await this.executeForList(context))[0];
    }
}