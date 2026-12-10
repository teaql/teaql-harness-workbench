import { EntityRoot, SelectQuery, SmartList, TeaQLDataService, UserContext, executeRelationFacets } from '../../teaql-ts';
import { PermissionDefinition } from '../models/PermissionDefinition';
import { mergeGeneratedScalarSearch, DynamicSearchWarning, QueryIntent } from 'teaql-ts';
import type { Decimal, Long, LocalTime } from 'teaql-ts';
import { GENERATED_SEARCH_MODELS } from '../../generated-search-models';



export class PermissionDefinitionRequest {
    private query: SelectQuery;
    private filters: any[] = [];
    private _purpose: string | undefined;
    private _comment: string | undefined;
    private _pageCountAlias: string | undefined;
    private _pageCountMethod: "count" | "countAs" | undefined;
    private _dynamicSearchWarnings: DynamicSearchWarning[] = [];

    constructor(minimal = false) {
        this.query = new SelectQuery("PermissionDefinition");
        this.filters.push({ version: { "$gte": 1 } });
        if (minimal) {
            this.selectId();
            this.selectVersion();
        }
        else this.selectSelfFields();
    }

    get entityName(): "PermissionDefinition" {
        return "PermissionDefinition";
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

    purpose(p: string): ExecutablePermissionDefinitionRequest {
        this.query.purpose(p);
        this._purpose = p;
        return new ExecutablePermissionDefinitionRequest(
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
        this.query.select([PermissionDefinition.__teaqlFields.ID_PROPERTY.member, PermissionDefinition.__teaqlFields.IAM_PLATFORM_PROPERTY.member, PermissionDefinition.__teaqlFields.PERMISSION_CODE_PROPERTY.member, PermissionDefinition.__teaqlFields.MODULE_CODE_PROPERTY.member, PermissionDefinition.__teaqlFields.DISPLAY_NAME_PROPERTY.member, PermissionDefinition.__teaqlFields.CREATE_TIME_PROPERTY.member, PermissionDefinition.__teaqlFields.UPDATE_TIME_PROPERTY.member, PermissionDefinition.__teaqlFields.VERSION_PROPERTY.member]);
        return this;
    }

    selectId(): this {
        this.query.select([PermissionDefinition.__teaqlFields.ID_PROPERTY.member]);
        return this;
    }


    selectPermissionCode(): this {
        this.query.select([PermissionDefinition.__teaqlFields.PERMISSION_CODE_PROPERTY.member]);
        return this;
    }

    selectModuleCode(): this {
        this.query.select([PermissionDefinition.__teaqlFields.MODULE_CODE_PROPERTY.member]);
        return this;
    }

    selectDisplayName(): this {
        this.query.select([PermissionDefinition.__teaqlFields.DISPLAY_NAME_PROPERTY.member]);
        return this;
    }

    selectCreateTime(): this {
        this.query.select([PermissionDefinition.__teaqlFields.CREATE_TIME_PROPERTY.member]);
        return this;
    }

    selectUpdateTime(): this {
        this.query.select([PermissionDefinition.__teaqlFields.UPDATE_TIME_PROPERTY.member]);
        return this;
    }

    selectVersion(): this {
        this.query.select([PermissionDefinition.__teaqlFields.VERSION_PROPERTY.member]);
        return this;
    }


    selectIamPlatformWith(request: { readonly entityName: "IamPlatform"; toQuery(): SelectQuery }): this {
        this.query.select([PermissionDefinition.__teaqlFields.IAM_PLATFORM_PROPERTY.member]);
        this.query.relationQuery(
            PermissionDefinition.__teaqlFields.IAM_PLATFORM_PROPERTY.member, request.toQuery(), PermissionDefinition.__teaqlFields.IAM_PLATFORM_PROPERTY.member, "id", false,
            { kind: "relation-select", method: "selectIamPlatformWith", relation: PermissionDefinition.__teaqlFields.IAM_PLATFORM_PROPERTY.member });
        return this;
    }

    withIamPlatformMatching(request: { readonly entityName: "IamPlatform"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [PermissionDefinition.__teaqlFields.IAM_PLATFORM_PROPERTY.member]: {
                "$inSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }

    withoutIamPlatformMatching(request: { readonly entityName: "IamPlatform"; toQuery(): SelectQuery }): this {
        this.filters.push({
            [PermissionDefinition.__teaqlFields.IAM_PLATFORM_PROPERTY.member]: {
                "$notInSubquery": { query: request.toQuery(), field: "id" },
            },
        });
        return this;
    }

    selectRolePermissionListWith(request: { readonly entityName: "RolePermission"; toQuery(): SelectQuery }): this {
        this.query.relationQuery(
            "rolePermissionList", request.toQuery(), "id", "permissionDefinition", true,
            { kind: "relation-select", method: "selectRolePermissionListWith", relation: "rolePermissionList" });
        return this;
    }

    haveRolePermissions(): this {
        return this.withRolePermissionListMatching({
            entityName: "RolePermission",
            toQuery: () => new SelectQuery("RolePermission"),
        });
    }

    haveNoRolePermissions(): this {
        return this.withoutRolePermissionListMatching({
            entityName: "RolePermission",
            toQuery: () => new SelectQuery("RolePermission"),
        });
    }

    withRolePermissionListMatching(request: { readonly entityName: "RolePermission"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$inSubquery": {
                    query: request.toQuery(), field: "permissionDefinition",
                },
            },
        });
        return this;
    }

    withoutRolePermissionListMatching(request: { readonly entityName: "RolePermission"; toQuery(): SelectQuery }): this {
        this.filters.push({
            "id": {
                "$notInSubquery": {
                    query: request.toQuery(), field: "permissionDefinition",
                },
            },
        });
        return this;
    }

    countRolePermissions(): this {
        return this.countRolePermissionsAs("countRolePermissions");
    }

    countRolePermissionsAs(alias: string): this {
        const query = new SelectQuery("RolePermission").filter({ version: { "$gte": 1 } });
        this.countRolePermissionsWith(alias, { entityName: "RolePermission", toQuery: () => query });
        this.query.relationAggregates[this.query.relationAggregates.length - 1].operation = {
            kind: "relation-count", method: "countRolePermissionsAs", relation: "rolePermissionList", alias };
        return this;
    }

    countRolePermissionsWith(alias: string, child: { readonly entityName: "RolePermission"; toQuery(): SelectQuery }): this {
        const query = child.toQuery().clone();
        query.aggregateItems = [];
        query.aggregate("Count", "id", alias);
        this.query.relationAggregate("rolePermissionList", alias, query, true,
            { kind: "relation-count", method: "countRolePermissionsWith", relation: "rolePermissionList", alias });
        return this;
    }



        withIdIs(val: string): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.ID_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withIdIsNot(val: string): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.ID_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withIdIn(...vals: string[]): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.ID_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withIdNotIn(...vals: string[]): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.ID_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withIdGreaterThan(val: string): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.ID_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withIdGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.ID_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withIdLessThan(val: string): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.ID_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withIdLessThanOrEqualTo(val: string): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.ID_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withIdBetween(lower: string, upper: string): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.ID_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withIdIsKnown(): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.ID_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withIdIsUnknown(): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.ID_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        filterByIamPlatform(val: any): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.IAM_PLATFORM_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        filterByIamPlatformIn(...vals: any[]): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.IAM_PLATFORM_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withIamPlatformIsKnown(): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.IAM_PLATFORM_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withIamPlatformIsUnknown(): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.IAM_PLATFORM_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withPermissionCodeContaining(val: string): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.PERMISSION_CODE_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withPermissionCodeIs(val: string): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.PERMISSION_CODE_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withPermissionCodeIsNot(val: string): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.PERMISSION_CODE_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withPermissionCodeIn(...vals: string[]): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.PERMISSION_CODE_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withPermissionCodeNotIn(...vals: string[]): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.PERMISSION_CODE_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withPermissionCodeGreaterThan(val: string): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.PERMISSION_CODE_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withPermissionCodeGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.PERMISSION_CODE_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withPermissionCodeLessThan(val: string): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.PERMISSION_CODE_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withPermissionCodeLessThanOrEqualTo(val: string): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.PERMISSION_CODE_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withPermissionCodeBetween(lower: string, upper: string): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.PERMISSION_CODE_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withPermissionCodeIsKnown(): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.PERMISSION_CODE_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withPermissionCodeIsUnknown(): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.PERMISSION_CODE_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withPermissionCodeNotContaining(val: string): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.PERMISSION_CODE_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withPermissionCodeStartingWith(val: string): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.PERMISSION_CODE_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withPermissionCodeNotStartingWith(val: string): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.PERMISSION_CODE_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withPermissionCodeEndingWith(val: string): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.PERMISSION_CODE_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withPermissionCodeNotEndingWith(val: string): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.PERMISSION_CODE_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withPermissionCodeSoundingLike(val: string): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.PERMISSION_CODE_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withModuleCodeContaining(val: string): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.MODULE_CODE_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withModuleCodeIs(val: string): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.MODULE_CODE_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withModuleCodeIsNot(val: string): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.MODULE_CODE_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withModuleCodeIn(...vals: string[]): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.MODULE_CODE_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withModuleCodeNotIn(...vals: string[]): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.MODULE_CODE_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withModuleCodeGreaterThan(val: string): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.MODULE_CODE_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withModuleCodeGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.MODULE_CODE_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withModuleCodeLessThan(val: string): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.MODULE_CODE_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withModuleCodeLessThanOrEqualTo(val: string): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.MODULE_CODE_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withModuleCodeBetween(lower: string, upper: string): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.MODULE_CODE_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withModuleCodeIsKnown(): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.MODULE_CODE_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withModuleCodeIsUnknown(): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.MODULE_CODE_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withModuleCodeNotContaining(val: string): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.MODULE_CODE_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withModuleCodeStartingWith(val: string): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.MODULE_CODE_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withModuleCodeNotStartingWith(val: string): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.MODULE_CODE_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withModuleCodeEndingWith(val: string): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.MODULE_CODE_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withModuleCodeNotEndingWith(val: string): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.MODULE_CODE_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withModuleCodeSoundingLike(val: string): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.MODULE_CODE_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withDisplayNameContaining(val: string): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.DISPLAY_NAME_PROPERTY.member]: { "$contains": val } });
            return this;
        }

        withDisplayNameIs(val: string): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.DISPLAY_NAME_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withDisplayNameIsNot(val: string): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.DISPLAY_NAME_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withDisplayNameIn(...vals: string[]): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.DISPLAY_NAME_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withDisplayNameNotIn(...vals: string[]): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.DISPLAY_NAME_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withDisplayNameGreaterThan(val: string): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.DISPLAY_NAME_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withDisplayNameGreaterThanOrEqualTo(val: string): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.DISPLAY_NAME_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withDisplayNameLessThan(val: string): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.DISPLAY_NAME_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withDisplayNameLessThanOrEqualTo(val: string): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.DISPLAY_NAME_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withDisplayNameBetween(lower: string, upper: string): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.DISPLAY_NAME_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withDisplayNameIsKnown(): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.DISPLAY_NAME_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withDisplayNameIsUnknown(): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.DISPLAY_NAME_PROPERTY.member]: { "$isNull": true } });
            return this;
        }
        withDisplayNameNotContaining(val: string): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.DISPLAY_NAME_PROPERTY.member]: { "$notContains": val } });
            return this;
        }

        withDisplayNameStartingWith(val: string): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.DISPLAY_NAME_PROPERTY.member]: { "$startsWith": val } });
            return this;
        }

        withDisplayNameNotStartingWith(val: string): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.DISPLAY_NAME_PROPERTY.member]: { "$notStartsWith": val } });
            return this;
        }

        withDisplayNameEndingWith(val: string): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.DISPLAY_NAME_PROPERTY.member]: { "$endsWith": val } });
            return this;
        }

        withDisplayNameNotEndingWith(val: string): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.DISPLAY_NAME_PROPERTY.member]: { "$notEndsWith": val } });
            return this;
        }

        withDisplayNameSoundingLike(val: string): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.DISPLAY_NAME_PROPERTY.member]: { "$soundLike": val } });
            return this;
        }

        withCreateTimeIs(val: unknown): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withCreateTimeIsNot(val: unknown): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withCreateTimeIn(...vals: unknown[]): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withCreateTimeNotIn(...vals: unknown[]): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withCreateTimeGreaterThan(val: unknown): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withCreateTimeGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withCreateTimeLessThan(val: unknown): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withCreateTimeLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withCreateTimeBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withCreateTimeIsKnown(): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withCreateTimeIsUnknown(): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.CREATE_TIME_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withUpdateTimeIs(val: unknown): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withUpdateTimeIsNot(val: unknown): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withUpdateTimeIn(...vals: unknown[]): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withUpdateTimeNotIn(...vals: unknown[]): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withUpdateTimeGreaterThan(val: unknown): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withUpdateTimeGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withUpdateTimeLessThan(val: unknown): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withUpdateTimeLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withUpdateTimeBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withUpdateTimeIsKnown(): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withUpdateTimeIsUnknown(): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.UPDATE_TIME_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

        withVersionIs(val: unknown): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.VERSION_PROPERTY.member]: { "$eq": val } });
            return this;
        }

        withVersionIsNot(val: unknown): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.VERSION_PROPERTY.member]: { "$ne": val } });
            return this;
        }

        withVersionIn(...vals: unknown[]): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.VERSION_PROPERTY.member]: { "$in": vals } });
            return this;
        }

        withVersionNotIn(...vals: unknown[]): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.VERSION_PROPERTY.member]: { "$notIn": vals } });
            return this;
        }

        withVersionGreaterThan(val: unknown): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.VERSION_PROPERTY.member]: { "$gt": val } });
            return this;
        }

        withVersionGreaterThanOrEqualTo(val: unknown): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.VERSION_PROPERTY.member]: { "$gte": val } });
            return this;
        }

        withVersionLessThan(val: unknown): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.VERSION_PROPERTY.member]: { "$lt": val } });
            return this;
        }

        withVersionLessThanOrEqualTo(val: unknown): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.VERSION_PROPERTY.member]: { "$lte": val } });
            return this;
        }

        withVersionBetween(lower: unknown, upper: unknown): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.VERSION_PROPERTY.member]: { "$between": [lower, upper] } });
            return this;
        }

        withVersionIsKnown(): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.VERSION_PROPERTY.member]: { "$isNull": false } });
            return this;
        }

        withVersionIsUnknown(): this {
            this.filters.push({ [PermissionDefinition.__teaqlFields.VERSION_PROPERTY.member]: { "$isNull": true } });
            return this;
        }

    orderByIdAscending(): this {
        this.query.orderBy(PermissionDefinition.__teaqlFields.ID_PROPERTY.member, "asc");
        return this;
    }

    orderByIdDescending(): this {
        this.query.orderBy(PermissionDefinition.__teaqlFields.ID_PROPERTY.member, "desc");
        return this;
    }


    orderByPermissionCodeAscending(): this {
        this.query.orderBy(PermissionDefinition.__teaqlFields.PERMISSION_CODE_PROPERTY.member, "asc");
        return this;
    }

    orderByPermissionCodeDescending(): this {
        this.query.orderBy(PermissionDefinition.__teaqlFields.PERMISSION_CODE_PROPERTY.member, "desc");
        return this;
    }

    orderByModuleCodeAscending(): this {
        this.query.orderBy(PermissionDefinition.__teaqlFields.MODULE_CODE_PROPERTY.member, "asc");
        return this;
    }

    orderByModuleCodeDescending(): this {
        this.query.orderBy(PermissionDefinition.__teaqlFields.MODULE_CODE_PROPERTY.member, "desc");
        return this;
    }

    orderByDisplayNameAscending(): this {
        this.query.orderBy(PermissionDefinition.__teaqlFields.DISPLAY_NAME_PROPERTY.member, "asc");
        return this;
    }

    orderByDisplayNameDescending(): this {
        this.query.orderBy(PermissionDefinition.__teaqlFields.DISPLAY_NAME_PROPERTY.member, "desc");
        return this;
    }

    orderByCreateTimeAscending(): this {
        this.query.orderBy(PermissionDefinition.__teaqlFields.CREATE_TIME_PROPERTY.member, "asc");
        return this;
    }

    orderByCreateTimeDescending(): this {
        this.query.orderBy(PermissionDefinition.__teaqlFields.CREATE_TIME_PROPERTY.member, "desc");
        return this;
    }

    orderByUpdateTimeAscending(): this {
        this.query.orderBy(PermissionDefinition.__teaqlFields.UPDATE_TIME_PROPERTY.member, "asc");
        return this;
    }

    orderByUpdateTimeDescending(): this {
        this.query.orderBy(PermissionDefinition.__teaqlFields.UPDATE_TIME_PROPERTY.member, "desc");
        return this;
    }

    orderByVersionAscending(): this {
        this.query.orderBy(PermissionDefinition.__teaqlFields.VERSION_PROPERTY.member, "asc");
        return this;
    }

    orderByVersionDescending(): this {
        this.query.orderBy(PermissionDefinition.__teaqlFields.VERSION_PROPERTY.member, "desc");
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
        this.query.groupBy(PermissionDefinition.__teaqlFields.ID_PROPERTY.member);
        return this;
    }

    groupByIdAs(retName: string): this {
        this.query.groupBy(PermissionDefinition.__teaqlFields.ID_PROPERTY.member, retName);
        return this;
    }
    groupByIamPlatform(): this {
        this.query.groupBy(PermissionDefinition.__teaqlFields.IAM_PLATFORM_PROPERTY.member);
        return this;
    }

    groupByIamPlatformAs(retName: string): this {
        this.query.groupBy(PermissionDefinition.__teaqlFields.IAM_PLATFORM_PROPERTY.member, retName);
        return this;
    }
    groupByPermissionCode(): this {
        this.query.groupBy(PermissionDefinition.__teaqlFields.PERMISSION_CODE_PROPERTY.member);
        return this;
    }

    groupByPermissionCodeAs(retName: string): this {
        this.query.groupBy(PermissionDefinition.__teaqlFields.PERMISSION_CODE_PROPERTY.member, retName);
        return this;
    }
    groupByModuleCode(): this {
        this.query.groupBy(PermissionDefinition.__teaqlFields.MODULE_CODE_PROPERTY.member);
        return this;
    }

    groupByModuleCodeAs(retName: string): this {
        this.query.groupBy(PermissionDefinition.__teaqlFields.MODULE_CODE_PROPERTY.member, retName);
        return this;
    }
    groupByDisplayName(): this {
        this.query.groupBy(PermissionDefinition.__teaqlFields.DISPLAY_NAME_PROPERTY.member);
        return this;
    }

    groupByDisplayNameAs(retName: string): this {
        this.query.groupBy(PermissionDefinition.__teaqlFields.DISPLAY_NAME_PROPERTY.member, retName);
        return this;
    }
    groupByCreateTime(): this {
        this.query.groupBy(PermissionDefinition.__teaqlFields.CREATE_TIME_PROPERTY.member);
        return this;
    }

    groupByCreateTimeAs(retName: string): this {
        this.query.groupBy(PermissionDefinition.__teaqlFields.CREATE_TIME_PROPERTY.member, retName);
        return this;
    }
    groupByUpdateTime(): this {
        this.query.groupBy(PermissionDefinition.__teaqlFields.UPDATE_TIME_PROPERTY.member);
        return this;
    }

    groupByUpdateTimeAs(retName: string): this {
        this.query.groupBy(PermissionDefinition.__teaqlFields.UPDATE_TIME_PROPERTY.member, retName);
        return this;
    }
    groupByVersion(): this {
        this.query.groupBy(PermissionDefinition.__teaqlFields.VERSION_PROPERTY.member);
        return this;
    }

    groupByVersionAs(retName: string): this {
        this.query.groupBy(PermissionDefinition.__teaqlFields.VERSION_PROPERTY.member, retName);
        return this;
    }

    // --- Facets ---
    facetByIamPlatformAs(
        facetName: string,
        request: { readonly entityName: "IamPlatform"; toQuery(): SelectQuery },
        includeAllFacets = true,
    ): this {
        this.query.facetBy(facetName, PermissionDefinition.__teaqlFields.IAM_PLATFORM_PROPERTY.member, request, includeAllFacets,
            { kind: "facet", method: "facetByIamPlatformAs", relation: PermissionDefinition.__teaqlFields.IAM_PLATFORM_PROPERTY.member, alias: facetName });
        return this;
    }


    private async executeForListInternal(context: UserContext): Promise<SmartList<PermissionDefinition>> {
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
            row instanceof PermissionDefinition
                ? row
                : PermissionDefinition.fromRecord(row as Record<string, unknown>, new EntityRoot()));
        const result = new SmartList<PermissionDefinition>(data);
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
    ): Promise<SmartList<PermissionDefinition>> {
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
        const data = new SmartList<PermissionDefinition>(aggregateOnly ? [] : rows.map((row: unknown) =>
            row instanceof PermissionDefinition
                ? row
                : PermissionDefinition.fromRecord(row as Record<string, unknown>, new EntityRoot())));
        if (aggregateOnly && rows[0]) Object.assign(data.aggregations, rows[0]);
        data.totalCount = totalCount;
        if (this._pageCountAlias !== undefined) data.aggregations[this._pageCountAlias] = totalCount;
        if (this.query.facets.length > 0) {
            data.facets = await executeRelationFacets(
                service, (query: any) => context.prepareQuery(query), preparedQuery, preparedQuery.facets);
        }
        return data;
    }

    private executeForStreamInternal(context: UserContext, chunkSize: number): AsyncIterable<PermissionDefinition> {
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
                    yield entity instanceof PermissionDefinition
                        ? entity
                        : PermissionDefinition.fromRecord(entity as Record<string, unknown>, new EntityRoot());
                }
            }
        })();
    }

    private ensureIntent(): void {
        // Runtime owns validation, Unicode whitespace rules and typed diagnostics.
        new QueryIntent(this._comment, this._purpose);
    }

}

