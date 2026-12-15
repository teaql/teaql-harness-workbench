import { CheckException, integer32Error, EntityCreation, EntityCreationError, Decimal, decimal, Long, long, LocalTime, localTime, EntityVersion, entityVersion, nextEntityVersion, EntityKey, EntityRoot, GraphMutationSession, LoadedScalarSnapshot, MutationFieldLayout, MutationIntent, MutationTraceScope, ObjectLocation, SmartList, TeaQLDataService, UserContext } from '../../teaql-ts';
import { UsageWindow } from './UsageWindow';
import { BillingPlatform } from './BillingPlatform';

const teaqlConstruction = Symbol("managed entity construction");

export class UsageOperation {
    /** @internal Generated names shared by requests and entity state. */
    static readonly __teaqlFields = {
        ID_PROPERTY: { member: "id", model: "id" },
        USAGE_WINDOW_PROPERTY: { member: "usageWindow", model: "usage_window" },
        BILLING_PLATFORM_PROPERTY: { member: "billingPlatform", model: "billing_platform" },
        IAM_TEAM_KEY_PROPERTY: { member: "iamTeamKey", model: "iam_team_key" },
        OPERATION_KEY_PROPERTY: { member: "operationKey", model: "operation_key" },
        REQUEST_FINGERPRINT_PROPERTY: { member: "requestFingerprint", model: "request_fingerprint" },
        OPERATION_KIND_PROPERTY: { member: "operationKind", model: "operation_kind" },
        OPERATION_STATUS_PROPERTY: { member: "operationStatus", model: "operation_status" },
        POLICY_REVISION_PROPERTY: { member: "policyRevision", model: "policy_revision" },
        INPUT_WEIGHT_PROPERTY: { member: "inputWeight", model: "input_weight" },
        OUTPUT_WEIGHT_PROPERTY: { member: "outputWeight", model: "output_weight" },
        RESERVED_UNITS_PROPERTY: { member: "reservedUnits", model: "reserved_units" },
        CHARGED_UNITS_PROPERTY: { member: "chargedUnits", model: "charged_units" },
        INPUT_UNITS_PROPERTY: { member: "inputUnits", model: "input_units" },
        OUTPUT_UNITS_PROPERTY: { member: "outputUnits", model: "output_units" },
        RESULT_CODE_PROPERTY: { member: "resultCode", model: "result_code" },
        CREATE_TIME_PROPERTY: { member: "createTime", model: "create_time" },
        UPDATE_TIME_PROPERTY: { member: "updateTime", model: "update_time" },
        VERSION_PROPERTY: { member: "version", model: "version" }
    } as const;

    private static teaqlTemporaryId = 0;
    private static readonly teaqlMutationFields = new MutationFieldLayout("UsageOperation",
        [UsageOperation.__teaqlFields.ID_PROPERTY.model, UsageOperation.__teaqlFields.USAGE_WINDOW_PROPERTY.model, UsageOperation.__teaqlFields.BILLING_PLATFORM_PROPERTY.model, UsageOperation.__teaqlFields.IAM_TEAM_KEY_PROPERTY.model, UsageOperation.__teaqlFields.OPERATION_KEY_PROPERTY.model, UsageOperation.__teaqlFields.REQUEST_FINGERPRINT_PROPERTY.model, UsageOperation.__teaqlFields.OPERATION_KIND_PROPERTY.model, UsageOperation.__teaqlFields.OPERATION_STATUS_PROPERTY.model, UsageOperation.__teaqlFields.POLICY_REVISION_PROPERTY.model, UsageOperation.__teaqlFields.INPUT_WEIGHT_PROPERTY.model, UsageOperation.__teaqlFields.OUTPUT_WEIGHT_PROPERTY.model, UsageOperation.__teaqlFields.RESERVED_UNITS_PROPERTY.model, UsageOperation.__teaqlFields.CHARGED_UNITS_PROPERTY.model, UsageOperation.__teaqlFields.INPUT_UNITS_PROPERTY.model, UsageOperation.__teaqlFields.OUTPUT_UNITS_PROPERTY.model, UsageOperation.__teaqlFields.RESULT_CODE_PROPERTY.model, UsageOperation.__teaqlFields.CREATE_TIME_PROPERTY.model, UsageOperation.__teaqlFields.UPDATE_TIME_PROPERTY.model, UsageOperation.__teaqlFields.VERSION_PROPERTY.model], { id: "immutable_field", version: "immutable_field" });
        id?: string;
        usageWindow?: UsageWindow | string;
        billingPlatform?: BillingPlatform | string;
        iamTeamKey?: string;
        operationKey?: string;
        requestFingerprint?: string;
        operationKind?: string;
        operationStatus?: string;
        policyRevision?: string;
        inputWeight?: number;
        outputWeight?: number;
        reservedUnits?: number;
        chargedUnits?: number;
        inputUnits?: number;
        outputUnits?: number;
        resultCode?: string;
        createTime?: string;
        updateTime?: string;
        version?: EntityVersion;

