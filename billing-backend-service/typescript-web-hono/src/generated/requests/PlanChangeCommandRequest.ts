import { EntityRoot, SelectQuery, SmartList, TeaQLDataService, UserContext, executeRelationFacets } from '../../teaql-ts';
import { PlanChangeCommand } from '../models/PlanChangeCommand';
import { mergeGeneratedScalarSearch, DynamicSearchWarning, QueryIntent } from 'teaql-ts';
import type { Decimal, Long, LocalTime } from 'teaql-ts';
import { GENERATED_SEARCH_MODELS } from '../../generated-search-models';



export class PlanChangeCommandRequest {
    private query: SelectQuery;
    private filters: any[] = [];
    private _purpose: string | undefined;
    private _comment: string | undefined;
    private _pageCountAlias: string | undefined;
    private _pageCountMethod: "count" | "countAs" | undefined;
    private _dynamicSearchWarnings: DynamicSearchWarning[] = [];

    constructor(minimal = false) {
        this.query = new SelectQuery("PlanChangeCommand");
        this.filters.push({ version: { "$gte": 1 } });
        if (minimal) {
            this.selectId();
            this.selectVersion();
        }
        else this.selectSelfFields();
    }

    get entityName(): "PlanChangeCommand" {
        return "PlanChangeCommand";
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

    purpose(p: string): ExecutablePlanChangeCommandRequest {
        this.query.purpose(p);
        this._purpose = p;
        return new ExecutablePlanChangeCommandRequest(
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
        this.query.select([PlanChangeCommand.__teaqlFields.ID_PROPERTY.member, PlanChangeCommand.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member, PlanChangeCommand.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.member, PlanChangeCommand.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member, PlanChangeCommand.__teaqlFields.COMMAND_KEY_PROPERTY.member, PlanChangeCommand.__teaqlFields.FROM_PRICE_KEY_PROPERTY.member, PlanChangeCommand.__teaqlFields.TARGET_PRICE_KEY_PROPERTY.member, PlanChangeCommand.__teaqlFields.EFFECTIVE_AT_PROPERTY.member, PlanChangeCommand.__teaqlFields.CHANGE_STATUS_PROPERTY.member, PlanChangeCommand.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.member, PlanChangeCommand.__teaqlFields.PAID_UNTIL_PROPERTY.member, PlanChangeCommand.__teaqlFields.EXPECTED_UNTIL_PROPERTY.member, PlanChangeCommand.__teaqlFields.EXPECTED_AMOUNT_MINOR_PROPERTY.member, PlanChangeCommand.__teaqlFields.CREATE_TIME_PROPERTY.member, PlanChangeCommand.__teaqlFields.UPDATE_TIME_PROPERTY.member, PlanChangeCommand.__teaqlFields.VERSION_PROPERTY.member]);
        return this;
    }

    selectId(): this {
        this.query.select([PlanChangeCommand.__teaqlFields.ID_PROPERTY.member]);
        return this;
    }



    selectActorSubject(): this {
        this.query.select([PlanChangeCommand.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member]);
        return this;
    }

    selectCommandKey(): this {
        this.query.select([PlanChangeCommand.__teaqlFields.COMMAND_KEY_PROPERTY.member]);
        return this;
    }

    selectFromPriceKey(): this {
        this.query.select([PlanChangeCommand.__teaqlFields.FROM_PRICE_KEY_PROPERTY.member]);
        return this;
    }

    selectTargetPriceKey(): this {
        this.query.select([PlanChangeCommand.__teaqlFields.TARGET_PRICE_KEY_PROPERTY.member]);
        return this;
    }

    selectEffectiveAt(): this {
        this.query.select([PlanChangeCommand.__teaqlFields.EFFECTIVE_AT_PROPERTY.member]);
        return this;
    }

    selectChangeStatus(): this {
        this.query.select([PlanChangeCommand.__teaqlFields.CHANGE_STATUS_PROPERTY.member]);
        return this;
    }

    selectProviderTransactionKey(): this {
        this.query.select([PlanChangeCommand.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.member]);
        return this;
    }

    selectPaidUntil(): this {
        this.query.select([PlanChangeCommand.__teaqlFields.PAID_UNTIL_PROPERTY.member]);
        return this;
    }

    selectExpectedUntil(): this {
        this.query.select([PlanChangeCommand.__teaqlFields.EXPECTED_UNTIL_PROPERTY.member]);
        return this;
    }

    selectExpectedAmountMinor(): this {
        this.query.select([PlanChangeCommand.__teaqlFields.EXPECTED_AMOUNT_MINOR_PROPERTY.member]);
        return this;
    }

    selectCreateTime(): this {
        this.query.select([PlanChangeCommand.__teaqlFields.CREATE_TIME_PROPERTY.member]);
        return this;
    }

    selectUpdateTime(): this {
        this.query.select([PlanChangeCommand.__teaqlFields.UPDATE_TIME_PROPERTY.member]);
        return this;
    }

    selectVersion(): this {
        this.query.select([PlanChangeCommand.__teaqlFields.VERSION_PROPERTY.member]);
        return this;
    }


    selectOrganizationAccountWith(request: { readonly entityName: "OrganizationAccount"; toQuery(): SelectQuery }): this {
        this.query.select([PlanChangeCommand.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member]);
        this.query.relationQuery(
            PlanChangeCommand.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member, request.toQuery(), PlanChangeCommand.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member, "id", false,
            { kind: "relation-select", method: "selectOrganizationAccountWith", relation: PlanChangeCommand.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member });
        return this;
    }
    selectSubscriptionRecordWith(request: { readonly entityName: "SubscriptionRecord"; toQuery(): SelectQuery }): this {
        this.query.select([PlanChangeCommand.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.member]);
        this.query.relationQuery(
            PlanChangeCommand.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.member, request.toQuery(), PlanChangeCommand.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.member, "id", false,
            { kind: "relation-select", method: "selectSubscriptionRecordWith", relation: PlanChangeCommand.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.member });
        return this;
    }

    withOrganizationAccountMatching(request: { readonly entityName: "OrganizationAccount"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [PlanChangeCommand.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member]: {
                "$inSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }

    withoutOrganizationAccountMatching(request: { readonly entityName: "OrganizationAccount"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [PlanChangeCommand.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member]: {
                "$notInSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }
    withSubscriptionRecordMatching(request: { readonly entityName: "SubscriptionRecord"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [PlanChangeCommand.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.member]: {
                "$inSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }

    withoutSubscriptionRecordMatching(request: { readonly entityName: "SubscriptionRecord"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [PlanChangeCommand.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.member]: {
                "$notInSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }




        withIdIs(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.ID_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withIdIsNot(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.ID_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withIdIn(...vals: string[]): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.ID_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withIdNotIn(...vals: string[]): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.ID_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withIdGreaterThan(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.ID_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withIdGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.ID_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withIdLessThan(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.ID_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withIdLessThanOrEqualTo(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.ID_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withIdBetween(lower: string, upper: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.ID_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withIdIsKnown(): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.ID_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withIdIsUnknown(): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.ID_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        filterByOrganizationAccount(val: any): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        filterByOrganizationAccountIn(...vals: any[]): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withOrganizationAccountIsKnown(): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withOrganizationAccountIsUnknown(): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        filterBySubscriptionRecord(val: any): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        filterBySubscriptionRecordIn(...vals: any[]): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withSubscriptionRecordIsKnown(): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withSubscriptionRecordIsUnknown(): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withActorSubjectContaining(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withActorSubjectIs(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withActorSubjectIsNot(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withActorSubjectIn(...vals: string[]): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withActorSubjectNotIn(...vals: string[]): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withActorSubjectGreaterThan(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withActorSubjectGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withActorSubjectLessThan(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withActorSubjectLessThanOrEqualTo(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withActorSubjectBetween(lower: string, upper: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withActorSubjectIsKnown(): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withActorSubjectIsUnknown(): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withActorSubjectNotContaining(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withActorSubjectStartingWith(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withActorSubjectNotStartingWith(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withActorSubjectEndingWith(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withActorSubjectNotEndingWith(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withActorSubjectSoundingLike(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withCommandKeyContaining(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.COMMAND_KEY_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withCommandKeyIs(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.COMMAND_KEY_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withCommandKeyIsNot(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.COMMAND_KEY_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withCommandKeyIn(...vals: string[]): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.COMMAND_KEY_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withCommandKeyNotIn(...vals: string[]): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.COMMAND_KEY_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withCommandKeyGreaterThan(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.COMMAND_KEY_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withCommandKeyGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.COMMAND_KEY_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withCommandKeyLessThan(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.COMMAND_KEY_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withCommandKeyLessThanOrEqualTo(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.COMMAND_KEY_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withCommandKeyBetween(lower: string, upper: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.COMMAND_KEY_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withCommandKeyIsKnown(): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.COMMAND_KEY_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withCommandKeyIsUnknown(): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.COMMAND_KEY_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withCommandKeyNotContaining(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.COMMAND_KEY_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withCommandKeyStartingWith(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.COMMAND_KEY_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withCommandKeyNotStartingWith(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.COMMAND_KEY_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withCommandKeyEndingWith(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.COMMAND_KEY_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withCommandKeyNotEndingWith(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.COMMAND_KEY_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withCommandKeySoundingLike(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.COMMAND_KEY_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withFromPriceKeyContaining(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.FROM_PRICE_KEY_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withFromPriceKeyIs(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.FROM_PRICE_KEY_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withFromPriceKeyIsNot(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.FROM_PRICE_KEY_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withFromPriceKeyIn(...vals: string[]): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.FROM_PRICE_KEY_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withFromPriceKeyNotIn(...vals: string[]): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.FROM_PRICE_KEY_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withFromPriceKeyGreaterThan(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.FROM_PRICE_KEY_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withFromPriceKeyGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.FROM_PRICE_KEY_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withFromPriceKeyLessThan(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.FROM_PRICE_KEY_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withFromPriceKeyLessThanOrEqualTo(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.FROM_PRICE_KEY_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withFromPriceKeyBetween(lower: string, upper: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.FROM_PRICE_KEY_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withFromPriceKeyIsKnown(): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.FROM_PRICE_KEY_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withFromPriceKeyIsUnknown(): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.FROM_PRICE_KEY_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withFromPriceKeyNotContaining(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.FROM_PRICE_KEY_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withFromPriceKeyStartingWith(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.FROM_PRICE_KEY_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withFromPriceKeyNotStartingWith(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.FROM_PRICE_KEY_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withFromPriceKeyEndingWith(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.FROM_PRICE_KEY_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withFromPriceKeyNotEndingWith(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.FROM_PRICE_KEY_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withFromPriceKeySoundingLike(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.FROM_PRICE_KEY_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withTargetPriceKeyContaining(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.TARGET_PRICE_KEY_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withTargetPriceKeyIs(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.TARGET_PRICE_KEY_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withTargetPriceKeyIsNot(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.TARGET_PRICE_KEY_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withTargetPriceKeyIn(...vals: string[]): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.TARGET_PRICE_KEY_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withTargetPriceKeyNotIn(...vals: string[]): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.TARGET_PRICE_KEY_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withTargetPriceKeyGreaterThan(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.TARGET_PRICE_KEY_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withTargetPriceKeyGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.TARGET_PRICE_KEY_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withTargetPriceKeyLessThan(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.TARGET_PRICE_KEY_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withTargetPriceKeyLessThanOrEqualTo(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.TARGET_PRICE_KEY_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withTargetPriceKeyBetween(lower: string, upper: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.TARGET_PRICE_KEY_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withTargetPriceKeyIsKnown(): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.TARGET_PRICE_KEY_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withTargetPriceKeyIsUnknown(): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.TARGET_PRICE_KEY_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withTargetPriceKeyNotContaining(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.TARGET_PRICE_KEY_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withTargetPriceKeyStartingWith(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.TARGET_PRICE_KEY_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withTargetPriceKeyNotStartingWith(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.TARGET_PRICE_KEY_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withTargetPriceKeyEndingWith(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.TARGET_PRICE_KEY_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withTargetPriceKeyNotEndingWith(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.TARGET_PRICE_KEY_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withTargetPriceKeySoundingLike(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.TARGET_PRICE_KEY_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withEffectiveAtContaining(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.EFFECTIVE_AT_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withEffectiveAtIs(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.EFFECTIVE_AT_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withEffectiveAtIsNot(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.EFFECTIVE_AT_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withEffectiveAtIn(...vals: string[]): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.EFFECTIVE_AT_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withEffectiveAtNotIn(...vals: string[]): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.EFFECTIVE_AT_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withEffectiveAtGreaterThan(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.EFFECTIVE_AT_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withEffectiveAtGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.EFFECTIVE_AT_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withEffectiveAtLessThan(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.EFFECTIVE_AT_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withEffectiveAtLessThanOrEqualTo(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.EFFECTIVE_AT_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withEffectiveAtBetween(lower: string, upper: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.EFFECTIVE_AT_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withEffectiveAtIsKnown(): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.EFFECTIVE_AT_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withEffectiveAtIsUnknown(): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.EFFECTIVE_AT_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withEffectiveAtNotContaining(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.EFFECTIVE_AT_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withEffectiveAtStartingWith(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.EFFECTIVE_AT_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withEffectiveAtNotStartingWith(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.EFFECTIVE_AT_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withEffectiveAtEndingWith(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.EFFECTIVE_AT_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withEffectiveAtNotEndingWith(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.EFFECTIVE_AT_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withEffectiveAtSoundingLike(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.EFFECTIVE_AT_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withChangeStatusContaining(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.CHANGE_STATUS_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withChangeStatusIs(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.CHANGE_STATUS_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withChangeStatusIsNot(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.CHANGE_STATUS_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withChangeStatusIn(...vals: string[]): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.CHANGE_STATUS_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withChangeStatusNotIn(...vals: string[]): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.CHANGE_STATUS_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withChangeStatusGreaterThan(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.CHANGE_STATUS_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withChangeStatusGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.CHANGE_STATUS_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withChangeStatusLessThan(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.CHANGE_STATUS_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withChangeStatusLessThanOrEqualTo(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.CHANGE_STATUS_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withChangeStatusBetween(lower: string, upper: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.CHANGE_STATUS_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withChangeStatusIsKnown(): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.CHANGE_STATUS_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withChangeStatusIsUnknown(): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.CHANGE_STATUS_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withChangeStatusNotContaining(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.CHANGE_STATUS_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withChangeStatusStartingWith(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.CHANGE_STATUS_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withChangeStatusNotStartingWith(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.CHANGE_STATUS_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withChangeStatusEndingWith(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.CHANGE_STATUS_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withChangeStatusNotEndingWith(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.CHANGE_STATUS_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withChangeStatusSoundingLike(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.CHANGE_STATUS_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withProviderTransactionKeyContaining(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withProviderTransactionKeyIs(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withProviderTransactionKeyIsNot(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withProviderTransactionKeyIn(...vals: string[]): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withProviderTransactionKeyNotIn(...vals: string[]): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withProviderTransactionKeyGreaterThan(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withProviderTransactionKeyGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withProviderTransactionKeyLessThan(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withProviderTransactionKeyLessThanOrEqualTo(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withProviderTransactionKeyBetween(lower: string, upper: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withProviderTransactionKeyIsKnown(): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withProviderTransactionKeyIsUnknown(): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withProviderTransactionKeyNotContaining(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withProviderTransactionKeyStartingWith(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withProviderTransactionKeyNotStartingWith(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withProviderTransactionKeyEndingWith(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withProviderTransactionKeyNotEndingWith(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withProviderTransactionKeySoundingLike(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withPaidUntilContaining(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.PAID_UNTIL_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withPaidUntilIs(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.PAID_UNTIL_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withPaidUntilIsNot(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.PAID_UNTIL_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withPaidUntilIn(...vals: string[]): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.PAID_UNTIL_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withPaidUntilNotIn(...vals: string[]): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.PAID_UNTIL_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withPaidUntilGreaterThan(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.PAID_UNTIL_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withPaidUntilGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.PAID_UNTIL_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withPaidUntilLessThan(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.PAID_UNTIL_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withPaidUntilLessThanOrEqualTo(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.PAID_UNTIL_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withPaidUntilBetween(lower: string, upper: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.PAID_UNTIL_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withPaidUntilIsKnown(): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.PAID_UNTIL_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withPaidUntilIsUnknown(): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.PAID_UNTIL_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withPaidUntilNotContaining(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.PAID_UNTIL_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withPaidUntilStartingWith(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.PAID_UNTIL_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withPaidUntilNotStartingWith(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.PAID_UNTIL_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withPaidUntilEndingWith(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.PAID_UNTIL_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withPaidUntilNotEndingWith(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.PAID_UNTIL_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withPaidUntilSoundingLike(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.PAID_UNTIL_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withExpectedUntilContaining(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.EXPECTED_UNTIL_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withExpectedUntilIs(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.EXPECTED_UNTIL_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withExpectedUntilIsNot(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.EXPECTED_UNTIL_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withExpectedUntilIn(...vals: string[]): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.EXPECTED_UNTIL_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withExpectedUntilNotIn(...vals: string[]): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.EXPECTED_UNTIL_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withExpectedUntilGreaterThan(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.EXPECTED_UNTIL_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withExpectedUntilGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.EXPECTED_UNTIL_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withExpectedUntilLessThan(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.EXPECTED_UNTIL_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withExpectedUntilLessThanOrEqualTo(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.EXPECTED_UNTIL_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withExpectedUntilBetween(lower: string, upper: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.EXPECTED_UNTIL_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withExpectedUntilIsKnown(): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.EXPECTED_UNTIL_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withExpectedUntilIsUnknown(): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.EXPECTED_UNTIL_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withExpectedUntilNotContaining(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.EXPECTED_UNTIL_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withExpectedUntilStartingWith(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.EXPECTED_UNTIL_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withExpectedUntilNotStartingWith(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.EXPECTED_UNTIL_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withExpectedUntilEndingWith(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.EXPECTED_UNTIL_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withExpectedUntilNotEndingWith(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.EXPECTED_UNTIL_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withExpectedUntilSoundingLike(val: string): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.EXPECTED_UNTIL_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withExpectedAmountMinorIs(val: number): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.EXPECTED_AMOUNT_MINOR_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withExpectedAmountMinorIsNot(val: number): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.EXPECTED_AMOUNT_MINOR_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withExpectedAmountMinorIn(...vals: number[]): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.EXPECTED_AMOUNT_MINOR_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withExpectedAmountMinorNotIn(...vals: number[]): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.EXPECTED_AMOUNT_MINOR_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withExpectedAmountMinorGreaterThan(val: number): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.EXPECTED_AMOUNT_MINOR_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withExpectedAmountMinorGreaterThanOrEqualTo(val: number): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.EXPECTED_AMOUNT_MINOR_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withExpectedAmountMinorLessThan(val: number): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.EXPECTED_AMOUNT_MINOR_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withExpectedAmountMinorLessThanOrEqualTo(val: number): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.EXPECTED_AMOUNT_MINOR_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withExpectedAmountMinorBetween(lower: number, upper: number): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.EXPECTED_AMOUNT_MINOR_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withExpectedAmountMinorIsKnown(): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.EXPECTED_AMOUNT_MINOR_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withExpectedAmountMinorIsUnknown(): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.EXPECTED_AMOUNT_MINOR_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withCreateTimeIs(val: unknown): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withCreateTimeIsNot(val: unknown): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withCreateTimeIn(...vals: unknown[]): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withCreateTimeNotIn(...vals: unknown[]): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withCreateTimeGreaterThan(val: unknown): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withCreateTimeGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withCreateTimeLessThan(val: unknown): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withCreateTimeLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withCreateTimeBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withCreateTimeIsKnown(): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withCreateTimeIsUnknown(): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withUpdateTimeIs(val: unknown): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withUpdateTimeIsNot(val: unknown): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withUpdateTimeIn(...vals: unknown[]): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withUpdateTimeNotIn(...vals: unknown[]): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withUpdateTimeGreaterThan(val: unknown): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withUpdateTimeGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withUpdateTimeLessThan(val: unknown): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withUpdateTimeLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withUpdateTimeBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withUpdateTimeIsKnown(): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withUpdateTimeIsUnknown(): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withVersionIs(val: unknown): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.VERSION_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withVersionIsNot(val: unknown): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.VERSION_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withVersionIn(...vals: unknown[]): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.VERSION_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withVersionNotIn(...vals: unknown[]): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.VERSION_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withVersionGreaterThan(val: unknown): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.VERSION_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withVersionGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.VERSION_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withVersionLessThan(val: unknown): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.VERSION_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withVersionLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.VERSION_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withVersionBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.VERSION_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withVersionIsKnown(): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.VERSION_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withVersionIsUnknown(): this {
            this.filters.push({ [PlanChangeCommand.__teaqlFields.VERSION_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

    orderByIdAscending(): this {
        this.query.orderBy(PlanChangeCommand.__teaqlFields.ID_PROPERTY.member, "asc");
        return this;
    }

    orderByIdDescending(): this {
        this.query.orderBy(PlanChangeCommand.__teaqlFields.ID_PROPERTY.member, "desc");
        return this;
    }



    orderByActorSubjectAscending(): this {
        this.query.orderBy(PlanChangeCommand.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member, "asc");
        return this;
    }

    orderByActorSubjectDescending(): this {
        this.query.orderBy(PlanChangeCommand.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member, "desc");
        return this;
    }

    orderByCommandKeyAscending(): this {
        this.query.orderBy(PlanChangeCommand.__teaqlFields.COMMAND_KEY_PROPERTY.member, "asc");
        return this;
    }

    orderByCommandKeyDescending(): this {
        this.query.orderBy(PlanChangeCommand.__teaqlFields.COMMAND_KEY_PROPERTY.member, "desc");
        return this;
    }

    orderByFromPriceKeyAscending(): this {
        this.query.orderBy(PlanChangeCommand.__teaqlFields.FROM_PRICE_KEY_PROPERTY.member, "asc");
        return this;
    }

    orderByFromPriceKeyDescending(): this {
        this.query.orderBy(PlanChangeCommand.__teaqlFields.FROM_PRICE_KEY_PROPERTY.member, "desc");
        return this;
    }

    orderByTargetPriceKeyAscending(): this {
        this.query.orderBy(PlanChangeCommand.__teaqlFields.TARGET_PRICE_KEY_PROPERTY.member, "asc");
        return this;
    }

    orderByTargetPriceKeyDescending(): this {
        this.query.orderBy(PlanChangeCommand.__teaqlFields.TARGET_PRICE_KEY_PROPERTY.member, "desc");
        return this;
    }

    orderByEffectiveAtAscending(): this {
        this.query.orderBy(PlanChangeCommand.__teaqlFields.EFFECTIVE_AT_PROPERTY.member, "asc");
        return this;
    }

    orderByEffectiveAtDescending(): this {
        this.query.orderBy(PlanChangeCommand.__teaqlFields.EFFECTIVE_AT_PROPERTY.member, "desc");
        return this;
    }

    orderByChangeStatusAscending(): this {
        this.query.orderBy(PlanChangeCommand.__teaqlFields.CHANGE_STATUS_PROPERTY.member, "asc");
        return this;
    }

    orderByChangeStatusDescending(): this {
        this.query.orderBy(PlanChangeCommand.__teaqlFields.CHANGE_STATUS_PROPERTY.member, "desc");
        return this;
    }

    orderByProviderTransactionKeyAscending(): this {
        this.query.orderBy(PlanChangeCommand.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.member, "asc");
        return this;
    }

    orderByProviderTransactionKeyDescending(): this {
        this.query.orderBy(PlanChangeCommand.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.member, "desc");
        return this;
    }

    orderByPaidUntilAscending(): this {
        this.query.orderBy(PlanChangeCommand.__teaqlFields.PAID_UNTIL_PROPERTY.member, "asc");
        return this;
    }

    orderByPaidUntilDescending(): this {
        this.query.orderBy(PlanChangeCommand.__teaqlFields.PAID_UNTIL_PROPERTY.member, "desc");
        return this;
    }

    orderByExpectedUntilAscending(): this {
        this.query.orderBy(PlanChangeCommand.__teaqlFields.EXPECTED_UNTIL_PROPERTY.member, "asc");
        return this;
    }

    orderByExpectedUntilDescending(): this {
        this.query.orderBy(PlanChangeCommand.__teaqlFields.EXPECTED_UNTIL_PROPERTY.member, "desc");
        return this;
    }

    orderByExpectedAmountMinorAscending(): this {
        this.query.orderBy(PlanChangeCommand.__teaqlFields.EXPECTED_AMOUNT_MINOR_PROPERTY.member, "asc");
        return this;
    }

    orderByExpectedAmountMinorDescending(): this {
        this.query.orderBy(PlanChangeCommand.__teaqlFields.EXPECTED_AMOUNT_MINOR_PROPERTY.member, "desc");
        return this;
    }

    orderByCreateTimeAscending(): this {
        this.query.orderBy(PlanChangeCommand.__teaqlFields.CREATE_TIME_PROPERTY.member, "asc");
        return this;
    }

    orderByCreateTimeDescending(): this {
        this.query.orderBy(PlanChangeCommand.__teaqlFields.CREATE_TIME_PROPERTY.member, "desc");
        return this;
    }

    orderByUpdateTimeAscending(): this {
        this.query.orderBy(PlanChangeCommand.__teaqlFields.UPDATE_TIME_PROPERTY.member, "asc");
        return this;
    }

    orderByUpdateTimeDescending(): this {
        this.query.orderBy(PlanChangeCommand.__teaqlFields.UPDATE_TIME_PROPERTY.member, "desc");
        return this;
    }

    orderByVersionAscending(): this {
        this.query.orderBy(PlanChangeCommand.__teaqlFields.VERSION_PROPERTY.member, "asc");
        return this;
    }

    orderByVersionDescending(): this {
        this.query.orderBy(PlanChangeCommand.__teaqlFields.VERSION_PROPERTY.member, "desc");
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

    minExpectedAmountMinor(): this {
        return this.minExpectedAmountMinorAs("minOfExpectedAmountMinor");
    }

    minExpectedAmountMinorAs(retName: string): this {
        this.query.aggregate("min", PlanChangeCommand.__teaqlFields.EXPECTED_AMOUNT_MINOR_PROPERTY.member, retName);
        return this;
    }
    maxExpectedAmountMinor(): this {
        return this.maxExpectedAmountMinorAs("maxOfExpectedAmountMinor");
    }

    maxExpectedAmountMinorAs(retName: string): this {
        this.query.aggregate("max", PlanChangeCommand.__teaqlFields.EXPECTED_AMOUNT_MINOR_PROPERTY.member, retName);
        return this;
    }
    sumExpectedAmountMinor(): this {
        return this.sumExpectedAmountMinorAs("sumOfExpectedAmountMinor");
    }

    sumExpectedAmountMinorAs(retName: string): this {
        this.query.aggregate("sum", PlanChangeCommand.__teaqlFields.EXPECTED_AMOUNT_MINOR_PROPERTY.member, retName);
        return this;
    }
    avgExpectedAmountMinor(): this {
        return this.avgExpectedAmountMinorAs("avgOfExpectedAmountMinor");
    }

    avgExpectedAmountMinorAs(retName: string): this {
        this.query.aggregate("avg", PlanChangeCommand.__teaqlFields.EXPECTED_AMOUNT_MINOR_PROPERTY.member, retName);
        return this;
    }
    standardDeviationExpectedAmountMinor(): this {
        return this.standardDeviationExpectedAmountMinorAs("standardDeviationOfExpectedAmountMinor");
    }

    standardDeviationExpectedAmountMinorAs(retName: string): this {
        this.query.aggregate("stddev", PlanChangeCommand.__teaqlFields.EXPECTED_AMOUNT_MINOR_PROPERTY.member, retName);
        return this;
    }
    squareRootOfPopulationStandardDeviationExpectedAmountMinor(): this {
        return this.squareRootOfPopulationStandardDeviationExpectedAmountMinorAs("squareRootOfPopulationStandardDeviationOfExpectedAmountMinor");
    }

    squareRootOfPopulationStandardDeviationExpectedAmountMinorAs(retName: string): this {
        this.query.aggregate("stddev_pop", PlanChangeCommand.__teaqlFields.EXPECTED_AMOUNT_MINOR_PROPERTY.member, retName);
        return this;
    }
    sampleVarianceExpectedAmountMinor(): this {
        return this.sampleVarianceExpectedAmountMinorAs("sampleVarianceOfExpectedAmountMinor");
    }

    sampleVarianceExpectedAmountMinorAs(retName: string): this {
        this.query.aggregate("var_samp", PlanChangeCommand.__teaqlFields.EXPECTED_AMOUNT_MINOR_PROPERTY.member, retName);
        return this;
    }
    samplePopulationVarianceExpectedAmountMinor(): this {
        return this.samplePopulationVarianceExpectedAmountMinorAs("samplePopulationVarianceOfExpectedAmountMinor");
    }

    samplePopulationVarianceExpectedAmountMinorAs(retName: string): this {
        this.query.aggregate("var_pop", PlanChangeCommand.__teaqlFields.EXPECTED_AMOUNT_MINOR_PROPERTY.member, retName);
        return this;
    }

    // --- Group By ---
    groupById(): this {
        this.query.groupBy(PlanChangeCommand.__teaqlFields.ID_PROPERTY.member);
        return this;
    }

    groupByIdAs(retName: string): this {
        this.query.groupBy(PlanChangeCommand.__teaqlFields.ID_PROPERTY.member, retName);
        return this;
    }
    groupByOrganizationAccount(): this {
        this.query.groupBy(PlanChangeCommand.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member);
        return this;
    }

    groupByOrganizationAccountAs(retName: string): this {
        this.query.groupBy(PlanChangeCommand.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member, retName);
        return this;
    }
    groupBySubscriptionRecord(): this {
        this.query.groupBy(PlanChangeCommand.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.member);
        return this;
    }

    groupBySubscriptionRecordAs(retName: string): this {
        this.query.groupBy(PlanChangeCommand.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.member, retName);
        return this;
    }
    groupByActorSubject(): this {
        this.query.groupBy(PlanChangeCommand.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member);
        return this;
    }

    groupByActorSubjectAs(retName: string): this {
        this.query.groupBy(PlanChangeCommand.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member, retName);
        return this;
    }
    groupByCommandKey(): this {
        this.query.groupBy(PlanChangeCommand.__teaqlFields.COMMAND_KEY_PROPERTY.member);
        return this;
    }

    groupByCommandKeyAs(retName: string): this {
        this.query.groupBy(PlanChangeCommand.__teaqlFields.COMMAND_KEY_PROPERTY.member, retName);
        return this;
    }
    groupByFromPriceKey(): this {
        this.query.groupBy(PlanChangeCommand.__teaqlFields.FROM_PRICE_KEY_PROPERTY.member);
        return this;
    }

    groupByFromPriceKeyAs(retName: string): this {
        this.query.groupBy(PlanChangeCommand.__teaqlFields.FROM_PRICE_KEY_PROPERTY.member, retName);
        return this;
    }
    groupByTargetPriceKey(): this {
        this.query.groupBy(PlanChangeCommand.__teaqlFields.TARGET_PRICE_KEY_PROPERTY.member);
        return this;
    }

    groupByTargetPriceKeyAs(retName: string): this {
        this.query.groupBy(PlanChangeCommand.__teaqlFields.TARGET_PRICE_KEY_PROPERTY.member, retName);
        return this;
    }
    groupByEffectiveAt(): this {
        this.query.groupBy(PlanChangeCommand.__teaqlFields.EFFECTIVE_AT_PROPERTY.member);
        return this;
    }

    groupByEffectiveAtAs(retName: string): this {
        this.query.groupBy(PlanChangeCommand.__teaqlFields.EFFECTIVE_AT_PROPERTY.member, retName);
        return this;
    }
    groupByChangeStatus(): this {
        this.query.groupBy(PlanChangeCommand.__teaqlFields.CHANGE_STATUS_PROPERTY.member);
        return this;
    }

    groupByChangeStatusAs(retName: string): this {
        this.query.groupBy(PlanChangeCommand.__teaqlFields.CHANGE_STATUS_PROPERTY.member, retName);
        return this;
    }
    groupByProviderTransactionKey(): this {
        this.query.groupBy(PlanChangeCommand.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.member);
        return this;
    }

    groupByProviderTransactionKeyAs(retName: string): this {
        this.query.groupBy(PlanChangeCommand.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.member, retName);
        return this;
    }
    groupByPaidUntil(): this {
        this.query.groupBy(PlanChangeCommand.__teaqlFields.PAID_UNTIL_PROPERTY.member);
        return this;
    }

    groupByPaidUntilAs(retName: string): this {
        this.query.groupBy(PlanChangeCommand.__teaqlFields.PAID_UNTIL_PROPERTY.member, retName);
        return this;
    }
    groupByExpectedUntil(): this {
        this.query.groupBy(PlanChangeCommand.__teaqlFields.EXPECTED_UNTIL_PROPERTY.member);
        return this;
    }

    groupByExpectedUntilAs(retName: string): this {
        this.query.groupBy(PlanChangeCommand.__teaqlFields.EXPECTED_UNTIL_PROPERTY.member, retName);
        return this;
    }
    groupByExpectedAmountMinor(): this {
        this.query.groupBy(PlanChangeCommand.__teaqlFields.EXPECTED_AMOUNT_MINOR_PROPERTY.member);
        return this;
    }

    groupByExpectedAmountMinorAs(retName: string): this {
        this.query.groupBy(PlanChangeCommand.__teaqlFields.EXPECTED_AMOUNT_MINOR_PROPERTY.member, retName);
        return this;
    }
    groupByCreateTime(): this {
        this.query.groupBy(PlanChangeCommand.__teaqlFields.CREATE_TIME_PROPERTY.member);
        return this;
    }

    groupByCreateTimeAs(retName: string): this {
        this.query.groupBy(PlanChangeCommand.__teaqlFields.CREATE_TIME_PROPERTY.member, retName);
        return this;
    }
    groupByUpdateTime(): this {
        this.query.groupBy(PlanChangeCommand.__teaqlFields.UPDATE_TIME_PROPERTY.member);
        return this;
    }

    groupByUpdateTimeAs(retName: string): this {
        this.query.groupBy(PlanChangeCommand.__teaqlFields.UPDATE_TIME_PROPERTY.member, retName);
        return this;
    }
    groupByVersion(): this {
        this.query.groupBy(PlanChangeCommand.__teaqlFields.VERSION_PROPERTY.member);
        return this;
    }

    groupByVersionAs(retName: string): this {
        this.query.groupBy(PlanChangeCommand.__teaqlFields.VERSION_PROPERTY.member, retName);
        return this;
    }

    // --- Facets ---
    facetByOrganizationAccountAs(
        facetName: string,
        request: { readonly entityName: "OrganizationAccount"; toQuery(): SelectQuery },
        includeAllFacets = true,
    ): this {
        this.query.facetBy(facetName, PlanChangeCommand.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member, request, includeAllFacets,
            { kind: "facet", method: "facetByOrganizationAccountAs", relation: PlanChangeCommand.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member, alias: facetName });
        return this;
    }

    facetBySubscriptionRecordAs(
        facetName: string,
        request: { readonly entityName: "SubscriptionRecord"; toQuery(): SelectQuery },
        includeAllFacets = true,
    ): this {
        this.query.facetBy(facetName, PlanChangeCommand.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.member, request, includeAllFacets,
            { kind: "facet", method: "facetBySubscriptionRecordAs", relation: PlanChangeCommand.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.member, alias: facetName });
        return this;
    }


    private async executeForListInternal(context: UserContext): Promise<SmartList<PlanChangeCommand>> {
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
            row instanceof PlanChangeCommand
                ? row
                : PlanChangeCommand.fromRecord(row as Record<string, unknown>, new EntityRoot()));
        const result = new SmartList<PlanChangeCommand>(data);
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
    ): Promise<SmartList<PlanChangeCommand>> {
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
        const data = new SmartList<PlanChangeCommand>(aggregateOnly ? [] : rows.map((row: unknown) =>
            row instanceof PlanChangeCommand
                ? row
                : PlanChangeCommand.fromRecord(row as Record<string, unknown>, new EntityRoot())));
        if (aggregateOnly && rows[0]) Object.assign(data.aggregations, rows[0]);
        data.totalCount = totalCount;
        if (this._pageCountAlias !== undefined) data.aggregations[this._pageCountAlias] = totalCount;
        if (this.query.facets.length > 0) {
            data.facets = await executeRelationFacets(
                service, (query: any) => context.prepareQuery(query), preparedQuery, preparedQuery.facets);
        }
        return data;
    }

    private executeForStreamInternal(context: UserContext, chunkSize: number): AsyncIterable<PlanChangeCommand> {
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
                    yield entity instanceof PlanChangeCommand
                        ? entity
                        : PlanChangeCommand.fromRecord(entity as Record<string, unknown>, new EntityRoot());
                }
            }
        })();
    }

    private ensureIntent(): void {
        // Runtime owns validation, Unicode whitespace rules and typed diagnostics.
        new QueryIntent(this._comment, this._purpose);
    }

}

export class ExecutablePlanChangeCommandRequest {
    constructor(
        private readonly execute: (context: UserContext) => Promise<SmartList<PlanChangeCommand>>,
        private readonly executeRows: (context: UserContext) => Promise<SmartList<Record<string, unknown>>>,
        private readonly stream: (context: UserContext, chunkSize: number) => AsyncIterable<PlanChangeCommand>,
        private readonly limitOne: () => void,
        private readonly addComment: (comment: string) => void,
        private readonly ensureIntent: () => void,
    ) {}

    comment(c: string): this {
        this.addComment(c);
        return this;
    }

    async newEntity(context: UserContext): Promise<PlanChangeCommand> {
        this.ensureIntent();
        if (!(context instanceof UserContext)) throw new TypeError("UserContext is required for creation");
        return PlanChangeCommand.teaqlCreate(context);
    }

    executeForList(context: UserContext): Promise<SmartList<PlanChangeCommand>> {
        this.ensureIntent();
        return this.execute(context);
    }

    executeForRows(context: UserContext): Promise<SmartList<Record<string, unknown>>> {
        this.ensureIntent();
        return this.executeRows(context);
    }

    executeForStream(context: UserContext, chunkSize = 1000): AsyncIterable<PlanChangeCommand> {
        this.ensureIntent();
        return this.stream(context, chunkSize);
    }

    async executeForOne(context: UserContext): Promise<PlanChangeCommand | undefined> {
        this.limitOne();
        return (await this.executeForList(context))[0];
    }
}