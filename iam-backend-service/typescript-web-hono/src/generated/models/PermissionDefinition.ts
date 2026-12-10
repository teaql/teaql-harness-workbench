import { CheckException, integer32Error, EntityCreation, EntityCreationError, Decimal, decimal, Long, long, LocalTime, localTime, EntityVersion, entityVersion, nextEntityVersion, EntityKey, EntityRoot, GraphMutationSession, LoadedScalarSnapshot, MutationFieldLayout, MutationIntent, MutationTraceScope, ObjectLocation, SmartList, TeaQLDataService, UserContext } from '../../teaql-ts';
import { IamPlatform } from './IamPlatform';
import { RolePermission } from './RolePermission';

const teaqlConstruction = Symbol("managed entity construction");

export class PermissionDefinition {
    /** @internal Generated names shared by requests and entity state. */
    static readonly __teaqlFields = {
        ID_PROPERTY: { member: "id", model: "id" },
        IAM_PLATFORM_PROPERTY: { member: "iamPlatform", model: "iam_platform" },
        PERMISSION_CODE_PROPERTY: { member: "permissionCode", model: "permission_code" },
        MODULE_CODE_PROPERTY: { member: "moduleCode", model: "module_code" },
        DISPLAY_NAME_PROPERTY: { member: "displayName", model: "display_name" },
        CREATE_TIME_PROPERTY: { member: "createTime", model: "create_time" },
        UPDATE_TIME_PROPERTY: { member: "updateTime", model: "update_time" },
        VERSION_PROPERTY: { member: "version", model: "version" }
    } as const;

    private static teaqlTemporaryId = 0;
    private static readonly teaqlMutationFields = new MutationFieldLayout("PermissionDefinition",
        [PermissionDefinition.__teaqlFields.ID_PROPERTY.model, PermissionDefinition.__teaqlFields.IAM_PLATFORM_PROPERTY.model, PermissionDefinition.__teaqlFields.PERMISSION_CODE_PROPERTY.model, PermissionDefinition.__teaqlFields.MODULE_CODE_PROPERTY.model, PermissionDefinition.__teaqlFields.DISPLAY_NAME_PROPERTY.model, PermissionDefinition.__teaqlFields.CREATE_TIME_PROPERTY.model, PermissionDefinition.__teaqlFields.UPDATE_TIME_PROPERTY.model, PermissionDefinition.__teaqlFields.VERSION_PROPERTY.model], { id: "immutable_field", version: "immutable_field" });
        id?: string;
        iamPlatform?: IamPlatform | string;
        permissionCode?: string;
        moduleCode?: string;
        displayName?: string;
        createTime?: string;
        updateTime?: string;
        version?: EntityVersion;

    private constructor(init?: Partial<PermissionDefinition>, token?: symbol, creation = false) {
        if (token !== teaqlConstruction) throw new EntityCreationError();
        Object.defineProperty(this, "_action", { value: creation ? "Create" : "Update", writable: true, enumerable: false });
        Object.defineProperty(this, "_comment", { value: undefined, writable: true, enumerable: false });
        Object.defineProperty(this, "_fullyLoaded", { value: creation, writable: true, enumerable: false });
        Object.defineProperty(this, "_loadedFields", { value: new Set(Object.keys(init || {})), writable: true, enumerable: false });
        Object.defineProperty(this, "_root", { value: new EntityRoot(), writable: true, enumerable: false });
        Object.defineProperty(this, "_ledgerId", { value: init?.id ?? --PermissionDefinition.teaqlTemporaryId, writable: true, enumerable: false });
        Object.defineProperty(this, "_rolePermissionList", { value: creation ? new SmartList() : SmartList.empty(), writable: true, enumerable: false });
        if (init) {
            const fields: Record<string, unknown> = { ...(init as Record<string, unknown>) };
            for (const key of ["_action", "_comment", "_fullyLoaded", "_loadedFields", "_root", "_ledgerId"]) delete fields[key];
            delete fields["rolePermissionList"];
            Object.assign(this, fields);
            if ((init as any).iamPlatform && typeof (init as any).iamPlatform === "object") {
                this.iamPlatform = (init as any).iamPlatform instanceof IamPlatform
                    ? (init as any).iamPlatform
                    : IamPlatform.fromRecord((init as any).iamPlatform);
                this.markLoaded(PermissionDefinition.__teaqlFields.IAM_PLATFORM_PROPERTY.member);
            }
            if (Array.isArray((init as any).rolePermissionList)) {
                const selected = (init as any).rolePermissionList;
                (this as any)._rolePermissionList = new SmartList(selected.map(
                    (child: unknown) => child instanceof RolePermission
                        ? child
                        : RolePermission.fromRecord(child as Record<string, unknown>),
                ), { totalCount: selected.totalCount, aggregations: selected.aggregations,
                    summary: selected.summary, facets: selected.facets, isLoaded: selected.isLoaded ?? true });
                this.markLoaded("rolePermissionList");
            }
        }
        const key = this.teaqlEntityKey();
        if ((this as any).version !== undefined) (this as any).version = entityVersion((this as any).version);
        if ((this as any)._action === "Create") (this as any)._root.markAsNew(key);
        else if ((this as any).version !== undefined) (this as any)._root.setOriginalVersion(key, (this as any).version);
        LoadedScalarSnapshot.captureFor(this, this.teaqlMutationPayload(), key, (this as any).version,
            creation ? "creationBaseline" : "hydrated");
    }