    private constructor(init?: Partial<UsageOperation>, token?: symbol, creation = false) {
        if (token !== teaqlConstruction) throw new EntityCreationError();
        { const error = integer32Error(init?.inputWeight, "UsageOperation", UsageOperation.__teaqlFields.INPUT_WEIGHT_PROPERTY.model); if (error) throw error; }

        { const error = integer32Error(init?.outputWeight, "UsageOperation", UsageOperation.__teaqlFields.OUTPUT_WEIGHT_PROPERTY.model); if (error) throw error; }

        { const error = integer32Error(init?.reservedUnits, "UsageOperation", UsageOperation.__teaqlFields.RESERVED_UNITS_PROPERTY.model); if (error) throw error; }

        { const error = integer32Error(init?.chargedUnits, "UsageOperation", UsageOperation.__teaqlFields.CHARGED_UNITS_PROPERTY.model); if (error) throw error; }

        { const error = integer32Error(init?.inputUnits, "UsageOperation", UsageOperation.__teaqlFields.INPUT_UNITS_PROPERTY.model); if (error) throw error; }

        { const error = integer32Error(init?.outputUnits, "UsageOperation", UsageOperation.__teaqlFields.OUTPUT_UNITS_PROPERTY.model); if (error) throw error; }





        Object.defineProperty(this, "_action", { value: creation ? "Create" : "Update", writable: true, enumerable: false });
        Object.defineProperty(this, "_comment", { value: undefined, writable: true, enumerable: false });
        Object.defineProperty(this, "_fullyLoaded", { value: creation, writable: true, enumerable: false });
        Object.defineProperty(this, "_loadedFields", { value: new Set(Object.keys(init || {})), writable: true, enumerable: false });
        Object.defineProperty(this, "_root", { value: new EntityRoot(), writable: true, enumerable: false });
        Object.defineProperty(this, "_ledgerId", { value: init?.id ?? --UsageOperation.teaqlTemporaryId, writable: true, enumerable: false });
        if (init) {
            const fields: Record<string, unknown> = { ...(init as Record<string, unknown>) };
            for (const key of ["_action", "_comment", "_fullyLoaded", "_loadedFields", "_root", "_ledgerId"]) delete fields[key];
            Object.assign(this, fields);
            if ((init as any).usageWindow && typeof (init as any).usageWindow === "object") {
                this.usageWindow = (init as any).usageWindow instanceof UsageWindow
                    ? (init as any).usageWindow
                    : UsageWindow.fromRecord((init as any).usageWindow);
                this.markLoaded(UsageOperation.__teaqlFields.USAGE_WINDOW_PROPERTY.member);
            }
            if ((init as any).billingPlatform && typeof (init as any).billingPlatform === "object") {
                this.billingPlatform = (init as any).billingPlatform instanceof BillingPlatform
                    ? (init as any).billingPlatform
                    : BillingPlatform.fromRecord((init as any).billingPlatform);
                this.markLoaded(UsageOperation.__teaqlFields.BILLING_PLATFORM_PROPERTY.member);
            }
        }
        const key = this.teaqlEntityKey();
        if ((this as any).version !== undefined) (this as any).version = entityVersion((this as any).version);
        if ((this as any)._action === "Create") (this as any)._root.markAsNew(key);
        else if ((this as any).version !== undefined) (this as any)._root.setOriginalVersion(key, (this as any).version);
        LoadedScalarSnapshot.captureFor(this, this.teaqlMutationPayload(), key, (this as any).version,
            creation ? "creationBaseline" : "hydrated");
    }

