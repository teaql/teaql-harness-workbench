import { CheckException, integer32Error, EntityCreation, EntityCreationError, Decimal, decimal, Long, long, LocalTime, localTime, EntityVersion, entityVersion, nextEntityVersion, EntityKey, EntityRoot, GraphMutationSession, LoadedScalarSnapshot, MutationFieldLayout, MutationIntent, MutationTraceScope, ObjectLocation, SmartList, TeaQLDataService, UserContext } from '../../teaql-ts';
import { TenantTeam } from './TenantTeam';
import { UserAccount } from './UserAccount';

const teaqlConstruction = Symbol("managed entity construction");

export class AccessChangeRecord {
    /** @internal Generated names shared by requests and entity state. */
    static readonly __teaqlFields = {
        ID_PROPERTY: { member: "id", model: "id" },
        TENANT_TEAM_PROPERTY: { member: "tenantTeam", model: "tenant_team" },
        SUBJECT_USER_PROPERTY: { member: "subjectUser", model: "subject_user" },
        ACTION_CODE_PROPERTY: { member: "actionCode", model: "action_code" },
        RESOURCE_KIND_PROPERTY: { member: "resourceKind", model: "resource_kind" },
        RESOURCE_REFERENCE_PROPERTY: { member: "resourceReference", model: "resource_reference" },
        PREVIOUS_SUMMARY_PROPERTY: { member: "previousSummary", model: "previous_summary" },
        NEXT_SUMMARY_PROPERTY: { member: "nextSummary", model: "next_summary" },
        REASON_TEXT_PROPERTY: { member: "reasonText", model: "reason_text" },
        REQUEST_REFERENCE_PROPERTY: { member: "requestReference", model: "request_reference" },
        CREATE_TIME_PROPERTY: { member: "createTime", model: "create_time" },
        UPDATE_TIME_PROPERTY: { member: "updateTime", model: "update_time" },
        ACTION_OPERATOR_PROPERTY: { member: "actionOperator", model: "action_operator" },
        VERSION_PROPERTY: { member: "version", model: "version" }
    } as const;

    private static teaqlTemporaryId = 0;
    private static readonly teaqlMutationFields = new MutationFieldLayout("AccessChangeRecord",
        [AccessChangeRecord.__teaqlFields.ID_PROPERTY.model, AccessChangeRecord.__teaqlFields.TENANT_TEAM_PROPERTY.model, AccessChangeRecord.__teaqlFields.SUBJECT_USER_PROPERTY.model, AccessChangeRecord.__teaqlFields.ACTION_CODE_PROPERTY.model, AccessChangeRecord.__teaqlFields.RESOURCE_KIND_PROPERTY.model, AccessChangeRecord.__teaqlFields.RESOURCE_REFERENCE_PROPERTY.model, AccessChangeRecord.__teaqlFields.PREVIOUS_SUMMARY_PROPERTY.model, AccessChangeRecord.__teaqlFields.NEXT_SUMMARY_PROPERTY.model, AccessChangeRecord.__teaqlFields.REASON_TEXT_PROPERTY.model, AccessChangeRecord.__teaqlFields.REQUEST_REFERENCE_PROPERTY.model, AccessChangeRecord.__teaqlFields.CREATE_TIME_PROPERTY.model, AccessChangeRecord.__teaqlFields.UPDATE_TIME_PROPERTY.model, AccessChangeRecord.__teaqlFields.ACTION_OPERATOR_PROPERTY.model, AccessChangeRecord.__teaqlFields.VERSION_PROPERTY.model], { id: "immutable_field", version: "immutable_field" });
        id?: string;
        tenantTeam?: TenantTeam | string;
        subjectUser?: UserAccount | string | null;
        actionCode?: string;
        resourceKind?: string;
        resourceReference?: string;
        previousSummary?: string;
        nextSummary?: string;
        reasonText?: string;
        requestReference?: string;
        createTime?: string;
        updateTime?: string;
        actionOperator?: UserAccount | string;
        version?: EntityVersion;