    private teaqlEntityKey(): EntityKey { return { entity: "PermissionDefinition", id: (this as any)._ledgerId }; }
    /** @internal Restore known equal scalars after the prepared graph completes. */
    private teaqlRestoreFixedValues(values: Readonly<Record<string, unknown>>): void {
        for (const field of [{ member: PermissionDefinition.__teaqlFields.ID_PROPERTY.member, canonical: PermissionDefinition.__teaqlFields.ID_PROPERTY.model }, { member: PermissionDefinition.__teaqlFields.PERMISSION_CODE_PROPERTY.member, canonical: PermissionDefinition.__teaqlFields.PERMISSION_CODE_PROPERTY.model }, { member: PermissionDefinition.__teaqlFields.MODULE_CODE_PROPERTY.member, canonical: PermissionDefinition.__teaqlFields.MODULE_CODE_PROPERTY.model }, { member: PermissionDefinition.__teaqlFields.DISPLAY_NAME_PROPERTY.member, canonical: PermissionDefinition.__teaqlFields.DISPLAY_NAME_PROPERTY.model }, { member: PermissionDefinition.__teaqlFields.CREATE_TIME_PROPERTY.member, canonical: PermissionDefinition.__teaqlFields.CREATE_TIME_PROPERTY.model }, { member: PermissionDefinition.__teaqlFields.UPDATE_TIME_PROPERTY.member, canonical: PermissionDefinition.__teaqlFields.UPDATE_TIME_PROPERTY.model }, { member: PermissionDefinition.__teaqlFields.VERSION_PROPERTY.member, canonical: PermissionDefinition.__teaqlFields.VERSION_PROPERTY.model }]) {
            if (Object.prototype.hasOwnProperty.call(values, field.canonical)) (this as any)[field.member] = values[field.canonical];
        }
    }
    private teaqlAttachRoot(root: EntityRoot, hydration = false): this {
        if ((this as any)._root !== root) {
            root.mergeEntityFrom((this as any)._root, this.teaqlEntityKey());
            (this as any)._root = root;
        }
        for (const child of (this as any)._rolePermissionList) child.teaqlAttachRoot(root, hydration);
        return this;
    }

    static fromRecord(record: Record<string, unknown>, root?: EntityRoot): PermissionDefinition {
        const entity = EntityCreation.hydrated(new PermissionDefinition(record as Partial<PermissionDefinition>, teaqlConstruction));
        return root ? entity.teaqlAttachRoot(root, true) : entity;
    }

    toJSON(): Record<string, unknown> {
        return this.teaqlJson(new Set());
    }

    private static teaqlJsonValue(value: any, active: Set<object>): any {
        if (value === null || value === undefined) return value;
        if (typeof value.teaqlJson === "function") return value.teaqlJson(active);
        if (Array.isArray(value)) return Array.from(value, item => this.teaqlJsonValue(item, active));
        if (typeof value.toJSON === "function") return value.toJSON();
        if (typeof value === "object") return Object.fromEntries(Object.entries(value).map(
            ([key, item]) => [key, this.teaqlJsonValue(item, active)]));
        return typeof value === "bigint" ? value.toString() : value;
    }

