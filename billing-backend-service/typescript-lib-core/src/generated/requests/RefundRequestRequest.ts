import { EntityRoot, SelectQuery, SmartList, TeaQLDataService, UserContext, executeRelationFacets } from '../../teaql-ts';
import { RefundRequest } from '../models/RefundRequest';
import { mergeGeneratedScalarSearch, DynamicSearchWarning, QueryIntent } from 'teaql-ts';
import type { Decimal, Long, LocalTime } from 'teaql-ts';
import { GENERATED_SEARCH_MODELS } from '../../generated-search-models';



export class RefundRequestRequest {
    private query: SelectQuery;
    private filters: any[] = [];
    private _purpose: string | undefined;
    private _comment: string | undefined;
    private _pageCountAlias: string | undefined;
    private _pageCountMethod: "count" | "countAs" | undefined;
    private _dynamicSearchWarnings: DynamicSearchWarning[] = [];

    constructor(minimal = false) {
        this.query = new SelectQuery("RefundRequest");
        this.filters.push({ version: { "$gte": 1 } });
        if (minimal) {
            this.selectId();
            this.selectVersion();
        }
        else this.selectSelfFields();
    }

    get entityName(): "RefundRequest" {
        return "RefundRequest";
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

    purpose(p: string): ExecutableRefundRequestRequest {
        this.query.purpose(p);
        this._purpose = p;
        return new ExecutableRefundRequestRequest(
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
        this.query.select([RefundRequest.__teaqlFields.ID_PROPERTY.member, RefundRequest.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member, RefundRequest.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.member, RefundRequest.__teaqlFields.TRANSACTION_KEY_PROPERTY.member, RefundRequest.__teaqlFields.REQUEST_KEY_PROPERTY.member, RefundRequest.__teaqlFields.RECEIVED_AT_PROPERTY.member, RefundRequest.__teaqlFields.AMOUNT_MINOR_PROPERTY.member, RefundRequest.__teaqlFields.CURRENCY_CODE_PROPERTY.member, RefundRequest.__teaqlFields.REFUND_STATUS_PROPERTY.member, RefundRequest.__teaqlFields.PROVIDER_ADJUSTMENT_KEY_PROPERTY.member, RefundRequest.__teaqlFields.LAST_TRANSITION_AT_PROPERTY.member, RefundRequest.__teaqlFields.CREATE_TIME_PROPERTY.member, RefundRequest.__teaqlFields.UPDATE_TIME_PROPERTY.member, RefundRequest.__teaqlFields.VERSION_PROPERTY.member]);
        return this;
    }

    selectId(): this {
        this.query.select([RefundRequest.__teaqlFields.ID_PROPERTY.member]);
        return this;
    }



    selectTransactionKey(): this {
        this.query.select([RefundRequest.__teaqlFields.TRANSACTION_KEY_PROPERTY.member]);
        return this;
    }

    selectRequestKey(): this {
        this.query.select([RefundRequest.__teaqlFields.REQUEST_KEY_PROPERTY.member]);
        return this;
    }

    selectReceivedAt(): this {
        this.query.select([RefundRequest.__teaqlFields.RECEIVED_AT_PROPERTY.member]);
        return this;
    }

    selectAmountMinor(): this {
        this.query.select([RefundRequest.__teaqlFields.AMOUNT_MINOR_PROPERTY.member]);
        return this;
    }

    selectCurrencyCode(): this {
        this.query.select([RefundRequest.__teaqlFields.CURRENCY_CODE_PROPERTY.member]);
        return this;
    }

    selectRefundStatus(): this {
        this.query.select([RefundRequest.__teaqlFields.REFUND_STATUS_PROPERTY.member]);
        return this;
    }

    selectProviderAdjustmentKey(): this {
        this.query.select([RefundRequest.__teaqlFields.PROVIDER_ADJUSTMENT_KEY_PROPERTY.member]);
        return this;
    }

    selectLastTransitionAt(): this {
        this.query.select([RefundRequest.__teaqlFields.LAST_TRANSITION_AT_PROPERTY.member]);
        return this;
    }

    selectCreateTime(): this {
        this.query.select([RefundRequest.__teaqlFields.CREATE_TIME_PROPERTY.member]);
        return this;
    }

    selectUpdateTime(): this {
        this.query.select([RefundRequest.__teaqlFields.UPDATE_TIME_PROPERTY.member]);
        return this;
    }

    selectVersion(): this {
        this.query.select([RefundRequest.__teaqlFields.VERSION_PROPERTY.member]);
        return this;
    }


    selectOrganizationAccountWith(request: { readonly entityName: "OrganizationAccount"; toQuery(): SelectQuery }): this {
        this.query.select([RefundRequest.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member]);
        this.query.relationQuery(
            RefundRequest.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member, request.toQuery(), RefundRequest.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member, "id", false,
            { kind: "relation-select", method: "selectOrganizationAccountWith", relation: RefundRequest.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member });
        return this;
    }
    selectSubscriptionRecordWith(request: { readonly entityName: "SubscriptionRecord"; toQuery(): SelectQuery }): this {
        this.query.select([RefundRequest.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.member]);
        this.query.relationQuery(
            RefundRequest.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.member, request.toQuery(), RefundRequest.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.member, "id", false,
            { kind: "relation-select", method: "selectSubscriptionRecordWith", relation: RefundRequest.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.member });
        return this;
    }

    withOrganizationAccountMatching(request: { readonly entityName: "OrganizationAccount"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [RefundRequest.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member]: {
                "$inSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }

    withoutOrganizationAccountMatching(request: { readonly entityName: "OrganizationAccount"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [RefundRequest.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member]: {
                "$notInSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }
    withSubscriptionRecordMatching(request: { readonly entityName: "SubscriptionRecord"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [RefundRequest.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.member]: {
                "$inSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }

    withoutSubscriptionRecordMatching(request: { readonly entityName: "SubscriptionRecord"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [RefundRequest.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.member]: {
                "$notInSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }




        withIdIs(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.ID_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withIdIsNot(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.ID_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withIdIn(...vals: string[]): this {
            this.filters.push({ [RefundRequest.__teaqlFields.ID_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withIdNotIn(...vals: string[]): this {
            this.filters.push({ [RefundRequest.__teaqlFields.ID_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withIdGreaterThan(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.ID_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withIdGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.ID_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withIdLessThan(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.ID_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withIdLessThanOrEqualTo(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.ID_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withIdBetween(lower: string, upper: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.ID_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withIdIsKnown(): this {
            this.filters.push({ [RefundRequest.__teaqlFields.ID_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withIdIsUnknown(): this {
            this.filters.push({ [RefundRequest.__teaqlFields.ID_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        filterByOrganizationAccount(val: any): this {
            this.filters.push({ [RefundRequest.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        filterByOrganizationAccountIn(...vals: any[]): this {
            this.filters.push({ [RefundRequest.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withOrganizationAccountIsKnown(): this {
            this.filters.push({ [RefundRequest.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withOrganizationAccountIsUnknown(): this {
            this.filters.push({ [RefundRequest.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        filterBySubscriptionRecord(val: any): this {
            this.filters.push({ [RefundRequest.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        filterBySubscriptionRecordIn(...vals: any[]): this {
            this.filters.push({ [RefundRequest.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withSubscriptionRecordIsKnown(): this {
            this.filters.push({ [RefundRequest.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withSubscriptionRecordIsUnknown(): this {
            this.filters.push({ [RefundRequest.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withTransactionKeyContaining(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.TRANSACTION_KEY_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withTransactionKeyIs(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.TRANSACTION_KEY_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withTransactionKeyIsNot(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.TRANSACTION_KEY_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withTransactionKeyIn(...vals: string[]): this {
            this.filters.push({ [RefundRequest.__teaqlFields.TRANSACTION_KEY_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withTransactionKeyNotIn(...vals: string[]): this {
            this.filters.push({ [RefundRequest.__teaqlFields.TRANSACTION_KEY_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withTransactionKeyGreaterThan(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.TRANSACTION_KEY_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withTransactionKeyGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.TRANSACTION_KEY_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withTransactionKeyLessThan(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.TRANSACTION_KEY_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withTransactionKeyLessThanOrEqualTo(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.TRANSACTION_KEY_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withTransactionKeyBetween(lower: string, upper: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.TRANSACTION_KEY_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withTransactionKeyIsKnown(): this {
            this.filters.push({ [RefundRequest.__teaqlFields.TRANSACTION_KEY_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withTransactionKeyIsUnknown(): this {
            this.filters.push({ [RefundRequest.__teaqlFields.TRANSACTION_KEY_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withTransactionKeyNotContaining(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.TRANSACTION_KEY_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withTransactionKeyStartingWith(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.TRANSACTION_KEY_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withTransactionKeyNotStartingWith(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.TRANSACTION_KEY_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withTransactionKeyEndingWith(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.TRANSACTION_KEY_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withTransactionKeyNotEndingWith(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.TRANSACTION_KEY_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withTransactionKeySoundingLike(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.TRANSACTION_KEY_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withRequestKeyContaining(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.REQUEST_KEY_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withRequestKeyIs(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.REQUEST_KEY_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withRequestKeyIsNot(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.REQUEST_KEY_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withRequestKeyIn(...vals: string[]): this {
            this.filters.push({ [RefundRequest.__teaqlFields.REQUEST_KEY_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withRequestKeyNotIn(...vals: string[]): this {
            this.filters.push({ [RefundRequest.__teaqlFields.REQUEST_KEY_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withRequestKeyGreaterThan(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.REQUEST_KEY_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withRequestKeyGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.REQUEST_KEY_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withRequestKeyLessThan(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.REQUEST_KEY_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withRequestKeyLessThanOrEqualTo(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.REQUEST_KEY_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withRequestKeyBetween(lower: string, upper: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.REQUEST_KEY_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withRequestKeyIsKnown(): this {
            this.filters.push({ [RefundRequest.__teaqlFields.REQUEST_KEY_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withRequestKeyIsUnknown(): this {
            this.filters.push({ [RefundRequest.__teaqlFields.REQUEST_KEY_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withRequestKeyNotContaining(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.REQUEST_KEY_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withRequestKeyStartingWith(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.REQUEST_KEY_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withRequestKeyNotStartingWith(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.REQUEST_KEY_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withRequestKeyEndingWith(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.REQUEST_KEY_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withRequestKeyNotEndingWith(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.REQUEST_KEY_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withRequestKeySoundingLike(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.REQUEST_KEY_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withReceivedAtContaining(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.RECEIVED_AT_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withReceivedAtIs(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.RECEIVED_AT_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withReceivedAtIsNot(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.RECEIVED_AT_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withReceivedAtIn(...vals: string[]): this {
            this.filters.push({ [RefundRequest.__teaqlFields.RECEIVED_AT_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withReceivedAtNotIn(...vals: string[]): this {
            this.filters.push({ [RefundRequest.__teaqlFields.RECEIVED_AT_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withReceivedAtGreaterThan(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.RECEIVED_AT_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withReceivedAtGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.RECEIVED_AT_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withReceivedAtLessThan(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.RECEIVED_AT_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withReceivedAtLessThanOrEqualTo(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.RECEIVED_AT_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withReceivedAtBetween(lower: string, upper: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.RECEIVED_AT_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withReceivedAtIsKnown(): this {
            this.filters.push({ [RefundRequest.__teaqlFields.RECEIVED_AT_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withReceivedAtIsUnknown(): this {
            this.filters.push({ [RefundRequest.__teaqlFields.RECEIVED_AT_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withReceivedAtNotContaining(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.RECEIVED_AT_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withReceivedAtStartingWith(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.RECEIVED_AT_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withReceivedAtNotStartingWith(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.RECEIVED_AT_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withReceivedAtEndingWith(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.RECEIVED_AT_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withReceivedAtNotEndingWith(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.RECEIVED_AT_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withReceivedAtSoundingLike(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.RECEIVED_AT_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withAmountMinorIs(val: number): this {
            this.filters.push({ [RefundRequest.__teaqlFields.AMOUNT_MINOR_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withAmountMinorIsNot(val: number): this {
            this.filters.push({ [RefundRequest.__teaqlFields.AMOUNT_MINOR_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withAmountMinorIn(...vals: number[]): this {
            this.filters.push({ [RefundRequest.__teaqlFields.AMOUNT_MINOR_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withAmountMinorNotIn(...vals: number[]): this {
            this.filters.push({ [RefundRequest.__teaqlFields.AMOUNT_MINOR_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withAmountMinorGreaterThan(val: number): this {
            this.filters.push({ [RefundRequest.__teaqlFields.AMOUNT_MINOR_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withAmountMinorGreaterThanOrEqualTo(val: number): this {
            this.filters.push({ [RefundRequest.__teaqlFields.AMOUNT_MINOR_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withAmountMinorLessThan(val: number): this {
            this.filters.push({ [RefundRequest.__teaqlFields.AMOUNT_MINOR_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withAmountMinorLessThanOrEqualTo(val: number): this {
            this.filters.push({ [RefundRequest.__teaqlFields.AMOUNT_MINOR_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withAmountMinorBetween(lower: number, upper: number): this {
            this.filters.push({ [RefundRequest.__teaqlFields.AMOUNT_MINOR_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withAmountMinorIsKnown(): this {
            this.filters.push({ [RefundRequest.__teaqlFields.AMOUNT_MINOR_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withAmountMinorIsUnknown(): this {
            this.filters.push({ [RefundRequest.__teaqlFields.AMOUNT_MINOR_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withCurrencyCodeContaining(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.CURRENCY_CODE_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withCurrencyCodeIs(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.CURRENCY_CODE_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withCurrencyCodeIsNot(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.CURRENCY_CODE_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withCurrencyCodeIn(...vals: string[]): this {
            this.filters.push({ [RefundRequest.__teaqlFields.CURRENCY_CODE_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withCurrencyCodeNotIn(...vals: string[]): this {
            this.filters.push({ [RefundRequest.__teaqlFields.CURRENCY_CODE_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withCurrencyCodeGreaterThan(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.CURRENCY_CODE_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withCurrencyCodeGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.CURRENCY_CODE_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withCurrencyCodeLessThan(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.CURRENCY_CODE_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withCurrencyCodeLessThanOrEqualTo(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.CURRENCY_CODE_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withCurrencyCodeBetween(lower: string, upper: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.CURRENCY_CODE_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withCurrencyCodeIsKnown(): this {
            this.filters.push({ [RefundRequest.__teaqlFields.CURRENCY_CODE_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withCurrencyCodeIsUnknown(): this {
            this.filters.push({ [RefundRequest.__teaqlFields.CURRENCY_CODE_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withCurrencyCodeNotContaining(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.CURRENCY_CODE_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withCurrencyCodeStartingWith(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.CURRENCY_CODE_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withCurrencyCodeNotStartingWith(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.CURRENCY_CODE_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withCurrencyCodeEndingWith(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.CURRENCY_CODE_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withCurrencyCodeNotEndingWith(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.CURRENCY_CODE_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withCurrencyCodeSoundingLike(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.CURRENCY_CODE_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withRefundStatusContaining(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.REFUND_STATUS_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withRefundStatusIs(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.REFUND_STATUS_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withRefundStatusIsNot(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.REFUND_STATUS_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withRefundStatusIn(...vals: string[]): this {
            this.filters.push({ [RefundRequest.__teaqlFields.REFUND_STATUS_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withRefundStatusNotIn(...vals: string[]): this {
            this.filters.push({ [RefundRequest.__teaqlFields.REFUND_STATUS_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withRefundStatusGreaterThan(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.REFUND_STATUS_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withRefundStatusGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.REFUND_STATUS_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withRefundStatusLessThan(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.REFUND_STATUS_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withRefundStatusLessThanOrEqualTo(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.REFUND_STATUS_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withRefundStatusBetween(lower: string, upper: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.REFUND_STATUS_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withRefundStatusIsKnown(): this {
            this.filters.push({ [RefundRequest.__teaqlFields.REFUND_STATUS_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withRefundStatusIsUnknown(): this {
            this.filters.push({ [RefundRequest.__teaqlFields.REFUND_STATUS_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withRefundStatusNotContaining(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.REFUND_STATUS_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withRefundStatusStartingWith(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.REFUND_STATUS_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withRefundStatusNotStartingWith(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.REFUND_STATUS_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withRefundStatusEndingWith(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.REFUND_STATUS_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withRefundStatusNotEndingWith(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.REFUND_STATUS_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withRefundStatusSoundingLike(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.REFUND_STATUS_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withProviderAdjustmentKeyContaining(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.PROVIDER_ADJUSTMENT_KEY_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withProviderAdjustmentKeyIs(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.PROVIDER_ADJUSTMENT_KEY_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withProviderAdjustmentKeyIsNot(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.PROVIDER_ADJUSTMENT_KEY_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withProviderAdjustmentKeyIn(...vals: string[]): this {
            this.filters.push({ [RefundRequest.__teaqlFields.PROVIDER_ADJUSTMENT_KEY_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withProviderAdjustmentKeyNotIn(...vals: string[]): this {
            this.filters.push({ [RefundRequest.__teaqlFields.PROVIDER_ADJUSTMENT_KEY_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withProviderAdjustmentKeyGreaterThan(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.PROVIDER_ADJUSTMENT_KEY_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withProviderAdjustmentKeyGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.PROVIDER_ADJUSTMENT_KEY_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withProviderAdjustmentKeyLessThan(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.PROVIDER_ADJUSTMENT_KEY_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withProviderAdjustmentKeyLessThanOrEqualTo(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.PROVIDER_ADJUSTMENT_KEY_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withProviderAdjustmentKeyBetween(lower: string, upper: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.PROVIDER_ADJUSTMENT_KEY_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withProviderAdjustmentKeyIsKnown(): this {
            this.filters.push({ [RefundRequest.__teaqlFields.PROVIDER_ADJUSTMENT_KEY_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withProviderAdjustmentKeyIsUnknown(): this {
            this.filters.push({ [RefundRequest.__teaqlFields.PROVIDER_ADJUSTMENT_KEY_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withProviderAdjustmentKeyNotContaining(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.PROVIDER_ADJUSTMENT_KEY_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withProviderAdjustmentKeyStartingWith(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.PROVIDER_ADJUSTMENT_KEY_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withProviderAdjustmentKeyNotStartingWith(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.PROVIDER_ADJUSTMENT_KEY_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withProviderAdjustmentKeyEndingWith(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.PROVIDER_ADJUSTMENT_KEY_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withProviderAdjustmentKeyNotEndingWith(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.PROVIDER_ADJUSTMENT_KEY_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withProviderAdjustmentKeySoundingLike(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.PROVIDER_ADJUSTMENT_KEY_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withLastTransitionAtContaining(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.LAST_TRANSITION_AT_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withLastTransitionAtIs(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.LAST_TRANSITION_AT_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withLastTransitionAtIsNot(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.LAST_TRANSITION_AT_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withLastTransitionAtIn(...vals: string[]): this {
            this.filters.push({ [RefundRequest.__teaqlFields.LAST_TRANSITION_AT_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withLastTransitionAtNotIn(...vals: string[]): this {
            this.filters.push({ [RefundRequest.__teaqlFields.LAST_TRANSITION_AT_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withLastTransitionAtGreaterThan(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.LAST_TRANSITION_AT_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withLastTransitionAtGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.LAST_TRANSITION_AT_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withLastTransitionAtLessThan(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.LAST_TRANSITION_AT_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withLastTransitionAtLessThanOrEqualTo(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.LAST_TRANSITION_AT_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withLastTransitionAtBetween(lower: string, upper: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.LAST_TRANSITION_AT_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withLastTransitionAtIsKnown(): this {
            this.filters.push({ [RefundRequest.__teaqlFields.LAST_TRANSITION_AT_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withLastTransitionAtIsUnknown(): this {
            this.filters.push({ [RefundRequest.__teaqlFields.LAST_TRANSITION_AT_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withLastTransitionAtNotContaining(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.LAST_TRANSITION_AT_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withLastTransitionAtStartingWith(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.LAST_TRANSITION_AT_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withLastTransitionAtNotStartingWith(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.LAST_TRANSITION_AT_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withLastTransitionAtEndingWith(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.LAST_TRANSITION_AT_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withLastTransitionAtNotEndingWith(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.LAST_TRANSITION_AT_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withLastTransitionAtSoundingLike(val: string): this {
            this.filters.push({ [RefundRequest.__teaqlFields.LAST_TRANSITION_AT_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withCreateTimeIs(val: unknown): this {
            this.filters.push({ [RefundRequest.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withCreateTimeIsNot(val: unknown): this {
            this.filters.push({ [RefundRequest.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withCreateTimeIn(...vals: unknown[]): this {
            this.filters.push({ [RefundRequest.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withCreateTimeNotIn(...vals: unknown[]): this {
            this.filters.push({ [RefundRequest.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withCreateTimeGreaterThan(val: unknown): this {
            this.filters.push({ [RefundRequest.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withCreateTimeGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [RefundRequest.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withCreateTimeLessThan(val: unknown): this {
            this.filters.push({ [RefundRequest.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withCreateTimeLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [RefundRequest.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withCreateTimeBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [RefundRequest.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withCreateTimeIsKnown(): this {
            this.filters.push({ [RefundRequest.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withCreateTimeIsUnknown(): this {
            this.filters.push({ [RefundRequest.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withUpdateTimeIs(val: unknown): this {
            this.filters.push({ [RefundRequest.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withUpdateTimeIsNot(val: unknown): this {
            this.filters.push({ [RefundRequest.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withUpdateTimeIn(...vals: unknown[]): this {
            this.filters.push({ [RefundRequest.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withUpdateTimeNotIn(...vals: unknown[]): this {
            this.filters.push({ [RefundRequest.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withUpdateTimeGreaterThan(val: unknown): this {
            this.filters.push({ [RefundRequest.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withUpdateTimeGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [RefundRequest.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withUpdateTimeLessThan(val: unknown): this {
            this.filters.push({ [RefundRequest.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withUpdateTimeLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [RefundRequest.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withUpdateTimeBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [RefundRequest.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withUpdateTimeIsKnown(): this {
            this.filters.push({ [RefundRequest.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withUpdateTimeIsUnknown(): this {
            this.filters.push({ [RefundRequest.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withVersionIs(val: unknown): this {
            this.filters.push({ [RefundRequest.__teaqlFields.VERSION_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withVersionIsNot(val: unknown): this {
            this.filters.push({ [RefundRequest.__teaqlFields.VERSION_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withVersionIn(...vals: unknown[]): this {
            this.filters.push({ [RefundRequest.__teaqlFields.VERSION_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withVersionNotIn(...vals: unknown[]): this {
            this.filters.push({ [RefundRequest.__teaqlFields.VERSION_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withVersionGreaterThan(val: unknown): this {
            this.filters.push({ [RefundRequest.__teaqlFields.VERSION_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withVersionGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [RefundRequest.__teaqlFields.VERSION_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withVersionLessThan(val: unknown): this {
            this.filters.push({ [RefundRequest.__teaqlFields.VERSION_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withVersionLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [RefundRequest.__teaqlFields.VERSION_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withVersionBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [RefundRequest.__teaqlFields.VERSION_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withVersionIsKnown(): this {
            this.filters.push({ [RefundRequest.__teaqlFields.VERSION_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withVersionIsUnknown(): this {
            this.filters.push({ [RefundRequest.__teaqlFields.VERSION_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

    orderByIdAscending(): this {
        this.query.orderBy(RefundRequest.__teaqlFields.ID_PROPERTY.member, "asc");
        return this;
    }

    orderByIdDescending(): this {
        this.query.orderBy(RefundRequest.__teaqlFields.ID_PROPERTY.member, "desc");
        return this;
    }



    orderByTransactionKeyAscending(): this {
        this.query.orderBy(RefundRequest.__teaqlFields.TRANSACTION_KEY_PROPERTY.member, "asc");
        return this;
    }

    orderByTransactionKeyDescending(): this {
        this.query.orderBy(RefundRequest.__teaqlFields.TRANSACTION_KEY_PROPERTY.member, "desc");
        return this;
    }

    orderByRequestKeyAscending(): this {
        this.query.orderBy(RefundRequest.__teaqlFields.REQUEST_KEY_PROPERTY.member, "asc");
        return this;
    }

    orderByRequestKeyDescending(): this {
        this.query.orderBy(RefundRequest.__teaqlFields.REQUEST_KEY_PROPERTY.member, "desc");
        return this;
    }

    orderByReceivedAtAscending(): this {
        this.query.orderBy(RefundRequest.__teaqlFields.RECEIVED_AT_PROPERTY.member, "asc");
        return this;
    }

    orderByReceivedAtDescending(): this {
        this.query.orderBy(RefundRequest.__teaqlFields.RECEIVED_AT_PROPERTY.member, "desc");
        return this;
    }

    orderByAmountMinorAscending(): this {
        this.query.orderBy(RefundRequest.__teaqlFields.AMOUNT_MINOR_PROPERTY.member, "asc");
        return this;
    }

    orderByAmountMinorDescending(): this {
        this.query.orderBy(RefundRequest.__teaqlFields.AMOUNT_MINOR_PROPERTY.member, "desc");
        return this;
    }

    orderByCurrencyCodeAscending(): this {
        this.query.orderBy(RefundRequest.__teaqlFields.CURRENCY_CODE_PROPERTY.member, "asc");
        return this;
    }

    orderByCurrencyCodeDescending(): this {
        this.query.orderBy(RefundRequest.__teaqlFields.CURRENCY_CODE_PROPERTY.member, "desc");
        return this;
    }

    orderByRefundStatusAscending(): this {
        this.query.orderBy(RefundRequest.__teaqlFields.REFUND_STATUS_PROPERTY.member, "asc");
        return this;
    }

    orderByRefundStatusDescending(): this {
        this.query.orderBy(RefundRequest.__teaqlFields.REFUND_STATUS_PROPERTY.member, "desc");
        return this;
    }

    orderByProviderAdjustmentKeyAscending(): this {
        this.query.orderBy(RefundRequest.__teaqlFields.PROVIDER_ADJUSTMENT_KEY_PROPERTY.member, "asc");
        return this;
    }

    orderByProviderAdjustmentKeyDescending(): this {
        this.query.orderBy(RefundRequest.__teaqlFields.PROVIDER_ADJUSTMENT_KEY_PROPERTY.member, "desc");
        return this;
    }

    orderByLastTransitionAtAscending(): this {
        this.query.orderBy(RefundRequest.__teaqlFields.LAST_TRANSITION_AT_PROPERTY.member, "asc");
        return this;
    }

    orderByLastTransitionAtDescending(): this {
        this.query.orderBy(RefundRequest.__teaqlFields.LAST_TRANSITION_AT_PROPERTY.member, "desc");
        return this;
    }

    orderByCreateTimeAscending(): this {
        this.query.orderBy(RefundRequest.__teaqlFields.CREATE_TIME_PROPERTY.member, "asc");
        return this;
    }

    orderByCreateTimeDescending(): this {
        this.query.orderBy(RefundRequest.__teaqlFields.CREATE_TIME_PROPERTY.member, "desc");
        return this;
    }

    orderByUpdateTimeAscending(): this {
        this.query.orderBy(RefundRequest.__teaqlFields.UPDATE_TIME_PROPERTY.member, "asc");
        return this;
    }

    orderByUpdateTimeDescending(): this {
        this.query.orderBy(RefundRequest.__teaqlFields.UPDATE_TIME_PROPERTY.member, "desc");
        return this;
    }

    orderByVersionAscending(): this {
        this.query.orderBy(RefundRequest.__teaqlFields.VERSION_PROPERTY.member, "asc");
        return this;
    }

    orderByVersionDescending(): this {
        this.query.orderBy(RefundRequest.__teaqlFields.VERSION_PROPERTY.member, "desc");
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

    minAmountMinor(): this {
        return this.minAmountMinorAs("minOfAmountMinor");
    }

    minAmountMinorAs(retName: string): this {
        this.query.aggregate("min", RefundRequest.__teaqlFields.AMOUNT_MINOR_PROPERTY.member, retName);
        return this;
    }
    maxAmountMinor(): this {
        return this.maxAmountMinorAs("maxOfAmountMinor");
    }

    maxAmountMinorAs(retName: string): this {
        this.query.aggregate("max", RefundRequest.__teaqlFields.AMOUNT_MINOR_PROPERTY.member, retName);
        return this;
    }
    sumAmountMinor(): this {
        return this.sumAmountMinorAs("sumOfAmountMinor");
    }

    sumAmountMinorAs(retName: string): this {
        this.query.aggregate("sum", RefundRequest.__teaqlFields.AMOUNT_MINOR_PROPERTY.member, retName);
        return this;
    }
    avgAmountMinor(): this {
        return this.avgAmountMinorAs("avgOfAmountMinor");
    }

    avgAmountMinorAs(retName: string): this {
        this.query.aggregate("avg", RefundRequest.__teaqlFields.AMOUNT_MINOR_PROPERTY.member, retName);
        return this;
    }
    standardDeviationAmountMinor(): this {
        return this.standardDeviationAmountMinorAs("standardDeviationOfAmountMinor");
    }

    standardDeviationAmountMinorAs(retName: string): this {
        this.query.aggregate("stddev", RefundRequest.__teaqlFields.AMOUNT_MINOR_PROPERTY.member, retName);
        return this;
    }
    squareRootOfPopulationStandardDeviationAmountMinor(): this {
        return this.squareRootOfPopulationStandardDeviationAmountMinorAs("squareRootOfPopulationStandardDeviationOfAmountMinor");
    }

    squareRootOfPopulationStandardDeviationAmountMinorAs(retName: string): this {
        this.query.aggregate("stddev_pop", RefundRequest.__teaqlFields.AMOUNT_MINOR_PROPERTY.member, retName);
        return this;
    }
    sampleVarianceAmountMinor(): this {
        return this.sampleVarianceAmountMinorAs("sampleVarianceOfAmountMinor");
    }

    sampleVarianceAmountMinorAs(retName: string): this {
        this.query.aggregate("var_samp", RefundRequest.__teaqlFields.AMOUNT_MINOR_PROPERTY.member, retName);
        return this;
    }
    samplePopulationVarianceAmountMinor(): this {
        return this.samplePopulationVarianceAmountMinorAs("samplePopulationVarianceOfAmountMinor");
    }

    samplePopulationVarianceAmountMinorAs(retName: string): this {
        this.query.aggregate("var_pop", RefundRequest.__teaqlFields.AMOUNT_MINOR_PROPERTY.member, retName);
        return this;
    }

    // --- Group By ---
    groupById(): this {
        this.query.groupBy(RefundRequest.__teaqlFields.ID_PROPERTY.member);
        return this;
    }

    groupByIdAs(retName: string): this {
        this.query.groupBy(RefundRequest.__teaqlFields.ID_PROPERTY.member, retName);
        return this;
    }
    groupByOrganizationAccount(): this {
        this.query.groupBy(RefundRequest.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member);
        return this;
    }

    groupByOrganizationAccountAs(retName: string): this {
        this.query.groupBy(RefundRequest.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member, retName);
        return this;
    }
    groupBySubscriptionRecord(): this {
        this.query.groupBy(RefundRequest.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.member);
        return this;
    }

    groupBySubscriptionRecordAs(retName: string): this {
        this.query.groupBy(RefundRequest.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.member, retName);
        return this;
    }
    groupByTransactionKey(): this {
        this.query.groupBy(RefundRequest.__teaqlFields.TRANSACTION_KEY_PROPERTY.member);
        return this;
    }

    groupByTransactionKeyAs(retName: string): this {
        this.query.groupBy(RefundRequest.__teaqlFields.TRANSACTION_KEY_PROPERTY.member, retName);
        return this;
    }
    groupByRequestKey(): this {
        this.query.groupBy(RefundRequest.__teaqlFields.REQUEST_KEY_PROPERTY.member);
        return this;
    }

    groupByRequestKeyAs(retName: string): this {
        this.query.groupBy(RefundRequest.__teaqlFields.REQUEST_KEY_PROPERTY.member, retName);
        return this;
    }
    groupByReceivedAt(): this {
        this.query.groupBy(RefundRequest.__teaqlFields.RECEIVED_AT_PROPERTY.member);
        return this;
    }

    groupByReceivedAtAs(retName: string): this {
        this.query.groupBy(RefundRequest.__teaqlFields.RECEIVED_AT_PROPERTY.member, retName);
        return this;
    }
    groupByAmountMinor(): this {
        this.query.groupBy(RefundRequest.__teaqlFields.AMOUNT_MINOR_PROPERTY.member);
        return this;
    }

    groupByAmountMinorAs(retName: string): this {
        this.query.groupBy(RefundRequest.__teaqlFields.AMOUNT_MINOR_PROPERTY.member, retName);
        return this;
    }
    groupByCurrencyCode(): this {
        this.query.groupBy(RefundRequest.__teaqlFields.CURRENCY_CODE_PROPERTY.member);
        return this;
    }

    groupByCurrencyCodeAs(retName: string): this {
        this.query.groupBy(RefundRequest.__teaqlFields.CURRENCY_CODE_PROPERTY.member, retName);
        return this;
    }
    groupByRefundStatus(): this {
        this.query.groupBy(RefundRequest.__teaqlFields.REFUND_STATUS_PROPERTY.member);
        return this;
    }

    groupByRefundStatusAs(retName: string): this {
        this.query.groupBy(RefundRequest.__teaqlFields.REFUND_STATUS_PROPERTY.member, retName);
        return this;
    }
    groupByProviderAdjustmentKey(): this {
        this.query.groupBy(RefundRequest.__teaqlFields.PROVIDER_ADJUSTMENT_KEY_PROPERTY.member);
        return this;
    }

    groupByProviderAdjustmentKeyAs(retName: string): this {
        this.query.groupBy(RefundRequest.__teaqlFields.PROVIDER_ADJUSTMENT_KEY_PROPERTY.member, retName);
        return this;
    }
    groupByLastTransitionAt(): this {
        this.query.groupBy(RefundRequest.__teaqlFields.LAST_TRANSITION_AT_PROPERTY.member);
        return this;
    }

    groupByLastTransitionAtAs(retName: string): this {
        this.query.groupBy(RefundRequest.__teaqlFields.LAST_TRANSITION_AT_PROPERTY.member, retName);
        return this;
    }
    groupByCreateTime(): this {
        this.query.groupBy(RefundRequest.__teaqlFields.CREATE_TIME_PROPERTY.member);
        return this;
    }

    groupByCreateTimeAs(retName: string): this {
        this.query.groupBy(RefundRequest.__teaqlFields.CREATE_TIME_PROPERTY.member, retName);
        return this;
    }
    groupByUpdateTime(): this {
        this.query.groupBy(RefundRequest.__teaqlFields.UPDATE_TIME_PROPERTY.member);
        return this;
    }

    groupByUpdateTimeAs(retName: string): this {
        this.query.groupBy(RefundRequest.__teaqlFields.UPDATE_TIME_PROPERTY.member, retName);
        return this;
    }
    groupByVersion(): this {
        this.query.groupBy(RefundRequest.__teaqlFields.VERSION_PROPERTY.member);
        return this;
    }

    groupByVersionAs(retName: string): this {
        this.query.groupBy(RefundRequest.__teaqlFields.VERSION_PROPERTY.member, retName);
        return this;
    }

    // --- Facets ---
    facetByOrganizationAccountAs(
        facetName: string,
        request: { readonly entityName: "OrganizationAccount"; toQuery(): SelectQuery },
        includeAllFacets = true,
    ): this {
        this.query.facetBy(facetName, RefundRequest.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member, request, includeAllFacets,
            { kind: "facet", method: "facetByOrganizationAccountAs", relation: RefundRequest.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member, alias: facetName });
        return this;
    }

    facetBySubscriptionRecordAs(
        facetName: string,
        request: { readonly entityName: "SubscriptionRecord"; toQuery(): SelectQuery },
        includeAllFacets = true,
    ): this {
        this.query.facetBy(facetName, RefundRequest.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.member, request, includeAllFacets,
            { kind: "facet", method: "facetBySubscriptionRecordAs", relation: RefundRequest.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.member, alias: facetName });
        return this;
    }


    private async executeForListInternal(context: UserContext): Promise<SmartList<RefundRequest>> {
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
            row instanceof RefundRequest
                ? row
                : RefundRequest.fromRecord(row as Record<string, unknown>, new EntityRoot()));
        const result = new SmartList<RefundRequest>(data);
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
    ): Promise<SmartList<RefundRequest>> {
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
        const data = new SmartList<RefundRequest>(aggregateOnly ? [] : rows.map((row: unknown) =>
            row instanceof RefundRequest
                ? row
                : RefundRequest.fromRecord(row as Record<string, unknown>, new EntityRoot())));
        if (aggregateOnly && rows[0]) Object.assign(data.aggregations, rows[0]);
        data.totalCount = totalCount;
        if (this._pageCountAlias !== undefined) data.aggregations[this._pageCountAlias] = totalCount;
        if (this.query.facets.length > 0) {
            data.facets = await executeRelationFacets(
                service, (query: any) => context.prepareQuery(query), preparedQuery, preparedQuery.facets);
        }
        return data;
    }

    private executeForStreamInternal(context: UserContext, chunkSize: number): AsyncIterable<RefundRequest> {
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
                    yield entity instanceof RefundRequest
                        ? entity
                        : RefundRequest.fromRecord(entity as Record<string, unknown>, new EntityRoot());
                }
            }
        })();
    }

    private ensureIntent(): void {
        // Runtime owns validation, Unicode whitespace rules and typed diagnostics.
        new QueryIntent(this._comment, this._purpose);
    }

}

export class ExecutableRefundRequestRequest {
    constructor(
        private readonly execute: (context: UserContext) => Promise<SmartList<RefundRequest>>,
        private readonly executeRows: (context: UserContext) => Promise<SmartList<Record<string, unknown>>>,
        private readonly stream: (context: UserContext, chunkSize: number) => AsyncIterable<RefundRequest>,
        private readonly limitOne: () => void,
        private readonly addComment: (comment: string) => void,
        private readonly ensureIntent: () => void,
    ) {}

    comment(c: string): this {
        this.addComment(c);
        return this;
    }

    async newEntity(context: UserContext): Promise<RefundRequest> {
        this.ensureIntent();
        if (!(context instanceof UserContext)) throw new TypeError("UserContext is required for creation");
        return RefundRequest.teaqlCreate(context);
    }

    executeForList(context: UserContext): Promise<SmartList<RefundRequest>> {
        this.ensureIntent();
        return this.execute(context);
    }

    executeForRows(context: UserContext): Promise<SmartList<Record<string, unknown>>> {
        this.ensureIntent();
        return this.executeRows(context);
    }

    executeForStream(context: UserContext, chunkSize = 1000): AsyncIterable<RefundRequest> {
        this.ensureIntent();
        return this.stream(context, chunkSize);
    }

    async executeForOne(context: UserContext): Promise<RefundRequest | undefined> {
        this.limitOne();
        return (await this.executeForList(context))[0];
    }
}