    private constructor(init?: Partial<AccessChangeRecord>, token?: symbol, creation = false) {
        if (token !== teaqlConstruction) throw new EntityCreationError();
        Object.defineProperty(this, "_action", { value: creation ? "Create" : "Update", writable: true, enumerable: false });
        Object.defineProperty(this, "_comment", { value: undefined, writable: true, enumerable: false });
        Object.defineProperty(this, "_fullyLoaded", { value: creation, writable: true, enumerable: false });
        Object.defineProperty(this, "_loadedFields", { value: new Set(Object.keys(init || {})), writable: true, enumerable: false });
        Object.defineProperty(this, "_root", { value: new EntityRoot(), writable: true, enumerable: false });
        Object.defineProperty(this, "_ledgerId", { value: init?.id ?? --AccessChangeRecord.teaqlTemporaryId, writable: true, enumerable: false });
        if (init) {
            const fields: Record<string, unknown> = { ...(init as Record<string, unknown>) };
            for (const key of ["_action", "_comment", "_fullyLoaded", "_loadedFields", "_root", "_ledgerId"]) delete fields[key];
            Object.assign(this, fields);
            if ((init as any).tenantTeam && typeof (init as any).tenantTeam === "object") {
                this.tenantTeam = (init as any).tenantTeam instanceof TenantTeam
                    ? (init as any).tenantTeam
                    : TenantTeam.fromRecord((init as any).tenantTeam);
                this.markLoaded(AccessChangeRecord.__teaqlFields.TENANT_TEAM_PROPERTY.member);
            }
            if ((init as any).subjectUser && typeof (init as any).subjectUser === "object") {
                this.subjectUser = (init as any).subjectUser instanceof UserAccount
                    ? (init as any).subjectUser
                    : UserAccount.fromRecord((init as any).subjectUser);
                this.markLoaded(AccessChangeRecord.__teaqlFields.SUBJECT_USER_PROPERTY.member);
            }
            if ((init as any).actionOperator && typeof (init as any).actionOperator === "object") {
                this.actionOperator = (init as any).actionOperator instanceof UserAccount
                    ? (init as any).actionOperator
                    : UserAccount.fromRecord((init as any).actionOperator);
                this.markLoaded(AccessChangeRecord.__teaqlFields.ACTION_OPERATOR_PROPERTY.member);
            }
        }
        const key = this.teaqlEntityKey();
        if ((this as any).version !== undefined) (this as any).version = entityVersion((this as any).version);
        if ((this as any)._action === "Create") (this as any)._root.markAsNew(key);
        else if ((this as any).version !== undefined) (this as any)._root.setOriginalVersion(key, (this as any).version);
        LoadedScalarSnapshot.captureFor(this, this.teaqlMutationPayload(), key, (this as any).version,
            creation ? "creationBaseline" : "hydrated");
    }

