import { EntityRoot, SelectQuery, SmartList, TeaQLDataService, UserContext, executeRelationFacets } from '../../teaql-ts';
import { AuthenticationEvent } from '../models/AuthenticationEvent';
import { mergeGeneratedScalarSearch, DynamicSearchWarning, QueryIntent } from 'teaql-ts';
import type { Decimal, Long, LocalTime } from 'teaql-ts';
import { GENERATED_SEARCH_MODELS } from '../../generated-search-models';



export class AuthenticationEventRequest {
    private query: SelectQuery;
    private filters: any[] = [];
    private _purpose: string | undefined;
    private _comment: string | undefined;
    private _pageCountAlias: string | undefined;
    private _pageCountMethod: "count" | "countAs" | undefined;
    private _dynamicSearchWarnings: DynamicSearchWarning[] = [];

    constructor(minimal = false) {
        this.query = new SelectQuery("AuthenticationEvent");
        this.filters.push({ version: { "$gte": 1 } });
        if (minimal) {
            this.selectId();
            this.selectVersion();
        }
        else this.selectSelfFields();
    }

    get entityName(): "AuthenticationEvent" {
        return "AuthenticationEvent";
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

    purpose(p: string): ExecutableAuthenticationEventRequest {
        this.query.purpose(p);
        this._purpose = p;
        return new ExecutableAuthenticationEventRequest(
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
        this.query.select([AuthenticationEvent.__teaqlFields.ID_PROPERTY.member, AuthenticationEvent.__teaqlFields.IAM_PLATFORM_PROPERTY.member, AuthenticationEvent.__teaqlFields.USER_ACCOUNT_PROPERTY.member, AuthenticationEvent.__teaqlFields.EVENT_CODE_PROPERTY.member, AuthenticationEvent.__teaqlFields.OUTCOME_CODE_PROPERTY.member, AuthenticationEvent.__teaqlFields.REASON_CODE_PROPERTY.member, AuthenticationEvent.__teaqlFields.AUTHENTICATION_METHOD_PROPERTY.member, AuthenticationEvent.__teaqlFields.REQUEST_REFERENCE_PROPERTY.member, AuthenticationEvent.__teaqlFields.CREATE_TIME_PROPERTY.member, AuthenticationEvent.__teaqlFields.UPDATE_TIME_PROPERTY.member, AuthenticationEvent.__teaqlFields.VERSION_PROPERTY.member]);
        return this;
    }

    selectId(): this {
        this.query.select([AuthenticationEvent.__teaqlFields.ID_PROPERTY.member]);
        return this;
    }



    selectEventCode(): this {
        this.query.select([AuthenticationEvent.__teaqlFields.EVENT_CODE_PROPERTY.member]);
        return this;
    }

    selectOutcomeCode(): this {
        this.query.select([AuthenticationEvent.__teaqlFields.OUTCOME_CODE_PROPERTY.member]);
        return this;
    }

    selectReasonCode(): this {
        this.query.select([AuthenticationEvent.__teaqlFields.REASON_CODE_PROPERTY.member]);
        return this;
    }

    selectAuthenticationMethod(): this {
        this.query.select([AuthenticationEvent.__teaqlFields.AUTHENTICATION_METHOD_PROPERTY.member]);
        return this;
    }

    selectRequestReference(): this {
        this.query.select([AuthenticationEvent.__teaqlFields.REQUEST_REFERENCE_PROPERTY.member]);
        return this;
    }

    selectCreateTime(): this {
        this.query.select([AuthenticationEvent.__teaqlFields.CREATE_TIME_PROPERTY.member]);
        return this;
    }

    selectUpdateTime(): this {
        this.query.select([AuthenticationEvent.__teaqlFields.UPDATE_TIME_PROPERTY.member]);
        return this;
    }

    selectVersion(): this {
        this.query.select([AuthenticationEvent.__teaqlFields.VERSION_PROPERTY.member]);
        return this;
    }


    selectIamPlatformWith(request: { readonly entityName: "IamPlatform"; toQuery(): SelectQuery }): this {
        this.query.select([AuthenticationEvent.__teaqlFields.IAM_PLATFORM_PROPERTY.member]);
        this.query.relationQuery(
            AuthenticationEvent.__teaqlFields.IAM_PLATFORM_PROPERTY.member, request.toQuery(), AuthenticationEvent.__teaqlFields.IAM_PLATFORM_PROPERTY.member, "id", false,
            { kind: "relation-select", method: "selectIamPlatformWith", relation: AuthenticationEvent.__teaqlFields.IAM_PLATFORM_PROPERTY.member });
        return this;
    }
    selectUserAccountWith(request: { readonly entityName: "UserAccount"; toQuery(): SelectQuery }): this {
        this.query.select([AuthenticationEvent.__teaqlFields.USER_ACCOUNT_PROPERTY.member]);
        this.query.relationQuery(
            AuthenticationEvent.__teaqlFields.USER_ACCOUNT_PROPERTY.member, request.toQuery(), AuthenticationEvent.__teaqlFields.USER_ACCOUNT_PROPERTY.member, "id", false,
            { kind: "relation-select", method: "selectUserAccountWith", relation: AuthenticationEvent.__teaqlFields.USER_ACCOUNT_PROPERTY.member });
        return this;
    }

    withIamPlatformMatching(request: { readonly entityName: "IamPlatform"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [AuthenticationEvent.__teaqlFields.IAM_PLATFORM_PROPERTY.member]: {
                "$inSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }

    withoutIamPlatformMatching(request: { readonly entityName: "IamPlatform"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [AuthenticationEvent.__teaqlFields.IAM_PLATFORM_PROPERTY.member]: {
                "$notInSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }
    withUserAccountMatching(request: { readonly entityName: "UserAccount"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [AuthenticationEvent.__teaqlFields.USER_ACCOUNT_PROPERTY.member]: {
                "$inSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }

    withoutUserAccountMatching(request: { readonly entityName: "UserAccount"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [AuthenticationEvent.__teaqlFields.USER_ACCOUNT_PROPERTY.member]: {
                "$notInSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }




        withIdIs(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.ID_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withIdIsNot(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.ID_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withIdIn(...vals: string[]): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.ID_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withIdNotIn(...vals: string[]): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.ID_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withIdGreaterThan(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.ID_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withIdGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.ID_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withIdLessThan(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.ID_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withIdLessThanOrEqualTo(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.ID_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withIdBetween(lower: string, upper: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.ID_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withIdIsKnown(): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.ID_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withIdIsUnknown(): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.ID_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        filterByIamPlatform(val: any): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.IAM_PLATFORM_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        filterByIamPlatformIn(...vals: any[]): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.IAM_PLATFORM_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withIamPlatformIsKnown(): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.IAM_PLATFORM_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withIamPlatformIsUnknown(): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.IAM_PLATFORM_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        filterByUserAccount(val: any): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.USER_ACCOUNT_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        filterByUserAccountIn(...vals: any[]): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.USER_ACCOUNT_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withUserAccountIsKnown(): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.USER_ACCOUNT_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withUserAccountIsUnknown(): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.USER_ACCOUNT_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withEventCodeContaining(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.EVENT_CODE_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withEventCodeIs(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.EVENT_CODE_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withEventCodeIsNot(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.EVENT_CODE_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withEventCodeIn(...vals: string[]): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.EVENT_CODE_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withEventCodeNotIn(...vals: string[]): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.EVENT_CODE_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withEventCodeGreaterThan(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.EVENT_CODE_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withEventCodeGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.EVENT_CODE_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withEventCodeLessThan(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.EVENT_CODE_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withEventCodeLessThanOrEqualTo(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.EVENT_CODE_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withEventCodeBetween(lower: string, upper: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.EVENT_CODE_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withEventCodeIsKnown(): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.EVENT_CODE_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withEventCodeIsUnknown(): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.EVENT_CODE_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withEventCodeNotContaining(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.EVENT_CODE_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withEventCodeStartingWith(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.EVENT_CODE_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withEventCodeNotStartingWith(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.EVENT_CODE_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withEventCodeEndingWith(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.EVENT_CODE_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withEventCodeNotEndingWith(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.EVENT_CODE_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withEventCodeSoundingLike(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.EVENT_CODE_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withOutcomeCodeContaining(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.OUTCOME_CODE_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withOutcomeCodeIs(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.OUTCOME_CODE_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withOutcomeCodeIsNot(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.OUTCOME_CODE_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withOutcomeCodeIn(...vals: string[]): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.OUTCOME_CODE_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withOutcomeCodeNotIn(...vals: string[]): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.OUTCOME_CODE_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withOutcomeCodeGreaterThan(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.OUTCOME_CODE_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withOutcomeCodeGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.OUTCOME_CODE_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withOutcomeCodeLessThan(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.OUTCOME_CODE_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withOutcomeCodeLessThanOrEqualTo(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.OUTCOME_CODE_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withOutcomeCodeBetween(lower: string, upper: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.OUTCOME_CODE_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withOutcomeCodeIsKnown(): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.OUTCOME_CODE_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withOutcomeCodeIsUnknown(): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.OUTCOME_CODE_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withOutcomeCodeNotContaining(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.OUTCOME_CODE_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withOutcomeCodeStartingWith(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.OUTCOME_CODE_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withOutcomeCodeNotStartingWith(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.OUTCOME_CODE_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withOutcomeCodeEndingWith(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.OUTCOME_CODE_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withOutcomeCodeNotEndingWith(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.OUTCOME_CODE_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withOutcomeCodeSoundingLike(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.OUTCOME_CODE_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withReasonCodeContaining(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.REASON_CODE_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withReasonCodeIs(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.REASON_CODE_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withReasonCodeIsNot(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.REASON_CODE_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withReasonCodeIn(...vals: string[]): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.REASON_CODE_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withReasonCodeNotIn(...vals: string[]): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.REASON_CODE_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withReasonCodeGreaterThan(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.REASON_CODE_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withReasonCodeGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.REASON_CODE_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withReasonCodeLessThan(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.REASON_CODE_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withReasonCodeLessThanOrEqualTo(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.REASON_CODE_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withReasonCodeBetween(lower: string, upper: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.REASON_CODE_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withReasonCodeIsKnown(): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.REASON_CODE_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withReasonCodeIsUnknown(): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.REASON_CODE_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withReasonCodeNotContaining(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.REASON_CODE_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withReasonCodeStartingWith(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.REASON_CODE_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withReasonCodeNotStartingWith(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.REASON_CODE_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withReasonCodeEndingWith(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.REASON_CODE_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withReasonCodeNotEndingWith(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.REASON_CODE_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withReasonCodeSoundingLike(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.REASON_CODE_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withAuthenticationMethodContaining(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.AUTHENTICATION_METHOD_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withAuthenticationMethodIs(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.AUTHENTICATION_METHOD_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withAuthenticationMethodIsNot(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.AUTHENTICATION_METHOD_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withAuthenticationMethodIn(...vals: string[]): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.AUTHENTICATION_METHOD_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withAuthenticationMethodNotIn(...vals: string[]): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.AUTHENTICATION_METHOD_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withAuthenticationMethodGreaterThan(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.AUTHENTICATION_METHOD_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withAuthenticationMethodGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.AUTHENTICATION_METHOD_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withAuthenticationMethodLessThan(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.AUTHENTICATION_METHOD_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withAuthenticationMethodLessThanOrEqualTo(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.AUTHENTICATION_METHOD_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withAuthenticationMethodBetween(lower: string, upper: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.AUTHENTICATION_METHOD_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withAuthenticationMethodIsKnown(): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.AUTHENTICATION_METHOD_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withAuthenticationMethodIsUnknown(): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.AUTHENTICATION_METHOD_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withAuthenticationMethodNotContaining(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.AUTHENTICATION_METHOD_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withAuthenticationMethodStartingWith(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.AUTHENTICATION_METHOD_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withAuthenticationMethodNotStartingWith(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.AUTHENTICATION_METHOD_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withAuthenticationMethodEndingWith(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.AUTHENTICATION_METHOD_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withAuthenticationMethodNotEndingWith(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.AUTHENTICATION_METHOD_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withAuthenticationMethodSoundingLike(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.AUTHENTICATION_METHOD_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withRequestReferenceContaining(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.REQUEST_REFERENCE_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withRequestReferenceIs(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.REQUEST_REFERENCE_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withRequestReferenceIsNot(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.REQUEST_REFERENCE_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withRequestReferenceIn(...vals: string[]): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.REQUEST_REFERENCE_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withRequestReferenceNotIn(...vals: string[]): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.REQUEST_REFERENCE_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withRequestReferenceGreaterThan(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.REQUEST_REFERENCE_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withRequestReferenceGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.REQUEST_REFERENCE_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withRequestReferenceLessThan(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.REQUEST_REFERENCE_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withRequestReferenceLessThanOrEqualTo(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.REQUEST_REFERENCE_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withRequestReferenceBetween(lower: string, upper: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.REQUEST_REFERENCE_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withRequestReferenceIsKnown(): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.REQUEST_REFERENCE_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withRequestReferenceIsUnknown(): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.REQUEST_REFERENCE_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withRequestReferenceNotContaining(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.REQUEST_REFERENCE_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withRequestReferenceStartingWith(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.REQUEST_REFERENCE_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withRequestReferenceNotStartingWith(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.REQUEST_REFERENCE_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withRequestReferenceEndingWith(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.REQUEST_REFERENCE_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withRequestReferenceNotEndingWith(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.REQUEST_REFERENCE_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withRequestReferenceSoundingLike(val: string): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.REQUEST_REFERENCE_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withCreateTimeIs(val: unknown): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withCreateTimeIsNot(val: unknown): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withCreateTimeIn(...vals: unknown[]): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withCreateTimeNotIn(...vals: unknown[]): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withCreateTimeGreaterThan(val: unknown): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withCreateTimeGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withCreateTimeLessThan(val: unknown): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withCreateTimeLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withCreateTimeBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withCreateTimeIsKnown(): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withCreateTimeIsUnknown(): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withUpdateTimeIs(val: unknown): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withUpdateTimeIsNot(val: unknown): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withUpdateTimeIn(...vals: unknown[]): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withUpdateTimeNotIn(...vals: unknown[]): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withUpdateTimeGreaterThan(val: unknown): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withUpdateTimeGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withUpdateTimeLessThan(val: unknown): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withUpdateTimeLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withUpdateTimeBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withUpdateTimeIsKnown(): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withUpdateTimeIsUnknown(): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withVersionIs(val: unknown): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.VERSION_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withVersionIsNot(val: unknown): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.VERSION_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withVersionIn(...vals: unknown[]): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.VERSION_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withVersionNotIn(...vals: unknown[]): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.VERSION_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withVersionGreaterThan(val: unknown): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.VERSION_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withVersionGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.VERSION_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withVersionLessThan(val: unknown): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.VERSION_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withVersionLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.VERSION_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withVersionBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.VERSION_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withVersionIsKnown(): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.VERSION_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withVersionIsUnknown(): this {
            this.filters.push({ [AuthenticationEvent.__teaqlFields.VERSION_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

    orderByIdAscending(): this {
        this.query.orderBy(AuthenticationEvent.__teaqlFields.ID_PROPERTY.member, "asc");
        return this;
    }

    orderByIdDescending(): this {
        this.query.orderBy(AuthenticationEvent.__teaqlFields.ID_PROPERTY.member, "desc");
        return this;
    }



    orderByEventCodeAscending(): this {
        this.query.orderBy(AuthenticationEvent.__teaqlFields.EVENT_CODE_PROPERTY.member, "asc");
        return this;
    }

    orderByEventCodeDescending(): this {
        this.query.orderBy(AuthenticationEvent.__teaqlFields.EVENT_CODE_PROPERTY.member, "desc");
        return this;
    }

    orderByOutcomeCodeAscending(): this {
        this.query.orderBy(AuthenticationEvent.__teaqlFields.OUTCOME_CODE_PROPERTY.member, "asc");
        return this;
    }

    orderByOutcomeCodeDescending(): this {
        this.query.orderBy(AuthenticationEvent.__teaqlFields.OUTCOME_CODE_PROPERTY.member, "desc");
        return this;
    }

    orderByReasonCodeAscending(): this {
        this.query.orderBy(AuthenticationEvent.__teaqlFields.REASON_CODE_PROPERTY.member, "asc");
        return this;
    }

    orderByReasonCodeDescending(): this {
        this.query.orderBy(AuthenticationEvent.__teaqlFields.REASON_CODE_PROPERTY.member, "desc");
        return this;
    }

    orderByAuthenticationMethodAscending(): this {
        this.query.orderBy(AuthenticationEvent.__teaqlFields.AUTHENTICATION_METHOD_PROPERTY.member, "asc");
        return this;
    }

    orderByAuthenticationMethodDescending(): this {
        this.query.orderBy(AuthenticationEvent.__teaqlFields.AUTHENTICATION_METHOD_PROPERTY.member, "desc");
        return this;
    }

    orderByRequestReferenceAscending(): this {
        this.query.orderBy(AuthenticationEvent.__teaqlFields.REQUEST_REFERENCE_PROPERTY.member, "asc");
        return this;
    }

    orderByRequestReferenceDescending(): this {
        this.query.orderBy(AuthenticationEvent.__teaqlFields.REQUEST_REFERENCE_PROPERTY.member, "desc");
        return this;
    }

    orderByCreateTimeAscending(): this {
        this.query.orderBy(AuthenticationEvent.__teaqlFields.CREATE_TIME_PROPERTY.member, "asc");
        return this;
    }

    orderByCreateTimeDescending(): this {
        this.query.orderBy(AuthenticationEvent.__teaqlFields.CREATE_TIME_PROPERTY.member, "desc");
        return this;
    }

    orderByUpdateTimeAscending(): this {
        this.query.orderBy(AuthenticationEvent.__teaqlFields.UPDATE_TIME_PROPERTY.member, "asc");
        return this;
    }

    orderByUpdateTimeDescending(): this {
        this.query.orderBy(AuthenticationEvent.__teaqlFields.UPDATE_TIME_PROPERTY.member, "desc");
        return this;
    }

    orderByVersionAscending(): this {
        this.query.orderBy(AuthenticationEvent.__teaqlFields.VERSION_PROPERTY.member, "asc");
        return this;
    }

    orderByVersionDescending(): this {
        this.query.orderBy(AuthenticationEvent.__teaqlFields.VERSION_PROPERTY.member, "desc");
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
        this.query.groupBy(AuthenticationEvent.__teaqlFields.ID_PROPERTY.member);
        return this;
    }

    groupByIdAs(retName: string): this {
        this.query.groupBy(AuthenticationEvent.__teaqlFields.ID_PROPERTY.member, retName);
        return this;
    }
    groupByIamPlatform(): this {
        this.query.groupBy(AuthenticationEvent.__teaqlFields.IAM_PLATFORM_PROPERTY.member);
        return this;
    }

    groupByIamPlatformAs(retName: string): this {
        this.query.groupBy(AuthenticationEvent.__teaqlFields.IAM_PLATFORM_PROPERTY.member, retName);
        return this;
    }
    groupByUserAccount(): this {
        this.query.groupBy(AuthenticationEvent.__teaqlFields.USER_ACCOUNT_PROPERTY.member);
        return this;
    }

    groupByUserAccountAs(retName: string): this {
        this.query.groupBy(AuthenticationEvent.__teaqlFields.USER_ACCOUNT_PROPERTY.member, retName);
        return this;
    }
    groupByEventCode(): this {
        this.query.groupBy(AuthenticationEvent.__teaqlFields.EVENT_CODE_PROPERTY.member);
        return this;
    }

    groupByEventCodeAs(retName: string): this {
        this.query.groupBy(AuthenticationEvent.__teaqlFields.EVENT_CODE_PROPERTY.member, retName);
        return this;
    }
    groupByOutcomeCode(): this {
        this.query.groupBy(AuthenticationEvent.__teaqlFields.OUTCOME_CODE_PROPERTY.member);
        return this;
    }

    groupByOutcomeCodeAs(retName: string): this {
        this.query.groupBy(AuthenticationEvent.__teaqlFields.OUTCOME_CODE_PROPERTY.member, retName);
        return this;
    }
    groupByReasonCode(): this {
        this.query.groupBy(AuthenticationEvent.__teaqlFields.REASON_CODE_PROPERTY.member);
        return this;
    }

    groupByReasonCodeAs(retName: string): this {
        this.query.groupBy(AuthenticationEvent.__teaqlFields.REASON_CODE_PROPERTY.member, retName);
        return this;
    }
    groupByAuthenticationMethod(): this {
        this.query.groupBy(AuthenticationEvent.__teaqlFields.AUTHENTICATION_METHOD_PROPERTY.member);
        return this;
    }

    groupByAuthenticationMethodAs(retName: string): this {
        this.query.groupBy(AuthenticationEvent.__teaqlFields.AUTHENTICATION_METHOD_PROPERTY.member, retName);
        return this;
    }
    groupByRequestReference(): this {
        this.query.groupBy(AuthenticationEvent.__teaqlFields.REQUEST_REFERENCE_PROPERTY.member);
        return this;
    }

    groupByRequestReferenceAs(retName: string): this {
        this.query.groupBy(AuthenticationEvent.__teaqlFields.REQUEST_REFERENCE_PROPERTY.member, retName);
        return this;
    }
    groupByCreateTime(): this {
        this.query.groupBy(AuthenticationEvent.__teaqlFields.CREATE_TIME_PROPERTY.member);
        return this;
    }

    groupByCreateTimeAs(retName: string): this {
        this.query.groupBy(AuthenticationEvent.__teaqlFields.CREATE_TIME_PROPERTY.member, retName);
        return this;
    }
    groupByUpdateTime(): this {
        this.query.groupBy(AuthenticationEvent.__teaqlFields.UPDATE_TIME_PROPERTY.member);
        return this;
    }

    groupByUpdateTimeAs(retName: string): this {
        this.query.groupBy(AuthenticationEvent.__teaqlFields.UPDATE_TIME_PROPERTY.member, retName);
        return this;
    }
    groupByVersion(): this {
        this.query.groupBy(AuthenticationEvent.__teaqlFields.VERSION_PROPERTY.member);
        return this;
    }

    groupByVersionAs(retName: string): this {
        this.query.groupBy(AuthenticationEvent.__teaqlFields.VERSION_PROPERTY.member, retName);
        return this;
    }

    // --- Facets ---
    facetByIamPlatformAs(
        facetName: string,
        request: { readonly entityName: "IamPlatform"; toQuery(): SelectQuery },
        includeAllFacets = true,
    ): this {
        this.query.facetBy(facetName, AuthenticationEvent.__teaqlFields.IAM_PLATFORM_PROPERTY.member, request, includeAllFacets,
            { kind: "facet", method: "facetByIamPlatformAs", relation: AuthenticationEvent.__teaqlFields.IAM_PLATFORM_PROPERTY.member, alias: facetName });
        return this;
    }

    facetByUserAccountAs(
        facetName: string,
        request: { readonly entityName: "UserAccount"; toQuery(): SelectQuery },
        includeAllFacets = true,
    ): this {
        this.query.facetBy(facetName, AuthenticationEvent.__teaqlFields.USER_ACCOUNT_PROPERTY.member, request, includeAllFacets,
            { kind: "facet", method: "facetByUserAccountAs", relation: AuthenticationEvent.__teaqlFields.USER_ACCOUNT_PROPERTY.member, alias: facetName });
        return this;
    }


    private async executeForListInternal(context: UserContext): Promise<SmartList<AuthenticationEvent>> {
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
            row instanceof AuthenticationEvent
                ? row
                : AuthenticationEvent.fromRecord(row as Record<string, unknown>, new EntityRoot()));
        const result = new SmartList<AuthenticationEvent>(data);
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
    ): Promise<SmartList<AuthenticationEvent>> {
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
        const data = new SmartList<AuthenticationEvent>(aggregateOnly ? [] : rows.map((row: unknown) =>
            row instanceof AuthenticationEvent
                ? row
                : AuthenticationEvent.fromRecord(row as Record<string, unknown>, new EntityRoot())));
        if (aggregateOnly && rows[0]) Object.assign(data.aggregations, rows[0]);
        data.totalCount = totalCount;
        if (this._pageCountAlias !== undefined) data.aggregations[this._pageCountAlias] = totalCount;
        if (this.query.facets.length > 0) {
            data.facets = await executeRelationFacets(
                service, (query: any) => context.prepareQuery(query), preparedQuery, preparedQuery.facets);
        }
        return data;
    }

    private executeForStreamInternal(context: UserContext, chunkSize: number): AsyncIterable<AuthenticationEvent> {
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
                    yield entity instanceof AuthenticationEvent
                        ? entity
                        : AuthenticationEvent.fromRecord(entity as Record<string, unknown>, new EntityRoot());
                }
            }
        })();
    }

    private ensureIntent(): void {
        // Runtime owns validation, Unicode whitespace rules and typed diagnostics.
        new QueryIntent(this._comment, this._purpose);
    }

}

export class ExecutableAuthenticationEventRequest {
    constructor(
        private readonly execute: (context: UserContext) => Promise<SmartList<AuthenticationEvent>>,
        private readonly executeRows: (context: UserContext) => Promise<SmartList<Record<string, unknown>>>,
        private readonly stream: (context: UserContext, chunkSize: number) => AsyncIterable<AuthenticationEvent>,
        private readonly limitOne: () => void,
        private readonly addComment: (comment: string) => void,
        private readonly ensureIntent: () => void,
    ) {}

    comment(c: string): this {
        this.addComment(c);
        return this;
    }

    async newEntity(context: UserContext): Promise<AuthenticationEvent> {
        this.ensureIntent();
        if (!(context instanceof UserContext)) throw new TypeError("UserContext is required for creation");
        return AuthenticationEvent.teaqlCreate(context);
    }

    executeForList(context: UserContext): Promise<SmartList<AuthenticationEvent>> {
        this.ensureIntent();
        return this.execute(context);
    }

    executeForRows(context: UserContext): Promise<SmartList<Record<string, unknown>>> {
        this.ensureIntent();
        return this.executeRows(context);
    }

    executeForStream(context: UserContext, chunkSize = 1000): AsyncIterable<AuthenticationEvent> {
        this.ensureIntent();
        return this.stream(context, chunkSize);
    }

    async executeForOne(context: UserContext): Promise<AuthenticationEvent | undefined> {
        this.limitOne();
        return (await this.executeForList(context))[0];
    }
}