    private teaqlJson(active: Set<object>): Record<string, unknown> {
        if (active.has(this)) return { id: this.id, version: this.version };
        active.add(this);
        try {
            // Only enumerable business/query data participates; runtime state is private.
            const payload = Object.fromEntries(Object.entries(this).filter(([key]) => this.isLoaded(key))
                .map(([key, value]) => [key, PermissionDefinition.teaqlJsonValue(value, active)]));
            const childrenRolePermissionList = this.rolePermissionList();
            if (childrenRolePermissionList.isLoaded || childrenRolePermissionList.some(child =>
                (child as any)._root.hasPending((child as any).teaqlEntityKey()))) {
                payload["rolePermissionList"] = PermissionDefinition.teaqlJsonValue(childrenRolePermissionList, active);
            }
            return payload;
        } finally { active.delete(this); }
    }

    isLoaded(field: string): boolean {
        return (this as any)._fullyLoaded || (this as any)._loadedFields.has(field);
    }

    markLoaded(...fields: string[]): this {
        for (const field of fields) (this as any)._loadedFields.add(field);
        return this;
    }

    markLoadedOnly(...fields: string[]): this {
        (this as any)._fullyLoaded = false;
        (this as any)._loadedFields = new Set(fields);
        return this;
    }

    static refer(id: string | number): PermissionDefinition {
        return PermissionDefinition.fromRecord({ id: String(id) });
    }

    /** @internal Generated Runtime Module fixed-ID construction capability. */
    static teaqlBootstrapNew(context: UserContext, id: string | number): PermissionDefinition {
        return EntityCreation.bootstrap(context, "PermissionDefinition", id,
            reserved => new PermissionDefinition({id: reserved} as Partial<PermissionDefinition>, teaqlConstruction, true));
    }

    /** @internal Q owns the awaited public creation entry point. */
    static teaqlCreate(context: UserContext): Promise<PermissionDefinition> {
        return EntityCreation.create(context, "PermissionDefinition",
            reserved => new PermissionDefinition({id: reserved} as Partial<PermissionDefinition>, teaqlConstruction, true));
    }

    markForDeletion(): this {
        (this as any)._action = "Delete";
        (this as any)._root.markAsDeleted(this.teaqlEntityKey());
        return this;
    }

    auditAs(comment: string): this {
        (this as any)._comment = new MutationIntent(comment).comment;
        return this;
    }

    async save(context: UserContext): Promise<PermissionDefinition> {
        try {
            const intent = new MutationIntent((this as any)._comment);
            this.teaqlValidateLoadedIdentities();
            if (this.teaqlIsCancelledNew()) throw new CheckException([{ruleId: "invalid_deletion_state",
                entityType: "PermissionDefinition", location: ObjectLocation.property("id"),
                message: "Cannot save a cancelled new root"}]);
            if (!this.teaqlValidateMutationOrigins()) return this;
            const service = context.requireResource<TeaQLDataService>("dataService");
            return await service.executeGraphSave(intent, async (graph) => {
                return this.teaqlSaveWithinGraph(context, service, graph);
            }, (graph) => {
                this.teaqlPreflightGraph(context, service, graph);
                this.teaqlValidateLoadedIdentities();
                this.teaqlAdmitGraph();
                graph.sealPreparedGraph();
            }, (graph) => {
                this.teaqlValidateLoadedIdentities();
                this.teaqlDiscardRestoredGraph(graph);
                this.teaqlAdmitGraph();
                this.teaqlNormalizeGraph(graph);
                return this.teaqlAdmitGraph();
            });
        } catch (error) {
            (context as UserContext & { recordTransactionSaveFailure?(error: unknown): void })
                .recordTransactionSaveFailure?.(error);
            throw error;
        }
    }

    /** @internal Cancellation is admitted only for a real Context-reserved creation. */
    private teaqlIsCancelledNew(): boolean {
        const key = this.teaqlEntityKey(), root = (this as any)._root;
        if ((this as any)._action !== "Delete" || !root.isNew(key) || !root.isDeleted(key)) return false;
        EntityCreation.requireMutation(this, key, this.id, "Create", root, true);
        for (const child of (this as any)._rolePermissionList) {
            if (child.teaqlHasPendingGraph(new Set<object>([this]))) throw new CheckException([{ruleId: "invalid_deletion_state",
                entityType: "PermissionDefinition", location: ObjectLocation.property("role_permission_list"),
                message: "Cancelled new entity has pending descendants; explicit resolution is required"}]);
        }
        return true;
    }

    /** @internal Pure pending-state check; nested cancellation is not an implicit cascade. */
    private teaqlHasPendingGraph(seen = new Set<object>()): boolean {
        if (seen.has(this)) return false;
        seen.add(this);
        let pending = (this as any)._action !== "Update" || (this as any)._root.hasPending(this.teaqlEntityKey());
        for (const child of (this as any)._rolePermissionList) pending = child.teaqlHasPendingGraph(seen) || pending;
        return pending;
    }