    private teaqlEntityKey(): EntityKey { return { entity: "AccessChangeRecord", id: (this as any)._ledgerId }; }
    /** @internal Restore known equal scalars after the prepared graph completes. */
    private teaqlRestoreFixedValues(values: Readonly<Record<string, unknown>>): void {
        for (const field of [{ member: AccessChangeRecord.__teaqlFields.ID_PROPERTY.member, canonical: AccessChangeRecord.__teaqlFields.ID_PROPERTY.model }, { member: AccessChangeRecord.__teaqlFields.ACTION_CODE_PROPERTY.member, canonical: AccessChangeRecord.__teaqlFields.ACTION_CODE_PROPERTY.model }, { member: AccessChangeRecord.__teaqlFields.RESOURCE_KIND_PROPERTY.member, canonical: AccessChangeRecord.__teaqlFields.RESOURCE_KIND_PROPERTY.model }, { member: AccessChangeRecord.__teaqlFields.RESOURCE_REFERENCE_PROPERTY.member, canonical: AccessChangeRecord.__teaqlFields.RESOURCE_REFERENCE_PROPERTY.model }, { member: AccessChangeRecord.__teaqlFields.PREVIOUS_SUMMARY_PROPERTY.member, canonical: AccessChangeRecord.__teaqlFields.PREVIOUS_SUMMARY_PROPERTY.model }, { member: AccessChangeRecord.__teaqlFields.NEXT_SUMMARY_PROPERTY.member, canonical: AccessChangeRecord.__teaqlFields.NEXT_SUMMARY_PROPERTY.model }, { member: AccessChangeRecord.__teaqlFields.REASON_TEXT_PROPERTY.member, canonical: AccessChangeRecord.__teaqlFields.REASON_TEXT_PROPERTY.model }, { member: AccessChangeRecord.__teaqlFields.REQUEST_REFERENCE_PROPERTY.member, canonical: AccessChangeRecord.__teaqlFields.REQUEST_REFERENCE_PROPERTY.model }, { member: AccessChangeRecord.__teaqlFields.CREATE_TIME_PROPERTY.member, canonical: AccessChangeRecord.__teaqlFields.CREATE_TIME_PROPERTY.model }, { member: AccessChangeRecord.__teaqlFields.UPDATE_TIME_PROPERTY.member, canonical: AccessChangeRecord.__teaqlFields.UPDATE_TIME_PROPERTY.model }, { member: AccessChangeRecord.__teaqlFields.VERSION_PROPERTY.member, canonical: AccessChangeRecord.__teaqlFields.VERSION_PROPERTY.model }]) {
            if (Object.prototype.hasOwnProperty.call(values, field.canonical)) (this as any)[field.member] = values[field.canonical];
        }
    }
    private teaqlAttachRoot(root: EntityRoot, hydration = false): this {
        if ((this as any)._root !== root) {
            root.mergeEntityFrom((this as any)._root, this.teaqlEntityKey());
            (this as any)._root = root;
        }
        return this;
    }

    static fromRecord(record: Record<string, unknown>, root?: EntityRoot): AccessChangeRecord {
        const entity = EntityCreation.hydrated(new AccessChangeRecord(record as Partial<AccessChangeRecord>, teaqlConstruction));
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
                .map(([key, value]) => [key, AccessChangeRecord.teaqlJsonValue(value, active)]));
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

    static refer(id: string | number): AccessChangeRecord {
        return AccessChangeRecord.fromRecord({ id: String(id) });
    }

    /** @internal Generated Runtime Module fixed-ID construction capability. */
    static teaqlBootstrapNew(context: UserContext, id: string | number): AccessChangeRecord {
        return EntityCreation.bootstrap(context, "AccessChangeRecord", id,
            reserved => new AccessChangeRecord({id: reserved} as Partial<AccessChangeRecord>, teaqlConstruction, true));
    }

