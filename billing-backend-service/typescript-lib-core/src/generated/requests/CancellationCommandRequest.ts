import { EntityRoot, SelectQuery, SmartList, TeaQLDataService, UserContext, executeRelationFacets } from '../../teaql-ts';
import { CancellationCommand } from '../models/CancellationCommand';
import { mergeGeneratedScalarSearch, DynamicSearchWarning, QueryIntent } from 'teaql-ts';
import type { Decimal, Long, LocalTime } from 'teaql-ts';
import { GENERATED_SEARCH_MODELS } from '../../generated-search-models';



export class CancellationCommandRequest {
    private query: SelectQuery;
    private filters: any[] = [];
    private _purpose: string | undefined;
    private _comment: string | undefined;
    private _pageCountAlias: string | undefined;
    private _pageCountMethod: "count" | "countAs" | undefined;
    private _dynamicSearchWarnings: DynamicSearchWarning[] = [];

    constructor(minimal = false) {
        this.query = new SelectQuery("CancellationCommand");
        this.filters.push({ version: { "$gte": 1 } });
        if (minimal) {
            this.selectId();
            this.selectVersion();
        }
        else this.selectSelfFields();
    }

    get entityName(): "CancellationCommand" {
        return "CancellationCommand";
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

    purpose(p: string): ExecutableCancellationCommandRequest {
        this.query.purpose(p);
        this._purpose = p;
        return new ExecutableCancellationCommandRequest(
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
        this.query.select([CancellationCommand.__teaqlFields.ID_PROPERTY.member, CancellationCommand.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member, CancellationCommand.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.member, CancellationCommand.__teaqlFields.COMMAND_STATE_PROPERTY.member, CancellationCommand.__teaqlFields.COMMAND_KEY_PROPERTY.member, CancellationCommand.__teaqlFields.OPERATION_KEY_PROPERTY.member, CancellationCommand.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member, CancellationCommand.__teaqlFields.EXPECTED_PERIOD_END_PROPERTY.member, CancellationCommand.__teaqlFields.REQUESTED_AT_PROPERTY.member, CancellationCommand.__teaqlFields.RESULT_CODE_PROPERTY.member, CancellationCommand.__teaqlFields.CREATE_TIME_PROPERTY.member, CancellationCommand.__teaqlFields.UPDATE_TIME_PROPERTY.member, CancellationCommand.__teaqlFields.VERSION_PROPERTY.member]);
        return this;
    }

    selectId(): this {
        this.query.select([CancellationCommand.__teaqlFields.ID_PROPERTY.member]);
        return this;
    }




    selectCommandKey(): this {
        this.query.select([CancellationCommand.__teaqlFields.COMMAND_KEY_PROPERTY.member]);
        return this;
    }

    selectOperationKey(): this {
        this.query.select([CancellationCommand.__teaqlFields.OPERATION_KEY_PROPERTY.member]);
        return this;
    }

    selectActorSubject(): this {
        this.query.select([CancellationCommand.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member]);
        return this;
    }

    selectExpectedPeriodEnd(): this {
        this.query.select([CancellationCommand.__teaqlFields.EXPECTED_PERIOD_END_PROPERTY.member]);
        return this;
    }

    selectRequestedAt(): this {
        this.query.select([CancellationCommand.__teaqlFields.REQUESTED_AT_PROPERTY.member]);
        return this;
    }

    selectResultCode(): this {
        this.query.select([CancellationCommand.__teaqlFields.RESULT_CODE_PROPERTY.member]);
        return this;
    }

    selectCreateTime(): this {
        this.query.select([CancellationCommand.__teaqlFields.CREATE_TIME_PROPERTY.member]);
        return this;
    }

    selectUpdateTime(): this {
        this.query.select([CancellationCommand.__teaqlFields.UPDATE_TIME_PROPERTY.member]);
        return this;
    }

    selectVersion(): this {
        this.query.select([CancellationCommand.__teaqlFields.VERSION_PROPERTY.member]);
        return this;
    }


    selectOrganizationAccountWith(request: { readonly entityName: "OrganizationAccount"; toQuery(): SelectQuery }): this {
        this.query.select([CancellationCommand.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member]);
        this.query.relationQuery(
            CancellationCommand.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member, request.toQuery(), CancellationCommand.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member, "id", false,
            { kind: "relation-select", method: "selectOrganizationAccountWith", relation: CancellationCommand.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member });
        return this;
    }
    selectSubscriptionRecordWith(request: { readonly entityName: "SubscriptionRecord"; toQuery(): SelectQuery }): this {
        this.query.select([CancellationCommand.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.member]);
        this.query.relationQuery(
            CancellationCommand.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.member, request.toQuery(), CancellationCommand.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.member, "id", false,
            { kind: "relation-select", method: "selectSubscriptionRecordWith", relation: CancellationCommand.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.member });
        return this;
    }
    selectCommandStateWith(request: { readonly entityName: "CommandState"; toQuery(): SelectQuery }): this {
        this.query.select([CancellationCommand.__teaqlFields.COMMAND_STATE_PROPERTY.member]);
        this.query.relationQuery(
            CancellationCommand.__teaqlFields.COMMAND_STATE_PROPERTY.member, request.toQuery(), CancellationCommand.__teaqlFields.COMMAND_STATE_PROPERTY.member, "id", false,
            { kind: "relation-select", method: "selectCommandStateWith", relation: CancellationCommand.__teaqlFields.COMMAND_STATE_PROPERTY.member });
        return this;
    }

    withOrganizationAccountMatching(request: { readonly entityName: "OrganizationAccount"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [CancellationCommand.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member]: {
                "$inSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }

    withoutOrganizationAccountMatching(request: { readonly entityName: "OrganizationAccount"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [CancellationCommand.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member]: {
                "$notInSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }
    withSubscriptionRecordMatching(request: { readonly entityName: "SubscriptionRecord"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [CancellationCommand.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.member]: {
                "$inSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }

    withoutSubscriptionRecordMatching(request: { readonly entityName: "SubscriptionRecord"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [CancellationCommand.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.member]: {
                "$notInSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }
    withCommandStateMatching(request: { readonly entityName: "CommandState"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [CancellationCommand.__teaqlFields.COMMAND_STATE_PROPERTY.member]: {
                "$inSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }

    withoutCommandStateMatching(request: { readonly entityName: "CommandState"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [CancellationCommand.__teaqlFields.COMMAND_STATE_PROPERTY.member]: {
                "$notInSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }




        withIdIs(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.ID_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withIdIsNot(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.ID_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withIdIn(...vals: string[]): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.ID_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withIdNotIn(...vals: string[]): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.ID_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withIdGreaterThan(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.ID_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withIdGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.ID_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withIdLessThan(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.ID_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withIdLessThanOrEqualTo(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.ID_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withIdBetween(lower: string, upper: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.ID_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withIdIsKnown(): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.ID_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withIdIsUnknown(): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.ID_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        filterByOrganizationAccount(val: any): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        filterByOrganizationAccountIn(...vals: any[]): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withOrganizationAccountIsKnown(): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withOrganizationAccountIsUnknown(): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        filterBySubscriptionRecord(val: any): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        filterBySubscriptionRecordIn(...vals: any[]): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withSubscriptionRecordIsKnown(): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withSubscriptionRecordIsUnknown(): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        filterByCommandState(val: any): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.COMMAND_STATE_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        filterByCommandStateIn(...vals: any[]): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.COMMAND_STATE_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withCommandStateIsKnown(): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.COMMAND_STATE_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withCommandStateIsUnknown(): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.COMMAND_STATE_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withCommandStateIsPrepared(): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.COMMAND_STATE_PROPERTY.member]: { "$eq": "1001" } });
            return this;
        }
        withCommandStateIsConfirmed(): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.COMMAND_STATE_PROPERTY.member]: { "$eq": "1002" } });
            return this;
        }
        withCommandStateIsUncertain(): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.COMMAND_STATE_PROPERTY.member]: { "$eq": "1003" } });
            return this;
        }
        withCommandStateIsRejected(): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.COMMAND_STATE_PROPERTY.member]: { "$eq": "1004" } });
            return this;
        }
        withCommandStateIsObserved(): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.COMMAND_STATE_PROPERTY.member]: { "$eq": "1005" } });
            return this;
        }

        withCommandKeyContaining(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.COMMAND_KEY_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withCommandKeyIs(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.COMMAND_KEY_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withCommandKeyIsNot(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.COMMAND_KEY_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withCommandKeyIn(...vals: string[]): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.COMMAND_KEY_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withCommandKeyNotIn(...vals: string[]): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.COMMAND_KEY_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withCommandKeyGreaterThan(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.COMMAND_KEY_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withCommandKeyGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.COMMAND_KEY_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withCommandKeyLessThan(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.COMMAND_KEY_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withCommandKeyLessThanOrEqualTo(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.COMMAND_KEY_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withCommandKeyBetween(lower: string, upper: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.COMMAND_KEY_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withCommandKeyIsKnown(): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.COMMAND_KEY_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withCommandKeyIsUnknown(): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.COMMAND_KEY_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withCommandKeyNotContaining(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.COMMAND_KEY_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withCommandKeyStartingWith(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.COMMAND_KEY_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withCommandKeyNotStartingWith(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.COMMAND_KEY_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withCommandKeyEndingWith(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.COMMAND_KEY_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withCommandKeyNotEndingWith(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.COMMAND_KEY_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withCommandKeySoundingLike(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.COMMAND_KEY_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withOperationKeyContaining(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.OPERATION_KEY_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withOperationKeyIs(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.OPERATION_KEY_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withOperationKeyIsNot(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.OPERATION_KEY_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withOperationKeyIn(...vals: string[]): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.OPERATION_KEY_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withOperationKeyNotIn(...vals: string[]): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.OPERATION_KEY_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withOperationKeyGreaterThan(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.OPERATION_KEY_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withOperationKeyGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.OPERATION_KEY_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withOperationKeyLessThan(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.OPERATION_KEY_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withOperationKeyLessThanOrEqualTo(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.OPERATION_KEY_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withOperationKeyBetween(lower: string, upper: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.OPERATION_KEY_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withOperationKeyIsKnown(): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.OPERATION_KEY_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withOperationKeyIsUnknown(): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.OPERATION_KEY_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withOperationKeyNotContaining(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.OPERATION_KEY_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withOperationKeyStartingWith(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.OPERATION_KEY_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withOperationKeyNotStartingWith(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.OPERATION_KEY_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withOperationKeyEndingWith(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.OPERATION_KEY_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withOperationKeyNotEndingWith(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.OPERATION_KEY_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withOperationKeySoundingLike(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.OPERATION_KEY_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withActorSubjectContaining(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withActorSubjectIs(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withActorSubjectIsNot(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withActorSubjectIn(...vals: string[]): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withActorSubjectNotIn(...vals: string[]): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withActorSubjectGreaterThan(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withActorSubjectGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withActorSubjectLessThan(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withActorSubjectLessThanOrEqualTo(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withActorSubjectBetween(lower: string, upper: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withActorSubjectIsKnown(): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withActorSubjectIsUnknown(): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withActorSubjectNotContaining(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withActorSubjectStartingWith(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withActorSubjectNotStartingWith(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withActorSubjectEndingWith(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withActorSubjectNotEndingWith(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withActorSubjectSoundingLike(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withExpectedPeriodEndContaining(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.EXPECTED_PERIOD_END_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withExpectedPeriodEndIs(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.EXPECTED_PERIOD_END_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withExpectedPeriodEndIsNot(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.EXPECTED_PERIOD_END_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withExpectedPeriodEndIn(...vals: string[]): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.EXPECTED_PERIOD_END_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withExpectedPeriodEndNotIn(...vals: string[]): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.EXPECTED_PERIOD_END_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withExpectedPeriodEndGreaterThan(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.EXPECTED_PERIOD_END_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withExpectedPeriodEndGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.EXPECTED_PERIOD_END_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withExpectedPeriodEndLessThan(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.EXPECTED_PERIOD_END_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withExpectedPeriodEndLessThanOrEqualTo(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.EXPECTED_PERIOD_END_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withExpectedPeriodEndBetween(lower: string, upper: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.EXPECTED_PERIOD_END_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withExpectedPeriodEndIsKnown(): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.EXPECTED_PERIOD_END_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withExpectedPeriodEndIsUnknown(): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.EXPECTED_PERIOD_END_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withExpectedPeriodEndNotContaining(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.EXPECTED_PERIOD_END_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withExpectedPeriodEndStartingWith(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.EXPECTED_PERIOD_END_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withExpectedPeriodEndNotStartingWith(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.EXPECTED_PERIOD_END_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withExpectedPeriodEndEndingWith(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.EXPECTED_PERIOD_END_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withExpectedPeriodEndNotEndingWith(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.EXPECTED_PERIOD_END_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withExpectedPeriodEndSoundingLike(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.EXPECTED_PERIOD_END_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withRequestedAtContaining(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.REQUESTED_AT_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withRequestedAtIs(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.REQUESTED_AT_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withRequestedAtIsNot(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.REQUESTED_AT_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withRequestedAtIn(...vals: string[]): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.REQUESTED_AT_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withRequestedAtNotIn(...vals: string[]): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.REQUESTED_AT_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withRequestedAtGreaterThan(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.REQUESTED_AT_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withRequestedAtGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.REQUESTED_AT_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withRequestedAtLessThan(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.REQUESTED_AT_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withRequestedAtLessThanOrEqualTo(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.REQUESTED_AT_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withRequestedAtBetween(lower: string, upper: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.REQUESTED_AT_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withRequestedAtIsKnown(): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.REQUESTED_AT_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withRequestedAtIsUnknown(): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.REQUESTED_AT_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withRequestedAtNotContaining(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.REQUESTED_AT_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withRequestedAtStartingWith(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.REQUESTED_AT_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withRequestedAtNotStartingWith(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.REQUESTED_AT_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withRequestedAtEndingWith(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.REQUESTED_AT_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withRequestedAtNotEndingWith(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.REQUESTED_AT_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withRequestedAtSoundingLike(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.REQUESTED_AT_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withResultCodeContaining(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.RESULT_CODE_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withResultCodeIs(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.RESULT_CODE_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withResultCodeIsNot(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.RESULT_CODE_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withResultCodeIn(...vals: string[]): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.RESULT_CODE_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withResultCodeNotIn(...vals: string[]): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.RESULT_CODE_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withResultCodeGreaterThan(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.RESULT_CODE_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withResultCodeGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.RESULT_CODE_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withResultCodeLessThan(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.RESULT_CODE_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withResultCodeLessThanOrEqualTo(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.RESULT_CODE_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withResultCodeBetween(lower: string, upper: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.RESULT_CODE_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withResultCodeIsKnown(): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.RESULT_CODE_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withResultCodeIsUnknown(): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.RESULT_CODE_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withResultCodeNotContaining(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.RESULT_CODE_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withResultCodeStartingWith(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.RESULT_CODE_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withResultCodeNotStartingWith(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.RESULT_CODE_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withResultCodeEndingWith(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.RESULT_CODE_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withResultCodeNotEndingWith(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.RESULT_CODE_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withResultCodeSoundingLike(val: string): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.RESULT_CODE_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withCreateTimeIs(val: unknown): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withCreateTimeIsNot(val: unknown): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withCreateTimeIn(...vals: unknown[]): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withCreateTimeNotIn(...vals: unknown[]): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withCreateTimeGreaterThan(val: unknown): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withCreateTimeGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withCreateTimeLessThan(val: unknown): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withCreateTimeLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withCreateTimeBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withCreateTimeIsKnown(): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withCreateTimeIsUnknown(): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withUpdateTimeIs(val: unknown): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withUpdateTimeIsNot(val: unknown): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withUpdateTimeIn(...vals: unknown[]): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withUpdateTimeNotIn(...vals: unknown[]): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withUpdateTimeGreaterThan(val: unknown): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withUpdateTimeGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withUpdateTimeLessThan(val: unknown): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withUpdateTimeLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withUpdateTimeBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withUpdateTimeIsKnown(): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withUpdateTimeIsUnknown(): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withVersionIs(val: unknown): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.VERSION_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withVersionIsNot(val: unknown): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.VERSION_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withVersionIn(...vals: unknown[]): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.VERSION_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withVersionNotIn(...vals: unknown[]): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.VERSION_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withVersionGreaterThan(val: unknown): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.VERSION_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withVersionGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.VERSION_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withVersionLessThan(val: unknown): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.VERSION_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withVersionLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.VERSION_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withVersionBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.VERSION_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withVersionIsKnown(): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.VERSION_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withVersionIsUnknown(): this {
            this.filters.push({ [CancellationCommand.__teaqlFields.VERSION_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

    orderByIdAscending(): this {
        this.query.orderBy(CancellationCommand.__teaqlFields.ID_PROPERTY.member, "asc");
        return this;
    }

    orderByIdDescending(): this {
        this.query.orderBy(CancellationCommand.__teaqlFields.ID_PROPERTY.member, "desc");
        return this;
    }




    orderByCommandKeyAscending(): this {
        this.query.orderBy(CancellationCommand.__teaqlFields.COMMAND_KEY_PROPERTY.member, "asc");
        return this;
    }

    orderByCommandKeyDescending(): this {
        this.query.orderBy(CancellationCommand.__teaqlFields.COMMAND_KEY_PROPERTY.member, "desc");
        return this;
    }

    orderByOperationKeyAscending(): this {
        this.query.orderBy(CancellationCommand.__teaqlFields.OPERATION_KEY_PROPERTY.member, "asc");
        return this;
    }

    orderByOperationKeyDescending(): this {
        this.query.orderBy(CancellationCommand.__teaqlFields.OPERATION_KEY_PROPERTY.member, "desc");
        return this;
    }

    orderByActorSubjectAscending(): this {
        this.query.orderBy(CancellationCommand.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member, "asc");
        return this;
    }

    orderByActorSubjectDescending(): this {
        this.query.orderBy(CancellationCommand.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member, "desc");
        return this;
    }

    orderByExpectedPeriodEndAscending(): this {
        this.query.orderBy(CancellationCommand.__teaqlFields.EXPECTED_PERIOD_END_PROPERTY.member, "asc");
        return this;
    }

    orderByExpectedPeriodEndDescending(): this {
        this.query.orderBy(CancellationCommand.__teaqlFields.EXPECTED_PERIOD_END_PROPERTY.member, "desc");
        return this;
    }

    orderByRequestedAtAscending(): this {
        this.query.orderBy(CancellationCommand.__teaqlFields.REQUESTED_AT_PROPERTY.member, "asc");
        return this;
    }

    orderByRequestedAtDescending(): this {
        this.query.orderBy(CancellationCommand.__teaqlFields.REQUESTED_AT_PROPERTY.member, "desc");
        return this;
    }

    orderByResultCodeAscending(): this {
        this.query.orderBy(CancellationCommand.__teaqlFields.RESULT_CODE_PROPERTY.member, "asc");
        return this;
    }

    orderByResultCodeDescending(): this {
        this.query.orderBy(CancellationCommand.__teaqlFields.RESULT_CODE_PROPERTY.member, "desc");
        return this;
    }

    orderByCreateTimeAscending(): this {
        this.query.orderBy(CancellationCommand.__teaqlFields.CREATE_TIME_PROPERTY.member, "asc");
        return this;
    }

    orderByCreateTimeDescending(): this {
        this.query.orderBy(CancellationCommand.__teaqlFields.CREATE_TIME_PROPERTY.member, "desc");
        return this;
    }

    orderByUpdateTimeAscending(): this {
        this.query.orderBy(CancellationCommand.__teaqlFields.UPDATE_TIME_PROPERTY.member, "asc");
        return this;
    }

    orderByUpdateTimeDescending(): this {
        this.query.orderBy(CancellationCommand.__teaqlFields.UPDATE_TIME_PROPERTY.member, "desc");
        return this;
    }

    orderByVersionAscending(): this {
        this.query.orderBy(CancellationCommand.__teaqlFields.VERSION_PROPERTY.member, "asc");
        return this;
    }

    orderByVersionDescending(): this {
        this.query.orderBy(CancellationCommand.__teaqlFields.VERSION_PROPERTY.member, "desc");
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
        this.query.groupBy(CancellationCommand.__teaqlFields.ID_PROPERTY.member);
        return this;
    }

    groupByIdAs(retName: string): this {
        this.query.groupBy(CancellationCommand.__teaqlFields.ID_PROPERTY.member, retName);
        return this;
    }
    groupByOrganizationAccount(): this {
        this.query.groupBy(CancellationCommand.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member);
        return this;
    }

    groupByOrganizationAccountAs(retName: string): this {
        this.query.groupBy(CancellationCommand.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member, retName);
        return this;
    }
    groupBySubscriptionRecord(): this {
        this.query.groupBy(CancellationCommand.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.member);
        return this;
    }

    groupBySubscriptionRecordAs(retName: string): this {
        this.query.groupBy(CancellationCommand.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.member, retName);
        return this;
    }
    groupByCommandState(): this {
        this.query.groupBy(CancellationCommand.__teaqlFields.COMMAND_STATE_PROPERTY.member);
        return this;
    }

    groupByCommandStateAs(retName: string): this {
        this.query.groupBy(CancellationCommand.__teaqlFields.COMMAND_STATE_PROPERTY.member, retName);
        return this;
    }
    groupByCommandKey(): this {
        this.query.groupBy(CancellationCommand.__teaqlFields.COMMAND_KEY_PROPERTY.member);
        return this;
    }

    groupByCommandKeyAs(retName: string): this {
        this.query.groupBy(CancellationCommand.__teaqlFields.COMMAND_KEY_PROPERTY.member, retName);
        return this;
    }
    groupByOperationKey(): this {
        this.query.groupBy(CancellationCommand.__teaqlFields.OPERATION_KEY_PROPERTY.member);
        return this;
    }

    groupByOperationKeyAs(retName: string): this {
        this.query.groupBy(CancellationCommand.__teaqlFields.OPERATION_KEY_PROPERTY.member, retName);
        return this;
    }
    groupByActorSubject(): this {
        this.query.groupBy(CancellationCommand.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member);
        return this;
    }

    groupByActorSubjectAs(retName: string): this {
        this.query.groupBy(CancellationCommand.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member, retName);
        return this;
    }
    groupByExpectedPeriodEnd(): this {
        this.query.groupBy(CancellationCommand.__teaqlFields.EXPECTED_PERIOD_END_PROPERTY.member);
        return this;
    }

    groupByExpectedPeriodEndAs(retName: string): this {
        this.query.groupBy(CancellationCommand.__teaqlFields.EXPECTED_PERIOD_END_PROPERTY.member, retName);
        return this;
    }
    groupByRequestedAt(): this {
        this.query.groupBy(CancellationCommand.__teaqlFields.REQUESTED_AT_PROPERTY.member);
        return this;
    }

    groupByRequestedAtAs(retName: string): this {
        this.query.groupBy(CancellationCommand.__teaqlFields.REQUESTED_AT_PROPERTY.member, retName);
        return this;
    }
    groupByResultCode(): this {
        this.query.groupBy(CancellationCommand.__teaqlFields.RESULT_CODE_PROPERTY.member);
        return this;
    }

    groupByResultCodeAs(retName: string): this {
        this.query.groupBy(CancellationCommand.__teaqlFields.RESULT_CODE_PROPERTY.member, retName);
        return this;
    }
    groupByCreateTime(): this {
        this.query.groupBy(CancellationCommand.__teaqlFields.CREATE_TIME_PROPERTY.member);
        return this;
    }

    groupByCreateTimeAs(retName: string): this {
        this.query.groupBy(CancellationCommand.__teaqlFields.CREATE_TIME_PROPERTY.member, retName);
        return this;
    }
    groupByUpdateTime(): this {
        this.query.groupBy(CancellationCommand.__teaqlFields.UPDATE_TIME_PROPERTY.member);
        return this;
    }

    groupByUpdateTimeAs(retName: string): this {
        this.query.groupBy(CancellationCommand.__teaqlFields.UPDATE_TIME_PROPERTY.member, retName);
        return this;
    }
    groupByVersion(): this {
        this.query.groupBy(CancellationCommand.__teaqlFields.VERSION_PROPERTY.member);
        return this;
    }

    groupByVersionAs(retName: string): this {
        this.query.groupBy(CancellationCommand.__teaqlFields.VERSION_PROPERTY.member, retName);
        return this;
    }

    // --- Facets ---
    facetByOrganizationAccountAs(
        facetName: string,
        request: { readonly entityName: "OrganizationAccount"; toQuery(): SelectQuery },
        includeAllFacets = true,
    ): this {
        this.query.facetBy(facetName, CancellationCommand.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member, request, includeAllFacets,
            { kind: "facet", method: "facetByOrganizationAccountAs", relation: CancellationCommand.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member, alias: facetName });
        return this;
    }

    facetBySubscriptionRecordAs(
        facetName: string,
        request: { readonly entityName: "SubscriptionRecord"; toQuery(): SelectQuery },
        includeAllFacets = true,
    ): this {
        this.query.facetBy(facetName, CancellationCommand.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.member, request, includeAllFacets,
            { kind: "facet", method: "facetBySubscriptionRecordAs", relation: CancellationCommand.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.member, alias: facetName });
        return this;
    }

    facetByCommandStateAs(
        facetName: string,
        request: { readonly entityName: "CommandState"; toQuery(): SelectQuery },
        includeAllFacets = true,
    ): this {
        this.query.facetBy(facetName, CancellationCommand.__teaqlFields.COMMAND_STATE_PROPERTY.member, request, includeAllFacets,
            { kind: "facet", method: "facetByCommandStateAs", relation: CancellationCommand.__teaqlFields.COMMAND_STATE_PROPERTY.member, alias: facetName });
        return this;
    }


    private async executeForListInternal(context: UserContext): Promise<SmartList<CancellationCommand>> {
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
            row instanceof CancellationCommand
                ? row
                : CancellationCommand.fromRecord(row as Record<string, unknown>, new EntityRoot()));
        const result = new SmartList<CancellationCommand>(data);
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
    ): Promise<SmartList<CancellationCommand>> {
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
        const data = new SmartList<CancellationCommand>(aggregateOnly ? [] : rows.map((row: unknown) =>
            row instanceof CancellationCommand
                ? row
                : CancellationCommand.fromRecord(row as Record<string, unknown>, new EntityRoot())));
        if (aggregateOnly && rows[0]) Object.assign(data.aggregations, rows[0]);
        data.totalCount = totalCount;
        if (this._pageCountAlias !== undefined) data.aggregations[this._pageCountAlias] = totalCount;
        if (this.query.facets.length > 0) {
            data.facets = await executeRelationFacets(
                service, (query: any) => context.prepareQuery(query), preparedQuery, preparedQuery.facets);
        }
        return data;
    }

    private executeForStreamInternal(context: UserContext, chunkSize: number): AsyncIterable<CancellationCommand> {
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
                    yield entity instanceof CancellationCommand
                        ? entity
                        : CancellationCommand.fromRecord(entity as Record<string, unknown>, new EntityRoot());
                }
            }
        })();
    }

    private ensureIntent(): void {
        // Runtime owns validation, Unicode whitespace rules and typed diagnostics.
        new QueryIntent(this._comment, this._purpose);
    }

}

export class ExecutableCancellationCommandRequest {
    constructor(
        private readonly execute: (context: UserContext) => Promise<SmartList<CancellationCommand>>,
        private readonly executeRows: (context: UserContext) => Promise<SmartList<Record<string, unknown>>>,
        private readonly stream: (context: UserContext, chunkSize: number) => AsyncIterable<CancellationCommand>,
        private readonly limitOne: () => void,
        private readonly addComment: (comment: string) => void,
        private readonly ensureIntent: () => void,
    ) {}

    comment(c: string): this {
        this.addComment(c);
        return this;
    }

    async newEntity(context: UserContext): Promise<CancellationCommand> {
        this.ensureIntent();
        if (!(context instanceof UserContext)) throw new TypeError("UserContext is required for creation");
        return CancellationCommand.teaqlCreate(context);
    }

    executeForList(context: UserContext): Promise<SmartList<CancellationCommand>> {
        this.ensureIntent();
        return this.execute(context);
    }

    executeForRows(context: UserContext): Promise<SmartList<Record<string, unknown>>> {
        this.ensureIntent();
        return this.executeRows(context);
    }

    executeForStream(context: UserContext, chunkSize = 1000): AsyncIterable<CancellationCommand> {
        this.ensureIntent();
        return this.stream(context, chunkSize);
    }

    async executeForOne(context: UserContext): Promise<CancellationCommand | undefined> {
        this.limitOne();
        return (await this.executeForList(context))[0];
    }
}