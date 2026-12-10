import { CheckException, integer32Error, EntityCreation, EntityCreationError, Decimal, decimal, Long, long, LocalTime, localTime, EntityVersion, entityVersion, nextEntityVersion, EntityKey, EntityRoot, GraphMutationSession, LoadedScalarSnapshot, MutationFieldLayout, MutationIntent, MutationTraceScope, ObjectLocation, SmartList, TeaQLDataService, UserContext } from '../../teaql-ts';
import { OrganizationAccount } from './OrganizationAccount';
import { CheckoutIntent } from './CheckoutIntent';

const teaqlConstruction = Symbol("managed entity construction");

export class WebhookReceipt {
    /** @internal Generated names shared by requests and entity state. */
    static readonly __teaqlFields = {
        ID_PROPERTY: { member: "id", model: "id" },
        ORGANIZATION_ACCOUNT_PROPERTY: { member: "organizationAccount", model: "organization_account" },
        CHECKOUT_INTENT_PROPERTY: { member: "checkoutIntent", model: "checkout_intent" },
        EVENT_KEY_PROPERTY: { member: "eventKey", model: "event_key" },
        TRANSACTION_KEY_PROPERTY: { member: "transactionKey", model: "transaction_key" },
        PAYLOAD_DIGEST_PROPERTY: { member: "payloadDigest", model: "payload_digest" },
        EVENT_KIND_PROPERTY: { member: "eventKind", model: "event_kind" },
        ACTOR_SUBJECT_PROPERTY: { member: "actorSubject", model: "actor_subject" },
        OCCURRED_AT_PROPERTY: { member: "occurredAt", model: "occurred_at" },
        CREATE_TIME_PROPERTY: { member: "createTime", model: "create_time" },
        UPDATE_TIME_PROPERTY: { member: "updateTime", model: "update_time" },
        VERSION_PROPERTY: { member: "version", model: "version" }
    } as const;

    private static teaqlTemporaryId = 0;
    private static readonly teaqlMutationFields = new MutationFieldLayout("WebhookReceipt",
        [WebhookReceipt.__teaqlFields.ID_PROPERTY.model, WebhookReceipt.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.model, WebhookReceipt.__teaqlFields.CHECKOUT_INTENT_PROPERTY.model, WebhookReceipt.__teaqlFields.EVENT_KEY_PROPERTY.model, WebhookReceipt.__teaqlFields.TRANSACTION_KEY_PROPERTY.model, WebhookReceipt.__teaqlFields.PAYLOAD_DIGEST_PROPERTY.model, WebhookReceipt.__teaqlFields.EVENT_KIND_PROPERTY.model, WebhookReceipt.__teaqlFields.ACTOR_SUBJECT_PROPERTY.model, WebhookReceipt.__teaqlFields.OCCURRED_AT_PROPERTY.model, WebhookReceipt.__teaqlFields.CREATE_TIME_PROPERTY.model, WebhookReceipt.__teaqlFields.UPDATE_TIME_PROPERTY.model, WebhookReceipt.__teaqlFields.VERSION_PROPERTY.model], { id: "immutable_field", version: "immutable_field" });
        id?: string;
        organizationAccount?: OrganizationAccount | string;
        checkoutIntent?: CheckoutIntent | string;
        eventKey?: string;
        transactionKey?: string;
        payloadDigest?: string;
        eventKind?: string;
        actorSubject?: string;
        occurredAt?: string;
        createTime?: string;
        updateTime?: string;
        version?: EntityVersion;