    /** @internal Pure provenance pass before resolving any Context resources. */
    private teaqlValidateMutationOrigins(seen = new Set<object>()): boolean {
        if (seen.has(this)) return false;
        seen.add(this);
        const ledger = (this as any)._root as EntityRoot & {
            requireKnownTransactionOutcome?(entity: object): void;
        };
        ledger.requireKnownTransactionOutcome?.(this);
        if (this.teaqlIsCancelledNew()) return false;
        const action = (this as any)._action;
        let pending = action !== "Update" || ledger.hasPending(this.teaqlEntityKey());
        EntityCreation.requireMutation(this, this.teaqlEntityKey(), this.id, action, ledger, pending);
        for (const child of (this as any)._rolePermissionList) pending = child.teaqlValidateMutationOrigins(seen) || pending;
        return pending;
    }

    /** @internal Read-only first pass: no ledger attachment, FK edits or no-op shortcut. */
    private teaqlValidateLoadedIdentities(seen = new Set<object>()): void {
        if (seen.has(this)) return;
        seen.add(this);
        LoadedScalarSnapshot.forEntity(this)?.validateNativeIdentity(this.teaqlEntityKey(), this.id, this.version);
        for (const [index, child] of (this as any)._rolePermissionList.entries()) {
            try { child.teaqlValidateLoadedIdentities(seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("role_permission_list").index(index);
                throw new CheckException(error.violations.map(violation => ({ ...violation, location: violation.location.prefixedBy(prefix) })));
            }
        }
    }

    /** @internal Cancel known no-ops across the graph before any derived FK edits. */
    private teaqlDiscardRestoredGraph(graph: GraphMutationSession, seen = new Set<object>()): void {
        if (this.teaqlIsCancelledNew()) return;
        if (seen.has(this)) return;
        seen.add(this);
        graph.discardRestoredFields(PermissionDefinition.teaqlMutationFields,
            (this as any)._root, this.teaqlEntityKey(), LoadedScalarSnapshot.forEntity(this));
        for (const child of (this as any)._rolePermissionList) child.teaqlDiscardRestoredGraph(graph, seen);
    }

    /** @internal Model-key admission precedes restoration; only intended edits may normalize FKs. */
    private teaqlNormalizeGraph(graph: GraphMutationSession, seen = new Set<object>()): void {
        if (seen.has(this)) return;
        seen.add(this);
        graph.discardRestoredFields(PermissionDefinition.teaqlMutationFields,
            (this as any)._root, this.teaqlEntityKey(), LoadedScalarSnapshot.forEntity(this));
        graph.registerSource(this, (this as any)._root, this.teaqlEntityKey(), {
            [PermissionDefinition.__teaqlFields.IAM_PLATFORM_PROPERTY.model]: "IamPlatform"
        }, () => ({ ...this.teaqlMutationPayload(),
            __teaql_key: this.teaqlEntityKey(), __teaql_action: (this as any)._action,
            __teaql_comment: (this as any)._comment,
            __teaql_load: {fullyLoaded: (this as any)._fullyLoaded, fields: [...(this as any)._loadedFields].sort()},
            "role_permission_list": graph.sourceMembers((this as any)._rolePermissionList)
        }));
        // Keep omitted nodes in the immutable input review, not in the write plan.
        if (this.teaqlIsCancelledNew()) return;
        for (const child of (this as any)._rolePermissionList) {
            if (child.teaqlIsCancelledNew()) { child.teaqlNormalizeGraph(graph, seen); continue; }
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.permissionDefinition;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("permissionDefinition") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updatePermissionDefinition(this);
            child.teaqlNormalizeGraph(graph, seen);
        }
    }

    /** @internal Whole-input version/completeness pass; does not use Context or Fix. */
    private teaqlAdmitGraph(seen = new Set<object>()): boolean {
        if (this.teaqlIsCancelledNew()) return false;
        if (seen.has(this)) return false;
        seen.add(this);
        const action = (this as any)._action;
        const pending = action !== "Update" || (this as any)._root.hasPending(this.teaqlEntityKey());
        EntityCreation.requireMutation(this, this.teaqlEntityKey(), this.id, action, (this as any)._root, pending);
        LoadedScalarSnapshot.forEntity(this)?.validateMutationVersion((this as any)._root, this.teaqlEntityKey());
        PermissionDefinition.teaqlMutationFields.validate((this as any)._root.change(this.teaqlEntityKey()), action === "Update");
        if (pending) {
            nextEntityVersion(action, LoadedScalarSnapshot.forEntity(this)?.persistedVersion);
            if (action === "Update") {
                const notLoaded = [{ member: PermissionDefinition.__teaqlFields.ID_PROPERTY.member, canonical: PermissionDefinition.__teaqlFields.ID_PROPERTY.model }, { member: PermissionDefinition.__teaqlFields.IAM_PLATFORM_PROPERTY.member, canonical: PermissionDefinition.__teaqlFields.IAM_PLATFORM_PROPERTY.model }, { member: PermissionDefinition.__teaqlFields.PERMISSION_CODE_PROPERTY.member, canonical: PermissionDefinition.__teaqlFields.PERMISSION_CODE_PROPERTY.model }, { member: PermissionDefinition.__teaqlFields.MODULE_CODE_PROPERTY.member, canonical: PermissionDefinition.__teaqlFields.MODULE_CODE_PROPERTY.model }, { member: PermissionDefinition.__teaqlFields.DISPLAY_NAME_PROPERTY.member, canonical: PermissionDefinition.__teaqlFields.DISPLAY_NAME_PROPERTY.model }, { member: PermissionDefinition.__teaqlFields.CREATE_TIME_PROPERTY.member, canonical: PermissionDefinition.__teaqlFields.CREATE_TIME_PROPERTY.model }, { member: PermissionDefinition.__teaqlFields.UPDATE_TIME_PROPERTY.member, canonical: PermissionDefinition.__teaqlFields.UPDATE_TIME_PROPERTY.model }, { member: PermissionDefinition.__teaqlFields.VERSION_PROPERTY.member, canonical: PermissionDefinition.__teaqlFields.VERSION_PROPERTY.model }].find(field => !this.isLoaded(field.member));
                if (notLoaded) throw new CheckException([{ruleId: "invalid_type", entityType: "PermissionDefinition", location: ObjectLocation.property(notLoaded.canonical),
                    message: "Mutation requires a fully loaded entity"}]);
            }
        }
        let graphPending = pending;
        for (const [index, child] of (this as any)._rolePermissionList.entries()) {
            try { graphPending = child.teaqlAdmitGraph(seen) || graphPending; }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("role_permission_list").index(index);
                throw new CheckException(error.violations.map(violation => ({ ...violation, location: violation.location.prefixedBy(prefix) })));
            }
        }
        return graphPending;
    }

