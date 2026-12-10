import { EntityRoot, SelectQuery, SmartList, TeaQLDataService, UserContext, executeRelationFacets } from '../../teaql-ts';
import { OauthFlow } from '../models/OauthFlow';
import { mergeGeneratedScalarSearch, DynamicSearchWarning, QueryIntent } from 'teaql-ts';
import type { Decimal, Long, LocalTime } from 'teaql-ts';
import { GENERATED_SEARCH_MODELS } from '../../generated-search-models';



export class OauthFlowRequest {
    private query: SelectQuery;
    private filters: any[] = [];
    private _purpose: string | undefined;
    private _comment: string | undefined;
    private _pageCountAlias: string | undefined;
    private _pageCountMethod: "count" | "countAs" | undefined;
    private _dynamicSearchWarnings: DynamicSearchWarning[] = [];

    constructor(minimal = false) {
        this.query = new SelectQuery("OauthFlow");
        this.filters.push({ version: { "$gte": 1 } });
        if (minimal) {
            this.selectId();
            this.selectVersion();
        }
        else this.selectSelfFields();
    }

    get entityName(): "OauthFlow" {
        return "OauthFlow";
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

    purpose(p: string): ExecutableOauthFlowRequest {
        this.query.purpose(p);
        this._purpose = p;
        return new ExecutableOauthFlowRequest(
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
        this.query.select([OauthFlow.__teaqlFields.ID_PROPERTY.member, OauthFlow.__teaqlFields.IAM_PLATFORM_PROPERTY.member, OauthFlow.__teaqlFields.STATE_DIGEST_PROPERTY.member, OauthFlow.__teaqlFields.BROWSER_DIGEST_PROPERTY.member, OauthFlow.__teaqlFields.PROOF_CHALLENGE_PROPERTY.member, OauthFlow.__teaqlFields.EXPIRES_AT_PROPERTY.member, OauthFlow.__teaqlFields.CONSUMED_FLAG_PROPERTY.member, OauthFlow.__teaqlFields.CREATE_TIME_PROPERTY.member, OauthFlow.__teaqlFields.UPDATE_TIME_PROPERTY.member, OauthFlow.__teaqlFields.VERSION_PROPERTY.member]);
        return this;
    }

    selectId(): this {
        this.query.select([OauthFlow.__teaqlFields.ID_PROPERTY.member]);
        return this;
    }


    selectStateDigest(): this {
        this.query.select([OauthFlow.__teaqlFields.STATE_DIGEST_PROPERTY.member]);
        return this;
    }

    selectBrowserDigest(): this {
        this.query.select([OauthFlow.__teaqlFields.BROWSER_DIGEST_PROPERTY.member]);
        return this;
    }

    selectProofChallenge(): this {
        this.query.select([OauthFlow.__teaqlFields.PROOF_CHALLENGE_PROPERTY.member]);
        return this;
    }

    selectExpiresAt(): this {
        this.query.select([OauthFlow.__teaqlFields.EXPIRES_AT_PROPERTY.member]);
        return this;
    }

    selectConsumedFlag(): this {
        this.query.select([OauthFlow.__teaqlFields.CONSUMED_FLAG_PROPERTY.member]);
        return this;
    }

    selectCreateTime(): this {
        this.query.select([OauthFlow.__teaqlFields.CREATE_TIME_PROPERTY.member]);
        return this;
    }

    selectUpdateTime(): this {
        this.query.select([OauthFlow.__teaqlFields.UPDATE_TIME_PROPERTY.member]);
        return this;
    }

    selectVersion(): this {
        this.query.select([OauthFlow.__teaqlFields.VERSION_PROPERTY.member]);
        return this;
    }


    selectIamPlatformWith(request: { readonly entityName: "IamPlatform"; toQuery(): SelectQuery }): this {
        this.query.select([OauthFlow.__teaqlFields.IAM_PLATFORM_PROPERTY.member]);
        this.query.relationQuery(
            OauthFlow.__teaqlFields.IAM_PLATFORM_PROPERTY.member, request.toQuery(), OauthFlow.__teaqlFields.IAM_PLATFORM_PROPERTY.member, "id", false,
            { kind: "relation-select", method: "selectIamPlatformWith", relation: OauthFlow.__teaqlFields.IAM_PLATFORM_PROPERTY.member });
        return this;
    }

    withIamPlatformMatching(request: { readonly entityName: "IamPlatform"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [OauthFlow.__teaqlFields.IAM_PLATFORM_PROPERTY.member]: {
                "$inSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }

    withoutIamPlatformMatching(request: { readonly entityName: "IamPlatform"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [OauthFlow.__teaqlFields.IAM_PLATFORM_PROPERTY.member]: {
                "$notInSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }




        withIdIs(val: string): this {
            this.filters.push({ [OauthFlow.__teaqlFields.ID_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withIdIsNot(val: string): this {
            this.filters.push({ [OauthFlow.__teaqlFields.ID_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withIdIn(...vals: string[]): this {
            this.filters.push({ [OauthFlow.__teaqlFields.ID_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withIdNotIn(...vals: string[]): this {
            this.filters.push({ [OauthFlow.__teaqlFields.ID_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withIdGreaterThan(val: string): this {
            this.filters.push({ [OauthFlow.__teaqlFields.ID_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withIdGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [OauthFlow.__teaqlFields.ID_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withIdLessThan(val: string): this {
            this.filters.push({ [OauthFlow.__teaqlFields.ID_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withIdLessThanOrEqualTo(val: string): this {
            this.filters.push({ [OauthFlow.__teaqlFields.ID_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withIdBetween(lower: string, upper: string): this {
            this.filters.push({ [OauthFlow.__teaqlFields.ID_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withIdIsKnown(): this {
            this.filters.push({ [OauthFlow.__teaqlFields.ID_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withIdIsUnknown(): this {
            this.filters.push({ [OauthFlow.__teaqlFields.ID_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        filterByIamPlatform(val: any): this {
            this.filters.push({ [OauthFlow.__teaqlFields.IAM_PLATFORM_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        filterByIamPlatformIn(...vals: any[]): this {
            this.filters.push({ [OauthFlow.__teaqlFields.IAM_PLATFORM_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withIamPlatformIsKnown(): this {
            this.filters.push({ [OauthFlow.__teaqlFields.IAM_PLATFORM_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withIamPlatformIsUnknown(): this {
            this.filters.push({ [OauthFlow.__teaqlFields.IAM_PLATFORM_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withStateDigestContaining(val: string): this {
            this.filters.push({ [OauthFlow.__teaqlFields.STATE_DIGEST_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withStateDigestIs(val: string): this {
            this.filters.push({ [OauthFlow.__teaqlFields.STATE_DIGEST_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withStateDigestIsNot(val: string): this {
            this.filters.push({ [OauthFlow.__teaqlFields.STATE_DIGEST_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withStateDigestIn(...vals: string[]): this {
            this.filters.push({ [OauthFlow.__teaqlFields.STATE_DIGEST_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withStateDigestNotIn(...vals: string[]): this {
            this.filters.push({ [OauthFlow.__teaqlFields.STATE_DIGEST_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withStateDigestGreaterThan(val: string): this {
            this.filters.push({ [OauthFlow.__teaqlFields.STATE_DIGEST_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withStateDigestGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [OauthFlow.__teaqlFields.STATE_DIGEST_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withStateDigestLessThan(val: string): this {
            this.filters.push({ [OauthFlow.__teaqlFields.STATE_DIGEST_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withStateDigestLessThanOrEqualTo(val: string): this {
            this.filters.push({ [OauthFlow.__teaqlFields.STATE_DIGEST_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withStateDigestBetween(lower: string, upper: string): this {
            this.filters.push({ [OauthFlow.__teaqlFields.STATE_DIGEST_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withStateDigestIsKnown(): this {
            this.filters.push({ [OauthFlow.__teaqlFields.STATE_DIGEST_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withStateDigestIsUnknown(): this {
            this.filters.push({ [OauthFlow.__teaqlFields.STATE_DIGEST_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withStateDigestNotContaining(val: string): this {
            this.filters.push({ [OauthFlow.__teaqlFields.STATE_DIGEST_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withStateDigestStartingWith(val: string): this {
            this.filters.push({ [OauthFlow.__teaqlFields.STATE_DIGEST_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withStateDigestNotStartingWith(val: string): this {
            this.filters.push({ [OauthFlow.__teaqlFields.STATE_DIGEST_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withStateDigestEndingWith(val: string): this {
            this.filters.push({ [OauthFlow.__teaqlFields.STATE_DIGEST_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withStateDigestNotEndingWith(val: string): this {
            this.filters.push({ [OauthFlow.__teaqlFields.STATE_DIGEST_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withStateDigestSoundingLike(val: string): this {
            this.filters.push({ [OauthFlow.__teaqlFields.STATE_DIGEST_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withBrowserDigestContaining(val: string): this {
            this.filters.push({ [OauthFlow.__teaqlFields.BROWSER_DIGEST_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withBrowserDigestIs(val: string): this {
            this.filters.push({ [OauthFlow.__teaqlFields.BROWSER_DIGEST_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withBrowserDigestIsNot(val: string): this {
            this.filters.push({ [OauthFlow.__teaqlFields.BROWSER_DIGEST_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withBrowserDigestIn(...vals: string[]): this {
            this.filters.push({ [OauthFlow.__teaqlFields.BROWSER_DIGEST_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withBrowserDigestNotIn(...vals: string[]): this {
            this.filters.push({ [OauthFlow.__teaqlFields.BROWSER_DIGEST_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withBrowserDigestGreaterThan(val: string): this {
            this.filters.push({ [OauthFlow.__teaqlFields.BROWSER_DIGEST_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withBrowserDigestGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [OauthFlow.__teaqlFields.BROWSER_DIGEST_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withBrowserDigestLessThan(val: string): this {
            this.filters.push({ [OauthFlow.__teaqlFields.BROWSER_DIGEST_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withBrowserDigestLessThanOrEqualTo(val: string): this {
            this.filters.push({ [OauthFlow.__teaqlFields.BROWSER_DIGEST_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withBrowserDigestBetween(lower: string, upper: string): this {
            this.filters.push({ [OauthFlow.__teaqlFields.BROWSER_DIGEST_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withBrowserDigestIsKnown(): this {
            this.filters.push({ [OauthFlow.__teaqlFields.BROWSER_DIGEST_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withBrowserDigestIsUnknown(): this {
            this.filters.push({ [OauthFlow.__teaqlFields.BROWSER_DIGEST_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withBrowserDigestNotContaining(val: string): this {
            this.filters.push({ [OauthFlow.__teaqlFields.BROWSER_DIGEST_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withBrowserDigestStartingWith(val: string): this {
            this.filters.push({ [OauthFlow.__teaqlFields.BROWSER_DIGEST_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withBrowserDigestNotStartingWith(val: string): this {
            this.filters.push({ [OauthFlow.__teaqlFields.BROWSER_DIGEST_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withBrowserDigestEndingWith(val: string): this {
            this.filters.push({ [OauthFlow.__teaqlFields.BROWSER_DIGEST_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withBrowserDigestNotEndingWith(val: string): this {
            this.filters.push({ [OauthFlow.__teaqlFields.BROWSER_DIGEST_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withBrowserDigestSoundingLike(val: string): this {
            this.filters.push({ [OauthFlow.__teaqlFields.BROWSER_DIGEST_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withProofChallengeContaining(val: string): this {
            this.filters.push({ [OauthFlow.__teaqlFields.PROOF_CHALLENGE_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withProofChallengeIs(val: string): this {
            this.filters.push({ [OauthFlow.__teaqlFields.PROOF_CHALLENGE_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withProofChallengeIsNot(val: string): this {
            this.filters.push({ [OauthFlow.__teaqlFields.PROOF_CHALLENGE_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withProofChallengeIn(...vals: string[]): this {
            this.filters.push({ [OauthFlow.__teaqlFields.PROOF_CHALLENGE_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withProofChallengeNotIn(...vals: string[]): this {
            this.filters.push({ [OauthFlow.__teaqlFields.PROOF_CHALLENGE_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withProofChallengeGreaterThan(val: string): this {
            this.filters.push({ [OauthFlow.__teaqlFields.PROOF_CHALLENGE_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withProofChallengeGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [OauthFlow.__teaqlFields.PROOF_CHALLENGE_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withProofChallengeLessThan(val: string): this {
            this.filters.push({ [OauthFlow.__teaqlFields.PROOF_CHALLENGE_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withProofChallengeLessThanOrEqualTo(val: string): this {
            this.filters.push({ [OauthFlow.__teaqlFields.PROOF_CHALLENGE_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withProofChallengeBetween(lower: string, upper: string): this {
            this.filters.push({ [OauthFlow.__teaqlFields.PROOF_CHALLENGE_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withProofChallengeIsKnown(): this {
            this.filters.push({ [OauthFlow.__teaqlFields.PROOF_CHALLENGE_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withProofChallengeIsUnknown(): this {
            this.filters.push({ [OauthFlow.__teaqlFields.PROOF_CHALLENGE_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withProofChallengeNotContaining(val: string): this {
            this.filters.push({ [OauthFlow.__teaqlFields.PROOF_CHALLENGE_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withProofChallengeStartingWith(val: string): this {
            this.filters.push({ [OauthFlow.__teaqlFields.PROOF_CHALLENGE_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withProofChallengeNotStartingWith(val: string): this {
            this.filters.push({ [OauthFlow.__teaqlFields.PROOF_CHALLENGE_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withProofChallengeEndingWith(val: string): this {
            this.filters.push({ [OauthFlow.__teaqlFields.PROOF_CHALLENGE_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withProofChallengeNotEndingWith(val: string): this {
            this.filters.push({ [OauthFlow.__teaqlFields.PROOF_CHALLENGE_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withProofChallengeSoundingLike(val: string): this {
            this.filters.push({ [OauthFlow.__teaqlFields.PROOF_CHALLENGE_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withExpiresAtContaining(val: string): this {
            this.filters.push({ [OauthFlow.__teaqlFields.EXPIRES_AT_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withExpiresAtIs(val: string): this {
            this.filters.push({ [OauthFlow.__teaqlFields.EXPIRES_AT_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withExpiresAtIsNot(val: string): this {
            this.filters.push({ [OauthFlow.__teaqlFields.EXPIRES_AT_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withExpiresAtIn(...vals: string[]): this {
            this.filters.push({ [OauthFlow.__teaqlFields.EXPIRES_AT_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withExpiresAtNotIn(...vals: string[]): this {
            this.filters.push({ [OauthFlow.__teaqlFields.EXPIRES_AT_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withExpiresAtGreaterThan(val: string): this {
            this.filters.push({ [OauthFlow.__teaqlFields.EXPIRES_AT_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withExpiresAtGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [OauthFlow.__teaqlFields.EXPIRES_AT_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withExpiresAtLessThan(val: string): this {
            this.filters.push({ [OauthFlow.__teaqlFields.EXPIRES_AT_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withExpiresAtLessThanOrEqualTo(val: string): this {
            this.filters.push({ [OauthFlow.__teaqlFields.EXPIRES_AT_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withExpiresAtBetween(lower: string, upper: string): this {
            this.filters.push({ [OauthFlow.__teaqlFields.EXPIRES_AT_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withExpiresAtIsKnown(): this {
            this.filters.push({ [OauthFlow.__teaqlFields.EXPIRES_AT_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withExpiresAtIsUnknown(): this {
            this.filters.push({ [OauthFlow.__teaqlFields.EXPIRES_AT_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withExpiresAtNotContaining(val: string): this {
            this.filters.push({ [OauthFlow.__teaqlFields.EXPIRES_AT_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withExpiresAtStartingWith(val: string): this {
            this.filters.push({ [OauthFlow.__teaqlFields.EXPIRES_AT_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withExpiresAtNotStartingWith(val: string): this {
            this.filters.push({ [OauthFlow.__teaqlFields.EXPIRES_AT_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withExpiresAtEndingWith(val: string): this {
            this.filters.push({ [OauthFlow.__teaqlFields.EXPIRES_AT_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withExpiresAtNotEndingWith(val: string): this {
            this.filters.push({ [OauthFlow.__teaqlFields.EXPIRES_AT_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withExpiresAtSoundingLike(val: string): this {
            this.filters.push({ [OauthFlow.__teaqlFields.EXPIRES_AT_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        whichAreConsumedFlag(): this {
            this.filters.push({ [OauthFlow.__teaqlFields.CONSUMED_FLAG_PROPERTY.member]: { "$eq": true } });
            return this;
        }

        whichAreNotConsumedFlag(): this {
            this.filters.push({ [OauthFlow.__teaqlFields.CONSUMED_FLAG_PROPERTY.member]: { "$eq": false } });
            return this;
        }
        withConsumedFlagIsNot(val: boolean): this {
            this.filters.push({ [OauthFlow.__teaqlFields.CONSUMED_FLAG_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withConsumedFlagIn(...vals: boolean[]): this {
            this.filters.push({ [OauthFlow.__teaqlFields.CONSUMED_FLAG_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withConsumedFlagNotIn(...vals: boolean[]): this {
            this.filters.push({ [OauthFlow.__teaqlFields.CONSUMED_FLAG_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withConsumedFlagGreaterThan(val: boolean): this {
            this.filters.push({ [OauthFlow.__teaqlFields.CONSUMED_FLAG_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withConsumedFlagGreaterThanOrEqualTo(val: boolean): this {
            this.filters.push({ [OauthFlow.__teaqlFields.CONSUMED_FLAG_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withConsumedFlagLessThan(val: boolean): this {
            this.filters.push({ [OauthFlow.__teaqlFields.CONSUMED_FLAG_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withConsumedFlagLessThanOrEqualTo(val: boolean): this {
            this.filters.push({ [OauthFlow.__teaqlFields.CONSUMED_FLAG_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withConsumedFlagBetween(lower: boolean, upper: boolean): this {
            this.filters.push({ [OauthFlow.__teaqlFields.CONSUMED_FLAG_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withConsumedFlagIsKnown(): this {
            this.filters.push({ [OauthFlow.__teaqlFields.CONSUMED_FLAG_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withConsumedFlagIsUnknown(): this {
            this.filters.push({ [OauthFlow.__teaqlFields.CONSUMED_FLAG_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withCreateTimeIs(val: unknown): this {
            this.filters.push({ [OauthFlow.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withCreateTimeIsNot(val: unknown): this {
            this.filters.push({ [OauthFlow.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withCreateTimeIn(...vals: unknown[]): this {
            this.filters.push({ [OauthFlow.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withCreateTimeNotIn(...vals: unknown[]): this {
            this.filters.push({ [OauthFlow.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withCreateTimeGreaterThan(val: unknown): this {
            this.filters.push({ [OauthFlow.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withCreateTimeGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [OauthFlow.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withCreateTimeLessThan(val: unknown): this {
            this.filters.push({ [OauthFlow.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withCreateTimeLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [OauthFlow.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withCreateTimeBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [OauthFlow.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withCreateTimeIsKnown(): this {
            this.filters.push({ [OauthFlow.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withCreateTimeIsUnknown(): this {
            this.filters.push({ [OauthFlow.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withUpdateTimeIs(val: unknown): this {
            this.filters.push({ [OauthFlow.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withUpdateTimeIsNot(val: unknown): this {
            this.filters.push({ [OauthFlow.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withUpdateTimeIn(...vals: unknown[]): this {
            this.filters.push({ [OauthFlow.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withUpdateTimeNotIn(...vals: unknown[]): this {
            this.filters.push({ [OauthFlow.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withUpdateTimeGreaterThan(val: unknown): this {
            this.filters.push({ [OauthFlow.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withUpdateTimeGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [OauthFlow.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withUpdateTimeLessThan(val: unknown): this {
            this.filters.push({ [OauthFlow.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withUpdateTimeLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [OauthFlow.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withUpdateTimeBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [OauthFlow.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withUpdateTimeIsKnown(): this {
            this.filters.push({ [OauthFlow.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withUpdateTimeIsUnknown(): this {
            this.filters.push({ [OauthFlow.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withVersionIs(val: unknown): this {
            this.filters.push({ [OauthFlow.__teaqlFields.VERSION_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withVersionIsNot(val: unknown): this {
            this.filters.push({ [OauthFlow.__teaqlFields.VERSION_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withVersionIn(...vals: unknown[]): this {
            this.filters.push({ [OauthFlow.__teaqlFields.VERSION_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withVersionNotIn(...vals: unknown[]): this {
            this.filters.push({ [OauthFlow.__teaqlFields.VERSION_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withVersionGreaterThan(val: unknown): this {
            this.filters.push({ [OauthFlow.__teaqlFields.VERSION_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withVersionGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [OauthFlow.__teaqlFields.VERSION_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withVersionLessThan(val: unknown): this {
            this.filters.push({ [OauthFlow.__teaqlFields.VERSION_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withVersionLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [OauthFlow.__teaqlFields.VERSION_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withVersionBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [OauthFlow.__teaqlFields.VERSION_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withVersionIsKnown(): this {
            this.filters.push({ [OauthFlow.__teaqlFields.VERSION_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withVersionIsUnknown(): this {
            this.filters.push({ [OauthFlow.__teaqlFields.VERSION_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

    orderByIdAscending(): this {
        this.query.orderBy(OauthFlow.__teaqlFields.ID_PROPERTY.member, "asc");
        return this;
    }

    orderByIdDescending(): this {
        this.query.orderBy(OauthFlow.__teaqlFields.ID_PROPERTY.member, "desc");
        return this;
    }


    orderByStateDigestAscending(): this {
        this.query.orderBy(OauthFlow.__teaqlFields.STATE_DIGEST_PROPERTY.member, "asc");
        return this;
    }

    orderByStateDigestDescending(): this {
        this.query.orderBy(OauthFlow.__teaqlFields.STATE_DIGEST_PROPERTY.member, "desc");
        return this;
    }

    orderByBrowserDigestAscending(): this {
        this.query.orderBy(OauthFlow.__teaqlFields.BROWSER_DIGEST_PROPERTY.member, "asc");
        return this;
    }

    orderByBrowserDigestDescending(): this {
        this.query.orderBy(OauthFlow.__teaqlFields.BROWSER_DIGEST_PROPERTY.member, "desc");
        return this;
    }

    orderByProofChallengeAscending(): this {
        this.query.orderBy(OauthFlow.__teaqlFields.PROOF_CHALLENGE_PROPERTY.member, "asc");
        return this;
    }

    orderByProofChallengeDescending(): this {
        this.query.orderBy(OauthFlow.__teaqlFields.PROOF_CHALLENGE_PROPERTY.member, "desc");
        return this;
    }

    orderByExpiresAtAscending(): this {
        this.query.orderBy(OauthFlow.__teaqlFields.EXPIRES_AT_PROPERTY.member, "asc");
        return this;
    }

    orderByExpiresAtDescending(): this {
        this.query.orderBy(OauthFlow.__teaqlFields.EXPIRES_AT_PROPERTY.member, "desc");
        return this;
    }

    orderByConsumedFlagAscending(): this {
        this.query.orderBy(OauthFlow.__teaqlFields.CONSUMED_FLAG_PROPERTY.member, "asc");
        return this;
    }

    orderByConsumedFlagDescending(): this {
        this.query.orderBy(OauthFlow.__teaqlFields.CONSUMED_FLAG_PROPERTY.member, "desc");
        return this;
    }

    orderByCreateTimeAscending(): this {
        this.query.orderBy(OauthFlow.__teaqlFields.CREATE_TIME_PROPERTY.member, "asc");
        return this;
    }

    orderByCreateTimeDescending(): this {
        this.query.orderBy(OauthFlow.__teaqlFields.CREATE_TIME_PROPERTY.member, "desc");
        return this;
    }

    orderByUpdateTimeAscending(): this {
        this.query.orderBy(OauthFlow.__teaqlFields.UPDATE_TIME_PROPERTY.member, "asc");
        return this;
    }

    orderByUpdateTimeDescending(): this {
        this.query.orderBy(OauthFlow.__teaqlFields.UPDATE_TIME_PROPERTY.member, "desc");
        return this;
    }

    orderByVersionAscending(): this {
        this.query.orderBy(OauthFlow.__teaqlFields.VERSION_PROPERTY.member, "asc");
        return this;
    }

    orderByVersionDescending(): this {
        this.query.orderBy(OauthFlow.__teaqlFields.VERSION_PROPERTY.member, "desc");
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
        this.query.groupBy(OauthFlow.__teaqlFields.ID_PROPERTY.member);
        return this;
    }

    groupByIdAs(retName: string): this {
        this.query.groupBy(OauthFlow.__teaqlFields.ID_PROPERTY.member, retName);
        return this;
    }
    groupByIamPlatform(): this {
        this.query.groupBy(OauthFlow.__teaqlFields.IAM_PLATFORM_PROPERTY.member);
        return this;
    }

    groupByIamPlatformAs(retName: string): this {
        this.query.groupBy(OauthFlow.__teaqlFields.IAM_PLATFORM_PROPERTY.member, retName);
        return this;
    }
    groupByStateDigest(): this {
        this.query.groupBy(OauthFlow.__teaqlFields.STATE_DIGEST_PROPERTY.member);
        return this;
    }

    groupByStateDigestAs(retName: string): this {
        this.query.groupBy(OauthFlow.__teaqlFields.STATE_DIGEST_PROPERTY.member, retName);
        return this;
    }
    groupByBrowserDigest(): this {
        this.query.groupBy(OauthFlow.__teaqlFields.BROWSER_DIGEST_PROPERTY.member);
        return this;
    }

    groupByBrowserDigestAs(retName: string): this {
        this.query.groupBy(OauthFlow.__teaqlFields.BROWSER_DIGEST_PROPERTY.member, retName);
        return this;
    }
    groupByProofChallenge(): this {
        this.query.groupBy(OauthFlow.__teaqlFields.PROOF_CHALLENGE_PROPERTY.member);
        return this;
    }

    groupByProofChallengeAs(retName: string): this {
        this.query.groupBy(OauthFlow.__teaqlFields.PROOF_CHALLENGE_PROPERTY.member, retName);
        return this;
    }
    groupByExpiresAt(): this {
        this.query.groupBy(OauthFlow.__teaqlFields.EXPIRES_AT_PROPERTY.member);
        return this;
    }

    groupByExpiresAtAs(retName: string): this {
        this.query.groupBy(OauthFlow.__teaqlFields.EXPIRES_AT_PROPERTY.member, retName);
        return this;
    }
    groupByConsumedFlag(): this {
        this.query.groupBy(OauthFlow.__teaqlFields.CONSUMED_FLAG_PROPERTY.member);
        return this;
    }

    groupByConsumedFlagAs(retName: string): this {
        this.query.groupBy(OauthFlow.__teaqlFields.CONSUMED_FLAG_PROPERTY.member, retName);
        return this;
    }
    groupByCreateTime(): this {
        this.query.groupBy(OauthFlow.__teaqlFields.CREATE_TIME_PROPERTY.member);
        return this;
    }

    groupByCreateTimeAs(retName: string): this {
        this.query.groupBy(OauthFlow.__teaqlFields.CREATE_TIME_PROPERTY.member, retName);
        return this;
    }
    groupByUpdateTime(): this {
        this.query.groupBy(OauthFlow.__teaqlFields.UPDATE_TIME_PROPERTY.member);
        return this;
    }

    groupByUpdateTimeAs(retName: string): this {
        this.query.groupBy(OauthFlow.__teaqlFields.UPDATE_TIME_PROPERTY.member, retName);
        return this;
    }
    groupByVersion(): this {
        this.query.groupBy(OauthFlow.__teaqlFields.VERSION_PROPERTY.member);
        return this;
    }

    groupByVersionAs(retName: string): this {
        this.query.groupBy(OauthFlow.__teaqlFields.VERSION_PROPERTY.member, retName);
        return this;
    }

    // --- Facets ---
    facetByIamPlatformAs(
        facetName: string,
        request: { readonly entityName: "IamPlatform"; toQuery(): SelectQuery },
        includeAllFacets = true,
    ): this {
        this.query.facetBy(facetName, OauthFlow.__teaqlFields.IAM_PLATFORM_PROPERTY.member, request, includeAllFacets,
            { kind: "facet", method: "facetByIamPlatformAs", relation: OauthFlow.__teaqlFields.IAM_PLATFORM_PROPERTY.member, alias: facetName });
        return this;
    }


    private async executeForListInternal(context: UserContext): Promise<SmartList<OauthFlow>> {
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
            row instanceof OauthFlow
                ? row
                : OauthFlow.fromRecord(row as Record<string, unknown>, new EntityRoot()));
        const result = new SmartList<OauthFlow>(data);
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
    ): Promise<SmartList<OauthFlow>> {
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
        const data = new SmartList<OauthFlow>(aggregateOnly ? [] : rows.map((row: unknown) =>
            row instanceof OauthFlow
                ? row
                : OauthFlow.fromRecord(row as Record<string, unknown>, new EntityRoot())));
        if (aggregateOnly && rows[0]) Object.assign(data.aggregations, rows[0]);
        data.totalCount = totalCount;
        if (this._pageCountAlias !== undefined) data.aggregations[this._pageCountAlias] = totalCount;
        if (this.query.facets.length > 0) {
            data.facets = await executeRelationFacets(
                service, (query: any) => context.prepareQuery(query), preparedQuery, preparedQuery.facets);
        }
        return data;
    }

    private executeForStreamInternal(context: UserContext, chunkSize: number): AsyncIterable<OauthFlow> {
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
                    yield entity instanceof OauthFlow
                        ? entity
                        : OauthFlow.fromRecord(entity as Record<string, unknown>, new EntityRoot());
                }
            }
        })();
    }

    private ensureIntent(): void {
        // Runtime owns validation, Unicode whitespace rules and typed diagnostics.
        new QueryIntent(this._comment, this._purpose);
    }

}

export class ExecutableOauthFlowRequest {
    constructor(
        private readonly execute: (context: UserContext) => Promise<SmartList<OauthFlow>>,
        private readonly executeRows: (context: UserContext) => Promise<SmartList<Record<string, unknown>>>,
        private readonly stream: (context: UserContext, chunkSize: number) => AsyncIterable<OauthFlow>,
        private readonly limitOne: () => void,
        private readonly addComment: (comment: string) => void,
        private readonly ensureIntent: () => void,
    ) {}

    comment(c: string): this {
        this.addComment(c);
        return this;
    }

    async newEntity(context: UserContext): Promise<OauthFlow> {
        this.ensureIntent();
        if (!(context instanceof UserContext)) throw new TypeError("UserContext is required for creation");
        return OauthFlow.teaqlCreate(context);
    }

    executeForList(context: UserContext): Promise<SmartList<OauthFlow>> {
        this.ensureIntent();
        return this.execute(context);
    }

    executeForRows(context: UserContext): Promise<SmartList<Record<string, unknown>>> {
        this.ensureIntent();
        return this.executeRows(context);
    }

    executeForStream(context: UserContext, chunkSize = 1000): AsyncIterable<OauthFlow> {
        this.ensureIntent();
        return this.stream(context, chunkSize);
    }

    async executeForOne(context: UserContext): Promise<OauthFlow | undefined> {
        this.limitOne();
        return (await this.executeForList(context))[0];
    }
}