    private constructor(init?: Partial<WebhookReceipt>, token?: symbol, creation = false) {
        if (token !== teaqlConstruction) throw new EntityCreationError();
        Object.defineProperty(this, "_action", { value: creation ? "Create" : "Update", writable: true, enumerable: false });
        Object.defineProperty(this, "_comment", { value: undefined, writable: true, enumerable: false });
        Object.defineProperty(this, "_fullyLoaded", { value: creation, writable: true, enumerable: false });
        Object.defineProperty(this, "_loadedFields", { value: new Set(Object.keys(init || {})), writable: true, enumerable: false });
        Object.defineProperty(this, "_root", { value: new EntityRoot(), writable: true, enumerable: false });
        Object.defineProperty(this, "_ledgerId", { value: init?.id ?? --WebhookReceipt.teaqlTemporaryId, writable: true, enumerable: false });
        if (init) {
            const fields: Record<string, unknown> = { ...(init as Record<string, unknown>) };
            for (const key of ["_action", "_comment", "_fullyLoaded", "_loadedFields", "_root", "_ledgerId"]) delete fields[key];
            Object.assign(this, fields);
            if ((init as any).organizationAccount && typeof (init as any).organizationAccount === "object") {
                this.organizationAccount = (init as any).organizationAccount instanceof OrganizationAccount
                    ? (init as any).organizationAccount
                    : OrganizationAccount.fromRecord((init as any).organizationAccount);
                this.markLoaded(WebhookReceipt.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member);
            }
            if ((init as any).checkoutIntent && typeof (init as any).checkoutIntent === "object") {
                this.checkoutIntent = (init as any).checkoutIntent instanceof CheckoutIntent
                    ? (init as any).checkoutIntent
                    : CheckoutIntent.fromRecord((init as any).checkoutIntent);
                this.markLoaded(WebhookReceipt.__teaqlFields.CHECKOUT_INTENT_PROPERTY.member);
            }
        }
        const key = this.teaqlEntityKey();
        if ((this as any).version !== undefined) (this as any).version = entityVersion((this as any).version);
        if ((this as any)._action === "Create") (this as any)._root.markAsNew(key);
        else if ((this as any).version !== undefined) (this as any)._root.setOriginalVersion(key, (this as any).version);
        LoadedScalarSnapshot.captureFor(this, this.teaqlMutationPayload(), key, (this as any).version,
            creation ? "creationBaseline" : "hydrated");
    }

