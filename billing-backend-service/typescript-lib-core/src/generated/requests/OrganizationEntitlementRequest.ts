import { EntityRoot, SelectQuery, SmartList, TeaQLDataService, UserContext, executeRelationFacets } from '../../teaql-ts';
import { OrganizationEntitlement } from '../models/OrganizationEntitlement';
import { mergeGeneratedScalarSearch, DynamicSearchWarning, QueryIntent } from 'teaql-ts';
import type { Decimal, Long, LocalTime } from 'teaql-ts';
import { GENERATED_SEARCH_MODELS } from '../../generated-search-models';



export class OrganizationEntitlementRequest {
    private query: SelectQuery;
    private filters: any[] = [];
    private _purpose: string | undefined;
    private _comment: string | undefined;
    private _pageCountAlias: string | undefined;
    private _pageCountMethod: "count" | "countAs" | undefined;
    private _dynamicSearchWarnings: DynamicSearchWarning[] = [];

    constructor(minimal = false) {
        this.query = new SelectQuery("OrganizationEntitlement");
        this.filters.push({ version: { "$gte": 1 } });
        if (minimal) {
            this.selectId();
            this.selectVersion();
        }
        else this.selectSelfFields();
    }

    get entityName(): "OrganizationEntitlement" {
        return "OrganizationEntitlement";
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

    purpose(p: string): ExecutableOrganizationEntitlementRequest {
        this.query.purpose(p);
        this._purpose = p;
        return new ExecutableOrganizationEntitlementRequest(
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
        this.query.select([OrganizationEntitlement.__teaqlFields.ID_PROPERTY.member, OrganizationEntitlement.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member, OrganizationEntitlement.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.member, OrganizationEntitlement.__teaqlFields.PLAN_TIER_PROPERTY.member, OrganizationEntitlement.__teaqlFields.LAST_TRANSACTION_KEY_PROPERTY.member, OrganizationEntitlement.__teaqlFields.CREATE_TIME_PROPERTY.member, OrganizationEntitlement.__teaqlFields.UPDATE_TIME_PROPERTY.member, OrganizationEntitlement.__teaqlFields.VALID_UNTIL_PROPERTY.member, OrganizationEntitlement.__teaqlFields.ALLOWANCE_ANCHOR_PROPERTY.member, OrganizationEntitlement.__teaqlFields.VERSION_PROPERTY.member]);
        return this;
    }

    selectId(): this {
        this.query.select([OrganizationEntitlement.__teaqlFields.ID_PROPERTY.member]);
        return this;
    }




    selectLastTransactionKey(): this {
        this.query.select([OrganizationEntitlement.__teaqlFields.LAST_TRANSACTION_KEY_PROPERTY.member]);
        return this;
    }

    selectCreateTime(): this {
        this.query.select([OrganizationEntitlement.__teaqlFields.CREATE_TIME_PROPERTY.member]);
        return this;
    }

    selectUpdateTime(): this {
        this.query.select([OrganizationEntitlement.__teaqlFields.UPDATE_TIME_PROPERTY.member]);
        return this;
    }

    selectValidUntil(): this {
        this.query.select([OrganizationEntitlement.__teaqlFields.VALID_UNTIL_PROPERTY.member]);
        return this;
    }

    selectAllowanceAnchor(): this {
        this.query.select([OrganizationEntitlement.__teaqlFields.ALLOWANCE_ANCHOR_PROPERTY.member]);
        return this;
    }

    selectVersion(): this {
        this.query.select([OrganizationEntitlement.__teaqlFields.VERSION_PROPERTY.member]);
        return this;
    }


    selectOrganizationAccountWith(request: { readonly entityName: "OrganizationAccount"; toQuery(): SelectQuery }): this {
        this.query.select([OrganizationEntitlement.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member]);
        this.query.relationQuery(
            OrganizationEntitlement.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member, request.toQuery(), OrganizationEntitlement.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member, "id", false,
            { kind: "relation-select", method: "selectOrganizationAccountWith", relation: OrganizationEntitlement.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member });
        return this;
    }
    selectSubscriptionRecordWith(request: { readonly entityName: "SubscriptionRecord"; toQuery(): SelectQuery }): this {
        this.query.select([OrganizationEntitlement.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.member]);
        this.query.relationQuery(
            OrganizationEntitlement.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.member, request.toQuery(), OrganizationEntitlement.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.member, "id", false,
            { kind: "relation-select", method: "selectSubscriptionRecordWith", relation: OrganizationEntitlement.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.member });
        return this;
    }
    selectPlanTierWith(request: { readonly entityName: "PlanTier"; toQuery(): SelectQuery }): this {
        this.query.select([OrganizationEntitlement.__teaqlFields.PLAN_TIER_PROPERTY.member]);
        this.query.relationQuery(
            OrganizationEntitlement.__teaqlFields.PLAN_TIER_PROPERTY.member, request.toQuery(), OrganizationEntitlement.__teaqlFields.PLAN_TIER_PROPERTY.member, "id", false,
            { kind: "relation-select", method: "selectPlanTierWith", relation: OrganizationEntitlement.__teaqlFields.PLAN_TIER_PROPERTY.member });
        return this;
    }

    withOrganizationAccountMatching(request: { readonly entityName: "OrganizationAccount"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [OrganizationEntitlement.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member]: {
                "$inSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }

    withoutOrganizationAccountMatching(request: { readonly entityName: "OrganizationAccount"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [OrganizationEntitlement.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member]: {
                "$notInSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }
    withSubscriptionRecordMatching(request: { readonly entityName: "SubscriptionRecord"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [OrganizationEntitlement.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.member]: {
                "$inSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }

    withoutSubscriptionRecordMatching(request: { readonly entityName: "SubscriptionRecord"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [OrganizationEntitlement.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.member]: {
                "$notInSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }
    withPlanTierMatching(request: { readonly entityName: "PlanTier"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [OrganizationEntitlement.__teaqlFields.PLAN_TIER_PROPERTY.member]: {
                "$inSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }

    withoutPlanTierMatching(request: { readonly entityName: "PlanTier"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [OrganizationEntitlement.__teaqlFields.PLAN_TIER_PROPERTY.member]: {
                "$notInSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }




        withIdIs(val: string): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.ID_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withIdIsNot(val: string): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.ID_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withIdIn(...vals: string[]): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.ID_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withIdNotIn(...vals: string[]): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.ID_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withIdGreaterThan(val: string): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.ID_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withIdGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.ID_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withIdLessThan(val: string): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.ID_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withIdLessThanOrEqualTo(val: string): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.ID_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withIdBetween(lower: string, upper: string): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.ID_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withIdIsKnown(): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.ID_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withIdIsUnknown(): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.ID_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        filterByOrganizationAccount(val: any): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        filterByOrganizationAccountIn(...vals: any[]): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withOrganizationAccountIsKnown(): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withOrganizationAccountIsUnknown(): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        filterBySubscriptionRecord(val: any): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        filterBySubscriptionRecordIn(...vals: any[]): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withSubscriptionRecordIsKnown(): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withSubscriptionRecordIsUnknown(): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        filterByPlanTier(val: any): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.PLAN_TIER_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        filterByPlanTierIn(...vals: any[]): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.PLAN_TIER_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withPlanTierIsKnown(): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.PLAN_TIER_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withPlanTierIsUnknown(): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.PLAN_TIER_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withPlanTierIsFree(): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.PLAN_TIER_PROPERTY.member]: { "$eq": "1001" } });
            return this;
        }
        withPlanTierIsPlus(): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.PLAN_TIER_PROPERTY.member]: { "$eq": "1002" } });
            return this;
        }
        withPlanTierIsPro(): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.PLAN_TIER_PROPERTY.member]: { "$eq": "1003" } });
            return this;
        }
        withPlanTierIsMax(): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.PLAN_TIER_PROPERTY.member]: { "$eq": "1004" } });
            return this;
        }

        withLastTransactionKeyContaining(val: string): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.LAST_TRANSACTION_KEY_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withLastTransactionKeyIs(val: string): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.LAST_TRANSACTION_KEY_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withLastTransactionKeyIsNot(val: string): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.LAST_TRANSACTION_KEY_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withLastTransactionKeyIn(...vals: string[]): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.LAST_TRANSACTION_KEY_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withLastTransactionKeyNotIn(...vals: string[]): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.LAST_TRANSACTION_KEY_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withLastTransactionKeyGreaterThan(val: string): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.LAST_TRANSACTION_KEY_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withLastTransactionKeyGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.LAST_TRANSACTION_KEY_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withLastTransactionKeyLessThan(val: string): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.LAST_TRANSACTION_KEY_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withLastTransactionKeyLessThanOrEqualTo(val: string): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.LAST_TRANSACTION_KEY_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withLastTransactionKeyBetween(lower: string, upper: string): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.LAST_TRANSACTION_KEY_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withLastTransactionKeyIsKnown(): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.LAST_TRANSACTION_KEY_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withLastTransactionKeyIsUnknown(): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.LAST_TRANSACTION_KEY_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withLastTransactionKeyNotContaining(val: string): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.LAST_TRANSACTION_KEY_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withLastTransactionKeyStartingWith(val: string): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.LAST_TRANSACTION_KEY_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withLastTransactionKeyNotStartingWith(val: string): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.LAST_TRANSACTION_KEY_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withLastTransactionKeyEndingWith(val: string): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.LAST_TRANSACTION_KEY_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withLastTransactionKeyNotEndingWith(val: string): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.LAST_TRANSACTION_KEY_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withLastTransactionKeySoundingLike(val: string): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.LAST_TRANSACTION_KEY_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withCreateTimeIs(val: unknown): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withCreateTimeIsNot(val: unknown): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withCreateTimeIn(...vals: unknown[]): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withCreateTimeNotIn(...vals: unknown[]): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withCreateTimeGreaterThan(val: unknown): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withCreateTimeGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withCreateTimeLessThan(val: unknown): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withCreateTimeLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withCreateTimeBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withCreateTimeIsKnown(): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withCreateTimeIsUnknown(): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withUpdateTimeIs(val: unknown): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withUpdateTimeIsNot(val: unknown): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withUpdateTimeIn(...vals: unknown[]): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withUpdateTimeNotIn(...vals: unknown[]): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withUpdateTimeGreaterThan(val: unknown): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withUpdateTimeGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withUpdateTimeLessThan(val: unknown): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withUpdateTimeLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withUpdateTimeBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withUpdateTimeIsKnown(): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withUpdateTimeIsUnknown(): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withValidUntilContaining(val: string): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.VALID_UNTIL_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withValidUntilIs(val: string): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.VALID_UNTIL_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withValidUntilIsNot(val: string): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.VALID_UNTIL_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withValidUntilIn(...vals: string[]): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.VALID_UNTIL_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withValidUntilNotIn(...vals: string[]): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.VALID_UNTIL_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withValidUntilGreaterThan(val: string): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.VALID_UNTIL_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withValidUntilGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.VALID_UNTIL_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withValidUntilLessThan(val: string): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.VALID_UNTIL_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withValidUntilLessThanOrEqualTo(val: string): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.VALID_UNTIL_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withValidUntilBetween(lower: string, upper: string): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.VALID_UNTIL_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withValidUntilIsKnown(): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.VALID_UNTIL_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withValidUntilIsUnknown(): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.VALID_UNTIL_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withValidUntilNotContaining(val: string): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.VALID_UNTIL_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withValidUntilStartingWith(val: string): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.VALID_UNTIL_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withValidUntilNotStartingWith(val: string): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.VALID_UNTIL_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withValidUntilEndingWith(val: string): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.VALID_UNTIL_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withValidUntilNotEndingWith(val: string): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.VALID_UNTIL_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withValidUntilSoundingLike(val: string): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.VALID_UNTIL_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withAllowanceAnchorContaining(val: string): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.ALLOWANCE_ANCHOR_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withAllowanceAnchorIs(val: string): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.ALLOWANCE_ANCHOR_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withAllowanceAnchorIsNot(val: string): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.ALLOWANCE_ANCHOR_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withAllowanceAnchorIn(...vals: string[]): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.ALLOWANCE_ANCHOR_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withAllowanceAnchorNotIn(...vals: string[]): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.ALLOWANCE_ANCHOR_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withAllowanceAnchorGreaterThan(val: string): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.ALLOWANCE_ANCHOR_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withAllowanceAnchorGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.ALLOWANCE_ANCHOR_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withAllowanceAnchorLessThan(val: string): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.ALLOWANCE_ANCHOR_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withAllowanceAnchorLessThanOrEqualTo(val: string): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.ALLOWANCE_ANCHOR_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withAllowanceAnchorBetween(lower: string, upper: string): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.ALLOWANCE_ANCHOR_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withAllowanceAnchorIsKnown(): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.ALLOWANCE_ANCHOR_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withAllowanceAnchorIsUnknown(): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.ALLOWANCE_ANCHOR_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withAllowanceAnchorNotContaining(val: string): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.ALLOWANCE_ANCHOR_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withAllowanceAnchorStartingWith(val: string): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.ALLOWANCE_ANCHOR_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withAllowanceAnchorNotStartingWith(val: string): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.ALLOWANCE_ANCHOR_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withAllowanceAnchorEndingWith(val: string): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.ALLOWANCE_ANCHOR_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withAllowanceAnchorNotEndingWith(val: string): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.ALLOWANCE_ANCHOR_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withAllowanceAnchorSoundingLike(val: string): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.ALLOWANCE_ANCHOR_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withVersionIs(val: unknown): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.VERSION_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withVersionIsNot(val: unknown): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.VERSION_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withVersionIn(...vals: unknown[]): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.VERSION_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withVersionNotIn(...vals: unknown[]): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.VERSION_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withVersionGreaterThan(val: unknown): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.VERSION_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withVersionGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.VERSION_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withVersionLessThan(val: unknown): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.VERSION_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withVersionLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.VERSION_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withVersionBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.VERSION_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withVersionIsKnown(): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.VERSION_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withVersionIsUnknown(): this {
            this.filters.push({ [OrganizationEntitlement.__teaqlFields.VERSION_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

    orderByIdAscending(): this {
        this.query.orderBy(OrganizationEntitlement.__teaqlFields.ID_PROPERTY.member, "asc");
        return this;
    }

    orderByIdDescending(): this {
        this.query.orderBy(OrganizationEntitlement.__teaqlFields.ID_PROPERTY.member, "desc");
        return this;
    }




    orderByLastTransactionKeyAscending(): this {
        this.query.orderBy(OrganizationEntitlement.__teaqlFields.LAST_TRANSACTION_KEY_PROPERTY.member, "asc");
        return this;
    }

    orderByLastTransactionKeyDescending(): this {
        this.query.orderBy(OrganizationEntitlement.__teaqlFields.LAST_TRANSACTION_KEY_PROPERTY.member, "desc");
        return this;
    }

    orderByCreateTimeAscending(): this {
        this.query.orderBy(OrganizationEntitlement.__teaqlFields.CREATE_TIME_PROPERTY.member, "asc");
        return this;
    }

    orderByCreateTimeDescending(): this {
        this.query.orderBy(OrganizationEntitlement.__teaqlFields.CREATE_TIME_PROPERTY.member, "desc");
        return this;
    }

    orderByUpdateTimeAscending(): this {
        this.query.orderBy(OrganizationEntitlement.__teaqlFields.UPDATE_TIME_PROPERTY.member, "asc");
        return this;
    }

    orderByUpdateTimeDescending(): this {
        this.query.orderBy(OrganizationEntitlement.__teaqlFields.UPDATE_TIME_PROPERTY.member, "desc");
        return this;
    }

    orderByValidUntilAscending(): this {
        this.query.orderBy(OrganizationEntitlement.__teaqlFields.VALID_UNTIL_PROPERTY.member, "asc");
        return this;
    }

    orderByValidUntilDescending(): this {
        this.query.orderBy(OrganizationEntitlement.__teaqlFields.VALID_UNTIL_PROPERTY.member, "desc");
        return this;
    }

    orderByAllowanceAnchorAscending(): this {
        this.query.orderBy(OrganizationEntitlement.__teaqlFields.ALLOWANCE_ANCHOR_PROPERTY.member, "asc");
        return this;
    }

    orderByAllowanceAnchorDescending(): this {
        this.query.orderBy(OrganizationEntitlement.__teaqlFields.ALLOWANCE_ANCHOR_PROPERTY.member, "desc");
        return this;
    }

    orderByVersionAscending(): this {
        this.query.orderBy(OrganizationEntitlement.__teaqlFields.VERSION_PROPERTY.member, "asc");
        return this;
    }

    orderByVersionDescending(): this {
        this.query.orderBy(OrganizationEntitlement.__teaqlFields.VERSION_PROPERTY.member, "desc");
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
        this.query.groupBy(OrganizationEntitlement.__teaqlFields.ID_PROPERTY.member);
        return this;
    }

    groupByIdAs(retName: string): this {
        this.query.groupBy(OrganizationEntitlement.__teaqlFields.ID_PROPERTY.member, retName);
        return this;
    }
    groupByOrganizationAccount(): this {
        this.query.groupBy(OrganizationEntitlement.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member);
        return this;
    }

    groupByOrganizationAccountAs(retName: string): this {
        this.query.groupBy(OrganizationEntitlement.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member, retName);
        return this;
    }
    groupBySubscriptionRecord(): this {
        this.query.groupBy(OrganizationEntitlement.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.member);
        return this;
    }

    groupBySubscriptionRecordAs(retName: string): this {
        this.query.groupBy(OrganizationEntitlement.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.member, retName);
        return this;
    }
    groupByPlanTier(): this {
        this.query.groupBy(OrganizationEntitlement.__teaqlFields.PLAN_TIER_PROPERTY.member);
        return this;
    }

    groupByPlanTierAs(retName: string): this {
        this.query.groupBy(OrganizationEntitlement.__teaqlFields.PLAN_TIER_PROPERTY.member, retName);
        return this;
    }
    groupByLastTransactionKey(): this {
        this.query.groupBy(OrganizationEntitlement.__teaqlFields.LAST_TRANSACTION_KEY_PROPERTY.member);
        return this;
    }

    groupByLastTransactionKeyAs(retName: string): this {
        this.query.groupBy(OrganizationEntitlement.__teaqlFields.LAST_TRANSACTION_KEY_PROPERTY.member, retName);
        return this;
    }
    groupByCreateTime(): this {
        this.query.groupBy(OrganizationEntitlement.__teaqlFields.CREATE_TIME_PROPERTY.member);
        return this;
    }

    groupByCreateTimeAs(retName: string): this {
        this.query.groupBy(OrganizationEntitlement.__teaqlFields.CREATE_TIME_PROPERTY.member, retName);
        return this;
    }
    groupByUpdateTime(): this {
        this.query.groupBy(OrganizationEntitlement.__teaqlFields.UPDATE_TIME_PROPERTY.member);
        return this;
    }

    groupByUpdateTimeAs(retName: string): this {
        this.query.groupBy(OrganizationEntitlement.__teaqlFields.UPDATE_TIME_PROPERTY.member, retName);
        return this;
    }
    groupByValidUntil(): this {
        this.query.groupBy(OrganizationEntitlement.__teaqlFields.VALID_UNTIL_PROPERTY.member);
        return this;
    }

    groupByValidUntilAs(retName: string): this {
        this.query.groupBy(OrganizationEntitlement.__teaqlFields.VALID_UNTIL_PROPERTY.member, retName);
        return this;
    }
    groupByAllowanceAnchor(): this {
        this.query.groupBy(OrganizationEntitlement.__teaqlFields.ALLOWANCE_ANCHOR_PROPERTY.member);
        return this;
    }

    groupByAllowanceAnchorAs(retName: string): this {
        this.query.groupBy(OrganizationEntitlement.__teaqlFields.ALLOWANCE_ANCHOR_PROPERTY.member, retName);
        return this;
    }
    groupByVersion(): this {
        this.query.groupBy(OrganizationEntitlement.__teaqlFields.VERSION_PROPERTY.member);
        return this;
    }

    groupByVersionAs(retName: string): this {
        this.query.groupBy(OrganizationEntitlement.__teaqlFields.VERSION_PROPERTY.member, retName);
        return this;
    }

    // --- Facets ---
    facetByOrganizationAccountAs(
        facetName: string,
        request: { readonly entityName: "OrganizationAccount"; toQuery(): SelectQuery },
        includeAllFacets = true,
    ): this {
        this.query.facetBy(facetName, OrganizationEntitlement.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member, request, includeAllFacets,
            { kind: "facet", method: "facetByOrganizationAccountAs", relation: OrganizationEntitlement.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member, alias: facetName });
        return this;
    }

    facetBySubscriptionRecordAs(
        facetName: string,
        request: { readonly entityName: "SubscriptionRecord"; toQuery(): SelectQuery },
        includeAllFacets = true,
    ): this {
        this.query.facetBy(facetName, OrganizationEntitlement.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.member, request, includeAllFacets,
            { kind: "facet", method: "facetBySubscriptionRecordAs", relation: OrganizationEntitlement.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.member, alias: facetName });
        return this;
    }

    facetByPlanTierAs(
        facetName: string,
        request: { readonly entityName: "PlanTier"; toQuery(): SelectQuery },
        includeAllFacets = true,
    ): this {
        this.query.facetBy(facetName, OrganizationEntitlement.__teaqlFields.PLAN_TIER_PROPERTY.member, request, includeAllFacets,
            { kind: "facet", method: "facetByPlanTierAs", relation: OrganizationEntitlement.__teaqlFields.PLAN_TIER_PROPERTY.member, alias: facetName });
        return this;
    }


    private async executeForListInternal(context: UserContext): Promise<SmartList<OrganizationEntitlement>> {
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
            row instanceof OrganizationEntitlement
                ? row
                : OrganizationEntitlement.fromRecord(row as Record<string, unknown>, new EntityRoot()));
        const result = new SmartList<OrganizationEntitlement>(data);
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
    ): Promise<SmartList<OrganizationEntitlement>> {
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
        const data = new SmartList<OrganizationEntitlement>(aggregateOnly ? [] : rows.map((row: unknown) =>
            row instanceof OrganizationEntitlement
                ? row
                : OrganizationEntitlement.fromRecord(row as Record<string, unknown>, new EntityRoot())));
        if (aggregateOnly && rows[0]) Object.assign(data.aggregations, rows[0]);
        data.totalCount = totalCount;
        if (this._pageCountAlias !== undefined) data.aggregations[this._pageCountAlias] = totalCount;
        if (this.query.facets.length > 0) {
            data.facets = await executeRelationFacets(
                service, (query: any) => context.prepareQuery(query), preparedQuery, preparedQuery.facets);
        }
        return data;
    }

    private executeForStreamInternal(context: UserContext, chunkSize: number): AsyncIterable<OrganizationEntitlement> {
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
                    yield entity instanceof OrganizationEntitlement
                        ? entity
                        : OrganizationEntitlement.fromRecord(entity as Record<string, unknown>, new EntityRoot());
                }
            }
        })();
    }

    private ensureIntent(): void {
        // Runtime owns validation, Unicode whitespace rules and typed diagnostics.
        new QueryIntent(this._comment, this._purpose);
    }

}

export class ExecutableOrganizationEntitlementRequest {
    constructor(
        private readonly execute: (context: UserContext) => Promise<SmartList<OrganizationEntitlement>>,
        private readonly executeRows: (context: UserContext) => Promise<SmartList<Record<string, unknown>>>,
        private readonly stream: (context: UserContext, chunkSize: number) => AsyncIterable<OrganizationEntitlement>,
        private readonly limitOne: () => void,
        private readonly addComment: (comment: string) => void,
        private readonly ensureIntent: () => void,
    ) {}

    comment(c: string): this {
        this.addComment(c);
        return this;
    }

    async newEntity(context: UserContext): Promise<OrganizationEntitlement> {
        this.ensureIntent();
        if (!(context instanceof UserContext)) throw new TypeError("UserContext is required for creation");
        return OrganizationEntitlement.teaqlCreate(context);
    }

    executeForList(context: UserContext): Promise<SmartList<OrganizationEntitlement>> {
        this.ensureIntent();
        return this.execute(context);
    }

    executeForRows(context: UserContext): Promise<SmartList<Record<string, unknown>>> {
        this.ensureIntent();
        return this.executeRows(context);
    }

    executeForStream(context: UserContext, chunkSize = 1000): AsyncIterable<OrganizationEntitlement> {
        this.ensureIntent();
        return this.stream(context, chunkSize);
    }

    async executeForOne(context: UserContext): Promise<OrganizationEntitlement | undefined> {
        this.limitOne();
        return (await this.executeForList(context))[0];
    }
}