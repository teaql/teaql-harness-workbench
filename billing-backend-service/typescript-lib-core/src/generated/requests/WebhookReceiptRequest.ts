import { EntityRoot, SelectQuery, SmartList, TeaQLDataService, UserContext, executeRelationFacets } from '../../teaql-ts';
import { WebhookReceipt } from '../models/WebhookReceipt';
import { mergeGeneratedScalarSearch, DynamicSearchWarning, QueryIntent } from 'teaql-ts';
import type { Decimal, Long, LocalTime } from 'teaql-ts';
import { GENERATED_SEARCH_MODELS } from '../../generated-search-models';



export class WebhookReceiptRequest {
    private query: SelectQuery;
    private filters: any[] = [];
    private _purpose: string | undefined;
    private _comment: string | undefined;
    private _pageCountAlias: string | undefined;
    private _pageCountMethod: "count" | "countAs" | undefined;
    private _dynamicSearchWarnings: DynamicSearchWarning[] = [];

    constructor(minimal = false) {
        this.query = new SelectQuery("WebhookReceipt");
        this.filters.push({ version: { "$gte": 1 } });
        if (minimal) {
            this.selectId();
            this.selectVersion();
        }
        else this.selectSelfFields();
    }

    get entityName(): "WebhookReceipt" {
        return "WebhookReceipt";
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

    purpose(p: string): ExecutableWebhookReceiptRequest {
        this.query.purpose(p);
        this._purpose = p;
        return new ExecutableWebhookReceiptRequest(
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
        this.query.select([WebhookReceipt.__teaqlFields.ID_PROPERTY.member, WebhookReceipt.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member, WebhookReceipt.__teaqlFields.CHECKOUT_INTENT_PROPERTY.member, WebhookReceipt.__teaqlFields.EVENT_KEY_PROPERTY.member, WebhookReceipt.__teaqlFields.TRANSACTION_KEY_PROPERTY.member, WebhookReceipt.__teaqlFields.PAYLOAD_DIGEST_PROPERTY.member, WebhookReceipt.__teaqlFields.EVENT_KIND_PROPERTY.member, WebhookReceipt.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member, WebhookReceipt.__teaqlFields.OCCURRED_AT_PROPERTY.member, WebhookReceipt.__teaqlFields.CREATE_TIME_PROPERTY.member, WebhookReceipt.__teaqlFields.UPDATE_TIME_PROPERTY.member, WebhookReceipt.__teaqlFields.VERSION_PROPERTY.member]);
        return this;
    }

    selectId(): this {
        this.query.select([WebhookReceipt.__teaqlFields.ID_PROPERTY.member]);
        return this;
    }



    selectEventKey(): this {
        this.query.select([WebhookReceipt.__teaqlFields.EVENT_KEY_PROPERTY.member]);
        return this;
    }

    selectTransactionKey(): this {
        this.query.select([WebhookReceipt.__teaqlFields.TRANSACTION_KEY_PROPERTY.member]);
        return this;
    }

    selectPayloadDigest(): this {
        this.query.select([WebhookReceipt.__teaqlFields.PAYLOAD_DIGEST_PROPERTY.member]);
        return this;
    }

    selectEventKind(): this {
        this.query.select([WebhookReceipt.__teaqlFields.EVENT_KIND_PROPERTY.member]);
        return this;
    }

    selectActorSubject(): this {
        this.query.select([WebhookReceipt.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member]);
        return this;
    }

    selectOccurredAt(): this {
        this.query.select([WebhookReceipt.__teaqlFields.OCCURRED_AT_PROPERTY.member]);
        return this;
    }

    selectCreateTime(): this {
        this.query.select([WebhookReceipt.__teaqlFields.CREATE_TIME_PROPERTY.member]);
        return this;
    }

    selectUpdateTime(): this {
        this.query.select([WebhookReceipt.__teaqlFields.UPDATE_TIME_PROPERTY.member]);
        return this;
    }

    selectVersion(): this {
        this.query.select([WebhookReceipt.__teaqlFields.VERSION_PROPERTY.member]);
        return this;
    }


    selectOrganizationAccountWith(request: { readonly entityName: "OrganizationAccount"; toQuery(): SelectQuery }): this {
        this.query.select([WebhookReceipt.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member]);
        this.query.relationQuery(
            WebhookReceipt.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member, request.toQuery(), WebhookReceipt.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member, "id", false,
            { kind: "relation-select", method: "selectOrganizationAccountWith", relation: WebhookReceipt.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member });
        return this;
    }
    selectCheckoutIntentWith(request: { readonly entityName: "CheckoutIntent"; toQuery(): SelectQuery }): this {
        this.query.select([WebhookReceipt.__teaqlFields.CHECKOUT_INTENT_PROPERTY.member]);
        this.query.relationQuery(
            WebhookReceipt.__teaqlFields.CHECKOUT_INTENT_PROPERTY.member, request.toQuery(), WebhookReceipt.__teaqlFields.CHECKOUT_INTENT_PROPERTY.member, "id", false,
            { kind: "relation-select", method: "selectCheckoutIntentWith", relation: WebhookReceipt.__teaqlFields.CHECKOUT_INTENT_PROPERTY.member });
        return this;
    }

    withOrganizationAccountMatching(request: { readonly entityName: "OrganizationAccount"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [WebhookReceipt.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member]: {
                "$inSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }

    withoutOrganizationAccountMatching(request: { readonly entityName: "OrganizationAccount"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [WebhookReceipt.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member]: {
                "$notInSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }
    withCheckoutIntentMatching(request: { readonly entityName: "CheckoutIntent"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [WebhookReceipt.__teaqlFields.CHECKOUT_INTENT_PROPERTY.member]: {
                "$inSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }

    withoutCheckoutIntentMatching(request: { readonly entityName: "CheckoutIntent"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [WebhookReceipt.__teaqlFields.CHECKOUT_INTENT_PROPERTY.member]: {
                "$notInSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }




        withIdIs(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.ID_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withIdIsNot(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.ID_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withIdIn(...vals: string[]): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.ID_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withIdNotIn(...vals: string[]): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.ID_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withIdGreaterThan(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.ID_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withIdGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.ID_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withIdLessThan(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.ID_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withIdLessThanOrEqualTo(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.ID_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withIdBetween(lower: string, upper: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.ID_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withIdIsKnown(): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.ID_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withIdIsUnknown(): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.ID_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        filterByOrganizationAccount(val: any): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        filterByOrganizationAccountIn(...vals: any[]): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withOrganizationAccountIsKnown(): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withOrganizationAccountIsUnknown(): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        filterByCheckoutIntent(val: any): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.CHECKOUT_INTENT_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        filterByCheckoutIntentIn(...vals: any[]): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.CHECKOUT_INTENT_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withCheckoutIntentIsKnown(): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.CHECKOUT_INTENT_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withCheckoutIntentIsUnknown(): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.CHECKOUT_INTENT_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withEventKeyContaining(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.EVENT_KEY_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withEventKeyIs(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.EVENT_KEY_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withEventKeyIsNot(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.EVENT_KEY_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withEventKeyIn(...vals: string[]): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.EVENT_KEY_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withEventKeyNotIn(...vals: string[]): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.EVENT_KEY_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withEventKeyGreaterThan(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.EVENT_KEY_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withEventKeyGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.EVENT_KEY_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withEventKeyLessThan(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.EVENT_KEY_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withEventKeyLessThanOrEqualTo(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.EVENT_KEY_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withEventKeyBetween(lower: string, upper: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.EVENT_KEY_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withEventKeyIsKnown(): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.EVENT_KEY_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withEventKeyIsUnknown(): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.EVENT_KEY_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withEventKeyNotContaining(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.EVENT_KEY_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withEventKeyStartingWith(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.EVENT_KEY_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withEventKeyNotStartingWith(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.EVENT_KEY_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withEventKeyEndingWith(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.EVENT_KEY_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withEventKeyNotEndingWith(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.EVENT_KEY_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withEventKeySoundingLike(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.EVENT_KEY_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withTransactionKeyContaining(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.TRANSACTION_KEY_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withTransactionKeyIs(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.TRANSACTION_KEY_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withTransactionKeyIsNot(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.TRANSACTION_KEY_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withTransactionKeyIn(...vals: string[]): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.TRANSACTION_KEY_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withTransactionKeyNotIn(...vals: string[]): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.TRANSACTION_KEY_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withTransactionKeyGreaterThan(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.TRANSACTION_KEY_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withTransactionKeyGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.TRANSACTION_KEY_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withTransactionKeyLessThan(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.TRANSACTION_KEY_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withTransactionKeyLessThanOrEqualTo(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.TRANSACTION_KEY_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withTransactionKeyBetween(lower: string, upper: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.TRANSACTION_KEY_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withTransactionKeyIsKnown(): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.TRANSACTION_KEY_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withTransactionKeyIsUnknown(): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.TRANSACTION_KEY_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withTransactionKeyNotContaining(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.TRANSACTION_KEY_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withTransactionKeyStartingWith(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.TRANSACTION_KEY_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withTransactionKeyNotStartingWith(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.TRANSACTION_KEY_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withTransactionKeyEndingWith(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.TRANSACTION_KEY_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withTransactionKeyNotEndingWith(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.TRANSACTION_KEY_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withTransactionKeySoundingLike(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.TRANSACTION_KEY_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withPayloadDigestContaining(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.PAYLOAD_DIGEST_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withPayloadDigestIs(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.PAYLOAD_DIGEST_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withPayloadDigestIsNot(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.PAYLOAD_DIGEST_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withPayloadDigestIn(...vals: string[]): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.PAYLOAD_DIGEST_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withPayloadDigestNotIn(...vals: string[]): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.PAYLOAD_DIGEST_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withPayloadDigestGreaterThan(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.PAYLOAD_DIGEST_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withPayloadDigestGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.PAYLOAD_DIGEST_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withPayloadDigestLessThan(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.PAYLOAD_DIGEST_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withPayloadDigestLessThanOrEqualTo(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.PAYLOAD_DIGEST_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withPayloadDigestBetween(lower: string, upper: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.PAYLOAD_DIGEST_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withPayloadDigestIsKnown(): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.PAYLOAD_DIGEST_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withPayloadDigestIsUnknown(): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.PAYLOAD_DIGEST_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withPayloadDigestNotContaining(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.PAYLOAD_DIGEST_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withPayloadDigestStartingWith(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.PAYLOAD_DIGEST_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withPayloadDigestNotStartingWith(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.PAYLOAD_DIGEST_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withPayloadDigestEndingWith(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.PAYLOAD_DIGEST_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withPayloadDigestNotEndingWith(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.PAYLOAD_DIGEST_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withPayloadDigestSoundingLike(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.PAYLOAD_DIGEST_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withEventKindContaining(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.EVENT_KIND_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withEventKindIs(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.EVENT_KIND_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withEventKindIsNot(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.EVENT_KIND_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withEventKindIn(...vals: string[]): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.EVENT_KIND_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withEventKindNotIn(...vals: string[]): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.EVENT_KIND_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withEventKindGreaterThan(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.EVENT_KIND_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withEventKindGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.EVENT_KIND_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withEventKindLessThan(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.EVENT_KIND_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withEventKindLessThanOrEqualTo(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.EVENT_KIND_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withEventKindBetween(lower: string, upper: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.EVENT_KIND_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withEventKindIsKnown(): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.EVENT_KIND_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withEventKindIsUnknown(): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.EVENT_KIND_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withEventKindNotContaining(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.EVENT_KIND_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withEventKindStartingWith(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.EVENT_KIND_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withEventKindNotStartingWith(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.EVENT_KIND_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withEventKindEndingWith(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.EVENT_KIND_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withEventKindNotEndingWith(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.EVENT_KIND_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withEventKindSoundingLike(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.EVENT_KIND_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withActorSubjectContaining(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withActorSubjectIs(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withActorSubjectIsNot(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withActorSubjectIn(...vals: string[]): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withActorSubjectNotIn(...vals: string[]): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withActorSubjectGreaterThan(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withActorSubjectGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withActorSubjectLessThan(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withActorSubjectLessThanOrEqualTo(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withActorSubjectBetween(lower: string, upper: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withActorSubjectIsKnown(): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withActorSubjectIsUnknown(): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withActorSubjectNotContaining(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withActorSubjectStartingWith(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withActorSubjectNotStartingWith(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withActorSubjectEndingWith(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withActorSubjectNotEndingWith(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withActorSubjectSoundingLike(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withOccurredAtContaining(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.OCCURRED_AT_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withOccurredAtIs(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.OCCURRED_AT_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withOccurredAtIsNot(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.OCCURRED_AT_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withOccurredAtIn(...vals: string[]): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.OCCURRED_AT_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withOccurredAtNotIn(...vals: string[]): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.OCCURRED_AT_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withOccurredAtGreaterThan(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.OCCURRED_AT_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withOccurredAtGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.OCCURRED_AT_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withOccurredAtLessThan(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.OCCURRED_AT_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withOccurredAtLessThanOrEqualTo(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.OCCURRED_AT_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withOccurredAtBetween(lower: string, upper: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.OCCURRED_AT_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withOccurredAtIsKnown(): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.OCCURRED_AT_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withOccurredAtIsUnknown(): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.OCCURRED_AT_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withOccurredAtNotContaining(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.OCCURRED_AT_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withOccurredAtStartingWith(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.OCCURRED_AT_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withOccurredAtNotStartingWith(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.OCCURRED_AT_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withOccurredAtEndingWith(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.OCCURRED_AT_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withOccurredAtNotEndingWith(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.OCCURRED_AT_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withOccurredAtSoundingLike(val: string): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.OCCURRED_AT_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withCreateTimeIs(val: unknown): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withCreateTimeIsNot(val: unknown): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withCreateTimeIn(...vals: unknown[]): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withCreateTimeNotIn(...vals: unknown[]): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withCreateTimeGreaterThan(val: unknown): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withCreateTimeGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withCreateTimeLessThan(val: unknown): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withCreateTimeLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withCreateTimeBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withCreateTimeIsKnown(): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withCreateTimeIsUnknown(): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withUpdateTimeIs(val: unknown): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withUpdateTimeIsNot(val: unknown): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withUpdateTimeIn(...vals: unknown[]): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withUpdateTimeNotIn(...vals: unknown[]): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withUpdateTimeGreaterThan(val: unknown): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withUpdateTimeGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withUpdateTimeLessThan(val: unknown): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withUpdateTimeLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withUpdateTimeBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withUpdateTimeIsKnown(): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withUpdateTimeIsUnknown(): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withVersionIs(val: unknown): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.VERSION_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withVersionIsNot(val: unknown): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.VERSION_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withVersionIn(...vals: unknown[]): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.VERSION_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withVersionNotIn(...vals: unknown[]): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.VERSION_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withVersionGreaterThan(val: unknown): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.VERSION_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withVersionGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.VERSION_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withVersionLessThan(val: unknown): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.VERSION_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withVersionLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.VERSION_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withVersionBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.VERSION_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withVersionIsKnown(): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.VERSION_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withVersionIsUnknown(): this {
            this.filters.push({ [WebhookReceipt.__teaqlFields.VERSION_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

    orderByIdAscending(): this {
        this.query.orderBy(WebhookReceipt.__teaqlFields.ID_PROPERTY.member, "asc");
        return this;
    }

    orderByIdDescending(): this {
        this.query.orderBy(WebhookReceipt.__teaqlFields.ID_PROPERTY.member, "desc");
        return this;
    }



    orderByEventKeyAscending(): this {
        this.query.orderBy(WebhookReceipt.__teaqlFields.EVENT_KEY_PROPERTY.member, "asc");
        return this;
    }

    orderByEventKeyDescending(): this {
        this.query.orderBy(WebhookReceipt.__teaqlFields.EVENT_KEY_PROPERTY.member, "desc");
        return this;
    }

    orderByTransactionKeyAscending(): this {
        this.query.orderBy(WebhookReceipt.__teaqlFields.TRANSACTION_KEY_PROPERTY.member, "asc");
        return this;
    }

    orderByTransactionKeyDescending(): this {
        this.query.orderBy(WebhookReceipt.__teaqlFields.TRANSACTION_KEY_PROPERTY.member, "desc");
        return this;
    }

    orderByPayloadDigestAscending(): this {
        this.query.orderBy(WebhookReceipt.__teaqlFields.PAYLOAD_DIGEST_PROPERTY.member, "asc");
        return this;
    }

    orderByPayloadDigestDescending(): this {
        this.query.orderBy(WebhookReceipt.__teaqlFields.PAYLOAD_DIGEST_PROPERTY.member, "desc");
        return this;
    }

    orderByEventKindAscending(): this {
        this.query.orderBy(WebhookReceipt.__teaqlFields.EVENT_KIND_PROPERTY.member, "asc");
        return this;
    }

    orderByEventKindDescending(): this {
        this.query.orderBy(WebhookReceipt.__teaqlFields.EVENT_KIND_PROPERTY.member, "desc");
        return this;
    }

    orderByActorSubjectAscending(): this {
        this.query.orderBy(WebhookReceipt.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member, "asc");
        return this;
    }

    orderByActorSubjectDescending(): this {
        this.query.orderBy(WebhookReceipt.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member, "desc");
        return this;
    }

    orderByOccurredAtAscending(): this {
        this.query.orderBy(WebhookReceipt.__teaqlFields.OCCURRED_AT_PROPERTY.member, "asc");
        return this;
    }

    orderByOccurredAtDescending(): this {
        this.query.orderBy(WebhookReceipt.__teaqlFields.OCCURRED_AT_PROPERTY.member, "desc");
        return this;
    }

    orderByCreateTimeAscending(): this {
        this.query.orderBy(WebhookReceipt.__teaqlFields.CREATE_TIME_PROPERTY.member, "asc");
        return this;
    }

    orderByCreateTimeDescending(): this {
        this.query.orderBy(WebhookReceipt.__teaqlFields.CREATE_TIME_PROPERTY.member, "desc");
        return this;
    }

    orderByUpdateTimeAscending(): this {
        this.query.orderBy(WebhookReceipt.__teaqlFields.UPDATE_TIME_PROPERTY.member, "asc");
        return this;
    }

    orderByUpdateTimeDescending(): this {
        this.query.orderBy(WebhookReceipt.__teaqlFields.UPDATE_TIME_PROPERTY.member, "desc");
        return this;
    }

    orderByVersionAscending(): this {
        this.query.orderBy(WebhookReceipt.__teaqlFields.VERSION_PROPERTY.member, "asc");
        return this;
    }

    orderByVersionDescending(): this {
        this.query.orderBy(WebhookReceipt.__teaqlFields.VERSION_PROPERTY.member, "desc");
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
        this.query.groupBy(WebhookReceipt.__teaqlFields.ID_PROPERTY.member);
        return this;
    }

    groupByIdAs(retName: string): this {
        this.query.groupBy(WebhookReceipt.__teaqlFields.ID_PROPERTY.member, retName);
        return this;
    }
    groupByOrganizationAccount(): this {
        this.query.groupBy(WebhookReceipt.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member);
        return this;
    }

    groupByOrganizationAccountAs(retName: string): this {
        this.query.groupBy(WebhookReceipt.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member, retName);
        return this;
    }
    groupByCheckoutIntent(): this {
        this.query.groupBy(WebhookReceipt.__teaqlFields.CHECKOUT_INTENT_PROPERTY.member);
        return this;
    }

    groupByCheckoutIntentAs(retName: string): this {
        this.query.groupBy(WebhookReceipt.__teaqlFields.CHECKOUT_INTENT_PROPERTY.member, retName);
        return this;
    }
    groupByEventKey(): this {
        this.query.groupBy(WebhookReceipt.__teaqlFields.EVENT_KEY_PROPERTY.member);
        return this;
    }

    groupByEventKeyAs(retName: string): this {
        this.query.groupBy(WebhookReceipt.__teaqlFields.EVENT_KEY_PROPERTY.member, retName);
        return this;
    }
    groupByTransactionKey(): this {
        this.query.groupBy(WebhookReceipt.__teaqlFields.TRANSACTION_KEY_PROPERTY.member);
        return this;
    }

    groupByTransactionKeyAs(retName: string): this {
        this.query.groupBy(WebhookReceipt.__teaqlFields.TRANSACTION_KEY_PROPERTY.member, retName);
        return this;
    }
    groupByPayloadDigest(): this {
        this.query.groupBy(WebhookReceipt.__teaqlFields.PAYLOAD_DIGEST_PROPERTY.member);
        return this;
    }

    groupByPayloadDigestAs(retName: string): this {
        this.query.groupBy(WebhookReceipt.__teaqlFields.PAYLOAD_DIGEST_PROPERTY.member, retName);
        return this;
    }
    groupByEventKind(): this {
        this.query.groupBy(WebhookReceipt.__teaqlFields.EVENT_KIND_PROPERTY.member);
        return this;
    }

    groupByEventKindAs(retName: string): this {
        this.query.groupBy(WebhookReceipt.__teaqlFields.EVENT_KIND_PROPERTY.member, retName);
        return this;
    }
    groupByActorSubject(): this {
        this.query.groupBy(WebhookReceipt.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member);
        return this;
    }

    groupByActorSubjectAs(retName: string): this {
        this.query.groupBy(WebhookReceipt.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member, retName);
        return this;
    }
    groupByOccurredAt(): this {
        this.query.groupBy(WebhookReceipt.__teaqlFields.OCCURRED_AT_PROPERTY.member);
        return this;
    }

    groupByOccurredAtAs(retName: string): this {
        this.query.groupBy(WebhookReceipt.__teaqlFields.OCCURRED_AT_PROPERTY.member, retName);
        return this;
    }
    groupByCreateTime(): this {
        this.query.groupBy(WebhookReceipt.__teaqlFields.CREATE_TIME_PROPERTY.member);
        return this;
    }

    groupByCreateTimeAs(retName: string): this {
        this.query.groupBy(WebhookReceipt.__teaqlFields.CREATE_TIME_PROPERTY.member, retName);
        return this;
    }
    groupByUpdateTime(): this {
        this.query.groupBy(WebhookReceipt.__teaqlFields.UPDATE_TIME_PROPERTY.member);
        return this;
    }

    groupByUpdateTimeAs(retName: string): this {
        this.query.groupBy(WebhookReceipt.__teaqlFields.UPDATE_TIME_PROPERTY.member, retName);
        return this;
    }
    groupByVersion(): this {
        this.query.groupBy(WebhookReceipt.__teaqlFields.VERSION_PROPERTY.member);
        return this;
    }

    groupByVersionAs(retName: string): this {
        this.query.groupBy(WebhookReceipt.__teaqlFields.VERSION_PROPERTY.member, retName);
        return this;
    }

    // --- Facets ---
    facetByOrganizationAccountAs(
        facetName: string,
        request: { readonly entityName: "OrganizationAccount"; toQuery(): SelectQuery },
        includeAllFacets = true,
    ): this {
        this.query.facetBy(facetName, WebhookReceipt.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member, request, includeAllFacets,
            { kind: "facet", method: "facetByOrganizationAccountAs", relation: WebhookReceipt.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member, alias: facetName });
        return this;
    }

    facetByCheckoutIntentAs(
        facetName: string,
        request: { readonly entityName: "CheckoutIntent"; toQuery(): SelectQuery },
        includeAllFacets = true,
    ): this {
        this.query.facetBy(facetName, WebhookReceipt.__teaqlFields.CHECKOUT_INTENT_PROPERTY.member, request, includeAllFacets,
            { kind: "facet", method: "facetByCheckoutIntentAs", relation: WebhookReceipt.__teaqlFields.CHECKOUT_INTENT_PROPERTY.member, alias: facetName });
        return this;
    }


    private async executeForListInternal(context: UserContext): Promise<SmartList<WebhookReceipt>> {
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
            row instanceof WebhookReceipt
                ? row
                : WebhookReceipt.fromRecord(row as Record<string, unknown>, new EntityRoot()));
        const result = new SmartList<WebhookReceipt>(data);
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
    ): Promise<SmartList<WebhookReceipt>> {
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
        const data = new SmartList<WebhookReceipt>(aggregateOnly ? [] : rows.map((row: unknown) =>
            row instanceof WebhookReceipt
                ? row
                : WebhookReceipt.fromRecord(row as Record<string, unknown>, new EntityRoot())));
        if (aggregateOnly && rows[0]) Object.assign(data.aggregations, rows[0]);
        data.totalCount = totalCount;
        if (this._pageCountAlias !== undefined) data.aggregations[this._pageCountAlias] = totalCount;
        if (this.query.facets.length > 0) {
            data.facets = await executeRelationFacets(
                service, (query: any) => context.prepareQuery(query), preparedQuery, preparedQuery.facets);
        }
        return data;
    }

    private executeForStreamInternal(context: UserContext, chunkSize: number): AsyncIterable<WebhookReceipt> {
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
                    yield entity instanceof WebhookReceipt
                        ? entity
                        : WebhookReceipt.fromRecord(entity as Record<string, unknown>, new EntityRoot());
                }
            }
        })();
    }

    private ensureIntent(): void {
        // Runtime owns validation, Unicode whitespace rules and typed diagnostics.
        new QueryIntent(this._comment, this._purpose);
    }

}

export class ExecutableWebhookReceiptRequest {
    constructor(
        private readonly execute: (context: UserContext) => Promise<SmartList<WebhookReceipt>>,
        private readonly executeRows: (context: UserContext) => Promise<SmartList<Record<string, unknown>>>,
        private readonly stream: (context: UserContext, chunkSize: number) => AsyncIterable<WebhookReceipt>,
        private readonly limitOne: () => void,
        private readonly addComment: (comment: string) => void,
        private readonly ensureIntent: () => void,
    ) {}

    comment(c: string): this {
        this.addComment(c);
        return this;
    }

    async newEntity(context: UserContext): Promise<WebhookReceipt> {
        this.ensureIntent();
        if (!(context instanceof UserContext)) throw new TypeError("UserContext is required for creation");
        return WebhookReceipt.teaqlCreate(context);
    }

    executeForList(context: UserContext): Promise<SmartList<WebhookReceipt>> {
        this.ensureIntent();
        return this.execute(context);
    }

    executeForRows(context: UserContext): Promise<SmartList<Record<string, unknown>>> {
        this.ensureIntent();
        return this.executeRows(context);
    }

    executeForStream(context: UserContext, chunkSize = 1000): AsyncIterable<WebhookReceipt> {
        this.ensureIntent();
        return this.stream(context, chunkSize);
    }

    async executeForOne(context: UserContext): Promise<WebhookReceipt | undefined> {
        this.limitOne();
        return (await this.executeForList(context))[0];
    }
}