    /** @internal Validates and fixes the complete graph before its first mutation. */
    teaqlPreflightGraph(context: UserContext, service: TeaQLDataService, graph: GraphMutationSession, parent?: MutationTraceScope, seen = new Set<object>()): void {
        if (this.teaqlIsCancelledNew()) return;
        if (!parent) new MutationIntent((this as any)._comment);
        if (seen.has(this)) return;
        seen.add(this);
        const action = (this as any)._action;
        graph.discardRestoredFields(PermissionDefinition.teaqlMutationFields,
            (this as any)._root, this.teaqlEntityKey(), LoadedScalarSnapshot.forEntity(this));
        const pending = action !== "Update" || (this as any)._root.hasPending(this.teaqlEntityKey());
        if (action === "Update" && pending) {
            const notLoaded = [{ member: PermissionDefinition.__teaqlFields.ID_PROPERTY.member, canonical: PermissionDefinition.__teaqlFields.ID_PROPERTY.model }, { member: PermissionDefinition.__teaqlFields.IAM_PLATFORM_PROPERTY.member, canonical: PermissionDefinition.__teaqlFields.IAM_PLATFORM_PROPERTY.model }, { member: PermissionDefinition.__teaqlFields.PERMISSION_CODE_PROPERTY.member, canonical: PermissionDefinition.__teaqlFields.PERMISSION_CODE_PROPERTY.model }, { member: PermissionDefinition.__teaqlFields.MODULE_CODE_PROPERTY.member, canonical: PermissionDefinition.__teaqlFields.MODULE_CODE_PROPERTY.model }, { member: PermissionDefinition.__teaqlFields.DISPLAY_NAME_PROPERTY.member, canonical: PermissionDefinition.__teaqlFields.DISPLAY_NAME_PROPERTY.model }, { member: PermissionDefinition.__teaqlFields.CREATE_TIME_PROPERTY.member, canonical: PermissionDefinition.__teaqlFields.CREATE_TIME_PROPERTY.model }, { member: PermissionDefinition.__teaqlFields.UPDATE_TIME_PROPERTY.member, canonical: PermissionDefinition.__teaqlFields.UPDATE_TIME_PROPERTY.model }, { member: PermissionDefinition.__teaqlFields.VERSION_PROPERTY.member, canonical: PermissionDefinition.__teaqlFields.VERSION_PROPERTY.model }]
                .find(field => !this.isLoaded(field.member));
            if (notLoaded) {
                throw new CheckException([{
                    ruleId: "invalid_type",
                    entityType: "PermissionDefinition",
                    location: ObjectLocation.property(notLoaded.canonical),
                    message: "Mutation requires a fully loaded entity",
                }]);
            }
        }
        const request = graph.request({
            entity: "PermissionDefinition", action,
            payload: action === "Update"
                ? (this as any)._root.change(this.teaqlEntityKey())
                : this.teaqlMutationPayload(),
            id: (this as any).id,
            version: LoadedScalarSnapshot.forEntity(this)?.persistedVersion,
            comment: (this as any)._comment,
            ledgerKey: this.teaqlEntityKey(), ledgerRoot: (this as any)._root,
        }, parent, (this as any)._comment).withLoadedSnapshot(LoadedScalarSnapshot.forEntity(this) ?? new LoadedScalarSnapshot());
        if (pending) service.preflightMutation(request);
        const scope = request.scopeFor(this.teaqlEntityKey());
        for (const [index, child] of (this as any)._rolePermissionList.entries()) {
            if (child.teaqlIsCancelledNew()) continue;
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.permissionDefinition;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("permissionDefinition") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updatePermissionDefinition(this);
            try { child.teaqlPreflightGraph(context, service, graph, scope, seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("role_permission_list").index(index);
                throw new CheckException(context.translateCheckResults(error.violations.map(violation => ({
                    ...violation, location: violation.location.prefixedBy(prefix),
                }))));
            }
        }
    }

    /** @internal Used by generated relation cascades inside the root graph transaction. */
    async teaqlSaveWithinGraph(context: UserContext, service: TeaQLDataService, graph: GraphMutationSession, parent?: MutationTraceScope, seen = new Set<object>()): Promise<PermissionDefinition> {
        if (this.teaqlIsCancelledNew()) { graph.validatePreparedSources(); return this; }
        if (!parent) new MutationIntent((this as any)._comment);
        if (seen.has(this)) return this;
        seen.add(this);
        const action = (this as any)._action;
        const ledgerPayload = (this as any)._root.change(this.teaqlEntityKey());
        const mutation = {
            entity: "PermissionDefinition",
            action: (this as any)._action,
            payload: action === "Update" ? ledgerPayload : this.teaqlMutationPayload(),
            id: (this as any).id,
            version: LoadedScalarSnapshot.forEntity(this)?.persistedVersion,
            comment: (this as any)._comment
            ,ledgerKey: this.teaqlEntityKey()
            ,ledgerRoot: (this as any)._root
        };
        const request = graph.request(mutation, parent, (this as any)._comment)
            .withLoadedSnapshot(LoadedScalarSnapshot.forEntity(this) ?? new LoadedScalarSnapshot());
        if (action === "Update" && !(this as any)._root.hasPending(this.teaqlEntityKey())) {
            const scope = request.scopeFor(this.teaqlEntityKey());
            for (const [index, child] of (this as any)._rolePermissionList.entries()) {
                if (child.teaqlIsCancelledNew()) continue;
                child.teaqlAttachRoot((this as any)._root);
                const currentParent = child.permissionDefinition;
                if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                    && (this.id === undefined || !child.isLoaded("permissionDefinition") || (typeof currentParent === "object" && currentParent !== null
                    ? currentParent.id : currentParent) !== this.id)) child.updatePermissionDefinition(this);
                try { await child.teaqlSaveWithinGraph(context, service, graph, scope, seen); }
                catch (error) {
                    if (!(error instanceof CheckException)) throw error;
                    const prefix = ObjectLocation.property("role_permission_list").index(index);
                    throw new CheckException(context.translateCheckResults(error.violations.map(violation => ({
                        ...violation, location: violation.location.prefixedBy(prefix),
                    }))));
                }
            }
            return this;
        }
        const result = await service.executeMutation(request);
        graph.validatePreparedSources();
        if (!result.persistedRecord) {
            throw new Error("Mutation did not return the authoritative persisted record");
        }
        const rollbackState = {
            ownProperties: Object.getOwnPropertyDescriptors(this),
            ledgerId: (this as any)._ledgerId,
            action: (this as any)._action,
            loadedFields: new Set((this as any)._loadedFields),
            fullyLoaded: (this as any)._fullyLoaded,
            loadedSnapshot: LoadedScalarSnapshot.forEntity(this),
        };
        const oldKey = this.teaqlEntityKey();
        Object.assign(this, result.persistedRecord);
        (this as any)._ledgerId = (this as any).id ?? (this as any)._ledgerId;
        const newKey = this.teaqlEntityKey();
        (this as any)._root.rekey(oldKey, newKey);
        const committedSnapshot = this.teaqlScalarSnapshot();
        const ledger: EntityRoot = (this as any)._root;
        let restoreVersion: (() => void) | undefined;
        service.afterGraphRollback(() => {
            restoreVersion?.();
            for (const name of Object.getOwnPropertyNames(this)) {
                if (!Object.prototype.hasOwnProperty.call(rollbackState.ownProperties, name)) delete (this as any)[name];
            }
            Object.defineProperties(this, rollbackState.ownProperties);
            (this as any)._ledgerId = rollbackState.ledgerId;
            (this as any)._action = rollbackState.action;
            (this as any)._loadedFields = rollbackState.loadedFields;
            (this as any)._fullyLoaded = rollbackState.fullyLoaded;
            LoadedScalarSnapshot.restoreFor(this, rollbackState.loadedSnapshot);
            ledger.rekey(newKey, oldKey);
            if (restoreVersion) {
                const pending = ledger.change(oldKey);
                for (const field of [{ member: PermissionDefinition.__teaqlFields.ID_PROPERTY.member, canonical: PermissionDefinition.__teaqlFields.ID_PROPERTY.model }, { member: PermissionDefinition.__teaqlFields.IAM_PLATFORM_PROPERTY.member, canonical: PermissionDefinition.__teaqlFields.IAM_PLATFORM_PROPERTY.model }, { member: PermissionDefinition.__teaqlFields.PERMISSION_CODE_PROPERTY.member, canonical: PermissionDefinition.__teaqlFields.PERMISSION_CODE_PROPERTY.model }, { member: PermissionDefinition.__teaqlFields.MODULE_CODE_PROPERTY.member, canonical: PermissionDefinition.__teaqlFields.MODULE_CODE_PROPERTY.model }, { member: PermissionDefinition.__teaqlFields.DISPLAY_NAME_PROPERTY.member, canonical: PermissionDefinition.__teaqlFields.DISPLAY_NAME_PROPERTY.model }, { member: PermissionDefinition.__teaqlFields.CREATE_TIME_PROPERTY.member, canonical: PermissionDefinition.__teaqlFields.CREATE_TIME_PROPERTY.model }, { member: PermissionDefinition.__teaqlFields.UPDATE_TIME_PROPERTY.member, canonical: PermissionDefinition.__teaqlFields.UPDATE_TIME_PROPERTY.model }, { member: PermissionDefinition.__teaqlFields.VERSION_PROPERTY.member, canonical: PermissionDefinition.__teaqlFields.VERSION_PROPERTY.model }]) {
                    if (field.canonical !== "id" && field.canonical !== "version"
                        && Object.prototype.hasOwnProperty.call(pending, field.canonical)) {
                        (this as any)[field.member] = pending[field.canonical];
                    }
                }
                if (ledger.isDeleted(oldKey)) (this as any)._action = "Delete";
            }
        });
        (this as any)._loadedFields = new Set(Object.keys(result.persistedRecord));
        (this as any)._fullyLoaded = false;
        // Normalize the native action before the prepared result captures it.
        // The ledger keeps pending deletion until commit; rollback restores
        // rollbackState.action so the same graph can retry every mutation kind.
        (this as any)._action = "Update";
        graph.acceptPreparedResult((this as any)._root, oldKey, newKey);
        const scope = request.scopeFor(newKey);
        for (const [index, child] of (this as any)._rolePermissionList.entries()) {
            if (child.teaqlIsCancelledNew()) continue;
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.permissionDefinition;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("permissionDefinition") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updatePermissionDefinition(this);
            try { await child.teaqlSaveWithinGraph(context, service, graph, scope, seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("role_permission_list").index(index);
                throw new CheckException(context.translateCheckResults(error.violations.map(violation => ({
                    ...violation, location: violation.location.prefixedBy(prefix),
                }))));
            }
        }
        const committed = () => {
            graph.validatePreparedSources();
            LoadedScalarSnapshot.restoreFor(this, committedSnapshot);
            ledger.clearEntity(newKey);
            if ((this as any).version !== undefined) ledger.acceptCommittedVersion(newKey, (this as any).version);
            graph.finishPreparedCommit(ledger, newKey);
        };
        if (service.afterGraphPersistence) {
            service.afterGraphPersistence(committed, () => {
                graph.validatePreparedSources();
                restoreVersion = (ledger as EntityRoot & {
                    stagePersistedVersion(key: EntityKey, version: EntityVersion): () => void;
                }).stagePersistedVersion(newKey, result.version ?? (this as any).version);
                LoadedScalarSnapshot.restoreFor(this, committedSnapshot);
                graph.finishPreparedCommit(ledger, newKey);
            });
        } else service.afterGraphCommit(committed);
        return this;
    }

    private teaqlMutationPayload(): Record<string, unknown> {
        return {
            [PermissionDefinition.__teaqlFields.ID_PROPERTY.model]: this.id,
            [PermissionDefinition.__teaqlFields.IAM_PLATFORM_PROPERTY.model]: this.iamPlatform,
            [PermissionDefinition.__teaqlFields.PERMISSION_CODE_PROPERTY.model]: this.permissionCode,
            [PermissionDefinition.__teaqlFields.MODULE_CODE_PROPERTY.model]: this.moduleCode,
            [PermissionDefinition.__teaqlFields.DISPLAY_NAME_PROPERTY.model]: this.displayName,
            [PermissionDefinition.__teaqlFields.CREATE_TIME_PROPERTY.model]: this.createTime,
            [PermissionDefinition.__teaqlFields.UPDATE_TIME_PROPERTY.model]: this.updateTime,
            [PermissionDefinition.__teaqlFields.VERSION_PROPERTY.model]: this.version
        };
    }

    private teaqlScalarSnapshot(): LoadedScalarSnapshot {
        return new LoadedScalarSnapshot(this.teaqlMutationPayload(), this.teaqlEntityKey(), (this as any).version);
    }

    updateId(value: string): this {
        this.id = value;
        this.markLoaded(PermissionDefinition.__teaqlFields.ID_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), PermissionDefinition.__teaqlFields.ID_PROPERTY.model, value);
        return this;
    }