    /** @internal Q owns the awaited public creation entry point. */
    static teaqlCreate(context: UserContext): Promise<AccessChangeRecord> {
        return EntityCreation.create(context, "AccessChangeRecord",
            reserved => new AccessChangeRecord({id: reserved} as Partial<AccessChangeRecord>, teaqlConstruction, true));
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

    async save(context: UserContext): Promise<AccessChangeRecord> {
        try {
            const intent = new MutationIntent((this as any)._comment);
            this.teaqlValidateLoadedIdentities();
            if (this.teaqlIsCancelledNew()) throw new CheckException([{ruleId: "invalid_deletion_state",
                entityType: "AccessChangeRecord", location: ObjectLocation.property("id"),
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
        return true;
    }

    /** @internal Pure pending-state check; nested cancellation is not an implicit cascade. */
    private teaqlHasPendingGraph(seen = new Set<object>()): boolean {
        if (seen.has(this)) return false;
        seen.add(this);
        let pending = (this as any)._action !== "Update" || (this as any)._root.hasPending(this.teaqlEntityKey());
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
        return pending;
    }

    /** @internal Read-only first pass: no ledger attachment, FK edits or no-op shortcut. */
    private teaqlValidateLoadedIdentities(seen = new Set<object>()): void {
        if (seen.has(this)) return;
        seen.add(this);
        LoadedScalarSnapshot.forEntity(this)?.validateNativeIdentity(this.teaqlEntityKey(), this.id, this.version);
    }

    /** @internal Cancel known no-ops across the graph before any derived FK edits. */
    private teaqlDiscardRestoredGraph(graph: GraphMutationSession, seen = new Set<object>()): void {
        if (this.teaqlIsCancelledNew()) return;
        if (seen.has(this)) return;
        seen.add(this);
        graph.discardRestoredFields(AccessChangeRecord.teaqlMutationFields,
            (this as any)._root, this.teaqlEntityKey(), LoadedScalarSnapshot.forEntity(this));
    }

    /** @internal Model-key admission precedes restoration; only intended edits may normalize FKs. */
    private teaqlNormalizeGraph(graph: GraphMutationSession, seen = new Set<object>()): void {
        if (seen.has(this)) return;
        seen.add(this);
        graph.discardRestoredFields(AccessChangeRecord.teaqlMutationFields,
            (this as any)._root, this.teaqlEntityKey(), LoadedScalarSnapshot.forEntity(this));
        graph.registerSource(this, (this as any)._root, this.teaqlEntityKey(), {
            [AccessChangeRecord.__teaqlFields.TENANT_TEAM_PROPERTY.model]: "TenantTeam",
            [AccessChangeRecord.__teaqlFields.SUBJECT_USER_PROPERTY.model]: "UserAccount",
            [AccessChangeRecord.__teaqlFields.ACTION_OPERATOR_PROPERTY.model]: "UserAccount"
        }, () => ({ ...this.teaqlMutationPayload(),
            __teaql_key: this.teaqlEntityKey(), __teaql_action: (this as any)._action,
            __teaql_comment: (this as any)._comment,
            __teaql_load: {fullyLoaded: (this as any)._fullyLoaded, fields: [...(this as any)._loadedFields].sort()},
        }));
        // Keep omitted nodes in the immutable input review, not in the write plan.
        if (this.teaqlIsCancelledNew()) return;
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
        AccessChangeRecord.teaqlMutationFields.validate((this as any)._root.change(this.teaqlEntityKey()), action === "Update");
        if (pending) {
            nextEntityVersion(action, LoadedScalarSnapshot.forEntity(this)?.persistedVersion);
            if (action === "Update") {
                const notLoaded = [{ member: AccessChangeRecord.__teaqlFields.ID_PROPERTY.member, canonical: AccessChangeRecord.__teaqlFields.ID_PROPERTY.model }, { member: AccessChangeRecord.__teaqlFields.TENANT_TEAM_PROPERTY.member, canonical: AccessChangeRecord.__teaqlFields.TENANT_TEAM_PROPERTY.model }, { member: AccessChangeRecord.__teaqlFields.SUBJECT_USER_PROPERTY.member, canonical: AccessChangeRecord.__teaqlFields.SUBJECT_USER_PROPERTY.model }, { member: AccessChangeRecord.__teaqlFields.ACTION_CODE_PROPERTY.member, canonical: AccessChangeRecord.__teaqlFields.ACTION_CODE_PROPERTY.model }, { member: AccessChangeRecord.__teaqlFields.RESOURCE_KIND_PROPERTY.member, canonical: AccessChangeRecord.__teaqlFields.RESOURCE_KIND_PROPERTY.model }, { member: AccessChangeRecord.__teaqlFields.RESOURCE_REFERENCE_PROPERTY.member, canonical: AccessChangeRecord.__teaqlFields.RESOURCE_REFERENCE_PROPERTY.model }, { member: AccessChangeRecord.__teaqlFields.PREVIOUS_SUMMARY_PROPERTY.member, canonical: AccessChangeRecord.__teaqlFields.PREVIOUS_SUMMARY_PROPERTY.model }, { member: AccessChangeRecord.__teaqlFields.NEXT_SUMMARY_PROPERTY.member, canonical: AccessChangeRecord.__teaqlFields.NEXT_SUMMARY_PROPERTY.model }, { member: AccessChangeRecord.__teaqlFields.REASON_TEXT_PROPERTY.member, canonical: AccessChangeRecord.__teaqlFields.REASON_TEXT_PROPERTY.model }, { member: AccessChangeRecord.__teaqlFields.REQUEST_REFERENCE_PROPERTY.member, canonical: AccessChangeRecord.__teaqlFields.REQUEST_REFERENCE_PROPERTY.model }, { member: AccessChangeRecord.__teaqlFields.CREATE_TIME_PROPERTY.member, canonical: AccessChangeRecord.__teaqlFields.CREATE_TIME_PROPERTY.model }, { member: AccessChangeRecord.__teaqlFields.UPDATE_TIME_PROPERTY.member, canonical: AccessChangeRecord.__teaqlFields.UPDATE_TIME_PROPERTY.model }, { member: AccessChangeRecord.__teaqlFields.ACTION_OPERATOR_PROPERTY.member, canonical: AccessChangeRecord.__teaqlFields.ACTION_OPERATOR_PROPERTY.model }, { member: AccessChangeRecord.__teaqlFields.VERSION_PROPERTY.member, canonical: AccessChangeRecord.__teaqlFields.VERSION_PROPERTY.model }].find(field => !this.isLoaded(field.member));
                if (notLoaded) throw new CheckException([{ruleId: "invalid_type", entityType: "AccessChangeRecord", location: ObjectLocation.property(notLoaded.canonical),
                    message: "Mutation requires a fully loaded entity"}]);
            }
        }
        let graphPending = pending;
        return graphPending;
    }

    /** @internal Validates and fixes the complete graph before its first mutation. */
    teaqlPreflightGraph(context: UserContext, service: TeaQLDataService, graph: GraphMutationSession, parent?: MutationTraceScope, seen = new Set<object>()): void {
        if (this.teaqlIsCancelledNew()) return;
        if (!parent) new MutationIntent((this as any)._comment);
        if (seen.has(this)) return;
        seen.add(this);
        const action = (this as any)._action;
        graph.discardRestoredFields(AccessChangeRecord.teaqlMutationFields,
            (this as any)._root, this.teaqlEntityKey(), LoadedScalarSnapshot.forEntity(this));
        const pending = action !== "Update" || (this as any)._root.hasPending(this.teaqlEntityKey());
        if (action === "Update" && pending) {
            const notLoaded = [{ member: AccessChangeRecord.__teaqlFields.ID_PROPERTY.member, canonical: AccessChangeRecord.__teaqlFields.ID_PROPERTY.model }, { member: AccessChangeRecord.__teaqlFields.TENANT_TEAM_PROPERTY.member, canonical: AccessChangeRecord.__teaqlFields.TENANT_TEAM_PROPERTY.model }, { member: AccessChangeRecord.__teaqlFields.SUBJECT_USER_PROPERTY.member, canonical: AccessChangeRecord.__teaqlFields.SUBJECT_USER_PROPERTY.model }, { member: AccessChangeRecord.__teaqlFields.ACTION_CODE_PROPERTY.member, canonical: AccessChangeRecord.__teaqlFields.ACTION_CODE_PROPERTY.model }, { member: AccessChangeRecord.__teaqlFields.RESOURCE_KIND_PROPERTY.member, canonical: AccessChangeRecord.__teaqlFields.RESOURCE_KIND_PROPERTY.model }, { member: AccessChangeRecord.__teaqlFields.RESOURCE_REFERENCE_PROPERTY.member, canonical: AccessChangeRecord.__teaqlFields.RESOURCE_REFERENCE_PROPERTY.model }, { member: AccessChangeRecord.__teaqlFields.PREVIOUS_SUMMARY_PROPERTY.member, canonical: AccessChangeRecord.__teaqlFields.PREVIOUS_SUMMARY_PROPERTY.model }, { member: AccessChangeRecord.__teaqlFields.NEXT_SUMMARY_PROPERTY.member, canonical: AccessChangeRecord.__teaqlFields.NEXT_SUMMARY_PROPERTY.model }, { member: AccessChangeRecord.__teaqlFields.REASON_TEXT_PROPERTY.member, canonical: AccessChangeRecord.__teaqlFields.REASON_TEXT_PROPERTY.model }, { member: AccessChangeRecord.__teaqlFields.REQUEST_REFERENCE_PROPERTY.member, canonical: AccessChangeRecord.__teaqlFields.REQUEST_REFERENCE_PROPERTY.model }, { member: AccessChangeRecord.__teaqlFields.CREATE_TIME_PROPERTY.member, canonical: AccessChangeRecord.__teaqlFields.CREATE_TIME_PROPERTY.model }, { member: AccessChangeRecord.__teaqlFields.UPDATE_TIME_PROPERTY.member, canonical: AccessChangeRecord.__teaqlFields.UPDATE_TIME_PROPERTY.model }, { member: AccessChangeRecord.__teaqlFields.ACTION_OPERATOR_PROPERTY.member, canonical: AccessChangeRecord.__teaqlFields.ACTION_OPERATOR_PROPERTY.model }, { member: AccessChangeRecord.__teaqlFields.VERSION_PROPERTY.member, canonical: AccessChangeRecord.__teaqlFields.VERSION_PROPERTY.model }]
                .find(field => !this.isLoaded(field.member));
            if (notLoaded) {
                throw new CheckException([{
                    ruleId: "invalid_type",
                    entityType: "AccessChangeRecord",
                    location: ObjectLocation.property(notLoaded.canonical),
                    message: "Mutation requires a fully loaded entity",
                }]);
            }
        }
        const request = graph.request({
            entity: "AccessChangeRecord", action,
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
    }

    /** @internal Used by generated relation cascades inside the root graph transaction. */
    async teaqlSaveWithinGraph(context: UserContext, service: TeaQLDataService, graph: GraphMutationSession, parent?: MutationTraceScope, seen = new Set<object>()): Promise<AccessChangeRecord> {
        if (this.teaqlIsCancelledNew()) { graph.validatePreparedSources(); return this; }
        if (!parent) new MutationIntent((this as any)._comment);
        if (seen.has(this)) return this;
        seen.add(this);
        const action = (this as any)._action;
        const ledgerPayload = (this as any)._root.change(this.teaqlEntityKey());
        const mutation = {
            entity: "AccessChangeRecord",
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
                for (const field of [{ member: AccessChangeRecord.__teaqlFields.ID_PROPERTY.member, canonical: AccessChangeRecord.__teaqlFields.ID_PROPERTY.model }, { member: AccessChangeRecord.__teaqlFields.TENANT_TEAM_PROPERTY.member, canonical: AccessChangeRecord.__teaqlFields.TENANT_TEAM_PROPERTY.model }, { member: AccessChangeRecord.__teaqlFields.SUBJECT_USER_PROPERTY.member, canonical: AccessChangeRecord.__teaqlFields.SUBJECT_USER_PROPERTY.model }, { member: AccessChangeRecord.__teaqlFields.ACTION_CODE_PROPERTY.member, canonical: AccessChangeRecord.__teaqlFields.ACTION_CODE_PROPERTY.model }, { member: AccessChangeRecord.__teaqlFields.RESOURCE_KIND_PROPERTY.member, canonical: AccessChangeRecord.__teaqlFields.RESOURCE_KIND_PROPERTY.model }, { member: AccessChangeRecord.__teaqlFields.RESOURCE_REFERENCE_PROPERTY.member, canonical: AccessChangeRecord.__teaqlFields.RESOURCE_REFERENCE_PROPERTY.model }, { member: AccessChangeRecord.__teaqlFields.PREVIOUS_SUMMARY_PROPERTY.member, canonical: AccessChangeRecord.__teaqlFields.PREVIOUS_SUMMARY_PROPERTY.model }, { member: AccessChangeRecord.__teaqlFields.NEXT_SUMMARY_PROPERTY.member, canonical: AccessChangeRecord.__teaqlFields.NEXT_SUMMARY_PROPERTY.model }, { member: AccessChangeRecord.__teaqlFields.REASON_TEXT_PROPERTY.member, canonical: AccessChangeRecord.__teaqlFields.REASON_TEXT_PROPERTY.model }, { member: AccessChangeRecord.__teaqlFields.REQUEST_REFERENCE_PROPERTY.member, canonical: AccessChangeRecord.__teaqlFields.REQUEST_REFERENCE_PROPERTY.model }, { member: AccessChangeRecord.__teaqlFields.CREATE_TIME_PROPERTY.member, canonical: AccessChangeRecord.__teaqlFields.CREATE_TIME_PROPERTY.model }, { member: AccessChangeRecord.__teaqlFields.UPDATE_TIME_PROPERTY.member, canonical: AccessChangeRecord.__teaqlFields.UPDATE_TIME_PROPERTY.model }, { member: AccessChangeRecord.__teaqlFields.ACTION_OPERATOR_PROPERTY.member, canonical: AccessChangeRecord.__teaqlFields.ACTION_OPERATOR_PROPERTY.model }, { member: AccessChangeRecord.__teaqlFields.VERSION_PROPERTY.member, canonical: AccessChangeRecord.__teaqlFields.VERSION_PROPERTY.model }]) {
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
            [AccessChangeRecord.__teaqlFields.ID_PROPERTY.model]: this.id,
            [AccessChangeRecord.__teaqlFields.TENANT_TEAM_PROPERTY.model]: this.tenantTeam,
            [AccessChangeRecord.__teaqlFields.SUBJECT_USER_PROPERTY.model]: this.subjectUser,
            [AccessChangeRecord.__teaqlFields.ACTION_CODE_PROPERTY.model]: this.actionCode,
            [AccessChangeRecord.__teaqlFields.RESOURCE_KIND_PROPERTY.model]: this.resourceKind,
            [AccessChangeRecord.__teaqlFields.RESOURCE_REFERENCE_PROPERTY.model]: this.resourceReference,
            [AccessChangeRecord.__teaqlFields.PREVIOUS_SUMMARY_PROPERTY.model]: this.previousSummary,
            [AccessChangeRecord.__teaqlFields.NEXT_SUMMARY_PROPERTY.model]: this.nextSummary,
            [AccessChangeRecord.__teaqlFields.REASON_TEXT_PROPERTY.model]: this.reasonText,
            [AccessChangeRecord.__teaqlFields.REQUEST_REFERENCE_PROPERTY.model]: this.requestReference,
            [AccessChangeRecord.__teaqlFields.CREATE_TIME_PROPERTY.model]: this.createTime,
            [AccessChangeRecord.__teaqlFields.UPDATE_TIME_PROPERTY.model]: this.updateTime,
            [AccessChangeRecord.__teaqlFields.ACTION_OPERATOR_PROPERTY.model]: this.actionOperator,
            [AccessChangeRecord.__teaqlFields.VERSION_PROPERTY.model]: this.version
        };
    }

    private teaqlScalarSnapshot(): LoadedScalarSnapshot {
        return new LoadedScalarSnapshot(this.teaqlMutationPayload(), this.teaqlEntityKey(), (this as any).version);
    }

    updateId(value: string): this {
        this.id = value;
        this.markLoaded(AccessChangeRecord.__teaqlFields.ID_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), AccessChangeRecord.__teaqlFields.ID_PROPERTY.model, value);
        return this;
    }

    updateActionCode(value: string): this {
        this.actionCode = value;
        this.markLoaded(AccessChangeRecord.__teaqlFields.ACTION_CODE_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), AccessChangeRecord.__teaqlFields.ACTION_CODE_PROPERTY.model, value);
        return this;
    }

    updateResourceKind(value: string): this {
        this.resourceKind = value;
        this.markLoaded(AccessChangeRecord.__teaqlFields.RESOURCE_KIND_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), AccessChangeRecord.__teaqlFields.RESOURCE_KIND_PROPERTY.model, value);
        return this;
    }

    updateResourceReference(value: string): this {
        this.resourceReference = value;
        this.markLoaded(AccessChangeRecord.__teaqlFields.RESOURCE_REFERENCE_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), AccessChangeRecord.__teaqlFields.RESOURCE_REFERENCE_PROPERTY.model, value);
        return this;
    }

    updatePreviousSummary(value: string): this {
        this.previousSummary = value;
        this.markLoaded(AccessChangeRecord.__teaqlFields.PREVIOUS_SUMMARY_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), AccessChangeRecord.__teaqlFields.PREVIOUS_SUMMARY_PROPERTY.model, value);
        return this;
    }

    updateNextSummary(value: string): this {
        this.nextSummary = value;
        this.markLoaded(AccessChangeRecord.__teaqlFields.NEXT_SUMMARY_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), AccessChangeRecord.__teaqlFields.NEXT_SUMMARY_PROPERTY.model, value);
        return this;
    }

    updateReasonText(value: string): this {
        this.reasonText = value;
        this.markLoaded(AccessChangeRecord.__teaqlFields.REASON_TEXT_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), AccessChangeRecord.__teaqlFields.REASON_TEXT_PROPERTY.model, value);
        return this;
    }

    updateRequestReference(value: string): this {
        this.requestReference = value;
        this.markLoaded(AccessChangeRecord.__teaqlFields.REQUEST_REFERENCE_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), AccessChangeRecord.__teaqlFields.REQUEST_REFERENCE_PROPERTY.model, value);
        return this;
    }

