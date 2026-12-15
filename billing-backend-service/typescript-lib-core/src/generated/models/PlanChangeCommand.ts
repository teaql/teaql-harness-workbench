import { CheckException, integer32Error, EntityCreation, EntityCreationError, Decimal, decimal, Long, long, LocalTime, localTime, EntityVersion, entityVersion, nextEntityVersion, EntityKey, EntityRoot, GraphMutationSession, LoadedScalarSnapshot, MutationFieldLayout, MutationIntent, MutationTraceScope, ObjectLocation, SmartList, TeaQLDataService, UserContext } from '../../teaql-ts';
import { OrganizationAccount } from './OrganizationAccount';
import { SubscriptionRecord } from './SubscriptionRecord';

const teaqlConstruction = Symbol("managed entity construction");

export class PlanChangeCommand {
    /** @internal Generated names shared by requests and entity state. */
    static readonly __teaqlFields = {
        ID_PROPERTY: { member: "id", model: "id" },
        ORGANIZATION_ACCOUNT_PROPERTY: { member: "organizationAccount", model: "organization_account" },
        SUBSCRIPTION_RECORD_PROPERTY: { member: "subscriptionRecord", model: "subscription_record" },
        ACTOR_SUBJECT_PROPERTY: { member: "actorSubject", model: "actor_subject" },
        COMMAND_KEY_PROPERTY: { member: "commandKey", model: "command_key" },
        FROM_PRICE_KEY_PROPERTY: { member: "fromPriceKey", model: "from_price_key" },
        TARGET_PRICE_KEY_PROPERTY: { member: "targetPriceKey", model: "target_price_key" },
        EFFECTIVE_AT_PROPERTY: { member: "effectiveAt", model: "effective_at" },
        CHANGE_STATUS_PROPERTY: { member: "changeStatus", model: "change_status" },
        PROVIDER_TRANSACTION_KEY_PROPERTY: { member: "providerTransactionKey", model: "provider_transaction_key" },
        PAID_UNTIL_PROPERTY: { member: "paidUntil", model: "paid_until" },
        EXPECTED_UNTIL_PROPERTY: { member: "expectedUntil", model: "expected_until" },
        EXPECTED_AMOUNT_MINOR_PROPERTY: { member: "expectedAmountMinor", model: "expected_amount_minor" },
        CREATE_TIME_PROPERTY: { member: "createTime", model: "create_time" },
        UPDATE_TIME_PROPERTY: { member: "updateTime", model: "update_time" },
        VERSION_PROPERTY: { member: "version", model: "version" }
    } as const;

    private static teaqlTemporaryId = 0;
    private static readonly teaqlMutationFields = new MutationFieldLayout("PlanChangeCommand",
        [PlanChangeCommand.__teaqlFields.ID_PROPERTY.model, PlanChangeCommand.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.model, PlanChangeCommand.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.model, PlanChangeCommand.__teaqlFields.ACTOR_SUBJECT_PROPERTY.model, PlanChangeCommand.__teaqlFields.COMMAND_KEY_PROPERTY.model, PlanChangeCommand.__teaqlFields.FROM_PRICE_KEY_PROPERTY.model, PlanChangeCommand.__teaqlFields.TARGET_PRICE_KEY_PROPERTY.model, PlanChangeCommand.__teaqlFields.EFFECTIVE_AT_PROPERTY.model, PlanChangeCommand.__teaqlFields.CHANGE_STATUS_PROPERTY.model, PlanChangeCommand.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.model, PlanChangeCommand.__teaqlFields.PAID_UNTIL_PROPERTY.model, PlanChangeCommand.__teaqlFields.EXPECTED_UNTIL_PROPERTY.model, PlanChangeCommand.__teaqlFields.EXPECTED_AMOUNT_MINOR_PROPERTY.model, PlanChangeCommand.__teaqlFields.CREATE_TIME_PROPERTY.model, PlanChangeCommand.__teaqlFields.UPDATE_TIME_PROPERTY.model, PlanChangeCommand.__teaqlFields.VERSION_PROPERTY.model], { id: "immutable_field", version: "immutable_field" });
        id?: string;
        organizationAccount?: OrganizationAccount | string;
        subscriptionRecord?: SubscriptionRecord | string;
        actorSubject?: string;
        commandKey?: string;
        fromPriceKey?: string;
        targetPriceKey?: string;
        effectiveAt?: string;
        changeStatus?: string;
        providerTransactionKey?: string | null;
        paidUntil?: string;
        expectedUntil?: string;
        expectedAmountMinor?: number;
        createTime?: string;
        updateTime?: string;
        version?: EntityVersion;