    private teaqlEntityKey(): EntityKey { return { entity: "UsageOperation", id: (this as any)._ledgerId }; }
    /** @internal Restore known equal scalars after the prepared graph completes. */
    private teaqlRestoreFixedValues(values: Readonly<Record<string, unknown>>): void {
        for (const field of [{ member: UsageOperation.__teaqlFields.ID_PROPERTY.member, canonical: UsageOperation.__teaqlFields.ID_PROPERTY.model }, { member: UsageOperation.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member, canonical: UsageOperation.__teaqlFields.IAM_TEAM_KEY_PROPERTY.model }, { member: UsageOperation.__teaqlFields.OPERATION_KEY_PROPERTY.member, canonical: UsageOperation.__teaqlFields.OPERATION_KEY_PROPERTY.model }, { member: UsageOperation.__teaqlFields.REQUEST_FINGERPRINT_PROPERTY.member, canonical: UsageOperation.__teaqlFields.REQUEST_FINGERPRINT_PROPERTY.model }, { member: UsageOperation.__teaqlFields.OPERATION_KIND_PROPERTY.member, canonical: UsageOperation.__teaqlFields.OPERATION_KIND_PROPERTY.model }, { member: UsageOperation.__teaqlFields.OPERATION_STATUS_PROPERTY.member, canonical: UsageOperation.__teaqlFields.OPERATION_STATUS_PROPERTY.model }, { member: UsageOperation.__teaqlFields.POLICY_REVISION_PROPERTY.member, canonical: UsageOperation.__teaqlFields.POLICY_REVISION_PROPERTY.model }, { member: UsageOperation.__teaqlFields.INPUT_WEIGHT_PROPERTY.member, canonical: UsageOperation.__teaqlFields.INPUT_WEIGHT_PROPERTY.model }, { member: UsageOperation.__teaqlFields.OUTPUT_WEIGHT_PROPERTY.member, canonical: UsageOperation.__teaqlFields.OUTPUT_WEIGHT_PROPERTY.model }, { member: UsageOperation.__teaqlFields.RESERVED_UNITS_PROPERTY.member, canonical: UsageOperation.__teaqlFields.RESERVED_UNITS_PROPERTY.model }, { member: UsageOperation.__teaqlFields.CHARGED_UNITS_PROPERTY.member, canonical: UsageOperation.__teaqlFields.CHARGED_UNITS_PROPERTY.model }, { member: UsageOperation.__teaqlFields.INPUT_UNITS_PROPERTY.member, canonical: UsageOperation.__teaqlFields.INPUT_UNITS_PROPERTY.model }, { member: UsageOperation.__teaqlFields.OUTPUT_UNITS_PROPERTY.member, canonical: UsageOperation.__teaqlFields.OUTPUT_UNITS_PROPERTY.model }, { member: UsageOperation.__teaqlFields.RESULT_CODE_PROPERTY.member, canonical: UsageOperation.__teaqlFields.RESULT_CODE_PROPERTY.model }, { member: UsageOperation.__teaqlFields.CREATE_TIME_PROPERTY.member, canonical: UsageOperation.__teaqlFields.CREATE_TIME_PROPERTY.model }, { member: UsageOperation.__teaqlFields.UPDATE_TIME_PROPERTY.member, canonical: UsageOperation.__teaqlFields.UPDATE_TIME_PROPERTY.model }, { member: UsageOperation.__teaqlFields.VERSION_PROPERTY.member, canonical: UsageOperation.__teaqlFields.VERSION_PROPERTY.model }]) {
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

    static fromRecord(record: Record<string, unknown>, root?: EntityRoot): UsageOperation {
        const entity = EntityCreation.hydrated(new UsageOperation(record as Partial<UsageOperation>, teaqlConstruction));
        return root ? entity.teaqlAttachRoot(root, true) : entity;
    }

    toJSON(): Record<string, unknown> {
        { const error = integer32Error(this.inputWeight, "UsageOperation", UsageOperation.__teaqlFields.INPUT_WEIGHT_PROPERTY.model); if (error) throw error; }

        { const error = integer32Error(this.outputWeight, "UsageOperation", UsageOperation.__teaqlFields.OUTPUT_WEIGHT_PROPERTY.model); if (error) throw error; }

        { const error = integer32Error(this.reservedUnits, "UsageOperation", UsageOperation.__teaqlFields.RESERVED_UNITS_PROPERTY.model); if (error) throw error; }

        { const error = integer32Error(this.chargedUnits, "UsageOperation", UsageOperation.__teaqlFields.CHARGED_UNITS_PROPERTY.model); if (error) throw error; }

        { const error = integer32Error(this.inputUnits, "UsageOperation", UsageOperation.__teaqlFields.INPUT_UNITS_PROPERTY.model); if (error) throw error; }

        { const error = integer32Error(this.outputUnits, "UsageOperation", UsageOperation.__teaqlFields.OUTPUT_UNITS_PROPERTY.model); if (error) throw error; }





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
                .map(([key, value]) => [key, UsageOperation.teaqlJsonValue(value, active)]));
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

    static refer(id: string | number): UsageOperation {
        return UsageOperation.fromRecord({ id: String(id) });
    }

    /** @internal Generated Runtime Module fixed-ID construction capability. */
    static teaqlBootstrapNew(context: UserContext, id: string | number): UsageOperation {
        return EntityCreation.bootstrap(context, "UsageOperation", id,
            reserved => new UsageOperation({id: reserved} as Partial<UsageOperation>, teaqlConstruction, true));
    }

    /** @internal Q owns the awaited public creation entry point. */
    static teaqlCreate(context: UserContext): Promise<UsageOperation> {
        return EntityCreation.create(context, "UsageOperation",
            reserved => new UsageOperation({id: reserved} as Partial<UsageOperation>, teaqlConstruction, true));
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

    async save(context: UserContext): Promise<UsageOperation> {
        try {
            const intent = new MutationIntent((this as any)._comment);
            this.teaqlValidateLoadedIdentities();
            if (this.teaqlIsCancelledNew()) throw new CheckException([{ruleId: "invalid_deletion_state",
                entityType: "UsageOperation", location: ObjectLocation.property("id"),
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
        graph.discardRestoredFields(UsageOperation.teaqlMutationFields,
            (this as any)._root, this.teaqlEntityKey(), LoadedScalarSnapshot.forEntity(this));
    }

    /** @internal Model-key admission precedes restoration; only intended edits may normalize FKs. */
    private teaqlNormalizeGraph(graph: GraphMutationSession, seen = new Set<object>()): void {
        if (seen.has(this)) return;
        seen.add(this);
        graph.discardRestoredFields(UsageOperation.teaqlMutationFields,
            (this as any)._root, this.teaqlEntityKey(), LoadedScalarSnapshot.forEntity(this));
        graph.registerSource(this, (this as any)._root, this.teaqlEntityKey(), {
            [UsageOperation.__teaqlFields.USAGE_WINDOW_PROPERTY.model]: "UsageWindow",
            [UsageOperation.__teaqlFields.BILLING_PLATFORM_PROPERTY.model]: "BillingPlatform"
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
        UsageOperation.teaqlMutationFields.validate((this as any)._root.change(this.teaqlEntityKey()), action === "Update");
        if (pending) {
            nextEntityVersion(action, LoadedScalarSnapshot.forEntity(this)?.persistedVersion);
            if (action === "Update") {
                const notLoaded = [{ member: UsageOperation.__teaqlFields.ID_PROPERTY.member, canonical: UsageOperation.__teaqlFields.ID_PROPERTY.model }, { member: UsageOperation.__teaqlFields.USAGE_WINDOW_PROPERTY.member, canonical: UsageOperation.__teaqlFields.USAGE_WINDOW_PROPERTY.model }, { member: UsageOperation.__teaqlFields.BILLING_PLATFORM_PROPERTY.member, canonical: UsageOperation.__teaqlFields.BILLING_PLATFORM_PROPERTY.model }, { member: UsageOperation.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member, canonical: UsageOperation.__teaqlFields.IAM_TEAM_KEY_PROPERTY.model }, { member: UsageOperation.__teaqlFields.OPERATION_KEY_PROPERTY.member, canonical: UsageOperation.__teaqlFields.OPERATION_KEY_PROPERTY.model }, { member: UsageOperation.__teaqlFields.REQUEST_FINGERPRINT_PROPERTY.member, canonical: UsageOperation.__teaqlFields.REQUEST_FINGERPRINT_PROPERTY.model }, { member: UsageOperation.__teaqlFields.OPERATION_KIND_PROPERTY.member, canonical: UsageOperation.__teaqlFields.OPERATION_KIND_PROPERTY.model }, { member: UsageOperation.__teaqlFields.OPERATION_STATUS_PROPERTY.member, canonical: UsageOperation.__teaqlFields.OPERATION_STATUS_PROPERTY.model }, { member: UsageOperation.__teaqlFields.POLICY_REVISION_PROPERTY.member, canonical: UsageOperation.__teaqlFields.POLICY_REVISION_PROPERTY.model }, { member: UsageOperation.__teaqlFields.INPUT_WEIGHT_PROPERTY.member, canonical: UsageOperation.__teaqlFields.INPUT_WEIGHT_PROPERTY.model }, { member: UsageOperation.__teaqlFields.OUTPUT_WEIGHT_PROPERTY.member, canonical: UsageOperation.__teaqlFields.OUTPUT_WEIGHT_PROPERTY.model }, { member: UsageOperation.__teaqlFields.RESERVED_UNITS_PROPERTY.member, canonical: UsageOperation.__teaqlFields.RESERVED_UNITS_PROPERTY.model }, { member: UsageOperation.__teaqlFields.CHARGED_UNITS_PROPERTY.member, canonical: UsageOperation.__teaqlFields.CHARGED_UNITS_PROPERTY.model }, { member: UsageOperation.__teaqlFields.INPUT_UNITS_PROPERTY.member, canonical: UsageOperation.__teaqlFields.INPUT_UNITS_PROPERTY.model }, { member: UsageOperation.__teaqlFields.OUTPUT_UNITS_PROPERTY.member, canonical: UsageOperation.__teaqlFields.OUTPUT_UNITS_PROPERTY.model }, { member: UsageOperation.__teaqlFields.RESULT_CODE_PROPERTY.member, canonical: UsageOperation.__teaqlFields.RESULT_CODE_PROPERTY.model }, { member: UsageOperation.__teaqlFields.CREATE_TIME_PROPERTY.member, canonical: UsageOperation.__teaqlFields.CREATE_TIME_PROPERTY.model }, { member: UsageOperation.__teaqlFields.UPDATE_TIME_PROPERTY.member, canonical: UsageOperation.__teaqlFields.UPDATE_TIME_PROPERTY.model }, { member: UsageOperation.__teaqlFields.VERSION_PROPERTY.member, canonical: UsageOperation.__teaqlFields.VERSION_PROPERTY.model }].find(field => !this.isLoaded(field.member));
                if (notLoaded) throw new CheckException([{ruleId: "invalid_type", entityType: "UsageOperation", location: ObjectLocation.property(notLoaded.canonical),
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
        graph.discardRestoredFields(UsageOperation.teaqlMutationFields,
            (this as any)._root, this.teaqlEntityKey(), LoadedScalarSnapshot.forEntity(this));
        const pending = action !== "Update" || (this as any)._root.hasPending(this.teaqlEntityKey());
        if (action === "Update" && pending) {
            const notLoaded = [{ member: UsageOperation.__teaqlFields.ID_PROPERTY.member, canonical: UsageOperation.__teaqlFields.ID_PROPERTY.model }, { member: UsageOperation.__teaqlFields.USAGE_WINDOW_PROPERTY.member, canonical: UsageOperation.__teaqlFields.USAGE_WINDOW_PROPERTY.model }, { member: UsageOperation.__teaqlFields.BILLING_PLATFORM_PROPERTY.member, canonical: UsageOperation.__teaqlFields.BILLING_PLATFORM_PROPERTY.model }, { member: UsageOperation.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member, canonical: UsageOperation.__teaqlFields.IAM_TEAM_KEY_PROPERTY.model }, { member: UsageOperation.__teaqlFields.OPERATION_KEY_PROPERTY.member, canonical: UsageOperation.__teaqlFields.OPERATION_KEY_PROPERTY.model }, { member: UsageOperation.__teaqlFields.REQUEST_FINGERPRINT_PROPERTY.member, canonical: UsageOperation.__teaqlFields.REQUEST_FINGERPRINT_PROPERTY.model }, { member: UsageOperation.__teaqlFields.OPERATION_KIND_PROPERTY.member, canonical: UsageOperation.__teaqlFields.OPERATION_KIND_PROPERTY.model }, { member: UsageOperation.__teaqlFields.OPERATION_STATUS_PROPERTY.member, canonical: UsageOperation.__teaqlFields.OPERATION_STATUS_PROPERTY.model }, { member: UsageOperation.__teaqlFields.POLICY_REVISION_PROPERTY.member, canonical: UsageOperation.__teaqlFields.POLICY_REVISION_PROPERTY.model }, { member: UsageOperation.__teaqlFields.INPUT_WEIGHT_PROPERTY.member, canonical: UsageOperation.__teaqlFields.INPUT_WEIGHT_PROPERTY.model }, { member: UsageOperation.__teaqlFields.OUTPUT_WEIGHT_PROPERTY.member, canonical: UsageOperation.__teaqlFields.OUTPUT_WEIGHT_PROPERTY.model }, { member: UsageOperation.__teaqlFields.RESERVED_UNITS_PROPERTY.member, canonical: UsageOperation.__teaqlFields.RESERVED_UNITS_PROPERTY.model }, { member: UsageOperation.__teaqlFields.CHARGED_UNITS_PROPERTY.member, canonical: UsageOperation.__teaqlFields.CHARGED_UNITS_PROPERTY.model }, { member: UsageOperation.__teaqlFields.INPUT_UNITS_PROPERTY.member, canonical: UsageOperation.__teaqlFields.INPUT_UNITS_PROPERTY.model }, { member: UsageOperation.__teaqlFields.OUTPUT_UNITS_PROPERTY.member, canonical: UsageOperation.__teaqlFields.OUTPUT_UNITS_PROPERTY.model }, { member: UsageOperation.__teaqlFields.RESULT_CODE_PROPERTY.member, canonical: UsageOperation.__teaqlFields.RESULT_CODE_PROPERTY.model }, { member: UsageOperation.__teaqlFields.CREATE_TIME_PROPERTY.member, canonical: UsageOperation.__teaqlFields.CREATE_TIME_PROPERTY.model }, { member: UsageOperation.__teaqlFields.UPDATE_TIME_PROPERTY.member, canonical: UsageOperation.__teaqlFields.UPDATE_TIME_PROPERTY.model }, { member: UsageOperation.__teaqlFields.VERSION_PROPERTY.member, canonical: UsageOperation.__teaqlFields.VERSION_PROPERTY.model }]
                .find(field => !this.isLoaded(field.member));
            if (notLoaded) {
                throw new CheckException([{
                    ruleId: "invalid_type",
                    entityType: "UsageOperation",
                    location: ObjectLocation.property(notLoaded.canonical),
                    message: "Mutation requires a fully loaded entity",
                }]);
            }
        }
        const request = graph.request({
            entity: "UsageOperation", action,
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
    async teaqlSaveWithinGraph(context: UserContext, service: TeaQLDataService, graph: GraphMutationSession, parent?: MutationTraceScope, seen = new Set<object>()): Promise<UsageOperation> {
        if (this.teaqlIsCancelledNew()) { graph.validatePreparedSources(); return this; }
        if (!parent) new MutationIntent((this as any)._comment);
        if (seen.has(this)) return this;
        seen.add(this);
        const action = (this as any)._action;
        const ledgerPayload = (this as any)._root.change(this.teaqlEntityKey());
        const mutation = {
            entity: "UsageOperation",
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
                for (const field of [{ member: UsageOperation.__teaqlFields.ID_PROPERTY.member, canonical: UsageOperation.__teaqlFields.ID_PROPERTY.model }, { member: UsageOperation.__teaqlFields.USAGE_WINDOW_PROPERTY.member, canonical: UsageOperation.__teaqlFields.USAGE_WINDOW_PROPERTY.model }, { member: UsageOperation.__teaqlFields.BILLING_PLATFORM_PROPERTY.member, canonical: UsageOperation.__teaqlFields.BILLING_PLATFORM_PROPERTY.model }, { member: UsageOperation.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member, canonical: UsageOperation.__teaqlFields.IAM_TEAM_KEY_PROPERTY.model }, { member: UsageOperation.__teaqlFields.OPERATION_KEY_PROPERTY.member, canonical: UsageOperation.__teaqlFields.OPERATION_KEY_PROPERTY.model }, { member: UsageOperation.__teaqlFields.REQUEST_FINGERPRINT_PROPERTY.member, canonical: UsageOperation.__teaqlFields.REQUEST_FINGERPRINT_PROPERTY.model }, { member: UsageOperation.__teaqlFields.OPERATION_KIND_PROPERTY.member, canonical: UsageOperation.__teaqlFields.OPERATION_KIND_PROPERTY.model }, { member: UsageOperation.__teaqlFields.OPERATION_STATUS_PROPERTY.member, canonical: UsageOperation.__teaqlFields.OPERATION_STATUS_PROPERTY.model }, { member: UsageOperation.__teaqlFields.POLICY_REVISION_PROPERTY.member, canonical: UsageOperation.__teaqlFields.POLICY_REVISION_PROPERTY.model }, { member: UsageOperation.__teaqlFields.INPUT_WEIGHT_PROPERTY.member, canonical: UsageOperation.__teaqlFields.INPUT_WEIGHT_PROPERTY.model }, { member: UsageOperation.__teaqlFields.OUTPUT_WEIGHT_PROPERTY.member, canonical: UsageOperation.__teaqlFields.OUTPUT_WEIGHT_PROPERTY.model }, { member: UsageOperation.__teaqlFields.RESERVED_UNITS_PROPERTY.member, canonical: UsageOperation.__teaqlFields.RESERVED_UNITS_PROPERTY.model }, { member: UsageOperation.__teaqlFields.CHARGED_UNITS_PROPERTY.member, canonical: UsageOperation.__teaqlFields.CHARGED_UNITS_PROPERTY.model }, { member: UsageOperation.__teaqlFields.INPUT_UNITS_PROPERTY.member, canonical: UsageOperation.__teaqlFields.INPUT_UNITS_PROPERTY.model }, { member: UsageOperation.__teaqlFields.OUTPUT_UNITS_PROPERTY.member, canonical: UsageOperation.__teaqlFields.OUTPUT_UNITS_PROPERTY.model }, { member: UsageOperation.__teaqlFields.RESULT_CODE_PROPERTY.member, canonical: UsageOperation.__teaqlFields.RESULT_CODE_PROPERTY.model }, { member: UsageOperation.__teaqlFields.CREATE_TIME_PROPERTY.member, canonical: UsageOperation.__teaqlFields.CREATE_TIME_PROPERTY.model }, { member: UsageOperation.__teaqlFields.UPDATE_TIME_PROPERTY.member, canonical: UsageOperation.__teaqlFields.UPDATE_TIME_PROPERTY.model }, { member: UsageOperation.__teaqlFields.VERSION_PROPERTY.member, canonical: UsageOperation.__teaqlFields.VERSION_PROPERTY.model }]) {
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
            [UsageOperation.__teaqlFields.ID_PROPERTY.model]: this.id,
            [UsageOperation.__teaqlFields.USAGE_WINDOW_PROPERTY.model]: this.usageWindow,
            [UsageOperation.__teaqlFields.BILLING_PLATFORM_PROPERTY.model]: this.billingPlatform,
            [UsageOperation.__teaqlFields.IAM_TEAM_KEY_PROPERTY.model]: this.iamTeamKey,
            [UsageOperation.__teaqlFields.OPERATION_KEY_PROPERTY.model]: this.operationKey,
            [UsageOperation.__teaqlFields.REQUEST_FINGERPRINT_PROPERTY.model]: this.requestFingerprint,
            [UsageOperation.__teaqlFields.OPERATION_KIND_PROPERTY.model]: this.operationKind,
            [UsageOperation.__teaqlFields.OPERATION_STATUS_PROPERTY.model]: this.operationStatus,
            [UsageOperation.__teaqlFields.POLICY_REVISION_PROPERTY.model]: this.policyRevision,
            [UsageOperation.__teaqlFields.INPUT_WEIGHT_PROPERTY.model]: this.inputWeight,
            [UsageOperation.__teaqlFields.OUTPUT_WEIGHT_PROPERTY.model]: this.outputWeight,
            [UsageOperation.__teaqlFields.RESERVED_UNITS_PROPERTY.model]: this.reservedUnits,
            [UsageOperation.__teaqlFields.CHARGED_UNITS_PROPERTY.model]: this.chargedUnits,
            [UsageOperation.__teaqlFields.INPUT_UNITS_PROPERTY.model]: this.inputUnits,
            [UsageOperation.__teaqlFields.OUTPUT_UNITS_PROPERTY.model]: this.outputUnits,
            [UsageOperation.__teaqlFields.RESULT_CODE_PROPERTY.model]: this.resultCode,
            [UsageOperation.__teaqlFields.CREATE_TIME_PROPERTY.model]: this.createTime,
            [UsageOperation.__teaqlFields.UPDATE_TIME_PROPERTY.model]: this.updateTime,
            [UsageOperation.__teaqlFields.VERSION_PROPERTY.model]: this.version
        };
    }

    private teaqlScalarSnapshot(): LoadedScalarSnapshot {
        return new LoadedScalarSnapshot(this.teaqlMutationPayload(), this.teaqlEntityKey(), (this as any).version);
    }

    updateId(value: string): this {
        this.id = value;
        this.markLoaded(UsageOperation.__teaqlFields.ID_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), UsageOperation.__teaqlFields.ID_PROPERTY.model, value);
        return this;
    }

    updateIamTeamKey(value: string): this {
        this.iamTeamKey = value;
        this.markLoaded(UsageOperation.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), UsageOperation.__teaqlFields.IAM_TEAM_KEY_PROPERTY.model, value);
        return this;
    }

    updateOperationKey(value: string): this {
        this.operationKey = value;
        this.markLoaded(UsageOperation.__teaqlFields.OPERATION_KEY_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), UsageOperation.__teaqlFields.OPERATION_KEY_PROPERTY.model, value);
        return this;
    }

    updateRequestFingerprint(value: string): this {
        this.requestFingerprint = value;
        this.markLoaded(UsageOperation.__teaqlFields.REQUEST_FINGERPRINT_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), UsageOperation.__teaqlFields.REQUEST_FINGERPRINT_PROPERTY.model, value);
        return this;
    }

    updateOperationKind(value: string): this {
        this.operationKind = value;
        this.markLoaded(UsageOperation.__teaqlFields.OPERATION_KIND_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), UsageOperation.__teaqlFields.OPERATION_KIND_PROPERTY.model, value);
        return this;
    }

    updateOperationStatus(value: string): this {
        this.operationStatus = value;
        this.markLoaded(UsageOperation.__teaqlFields.OPERATION_STATUS_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), UsageOperation.__teaqlFields.OPERATION_STATUS_PROPERTY.model, value);
        return this;
    }

    updatePolicyRevision(value: string): this {
        this.policyRevision = value;
        this.markLoaded(UsageOperation.__teaqlFields.POLICY_REVISION_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), UsageOperation.__teaqlFields.POLICY_REVISION_PROPERTY.model, value);
        return this;
    }

    updateInputWeight(value: number): this {
        this.inputWeight = value;
        this.markLoaded(UsageOperation.__teaqlFields.INPUT_WEIGHT_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), UsageOperation.__teaqlFields.INPUT_WEIGHT_PROPERTY.model, value);
        return this;
    }

    updateOutputWeight(value: number): this {
        this.outputWeight = value;
        this.markLoaded(UsageOperation.__teaqlFields.OUTPUT_WEIGHT_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), UsageOperation.__teaqlFields.OUTPUT_WEIGHT_PROPERTY.model, value);
        return this;
    }

    updateReservedUnits(value: number): this {
        this.reservedUnits = value;
        this.markLoaded(UsageOperation.__teaqlFields.RESERVED_UNITS_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), UsageOperation.__teaqlFields.RESERVED_UNITS_PROPERTY.model, value);
        return this;
    }

    updateChargedUnits(value: number): this {
        this.chargedUnits = value;
        this.markLoaded(UsageOperation.__teaqlFields.CHARGED_UNITS_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), UsageOperation.__teaqlFields.CHARGED_UNITS_PROPERTY.model, value);
        return this;
    }

    updateInputUnits(value: number): this {
        this.inputUnits = value;
        this.markLoaded(UsageOperation.__teaqlFields.INPUT_UNITS_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), UsageOperation.__teaqlFields.INPUT_UNITS_PROPERTY.model, value);
        return this;
    }

    updateOutputUnits(value: number): this {
        this.outputUnits = value;
        this.markLoaded(UsageOperation.__teaqlFields.OUTPUT_UNITS_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), UsageOperation.__teaqlFields.OUTPUT_UNITS_PROPERTY.model, value);
        return this;
    }

    updateResultCode(value: string): this {
        this.resultCode = value;
        this.markLoaded(UsageOperation.__teaqlFields.RESULT_CODE_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), UsageOperation.__teaqlFields.RESULT_CODE_PROPERTY.model, value);
        return this;
    }

    updateCreateTime(value: string): this {
        this.createTime = value;
        this.markLoaded(UsageOperation.__teaqlFields.CREATE_TIME_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), UsageOperation.__teaqlFields.CREATE_TIME_PROPERTY.model, value);
        return this;
    }

    updateUpdateTime(value: string): this {
        this.updateTime = value;
        this.markLoaded(UsageOperation.__teaqlFields.UPDATE_TIME_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), UsageOperation.__teaqlFields.UPDATE_TIME_PROPERTY.model, value);
        return this;
    }

    updateVersion(value: EntityVersion): this {
        this.version = value;
        this.markLoaded(UsageOperation.__teaqlFields.VERSION_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), UsageOperation.__teaqlFields.VERSION_PROPERTY.model, value);
        return this;
    }
    updateUsageWindow(value: any): this {
        this.usageWindow = value?.id ?? value;
        this.markLoaded(UsageOperation.__teaqlFields.USAGE_WINDOW_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), UsageOperation.__teaqlFields.USAGE_WINDOW_PROPERTY.model, this.usageWindow);
        return this;
    }


    updateBillingPlatform(value: any): this {
        this.billingPlatform = value?.id ?? value;
        this.markLoaded(UsageOperation.__teaqlFields.BILLING_PLATFORM_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), UsageOperation.__teaqlFields.BILLING_PLATFORM_PROPERTY.model, this.billingPlatform);
        return this;
    }

}