export class ExecutablePermissionDefinitionRequest {
    constructor(
        private readonly execute: (context: UserContext) => Promise<SmartList<PermissionDefinition>>,
        private readonly executeRows: (context: UserContext) => Promise<SmartList<Record<string, unknown>>>,
        private readonly stream: (context: UserContext, chunkSize: number) => AsyncIterable<PermissionDefinition>,
        private readonly limitOne: () => void,
        private readonly addComment: (comment: string) => void,
        private readonly ensureIntent: () => void,
    ) {}

    comment(c: string): this {
        this.addComment(c);
        return this;
    }

    async newEntity(context: UserContext): Promise<PermissionDefinition> {
        this.ensureIntent();
        if (!(context instanceof UserContext)) throw new TypeError("UserContext is required for creation");
        return PermissionDefinition.teaqlCreate(context);
    }

    executeForList(context: UserContext): Promise<SmartList<PermissionDefinition>> {
        this.ensureIntent();
        return this.execute(context);
    }

    executeForRows(context: UserContext): Promise<SmartList<Record<string, unknown>>> {
        this.ensureIntent();
        return this.executeRows(context);
    }

    executeForStream(context: UserContext, chunkSize = 1000): AsyncIterable<PermissionDefinition> {
        this.ensureIntent();
        return this.stream(context, chunkSize);
    }

    async executeForOne(context: UserContext): Promise<PermissionDefinition | undefined> {
        this.limitOne();
        return (await this.executeForList(context))[0];
    }
}