    private constructor(init?: Partial<PlanChangeCommand>, token?: symbol, creation = false) {
        if (token !== teaqlConstruction) throw new EntityCreationError();
        { const error = integer32Error(init?.expectedAmountMinor, "PlanChangeCommand", PlanChangeCommand.__teaqlFields.EXPECTED_AMOUNT_MINOR_PROPERTY.model); if (error) throw error; }




        Object.defineProperty(this, "_action", { value: creation ? "Create" : "Update", writable: true, enumerable: false });
        Object.defineProperty(this, "_comment", { value: undefined, writable: true, enumerable: false });
        Object.defineProperty(this, "_fullyLoaded", { value: creation, writable: true, enumerable: false });
        Object.defineProperty(this, "_loadedFields", { value: new Set(Object.keys(init || {})), writable: true, enumerable: false });
        Object.defineProperty(this, "_root", { value: new EntityRoot(), writable: true, enumerable: false });
        Object.defineProperty(this, "_ledgerId", { value: init?.id ?? --PlanChangeCommand.teaqlTemporaryId, writable: true, enumerable: false });
        if (init) {
            const fields: Record<string, unknown> = { ...(init as Record<string, unknown>) };
            for (const key of ["_action", "_comment", "_fullyLoaded", "_loadedFields", "_root", "_ledgerId"]) delete fields[key];
            Object.assign(this, fields);
            if ((init as any).organizationAccount && typeof (init as any).organizationAccount === "object") {
                this.organizationAccount = (init as any).organizationAccount instanceof OrganizationAccount
                    ? (init as any).organizationAccount
                    : OrganizationAccount.fromRecord((init as any).organizationAccount);
                this.markLoaded(PlanChangeCommand.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member);
            }
            if ((init as any).subscriptionRecord && typeof (init as any).subscriptionRecord === "object") {
                this.subscriptionRecord = (init as any).subscriptionRecord instanceof SubscriptionRecord
                    ? (init as any).subscriptionRecord
                    : SubscriptionRecord.fromRecord((init as any).subscriptionRecord);
                this.markLoaded(PlanChangeCommand.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.member);
            }
        }
        const key = this.teaqlEntityKey();
        if ((this as any).version !== undefined) (this as any).version = entityVersion((this as any).version);
        if ((this as any)._action === "Create") (this as any)._root.markAsNew(key);
        else if ((this as any).version !== undefined) (this as any)._root.setOriginalVersion(key, (this as any).version);
        LoadedScalarSnapshot.captureFor(this, this.teaqlMutationPayload(), key, (this as any).version,
            creation ? "creationBaseline" : "hydrated");
    }