    updateCreateTime(value: string): this {
        this.createTime = value;
        this.markLoaded(AccessChangeRecord.__teaqlFields.CREATE_TIME_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), AccessChangeRecord.__teaqlFields.CREATE_TIME_PROPERTY.model, value);
        return this;
    }

    updateUpdateTime(value: string): this {
        this.updateTime = value;
        this.markLoaded(AccessChangeRecord.__teaqlFields.UPDATE_TIME_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), AccessChangeRecord.__teaqlFields.UPDATE_TIME_PROPERTY.model, value);
        return this;
    }

    updateVersion(value: EntityVersion): this {
        this.version = value;
        this.markLoaded(AccessChangeRecord.__teaqlFields.VERSION_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), AccessChangeRecord.__teaqlFields.VERSION_PROPERTY.model, value);
        return this;
    }
    updateTenantTeam(value: any): this {
        this.tenantTeam = value?.id ?? value;
        this.markLoaded(AccessChangeRecord.__teaqlFields.TENANT_TEAM_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), AccessChangeRecord.__teaqlFields.TENANT_TEAM_PROPERTY.model, this.tenantTeam);
        return this;
    }


    updateSubjectUser(value: any): this {
        this.subjectUser = value?.id ?? value;
        this.markLoaded(AccessChangeRecord.__teaqlFields.SUBJECT_USER_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), AccessChangeRecord.__teaqlFields.SUBJECT_USER_PROPERTY.model, this.subjectUser);
        return this;
    }


    updateActionOperator(value: any): this {
        this.actionOperator = value?.id ?? value;
        this.markLoaded(AccessChangeRecord.__teaqlFields.ACTION_OPERATOR_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), AccessChangeRecord.__teaqlFields.ACTION_OPERATOR_PROPERTY.model, this.actionOperator);
        return this;
    }

}