    updatePermissionCode(value: string): this {
        this.permissionCode = value;
        this.markLoaded(PermissionDefinition.__teaqlFields.PERMISSION_CODE_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), PermissionDefinition.__teaqlFields.PERMISSION_CODE_PROPERTY.model, value);
        return this;
    }

    updateModuleCode(value: string): this {
        this.moduleCode = value;
        this.markLoaded(PermissionDefinition.__teaqlFields.MODULE_CODE_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), PermissionDefinition.__teaqlFields.MODULE_CODE_PROPERTY.model, value);
        return this;
    }

    updateDisplayName(value: string): this {
        this.displayName = value;
        this.markLoaded(PermissionDefinition.__teaqlFields.DISPLAY_NAME_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), PermissionDefinition.__teaqlFields.DISPLAY_NAME_PROPERTY.model, value);
        return this;
    }

    updateCreateTime(value: string): this {
        this.createTime = value;
        this.markLoaded(PermissionDefinition.__teaqlFields.CREATE_TIME_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), PermissionDefinition.__teaqlFields.CREATE_TIME_PROPERTY.model, value);
        return this;
    }

    updateUpdateTime(value: string): this {
        this.updateTime = value;
        this.markLoaded(PermissionDefinition.__teaqlFields.UPDATE_TIME_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), PermissionDefinition.__teaqlFields.UPDATE_TIME_PROPERTY.model, value);
        return this;
    }

    updateVersion(value: EntityVersion): this {
        this.version = value;
        this.markLoaded(PermissionDefinition.__teaqlFields.VERSION_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), PermissionDefinition.__teaqlFields.VERSION_PROPERTY.model, value);
        return this;
    }
    updateIamPlatform(value: any): this {
        this.iamPlatform = value?.id ?? value;
        this.markLoaded(PermissionDefinition.__teaqlFields.IAM_PLATFORM_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), PermissionDefinition.__teaqlFields.IAM_PLATFORM_PROPERTY.model, this.iamPlatform);
        return this;
    }

    rolePermissionList(): SmartList<RolePermission> {
        return (this as any)._rolePermissionList;
    }
}