    private teaqlEntityKey(): EntityKey { return { entity: "WebhookReceipt", id: (this as any)._ledgerId }; }
    /** @internal Restore known equal scalars after the prepared graph completes. */
    private teaqlRestoreFixedValues(values: Readonly<Record<string, unknown>>): void {
        for (const field of [{ member: WebhookReceipt.__teaqlFields.ID_PROPERTY.member, canonical: WebhookReceipt.__teaqlFields.ID_PROPERTY.model }, { member: WebhookReceipt.__teaqlFields.EVENT_KEY_PROPERTY.member, canonical: WebhookReceipt.__teaqlFields.EVENT_KEY_PROPERTY.model }, { member: WebhookReceipt.__teaqlFields.TRANSACTION_KEY_PROPERTY.member, canonical: WebhookReceipt.__teaqlFields.TRANSACTION_KEY_PROPERTY.model }, { member: WebhookReceipt.__teaqlFields.PAYLOAD_DIGEST_PROPERTY.member, canonical: WebhookReceipt.__teaqlFields.PAYLOAD_DIGEST_PROPERTY.model }, { member: WebhookReceipt.__teaqlFields.EVENT_KIND_PROPERTY.member, canonical: WebhookReceipt.__teaqlFields.EVENT_KIND_PROPERTY.model }, { member: WebhookReceipt.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member, canonical: WebhookReceipt.__teaqlFields.ACTOR_SUBJECT_PROPERTY.model }, { member: WebhookReceipt.__teaqlFields.OCCURRED_AT_PROPERTY.member, canonical: WebhookReceipt.__teaqlFields.OCCURRED_AT_PROPERTY.model }, { member: WebhookReceipt.__teaqlFields.CREATE_TIME_PROPERTY.member, canonical: WebhookReceipt.__teaqlFields.CREATE_TIME_PROPERTY.model }, { member: WebhookReceipt.__teaqlFields.UPDATE_TIME_PROPERTY.member, canonical: WebhookReceipt.__teaqlFields.UPDATE_TIME_PROPERTY.model }, { member: WebhookReceipt.__teaqlFields.VERSION_PROPERTY.member, canonical: WebhookReceipt.__teaqlFields.VERSION_PROPERTY.model }]) {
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

    static fromRecord(record: Record<string, unknown>, root?: EntityRoot): WebhookReceipt {
        const entity = EntityCreation.hydrated(new WebhookReceipt(record as Partial<WebhookReceipt>, teaqlConstruction));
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
                .map(([key, value]) => [key, WebhookReceipt.teaqlJsonValue(value, active)]));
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

    static refer(id: string | number): WebhookReceipt {
        return WebhookReceipt.fromRecord({ id: String(id) });
    }

    /** @internal Generated Runtime Module fixed-ID construction capability. */
    static teaqlBootstrapNew(context: UserContext, id: string | number): WebhookReceipt {
        return EntityCreation.bootstrap(context, "WebhookReceipt", id,
            reserved => new WebhookReceipt({id: reserved} as Partial<WebhookReceipt>, teaqlConstruction, true));
    }

    /** @internal Q owns the awaited public creation entry point. */
    static teaqlCreate(context: UserContext): Promise<WebhookReceipt> {
        return EntityCreation.create(context, "WebhookReceipt",
            reserved => new WebhookReceipt({id: reserved} as Partial<WebhookReceipt>, teaqlConstruction, true));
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

    async save(context: UserContext): Promise<WebhookReceipt> {
        try {
            const intent = new MutationIntent((this as any)._comment);
            this.teaqlValidateLoadedIdentities();
            if (this.teaqlIsCancelledNew()) throw new CheckException([{ruleId: "invalid_deletion_state",
                entityType: "WebhookReceipt", location: ObjectLocation.property("id"),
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
        graph.discardRestoredFields(WebhookReceipt.teaqlMutationFields,
            (this as any)._root, this.teaqlEntityKey(), LoadedScalarSnapshot.forEntity(this));
    }

    /** @internal Model-key admission precedes restoration; only intended edits may normalize FKs. */
    private teaqlNormalizeGraph(graph: GraphMutationSession, seen = new Set<object>()): void {
        if (seen.has(this)) return;
        seen.add(this);
        graph.discardRestoredFields(WebhookReceipt.teaqlMutationFields,
            (this as any)._root, this.teaqlEntityKey(), LoadedScalarSnapshot.forEntity(this));
        graph.registerSource(this, (this as any)._root, this.teaqlEntityKey(), {
            [WebhookReceipt.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.model]: "OrganizationAccount",
            [WebhookReceipt.__teaqlFields.CHECKOUT_INTENT_PROPERTY.model]: "CheckoutIntent"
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
        WebhookReceipt.teaqlMutationFields.validate((this as any)._root.change(this.teaqlEntityKey()), action === "Update");
        if (pending) {
            nextEntityVersion(action, LoadedScalarSnapshot.forEntity(this)?.persistedVersion);
            if (action === "Update") {
                const notLoaded = [{ member: WebhookReceipt.__teaqlFields.ID_PROPERTY.member, canonical: WebhookReceipt.__teaqlFields.ID_PROPERTY.model }, { member: WebhookReceipt.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member, canonical: WebhookReceipt.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.model }, { member: WebhookReceipt.__teaqlFields.CHECKOUT_INTENT_PROPERTY.member, canonical: WebhookReceipt.__teaqlFields.CHECKOUT_INTENT_PROPERTY.model }, { member: WebhookReceipt.__teaqlFields.EVENT_KEY_PROPERTY.member, canonical: WebhookReceipt.__teaqlFields.EVENT_KEY_PROPERTY.model }, { member: WebhookReceipt.__teaqlFields.TRANSACTION_KEY_PROPERTY.member, canonical: WebhookReceipt.__teaqlFields.TRANSACTION_KEY_PROPERTY.model }, { member: WebhookReceipt.__teaqlFields.PAYLOAD_DIGEST_PROPERTY.member, canonical: WebhookReceipt.__teaqlFields.PAYLOAD_DIGEST_PROPERTY.model }, { member: WebhookReceipt.__teaqlFields.EVENT_KIND_PROPERTY.member, canonical: WebhookReceipt.__teaqlFields.EVENT_KIND_PROPERTY.model }, { member: WebhookReceipt.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member, canonical: WebhookReceipt.__teaqlFields.ACTOR_SUBJECT_PROPERTY.model }, { member: WebhookReceipt.__teaqlFields.OCCURRED_AT_PROPERTY.member, canonical: WebhookReceipt.__teaqlFields.OCCURRED_AT_PROPERTY.model }, { member: WebhookReceipt.__teaqlFields.CREATE_TIME_PROPERTY.member, canonical: WebhookReceipt.__teaqlFields.CREATE_TIME_PROPERTY.model }, { member: WebhookReceipt.__teaqlFields.UPDATE_TIME_PROPERTY.member, canonical: WebhookReceipt.__teaqlFields.UPDATE_TIME_PROPERTY.model }, { member: WebhookReceipt.__teaqlFields.VERSION_PROPERTY.member, canonical: WebhookReceipt.__teaqlFields.VERSION_PROPERTY.model }].find(field => !this.isLoaded(field.member));
                if (notLoaded) throw new CheckException([{ruleId: "invalid_type", entityType: "WebhookReceipt", location: ObjectLocation.property(notLoaded.canonical),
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
        graph.discardRestoredFields(WebhookReceipt.teaqlMutationFields,
            (this as any)._root, this.teaqlEntityKey(), LoadedScalarSnapshot.forEntity(this));
        const pending = action !== "Update" || (this as any)._root.hasPending(this.teaqlEntityKey());
        if (action === "Update" && pending) {
            const notLoaded = [{ member: WebhookReceipt.__teaqlFields.ID_PROPERTY.member, canonical: WebhookReceipt.__teaqlFields.ID_PROPERTY.model }, { member: WebhookReceipt.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member, canonical: WebhookReceipt.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.model }, { member: WebhookReceipt.__teaqlFields.CHECKOUT_INTENT_PROPERTY.member, canonical: WebhookReceipt.__teaqlFields.CHECKOUT_INTENT_PROPERTY.model }, { member: WebhookReceipt.__teaqlFields.EVENT_KEY_PROPERTY.member, canonical: WebhookReceipt.__teaqlFields.EVENT_KEY_PROPERTY.model }, { member: WebhookReceipt.__teaqlFields.TRANSACTION_KEY_PROPERTY.member, canonical: WebhookReceipt.__teaqlFields.TRANSACTION_KEY_PROPERTY.model }, { member: WebhookReceipt.__teaqlFields.PAYLOAD_DIGEST_PROPERTY.member, canonical: WebhookReceipt.__teaqlFields.PAYLOAD_DIGEST_PROPERTY.model }, { member: WebhookReceipt.__teaqlFields.EVENT_KIND_PROPERTY.member, canonical: WebhookReceipt.__teaqlFields.EVENT_KIND_PROPERTY.model }, { member: WebhookReceipt.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member, canonical: WebhookReceipt.__teaqlFields.ACTOR_SUBJECT_PROPERTY.model }, { member: WebhookReceipt.__teaqlFields.OCCURRED_AT_PROPERTY.member, canonical: WebhookReceipt.__teaqlFields.OCCURRED_AT_PROPERTY.model }, { member: WebhookReceipt.__teaqlFields.CREATE_TIME_PROPERTY.member, canonical: WebhookReceipt.__teaqlFields.CREATE_TIME_PROPERTY.model }, { member: WebhookReceipt.__teaqlFields.UPDATE_TIME_PROPERTY.member, canonical: WebhookReceipt.__teaqlFields.UPDATE_TIME_PROPERTY.model }, { member: WebhookReceipt.__teaqlFields.VERSION_PROPERTY.member, canonical: WebhookReceipt.__teaqlFields.VERSION_PROPERTY.model }]
                .find(field => !this.isLoaded(field.member));
            if (notLoaded) {
                throw new CheckException([{
                    ruleId: "invalid_type",
                    entityType: "WebhookReceipt",
                    location: ObjectLocation.property(notLoaded.canonical),
                    message: "Mutation requires a fully loaded entity",
                }]);
            }
        }
        const request = graph.request({
            entity: "WebhookReceipt", action,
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
    async teaqlSaveWithinGraph(context: UserContext, service: TeaQLDataService, graph: GraphMutationSession, parent?: MutationTraceScope, seen = new Set<object>()): Promise<WebhookReceipt> {
        if (this.teaqlIsCancelledNew()) { graph.validatePreparedSources(); return this; }
        if (!parent) new MutationIntent((this as any)._comment);
        if (seen.has(this)) return this;
        seen.add(this);
        const action = (this as any)._action;
        const ledgerPayload = (this as any)._root.change(this.teaqlEntityKey());
        const mutation = {
            entity: "WebhookReceipt",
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
                for (const field of [{ member: WebhookReceipt.__teaqlFields.ID_PROPERTY.member, canonical: WebhookReceipt.__teaqlFields.ID_PROPERTY.model }, { member: WebhookReceipt.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member, canonical: WebhookReceipt.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.model }, { member: WebhookReceipt.__teaqlFields.CHECKOUT_INTENT_PROPERTY.member, canonical: WebhookReceipt.__teaqlFields.CHECKOUT_INTENT_PROPERTY.model }, { member: WebhookReceipt.__teaqlFields.EVENT_KEY_PROPERTY.member, canonical: WebhookReceipt.__teaqlFields.EVENT_KEY_PROPERTY.model }, { member: WebhookReceipt.__teaqlFields.TRANSACTION_KEY_PROPERTY.member, canonical: WebhookReceipt.__teaqlFields.TRANSACTION_KEY_PROPERTY.model }, { member: WebhookReceipt.__teaqlFields.PAYLOAD_DIGEST_PROPERTY.member, canonical: WebhookReceipt.__teaqlFields.PAYLOAD_DIGEST_PROPERTY.model }, { member: WebhookReceipt.__teaqlFields.EVENT_KIND_PROPERTY.member, canonical: WebhookReceipt.__teaqlFields.EVENT_KIND_PROPERTY.model }, { member: WebhookReceipt.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member, canonical: WebhookReceipt.__teaqlFields.ACTOR_SUBJECT_PROPERTY.model }, { member: WebhookReceipt.__teaqlFields.OCCURRED_AT_PROPERTY.member, canonical: WebhookReceipt.__teaqlFields.OCCURRED_AT_PROPERTY.model }, { member: WebhookReceipt.__teaqlFields.CREATE_TIME_PROPERTY.member, canonical: WebhookReceipt.__teaqlFields.CREATE_TIME_PROPERTY.model }, { member: WebhookReceipt.__teaqlFields.UPDATE_TIME_PROPERTY.member, canonical: WebhookReceipt.__teaqlFields.UPDATE_TIME_PROPERTY.model }, { member: WebhookReceipt.__teaqlFields.VERSION_PROPERTY.member, canonical: WebhookReceipt.__teaqlFields.VERSION_PROPERTY.model }]) {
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
            [WebhookReceipt.__teaqlFields.ID_PROPERTY.model]: this.id,
            [WebhookReceipt.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.model]: this.organizationAccount,
            [WebhookReceipt.__teaqlFields.CHECKOUT_INTENT_PROPERTY.model]: this.checkoutIntent,
            [WebhookReceipt.__teaqlFields.EVENT_KEY_PROPERTY.model]: this.eventKey,
            [WebhookReceipt.__teaqlFields.TRANSACTION_KEY_PROPERTY.model]: this.transactionKey,
            [WebhookReceipt.__teaqlFields.PAYLOAD_DIGEST_PROPERTY.model]: this.payloadDigest,
            [WebhookReceipt.__teaqlFields.EVENT_KIND_PROPERTY.model]: this.eventKind,
            [WebhookReceipt.__teaqlFields.ACTOR_SUBJECT_PROPERTY.model]: this.actorSubject,
            [WebhookReceipt.__teaqlFields.OCCURRED_AT_PROPERTY.model]: this.occurredAt,
            [WebhookReceipt.__teaqlFields.CREATE_TIME_PROPERTY.model]: this.createTime,
            [WebhookReceipt.__teaqlFields.UPDATE_TIME_PROPERTY.model]: this.updateTime,
            [WebhookReceipt.__teaqlFields.VERSION_PROPERTY.model]: this.version
        };
    }

    private teaqlScalarSnapshot(): LoadedScalarSnapshot {
        return new LoadedScalarSnapshot(this.teaqlMutationPayload(), this.teaqlEntityKey(), (this as any).version);
    }

    updateId(value: string): this {
        this.id = value;
        this.markLoaded(WebhookReceipt.__teaqlFields.ID_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), WebhookReceipt.__teaqlFields.ID_PROPERTY.model, value);
        return this;
    }

    updateEventKey(value: string): this {
        this.eventKey = value;
        this.markLoaded(WebhookReceipt.__teaqlFields.EVENT_KEY_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), WebhookReceipt.__teaqlFields.EVENT_KEY_PROPERTY.model, value);
        return this;
    }

    updateTransactionKey(value: string): this {
        this.transactionKey = value;
        this.markLoaded(WebhookReceipt.__teaqlFields.TRANSACTION_KEY_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), WebhookReceipt.__teaqlFields.TRANSACTION_KEY_PROPERTY.model, value);
        return this;
    }

    updatePayloadDigest(value: string): this {
        this.payloadDigest = value;
        this.markLoaded(WebhookReceipt.__teaqlFields.PAYLOAD_DIGEST_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), WebhookReceipt.__teaqlFields.PAYLOAD_DIGEST_PROPERTY.model, value);
        return this;
    }

    updateEventKind(value: string): this {
        this.eventKind = value;
        this.markLoaded(WebhookReceipt.__teaqlFields.EVENT_KIND_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), WebhookReceipt.__teaqlFields.EVENT_KIND_PROPERTY.model, value);
        return this;
    }

    updateActorSubject(value: string): this {
        this.actorSubject = value;
        this.markLoaded(WebhookReceipt.__teaqlFields.ACTOR_SUBJECT_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), WebhookReceipt.__teaqlFields.ACTOR_SUBJECT_PROPERTY.model, value);
        return this;
    }

    updateOccurredAt(value: string): this {
        this.occurredAt = value;
        this.markLoaded(WebhookReceipt.__teaqlFields.OCCURRED_AT_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), WebhookReceipt.__teaqlFields.OCCURRED_AT_PROPERTY.model, value);
        return this;
    }

    updateCreateTime(value: string): this {
        this.createTime = value;
        this.markLoaded(WebhookReceipt.__teaqlFields.CREATE_TIME_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), WebhookReceipt.__teaqlFields.CREATE_TIME_PROPERTY.model, value);
        return this;
    }

    updateUpdateTime(value: string): this {
        this.updateTime = value;
        this.markLoaded(WebhookReceipt.__teaqlFields.UPDATE_TIME_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), WebhookReceipt.__teaqlFields.UPDATE_TIME_PROPERTY.model, value);
        return this;
    }

    updateVersion(value: EntityVersion): this {
        this.version = value;
        this.markLoaded(WebhookReceipt.__teaqlFields.VERSION_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), WebhookReceipt.__teaqlFields.VERSION_PROPERTY.model, value);
        return this;
    }
    updateOrganizationAccount(value: any): this {
        this.organizationAccount = value?.id ?? value;
        this.markLoaded(WebhookReceipt.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), WebhookReceipt.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.model, this.organizationAccount);
        return this;
    }


    updateCheckoutIntent(value: any): this {
        this.checkoutIntent = value?.id ?? value;
        this.markLoaded(WebhookReceipt.__teaqlFields.CHECKOUT_INTENT_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), WebhookReceipt.__teaqlFields.CHECKOUT_INTENT_PROPERTY.model, this.checkoutIntent);
        return this;
    }

}