    private teaqlEntityKey(): EntityKey { return { entity: "PlanChangeCommand", id: (this as any)._ledgerId }; }
    /** @internal Restore known equal scalars after the prepared graph completes. */
    private teaqlRestoreFixedValues(values: Readonly<Record<string, unknown>>): void {
        for (const field of [{ member: PlanChangeCommand.__teaqlFields.ID_PROPERTY.member, canonical: PlanChangeCommand.__teaqlFields.ID_PROPERTY.model }, { member: PlanChangeCommand.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member, canonical: PlanChangeCommand.__teaqlFields.ACTOR_SUBJECT_PROPERTY.model }, { member: PlanChangeCommand.__teaqlFields.COMMAND_KEY_PROPERTY.member, canonical: PlanChangeCommand.__teaqlFields.COMMAND_KEY_PROPERTY.model }, { member: PlanChangeCommand.__teaqlFields.FROM_PRICE_KEY_PROPERTY.member, canonical: PlanChangeCommand.__teaqlFields.FROM_PRICE_KEY_PROPERTY.model }, { member: PlanChangeCommand.__teaqlFields.TARGET_PRICE_KEY_PROPERTY.member, canonical: PlanChangeCommand.__teaqlFields.TARGET_PRICE_KEY_PROPERTY.model }, { member: PlanChangeCommand.__teaqlFields.EFFECTIVE_AT_PROPERTY.member, canonical: PlanChangeCommand.__teaqlFields.EFFECTIVE_AT_PROPERTY.model }, { member: PlanChangeCommand.__teaqlFields.CHANGE_STATUS_PROPERTY.member, canonical: PlanChangeCommand.__teaqlFields.CHANGE_STATUS_PROPERTY.model }, { member: PlanChangeCommand.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.member, canonical: PlanChangeCommand.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.model }, { member: PlanChangeCommand.__teaqlFields.PAID_UNTIL_PROPERTY.member, canonical: PlanChangeCommand.__teaqlFields.PAID_UNTIL_PROPERTY.model }, { member: PlanChangeCommand.__teaqlFields.EXPECTED_UNTIL_PROPERTY.member, canonical: PlanChangeCommand.__teaqlFields.EXPECTED_UNTIL_PROPERTY.model }, { member: PlanChangeCommand.__teaqlFields.EXPECTED_AMOUNT_MINOR_PROPERTY.member, canonical: PlanChangeCommand.__teaqlFields.EXPECTED_AMOUNT_MINOR_PROPERTY.model }, { member: PlanChangeCommand.__teaqlFields.CREATE_TIME_PROPERTY.member, canonical: PlanChangeCommand.__teaqlFields.CREATE_TIME_PROPERTY.model }, { member: PlanChangeCommand.__teaqlFields.UPDATE_TIME_PROPERTY.member, canonical: PlanChangeCommand.__teaqlFields.UPDATE_TIME_PROPERTY.model }, { member: PlanChangeCommand.__teaqlFields.VERSION_PROPERTY.member, canonical: PlanChangeCommand.__teaqlFields.VERSION_PROPERTY.model }]) {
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

    static fromRecord(record: Record<string, unknown>, root?: EntityRoot): PlanChangeCommand {
        const entity = EntityCreation.hydrated(new PlanChangeCommand(record as Partial<PlanChangeCommand>, teaqlConstruction));
        return root ? entity.teaqlAttachRoot(root, true) : entity;
    }

    toJSON(): Record<string, unknown> {
        { const error = integer32Error(this.expectedAmountMinor, "PlanChangeCommand", PlanChangeCommand.__teaqlFields.EXPECTED_AMOUNT_MINOR_PROPERTY.model); if (error) throw error; }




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
                .map(([key, value]) => [key, PlanChangeCommand.teaqlJsonValue(value, active)]));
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

    static refer(id: string | number): PlanChangeCommand {
        return PlanChangeCommand.fromRecord({ id: String(id) });
    }

    /** @internal Generated Runtime Module fixed-ID construction capability. */
    static teaqlBootstrapNew(context: UserContext, id: string | number): PlanChangeCommand {
        return EntityCreation.bootstrap(context, "PlanChangeCommand", id,
            reserved => new PlanChangeCommand({id: reserved} as Partial<PlanChangeCommand>, teaqlConstruction, true));
    }

    /** @internal Q owns the awaited public creation entry point. */
    static teaqlCreate(context: UserContext): Promise<PlanChangeCommand> {
        return EntityCreation.create(context, "PlanChangeCommand",
            reserved => new PlanChangeCommand({id: reserved} as Partial<PlanChangeCommand>, teaqlConstruction, true));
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

    async save(context: UserContext): Promise<PlanChangeCommand> {
        try {
            const intent = new MutationIntent((this as any)._comment);
            this.teaqlValidateLoadedIdentities();
            if (this.teaqlIsCancelledNew()) throw new CheckException([{ruleId: "invalid_deletion_state",
                entityType: "PlanChangeCommand", location: ObjectLocation.property("id"),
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
        graph.discardRestoredFields(PlanChangeCommand.teaqlMutationFields,
            (this as any)._root, this.teaqlEntityKey(), LoadedScalarSnapshot.forEntity(this));
    }

    /** @internal Model-key admission precedes restoration; only intended edits may normalize FKs. */
    private teaqlNormalizeGraph(graph: GraphMutationSession, seen = new Set<object>()): void {
        if (seen.has(this)) return;
        seen.add(this);
        graph.discardRestoredFields(PlanChangeCommand.teaqlMutationFields,
            (this as any)._root, this.teaqlEntityKey(), LoadedScalarSnapshot.forEntity(this));
        graph.registerSource(this, (this as any)._root, this.teaqlEntityKey(), {
            [PlanChangeCommand.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.model]: "OrganizationAccount",
            [PlanChangeCommand.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.model]: "SubscriptionRecord"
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
        PlanChangeCommand.teaqlMutationFields.validate((this as any)._root.change(this.teaqlEntityKey()), action === "Update");
        if (pending) {
            nextEntityVersion(action, LoadedScalarSnapshot.forEntity(this)?.persistedVersion);
            if (action === "Update") {
                const notLoaded = [{ member: PlanChangeCommand.__teaqlFields.ID_PROPERTY.member, canonical: PlanChangeCommand.__teaqlFields.ID_PROPERTY.model }, { member: PlanChangeCommand.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member, canonical: PlanChangeCommand.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.model }, { member: PlanChangeCommand.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.member, canonical: PlanChangeCommand.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.model }, { member: PlanChangeCommand.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member, canonical: PlanChangeCommand.__teaqlFields.ACTOR_SUBJECT_PROPERTY.model }, { member: PlanChangeCommand.__teaqlFields.COMMAND_KEY_PROPERTY.member, canonical: PlanChangeCommand.__teaqlFields.COMMAND_KEY_PROPERTY.model }, { member: PlanChangeCommand.__teaqlFields.FROM_PRICE_KEY_PROPERTY.member, canonical: PlanChangeCommand.__teaqlFields.FROM_PRICE_KEY_PROPERTY.model }, { member: PlanChangeCommand.__teaqlFields.TARGET_PRICE_KEY_PROPERTY.member, canonical: PlanChangeCommand.__teaqlFields.TARGET_PRICE_KEY_PROPERTY.model }, { member: PlanChangeCommand.__teaqlFields.EFFECTIVE_AT_PROPERTY.member, canonical: PlanChangeCommand.__teaqlFields.EFFECTIVE_AT_PROPERTY.model }, { member: PlanChangeCommand.__teaqlFields.CHANGE_STATUS_PROPERTY.member, canonical: PlanChangeCommand.__teaqlFields.CHANGE_STATUS_PROPERTY.model }, { member: PlanChangeCommand.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.member, canonical: PlanChangeCommand.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.model }, { member: PlanChangeCommand.__teaqlFields.PAID_UNTIL_PROPERTY.member, canonical: PlanChangeCommand.__teaqlFields.PAID_UNTIL_PROPERTY.model }, { member: PlanChangeCommand.__teaqlFields.EXPECTED_UNTIL_PROPERTY.member, canonical: PlanChangeCommand.__teaqlFields.EXPECTED_UNTIL_PROPERTY.model }, { member: PlanChangeCommand.__teaqlFields.EXPECTED_AMOUNT_MINOR_PROPERTY.member, canonical: PlanChangeCommand.__teaqlFields.EXPECTED_AMOUNT_MINOR_PROPERTY.model }, { member: PlanChangeCommand.__teaqlFields.CREATE_TIME_PROPERTY.member, canonical: PlanChangeCommand.__teaqlFields.CREATE_TIME_PROPERTY.model }, { member: PlanChangeCommand.__teaqlFields.UPDATE_TIME_PROPERTY.member, canonical: PlanChangeCommand.__teaqlFields.UPDATE_TIME_PROPERTY.model }, { member: PlanChangeCommand.__teaqlFields.VERSION_PROPERTY.member, canonical: PlanChangeCommand.__teaqlFields.VERSION_PROPERTY.model }].find(field => !this.isLoaded(field.member));
                if (notLoaded) throw new CheckException([{ruleId: "invalid_type", entityType: "PlanChangeCommand", location: ObjectLocation.property(notLoaded.canonical),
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
        graph.discardRestoredFields(PlanChangeCommand.teaqlMutationFields,
            (this as any)._root, this.teaqlEntityKey(), LoadedScalarSnapshot.forEntity(this));
        const pending = action !== "Update" || (this as any)._root.hasPending(this.teaqlEntityKey());
        if (action === "Update" && pending) {
            const notLoaded = [{ member: PlanChangeCommand.__teaqlFields.ID_PROPERTY.member, canonical: PlanChangeCommand.__teaqlFields.ID_PROPERTY.model }, { member: PlanChangeCommand.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member, canonical: PlanChangeCommand.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.model }, { member: PlanChangeCommand.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.member, canonical: PlanChangeCommand.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.model }, { member: PlanChangeCommand.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member, canonical: PlanChangeCommand.__teaqlFields.ACTOR_SUBJECT_PROPERTY.model }, { member: PlanChangeCommand.__teaqlFields.COMMAND_KEY_PROPERTY.member, canonical: PlanChangeCommand.__teaqlFields.COMMAND_KEY_PROPERTY.model }, { member: PlanChangeCommand.__teaqlFields.FROM_PRICE_KEY_PROPERTY.member, canonical: PlanChangeCommand.__teaqlFields.FROM_PRICE_KEY_PROPERTY.model }, { member: PlanChangeCommand.__teaqlFields.TARGET_PRICE_KEY_PROPERTY.member, canonical: PlanChangeCommand.__teaqlFields.TARGET_PRICE_KEY_PROPERTY.model }, { member: PlanChangeCommand.__teaqlFields.EFFECTIVE_AT_PROPERTY.member, canonical: PlanChangeCommand.__teaqlFields.EFFECTIVE_AT_PROPERTY.model }, { member: PlanChangeCommand.__teaqlFields.CHANGE_STATUS_PROPERTY.member, canonical: PlanChangeCommand.__teaqlFields.CHANGE_STATUS_PROPERTY.model }, { member: PlanChangeCommand.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.member, canonical: PlanChangeCommand.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.model }, { member: PlanChangeCommand.__teaqlFields.PAID_UNTIL_PROPERTY.member, canonical: PlanChangeCommand.__teaqlFields.PAID_UNTIL_PROPERTY.model }, { member: PlanChangeCommand.__teaqlFields.EXPECTED_UNTIL_PROPERTY.member, canonical: PlanChangeCommand.__teaqlFields.EXPECTED_UNTIL_PROPERTY.model }, { member: PlanChangeCommand.__teaqlFields.EXPECTED_AMOUNT_MINOR_PROPERTY.member, canonical: PlanChangeCommand.__teaqlFields.EXPECTED_AMOUNT_MINOR_PROPERTY.model }, { member: PlanChangeCommand.__teaqlFields.CREATE_TIME_PROPERTY.member, canonical: PlanChangeCommand.__teaqlFields.CREATE_TIME_PROPERTY.model }, { member: PlanChangeCommand.__teaqlFields.UPDATE_TIME_PROPERTY.member, canonical: PlanChangeCommand.__teaqlFields.UPDATE_TIME_PROPERTY.model }, { member: PlanChangeCommand.__teaqlFields.VERSION_PROPERTY.member, canonical: PlanChangeCommand.__teaqlFields.VERSION_PROPERTY.model }]
                .find(field => !this.isLoaded(field.member));
            if (notLoaded) {
                throw new CheckException([{
                    ruleId: "invalid_type",
                    entityType: "PlanChangeCommand",
                    location: ObjectLocation.property(notLoaded.canonical),
                    message: "Mutation requires a fully loaded entity",
                }]);
            }
        }
        const request = graph.request({
            entity: "PlanChangeCommand", action,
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
    async teaqlSaveWithinGraph(context: UserContext, service: TeaQLDataService, graph: GraphMutationSession, parent?: MutationTraceScope, seen = new Set<object>()): Promise<PlanChangeCommand> {
        if (this.teaqlIsCancelledNew()) { graph.validatePreparedSources(); return this; }
        if (!parent) new MutationIntent((this as any)._comment);
        if (seen.has(this)) return this;
        seen.add(this);
        const action = (this as any)._action;
        const ledgerPayload = (this as any)._root.change(this.teaqlEntityKey());
        const mutation = {
            entity: "PlanChangeCommand",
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
                for (const field of [{ member: PlanChangeCommand.__teaqlFields.ID_PROPERTY.member, canonical: PlanChangeCommand.__teaqlFields.ID_PROPERTY.model }, { member: PlanChangeCommand.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member, canonical: PlanChangeCommand.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.model }, { member: PlanChangeCommand.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.member, canonical: PlanChangeCommand.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.model }, { member: PlanChangeCommand.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member, canonical: PlanChangeCommand.__teaqlFields.ACTOR_SUBJECT_PROPERTY.model }, { member: PlanChangeCommand.__teaqlFields.COMMAND_KEY_PROPERTY.member, canonical: PlanChangeCommand.__teaqlFields.COMMAND_KEY_PROPERTY.model }, { member: PlanChangeCommand.__teaqlFields.FROM_PRICE_KEY_PROPERTY.member, canonical: PlanChangeCommand.__teaqlFields.FROM_PRICE_KEY_PROPERTY.model }, { member: PlanChangeCommand.__teaqlFields.TARGET_PRICE_KEY_PROPERTY.member, canonical: PlanChangeCommand.__teaqlFields.TARGET_PRICE_KEY_PROPERTY.model }, { member: PlanChangeCommand.__teaqlFields.EFFECTIVE_AT_PROPERTY.member, canonical: PlanChangeCommand.__teaqlFields.EFFECTIVE_AT_PROPERTY.model }, { member: PlanChangeCommand.__teaqlFields.CHANGE_STATUS_PROPERTY.member, canonical: PlanChangeCommand.__teaqlFields.CHANGE_STATUS_PROPERTY.model }, { member: PlanChangeCommand.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.member, canonical: PlanChangeCommand.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.model }, { member: PlanChangeCommand.__teaqlFields.PAID_UNTIL_PROPERTY.member, canonical: PlanChangeCommand.__teaqlFields.PAID_UNTIL_PROPERTY.model }, { member: PlanChangeCommand.__teaqlFields.EXPECTED_UNTIL_PROPERTY.member, canonical: PlanChangeCommand.__teaqlFields.EXPECTED_UNTIL_PROPERTY.model }, { member: PlanChangeCommand.__teaqlFields.EXPECTED_AMOUNT_MINOR_PROPERTY.member, canonical: PlanChangeCommand.__teaqlFields.EXPECTED_AMOUNT_MINOR_PROPERTY.model }, { member: PlanChangeCommand.__teaqlFields.CREATE_TIME_PROPERTY.member, canonical: PlanChangeCommand.__teaqlFields.CREATE_TIME_PROPERTY.model }, { member: PlanChangeCommand.__teaqlFields.UPDATE_TIME_PROPERTY.member, canonical: PlanChangeCommand.__teaqlFields.UPDATE_TIME_PROPERTY.model }, { member: PlanChangeCommand.__teaqlFields.VERSION_PROPERTY.member, canonical: PlanChangeCommand.__teaqlFields.VERSION_PROPERTY.model }]) {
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
            [PlanChangeCommand.__teaqlFields.ID_PROPERTY.model]: this.id,
            [PlanChangeCommand.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.model]: this.organizationAccount,
            [PlanChangeCommand.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.model]: this.subscriptionRecord,
            [PlanChangeCommand.__teaqlFields.ACTOR_SUBJECT_PROPERTY.model]: this.actorSubject,
            [PlanChangeCommand.__teaqlFields.COMMAND_KEY_PROPERTY.model]: this.commandKey,
            [PlanChangeCommand.__teaqlFields.FROM_PRICE_KEY_PROPERTY.model]: this.fromPriceKey,
            [PlanChangeCommand.__teaqlFields.TARGET_PRICE_KEY_PROPERTY.model]: this.targetPriceKey,
            [PlanChangeCommand.__teaqlFields.EFFECTIVE_AT_PROPERTY.model]: this.effectiveAt,
            [PlanChangeCommand.__teaqlFields.CHANGE_STATUS_PROPERTY.model]: this.changeStatus,
            [PlanChangeCommand.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.model]: this.providerTransactionKey,
            [PlanChangeCommand.__teaqlFields.PAID_UNTIL_PROPERTY.model]: this.paidUntil,
            [PlanChangeCommand.__teaqlFields.EXPECTED_UNTIL_PROPERTY.model]: this.expectedUntil,
            [PlanChangeCommand.__teaqlFields.EXPECTED_AMOUNT_MINOR_PROPERTY.model]: this.expectedAmountMinor,
            [PlanChangeCommand.__teaqlFields.CREATE_TIME_PROPERTY.model]: this.createTime,
            [PlanChangeCommand.__teaqlFields.UPDATE_TIME_PROPERTY.model]: this.updateTime,
            [PlanChangeCommand.__teaqlFields.VERSION_PROPERTY.model]: this.version
        };
    }

    private teaqlScalarSnapshot(): LoadedScalarSnapshot {
        return new LoadedScalarSnapshot(this.teaqlMutationPayload(), this.teaqlEntityKey(), (this as any).version);
    }

    updateId(value: string): this {
        this.id = value;
        this.markLoaded(PlanChangeCommand.__teaqlFields.ID_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), PlanChangeCommand.__teaqlFields.ID_PROPERTY.model, value);
        return this;
    }

    updateActorSubject(value: string): this {
        this.actorSubject = value;
        this.markLoaded(PlanChangeCommand.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), PlanChangeCommand.__teaqlFields.ACTOR_SUBJECT_PROPERTY.model, value);
        return this;
    }

    updateCommandKey(value: string): this {
        this.commandKey = value;
        this.markLoaded(PlanChangeCommand.__teaqlFields.COMMAND_KEY_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), PlanChangeCommand.__teaqlFields.COMMAND_KEY_PROPERTY.model, value);
        return this;
    }

    updateFromPriceKey(value: string): this {
        this.fromPriceKey = value;
        this.markLoaded(PlanChangeCommand.__teaqlFields.FROM_PRICE_KEY_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), PlanChangeCommand.__teaqlFields.FROM_PRICE_KEY_PROPERTY.model, value);
        return this;
    }

    updateTargetPriceKey(value: string): this {
        this.targetPriceKey = value;
        this.markLoaded(PlanChangeCommand.__teaqlFields.TARGET_PRICE_KEY_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), PlanChangeCommand.__teaqlFields.TARGET_PRICE_KEY_PROPERTY.model, value);
        return this;
    }

    updateEffectiveAt(value: string): this {
        this.effectiveAt = value;
        this.markLoaded(PlanChangeCommand.__teaqlFields.EFFECTIVE_AT_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), PlanChangeCommand.__teaqlFields.EFFECTIVE_AT_PROPERTY.model, value);
        return this;
    }

    updateChangeStatus(value: string): this {
        this.changeStatus = value;
        this.markLoaded(PlanChangeCommand.__teaqlFields.CHANGE_STATUS_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), PlanChangeCommand.__teaqlFields.CHANGE_STATUS_PROPERTY.model, value);
        return this;
    }

    updateProviderTransactionKey(value: string | null): this {
        this.providerTransactionKey = value;
        this.markLoaded(PlanChangeCommand.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), PlanChangeCommand.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.model, value);
        return this;
    }

    updatePaidUntil(value: string): this {
        this.paidUntil = value;
        this.markLoaded(PlanChangeCommand.__teaqlFields.PAID_UNTIL_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), PlanChangeCommand.__teaqlFields.PAID_UNTIL_PROPERTY.model, value);
        return this;
    }

    updateExpectedUntil(value: string): this {
        this.expectedUntil = value;
        this.markLoaded(PlanChangeCommand.__teaqlFields.EXPECTED_UNTIL_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), PlanChangeCommand.__teaqlFields.EXPECTED_UNTIL_PROPERTY.model, value);
        return this;
    }

    updateExpectedAmountMinor(value: number): this {
        this.expectedAmountMinor = value;
        this.markLoaded(PlanChangeCommand.__teaqlFields.EXPECTED_AMOUNT_MINOR_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), PlanChangeCommand.__teaqlFields.EXPECTED_AMOUNT_MINOR_PROPERTY.model, value);
        return this;
    }

    updateCreateTime(value: string): this {
        this.createTime = value;
        this.markLoaded(PlanChangeCommand.__teaqlFields.CREATE_TIME_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), PlanChangeCommand.__teaqlFields.CREATE_TIME_PROPERTY.model, value);
        return this;
    }

    updateUpdateTime(value: string): this {
        this.updateTime = value;
        this.markLoaded(PlanChangeCommand.__teaqlFields.UPDATE_TIME_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), PlanChangeCommand.__teaqlFields.UPDATE_TIME_PROPERTY.model, value);
        return this;
    }

    updateVersion(value: EntityVersion): this {
        this.version = value;
        this.markLoaded(PlanChangeCommand.__teaqlFields.VERSION_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), PlanChangeCommand.__teaqlFields.VERSION_PROPERTY.model, value);
        return this;
    }
    updateOrganizationAccount(value: any): this {
        this.organizationAccount = value?.id ?? value;
        this.markLoaded(PlanChangeCommand.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), PlanChangeCommand.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.model, this.organizationAccount);
        return this;
    }


    updateSubscriptionRecord(value: any): this {
        this.subscriptionRecord = value?.id ?? value;
        this.markLoaded(PlanChangeCommand.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), PlanChangeCommand.__teaqlFields.SUBSCRIPTION_RECORD_PROPERTY.model, this.subscriptionRecord);
        return this;
    }

}