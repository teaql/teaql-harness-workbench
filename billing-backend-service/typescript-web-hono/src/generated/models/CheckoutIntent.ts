import { CheckException, integer32Error, EntityCreation, EntityCreationError, Decimal, decimal, Long, long, LocalTime, localTime, EntityVersion, entityVersion, nextEntityVersion, EntityKey, EntityRoot, GraphMutationSession, LoadedScalarSnapshot, MutationFieldLayout, MutationIntent, MutationTraceScope, ObjectLocation, SmartList, TeaQLDataService, UserContext } from '../../teaql-ts';
import { OrganizationAccount } from './OrganizationAccount';
import { PlanTier } from './PlanTier';
import { CheckoutState } from './CheckoutState';
import { WebhookReceipt } from './WebhookReceipt';

const teaqlConstruction = Symbol("managed entity construction");

export class CheckoutIntent {
    /** @internal Generated names shared by requests and entity state. */
    static readonly __teaqlFields = {
        ID_PROPERTY: { member: "id", model: "id" },
        ORGANIZATION_ACCOUNT_PROPERTY: { member: "organizationAccount", model: "organization_account" },
        REQUESTER_SUBJECT_PROPERTY: { member: "requesterSubject", model: "requester_subject" },
        CORRELATION_KEY_PROPERTY: { member: "correlationKey", model: "correlation_key" },
        PLAN_TIER_PROPERTY: { member: "planTier", model: "plan_tier" },
        CHECKOUT_STATE_PROPERTY: { member: "checkoutState", model: "checkout_state" },
        PRICE_KEY_PROPERTY: { member: "priceKey", model: "price_key" },
        PROVIDER_TRANSACTION_KEY_PROPERTY: { member: "providerTransactionKey", model: "provider_transaction_key" },
        CREATE_TIME_PROPERTY: { member: "createTime", model: "create_time" },
        UPDATE_TIME_PROPERTY: { member: "updateTime", model: "update_time" },
        VERSION_PROPERTY: { member: "version", model: "version" }
    } as const;

    private static teaqlTemporaryId = 0;
    private static readonly teaqlMutationFields = new MutationFieldLayout("CheckoutIntent",
        [CheckoutIntent.__teaqlFields.ID_PROPERTY.model, CheckoutIntent.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.model, CheckoutIntent.__teaqlFields.REQUESTER_SUBJECT_PROPERTY.model, CheckoutIntent.__teaqlFields.CORRELATION_KEY_PROPERTY.model, CheckoutIntent.__teaqlFields.PLAN_TIER_PROPERTY.model, CheckoutIntent.__teaqlFields.CHECKOUT_STATE_PROPERTY.model, CheckoutIntent.__teaqlFields.PRICE_KEY_PROPERTY.model, CheckoutIntent.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.model, CheckoutIntent.__teaqlFields.CREATE_TIME_PROPERTY.model, CheckoutIntent.__teaqlFields.UPDATE_TIME_PROPERTY.model, CheckoutIntent.__teaqlFields.VERSION_PROPERTY.model], { id: "immutable_field", version: "immutable_field" });
        id?: string;
        organizationAccount?: OrganizationAccount | string;
        requesterSubject?: string;
        correlationKey?: string;
        planTier?: PlanTier | string;
        checkoutState?: CheckoutState | string;
        priceKey?: string;
        providerTransactionKey?: string;
        createTime?: string;
        updateTime?: string;
        version?: EntityVersion;

    private constructor(init?: Partial<CheckoutIntent>, token?: symbol, creation = false) {
        if (token !== teaqlConstruction) throw new EntityCreationError();
        Object.defineProperty(this, "_action", { value: creation ? "Create" : "Update", writable: true, enumerable: false });
        Object.defineProperty(this, "_comment", { value: undefined, writable: true, enumerable: false });
        Object.defineProperty(this, "_fullyLoaded", { value: creation, writable: true, enumerable: false });
        Object.defineProperty(this, "_loadedFields", { value: new Set(Object.keys(init || {})), writable: true, enumerable: false });
        Object.defineProperty(this, "_root", { value: new EntityRoot(), writable: true, enumerable: false });
        Object.defineProperty(this, "_ledgerId", { value: init?.id ?? --CheckoutIntent.teaqlTemporaryId, writable: true, enumerable: false });
        Object.defineProperty(this, "_webhookReceiptList", { value: creation ? new SmartList() : SmartList.empty(), writable: true, enumerable: false });
        if (init) {
            const fields: Record<string, unknown> = { ...(init as Record<string, unknown>) };
            for (const key of ["_action", "_comment", "_fullyLoaded", "_loadedFields", "_root", "_ledgerId"]) delete fields[key];
            delete fields["webhookReceiptList"];
            Object.assign(this, fields);
            if ((init as any).organizationAccount && typeof (init as any).organizationAccount === "object") {
                this.organizationAccount = (init as any).organizationAccount instanceof OrganizationAccount
                    ? (init as any).organizationAccount
                    : OrganizationAccount.fromRecord((init as any).organizationAccount);
                this.markLoaded(CheckoutIntent.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member);
            }
            if ((init as any).planTier && typeof (init as any).planTier === "object") {
                this.planTier = (init as any).planTier instanceof PlanTier
                    ? (init as any).planTier
                    : PlanTier.fromRecord((init as any).planTier);
                this.markLoaded(CheckoutIntent.__teaqlFields.PLAN_TIER_PROPERTY.member);
            }
            if ((init as any).checkoutState && typeof (init as any).checkoutState === "object") {
                this.checkoutState = (init as any).checkoutState instanceof CheckoutState
                    ? (init as any).checkoutState
                    : CheckoutState.fromRecord((init as any).checkoutState);
                this.markLoaded(CheckoutIntent.__teaqlFields.CHECKOUT_STATE_PROPERTY.member);
            }
            if (Array.isArray((init as any).webhookReceiptList)) {
                const selected = (init as any).webhookReceiptList;
                (this as any)._webhookReceiptList = new SmartList(selected.map(
                    (child: unknown) => child instanceof WebhookReceipt
                        ? child
                        : WebhookReceipt.fromRecord(child as Record<string, unknown>),
                ), { totalCount: selected.totalCount, aggregations: selected.aggregations,
                    summary: selected.summary, facets: selected.facets, isLoaded: selected.isLoaded ?? true });
                this.markLoaded("webhookReceiptList");
            }
        }
        const key = this.teaqlEntityKey();
        if ((this as any).version !== undefined) (this as any).version = entityVersion((this as any).version);
        if ((this as any)._action === "Create") (this as any)._root.markAsNew(key);
        else if ((this as any).version !== undefined) (this as any)._root.setOriginalVersion(key, (this as any).version);
        LoadedScalarSnapshot.captureFor(this, this.teaqlMutationPayload(), key, (this as any).version,
            creation ? "creationBaseline" : "hydrated");
    }

    private teaqlEntityKey(): EntityKey { return { entity: "CheckoutIntent", id: (this as any)._ledgerId }; }
    /** @internal Restore known equal scalars after the prepared graph completes. */
    private teaqlRestoreFixedValues(values: Readonly<Record<string, unknown>>): void {
        for (const field of [{ member: CheckoutIntent.__teaqlFields.ID_PROPERTY.member, canonical: CheckoutIntent.__teaqlFields.ID_PROPERTY.model }, { member: CheckoutIntent.__teaqlFields.REQUESTER_SUBJECT_PROPERTY.member, canonical: CheckoutIntent.__teaqlFields.REQUESTER_SUBJECT_PROPERTY.model }, { member: CheckoutIntent.__teaqlFields.CORRELATION_KEY_PROPERTY.member, canonical: CheckoutIntent.__teaqlFields.CORRELATION_KEY_PROPERTY.model }, { member: CheckoutIntent.__teaqlFields.PRICE_KEY_PROPERTY.member, canonical: CheckoutIntent.__teaqlFields.PRICE_KEY_PROPERTY.model }, { member: CheckoutIntent.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.member, canonical: CheckoutIntent.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.model }, { member: CheckoutIntent.__teaqlFields.CREATE_TIME_PROPERTY.member, canonical: CheckoutIntent.__teaqlFields.CREATE_TIME_PROPERTY.model }, { member: CheckoutIntent.__teaqlFields.UPDATE_TIME_PROPERTY.member, canonical: CheckoutIntent.__teaqlFields.UPDATE_TIME_PROPERTY.model }, { member: CheckoutIntent.__teaqlFields.VERSION_PROPERTY.member, canonical: CheckoutIntent.__teaqlFields.VERSION_PROPERTY.model }]) {
            if (Object.prototype.hasOwnProperty.call(values, field.canonical)) (this as any)[field.member] = values[field.canonical];
        }
    }
    private teaqlAttachRoot(root: EntityRoot, hydration = false): this {
        if ((this as any)._root !== root) {
            root.mergeEntityFrom((this as any)._root, this.teaqlEntityKey());
            (this as any)._root = root;
        }
        for (const child of (this as any)._webhookReceiptList) child.teaqlAttachRoot(root, hydration);
        return this;
    }

    static fromRecord(record: Record<string, unknown>, root?: EntityRoot): CheckoutIntent {
        const entity = EntityCreation.hydrated(new CheckoutIntent(record as Partial<CheckoutIntent>, teaqlConstruction));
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
                .map(([key, value]) => [key, CheckoutIntent.teaqlJsonValue(value, active)]));
            const childrenWebhookReceiptList = this.webhookReceiptList();
            if (childrenWebhookReceiptList.isLoaded || childrenWebhookReceiptList.some(child =>
                (child as any)._root.hasPending((child as any).teaqlEntityKey()))) {
                payload["webhookReceiptList"] = CheckoutIntent.teaqlJsonValue(childrenWebhookReceiptList, active);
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

    static refer(id: string | number): CheckoutIntent {
        return CheckoutIntent.fromRecord({ id: String(id) });
    }

    /** @internal Generated Runtime Module fixed-ID construction capability. */
    static teaqlBootstrapNew(context: UserContext, id: string | number): CheckoutIntent {
        return EntityCreation.bootstrap(context, "CheckoutIntent", id,
            reserved => new CheckoutIntent({id: reserved} as Partial<CheckoutIntent>, teaqlConstruction, true));
    }

    /** @internal Q owns the awaited public creation entry point. */
    static teaqlCreate(context: UserContext): Promise<CheckoutIntent> {
        return EntityCreation.create(context, "CheckoutIntent",
            reserved => new CheckoutIntent({id: reserved} as Partial<CheckoutIntent>, teaqlConstruction, true));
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

    async save(context: UserContext): Promise<CheckoutIntent> {
        try {
            const intent = new MutationIntent((this as any)._comment);
            this.teaqlValidateLoadedIdentities();
            if (this.teaqlIsCancelledNew()) throw new CheckException([{ruleId: "invalid_deletion_state",
                entityType: "CheckoutIntent", location: ObjectLocation.property("id"),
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
        for (const child of (this as any)._webhookReceiptList) {
            if (child.teaqlHasPendingGraph(new Set<object>([this]))) throw new CheckException([{ruleId: "invalid_deletion_state",
                entityType: "CheckoutIntent", location: ObjectLocation.property("webhook_receipt_list"),
                message: "Cancelled new entity has pending descendants; explicit resolution is required"}]);
        }
        return true;
    }

    /** @internal Pure pending-state check; nested cancellation is not an implicit cascade. */
    private teaqlHasPendingGraph(seen = new Set<object>()): boolean {
        if (seen.has(this)) return false;
        seen.add(this);
        let pending = (this as any)._action !== "Update" || (this as any)._root.hasPending(this.teaqlEntityKey());
        for (const child of (this as any)._webhookReceiptList) pending = child.teaqlHasPendingGraph(seen) || pending;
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
        for (const child of (this as any)._webhookReceiptList) pending = child.teaqlValidateMutationOrigins(seen) || pending;
        return pending;
    }

    /** @internal Read-only first pass: no ledger attachment, FK edits or no-op shortcut. */
    private teaqlValidateLoadedIdentities(seen = new Set<object>()): void {
        if (seen.has(this)) return;
        seen.add(this);
        LoadedScalarSnapshot.forEntity(this)?.validateNativeIdentity(this.teaqlEntityKey(), this.id, this.version);
        for (const [index, child] of (this as any)._webhookReceiptList.entries()) {
            try { child.teaqlValidateLoadedIdentities(seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("webhook_receipt_list").index(index);
                throw new CheckException(error.violations.map(violation => ({ ...violation, location: violation.location.prefixedBy(prefix) })));
            }
        }
    }

    /** @internal Cancel known no-ops across the graph before any derived FK edits. */
    private teaqlDiscardRestoredGraph(graph: GraphMutationSession, seen = new Set<object>()): void {
        if (this.teaqlIsCancelledNew()) return;
        if (seen.has(this)) return;
        seen.add(this);
        graph.discardRestoredFields(CheckoutIntent.teaqlMutationFields,
            (this as any)._root, this.teaqlEntityKey(), LoadedScalarSnapshot.forEntity(this));
        for (const child of (this as any)._webhookReceiptList) child.teaqlDiscardRestoredGraph(graph, seen);
    }

    /** @internal Model-key admission precedes restoration; only intended edits may normalize FKs. */
    private teaqlNormalizeGraph(graph: GraphMutationSession, seen = new Set<object>()): void {
        if (seen.has(this)) return;
        seen.add(this);
        graph.discardRestoredFields(CheckoutIntent.teaqlMutationFields,
            (this as any)._root, this.teaqlEntityKey(), LoadedScalarSnapshot.forEntity(this));
        graph.registerSource(this, (this as any)._root, this.teaqlEntityKey(), {
            [CheckoutIntent.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.model]: "OrganizationAccount",
            [CheckoutIntent.__teaqlFields.PLAN_TIER_PROPERTY.model]: "PlanTier",
            [CheckoutIntent.__teaqlFields.CHECKOUT_STATE_PROPERTY.model]: "CheckoutState"
        }, () => ({ ...this.teaqlMutationPayload(),
            __teaql_key: this.teaqlEntityKey(), __teaql_action: (this as any)._action,
            __teaql_comment: (this as any)._comment,
            __teaql_load: {fullyLoaded: (this as any)._fullyLoaded, fields: [...(this as any)._loadedFields].sort()},
            "webhook_receipt_list": graph.sourceMembers((this as any)._webhookReceiptList)
        }));
        // Keep omitted nodes in the immutable input review, not in the write plan.
        if (this.teaqlIsCancelledNew()) return;
        for (const child of (this as any)._webhookReceiptList) {
            if (child.teaqlIsCancelledNew()) { child.teaqlNormalizeGraph(graph, seen); continue; }
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.checkoutIntent;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("checkoutIntent") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateCheckoutIntent(this);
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
        CheckoutIntent.teaqlMutationFields.validate((this as any)._root.change(this.teaqlEntityKey()), action === "Update");
        if (pending) {
            nextEntityVersion(action, LoadedScalarSnapshot.forEntity(this)?.persistedVersion);
            if (action === "Update") {
                const notLoaded = [{ member: CheckoutIntent.__teaqlFields.ID_PROPERTY.member, canonical: CheckoutIntent.__teaqlFields.ID_PROPERTY.model }, { member: CheckoutIntent.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member, canonical: CheckoutIntent.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.model }, { member: CheckoutIntent.__teaqlFields.REQUESTER_SUBJECT_PROPERTY.member, canonical: CheckoutIntent.__teaqlFields.REQUESTER_SUBJECT_PROPERTY.model }, { member: CheckoutIntent.__teaqlFields.CORRELATION_KEY_PROPERTY.member, canonical: CheckoutIntent.__teaqlFields.CORRELATION_KEY_PROPERTY.model }, { member: CheckoutIntent.__teaqlFields.PLAN_TIER_PROPERTY.member, canonical: CheckoutIntent.__teaqlFields.PLAN_TIER_PROPERTY.model }, { member: CheckoutIntent.__teaqlFields.CHECKOUT_STATE_PROPERTY.member, canonical: CheckoutIntent.__teaqlFields.CHECKOUT_STATE_PROPERTY.model }, { member: CheckoutIntent.__teaqlFields.PRICE_KEY_PROPERTY.member, canonical: CheckoutIntent.__teaqlFields.PRICE_KEY_PROPERTY.model }, { member: CheckoutIntent.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.member, canonical: CheckoutIntent.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.model }, { member: CheckoutIntent.__teaqlFields.CREATE_TIME_PROPERTY.member, canonical: CheckoutIntent.__teaqlFields.CREATE_TIME_PROPERTY.model }, { member: CheckoutIntent.__teaqlFields.UPDATE_TIME_PROPERTY.member, canonical: CheckoutIntent.__teaqlFields.UPDATE_TIME_PROPERTY.model }, { member: CheckoutIntent.__teaqlFields.VERSION_PROPERTY.member, canonical: CheckoutIntent.__teaqlFields.VERSION_PROPERTY.model }].find(field => !this.isLoaded(field.member));
                if (notLoaded) throw new CheckException([{ruleId: "invalid_type", entityType: "CheckoutIntent", location: ObjectLocation.property(notLoaded.canonical),
                    message: "Mutation requires a fully loaded entity"}]);
            }
        }
        let graphPending = pending;
        for (const [index, child] of (this as any)._webhookReceiptList.entries()) {
            try { graphPending = child.teaqlAdmitGraph(seen) || graphPending; }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("webhook_receipt_list").index(index);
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
        graph.discardRestoredFields(CheckoutIntent.teaqlMutationFields,
            (this as any)._root, this.teaqlEntityKey(), LoadedScalarSnapshot.forEntity(this));
        const pending = action !== "Update" || (this as any)._root.hasPending(this.teaqlEntityKey());
        if (action === "Update" && pending) {
            const notLoaded = [{ member: CheckoutIntent.__teaqlFields.ID_PROPERTY.member, canonical: CheckoutIntent.__teaqlFields.ID_PROPERTY.model }, { member: CheckoutIntent.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member, canonical: CheckoutIntent.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.model }, { member: CheckoutIntent.__teaqlFields.REQUESTER_SUBJECT_PROPERTY.member, canonical: CheckoutIntent.__teaqlFields.REQUESTER_SUBJECT_PROPERTY.model }, { member: CheckoutIntent.__teaqlFields.CORRELATION_KEY_PROPERTY.member, canonical: CheckoutIntent.__teaqlFields.CORRELATION_KEY_PROPERTY.model }, { member: CheckoutIntent.__teaqlFields.PLAN_TIER_PROPERTY.member, canonical: CheckoutIntent.__teaqlFields.PLAN_TIER_PROPERTY.model }, { member: CheckoutIntent.__teaqlFields.CHECKOUT_STATE_PROPERTY.member, canonical: CheckoutIntent.__teaqlFields.CHECKOUT_STATE_PROPERTY.model }, { member: CheckoutIntent.__teaqlFields.PRICE_KEY_PROPERTY.member, canonical: CheckoutIntent.__teaqlFields.PRICE_KEY_PROPERTY.model }, { member: CheckoutIntent.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.member, canonical: CheckoutIntent.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.model }, { member: CheckoutIntent.__teaqlFields.CREATE_TIME_PROPERTY.member, canonical: CheckoutIntent.__teaqlFields.CREATE_TIME_PROPERTY.model }, { member: CheckoutIntent.__teaqlFields.UPDATE_TIME_PROPERTY.member, canonical: CheckoutIntent.__teaqlFields.UPDATE_TIME_PROPERTY.model }, { member: CheckoutIntent.__teaqlFields.VERSION_PROPERTY.member, canonical: CheckoutIntent.__teaqlFields.VERSION_PROPERTY.model }]
                .find(field => !this.isLoaded(field.member));
            if (notLoaded) {
                throw new CheckException([{
                    ruleId: "invalid_type",
                    entityType: "CheckoutIntent",
                    location: ObjectLocation.property(notLoaded.canonical),
                    message: "Mutation requires a fully loaded entity",
                }]);
            }
        }
        const request = graph.request({
            entity: "CheckoutIntent", action,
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
        for (const [index, child] of (this as any)._webhookReceiptList.entries()) {
            if (child.teaqlIsCancelledNew()) continue;
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.checkoutIntent;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("checkoutIntent") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateCheckoutIntent(this);
            try { child.teaqlPreflightGraph(context, service, graph, scope, seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("webhook_receipt_list").index(index);
                throw new CheckException(context.translateCheckResults(error.violations.map(violation => ({
                    ...violation, location: violation.location.prefixedBy(prefix),
                }))));
            }
        }
    }

    /** @internal Used by generated relation cascades inside the root graph transaction. */
    async teaqlSaveWithinGraph(context: UserContext, service: TeaQLDataService, graph: GraphMutationSession, parent?: MutationTraceScope, seen = new Set<object>()): Promise<CheckoutIntent> {
        if (this.teaqlIsCancelledNew()) { graph.validatePreparedSources(); return this; }
        if (!parent) new MutationIntent((this as any)._comment);
        if (seen.has(this)) return this;
        seen.add(this);
        const action = (this as any)._action;
        const ledgerPayload = (this as any)._root.change(this.teaqlEntityKey());
        const mutation = {
            entity: "CheckoutIntent",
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
            for (const [index, child] of (this as any)._webhookReceiptList.entries()) {
                if (child.teaqlIsCancelledNew()) continue;
                child.teaqlAttachRoot((this as any)._root);
                const currentParent = child.checkoutIntent;
                if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                    && (this.id === undefined || !child.isLoaded("checkoutIntent") || (typeof currentParent === "object" && currentParent !== null
                    ? currentParent.id : currentParent) !== this.id)) child.updateCheckoutIntent(this);
                try { await child.teaqlSaveWithinGraph(context, service, graph, scope, seen); }
                catch (error) {
                    if (!(error instanceof CheckException)) throw error;
                    const prefix = ObjectLocation.property("webhook_receipt_list").index(index);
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
                for (const field of [{ member: CheckoutIntent.__teaqlFields.ID_PROPERTY.member, canonical: CheckoutIntent.__teaqlFields.ID_PROPERTY.model }, { member: CheckoutIntent.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member, canonical: CheckoutIntent.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.model }, { member: CheckoutIntent.__teaqlFields.REQUESTER_SUBJECT_PROPERTY.member, canonical: CheckoutIntent.__teaqlFields.REQUESTER_SUBJECT_PROPERTY.model }, { member: CheckoutIntent.__teaqlFields.CORRELATION_KEY_PROPERTY.member, canonical: CheckoutIntent.__teaqlFields.CORRELATION_KEY_PROPERTY.model }, { member: CheckoutIntent.__teaqlFields.PLAN_TIER_PROPERTY.member, canonical: CheckoutIntent.__teaqlFields.PLAN_TIER_PROPERTY.model }, { member: CheckoutIntent.__teaqlFields.CHECKOUT_STATE_PROPERTY.member, canonical: CheckoutIntent.__teaqlFields.CHECKOUT_STATE_PROPERTY.model }, { member: CheckoutIntent.__teaqlFields.PRICE_KEY_PROPERTY.member, canonical: CheckoutIntent.__teaqlFields.PRICE_KEY_PROPERTY.model }, { member: CheckoutIntent.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.member, canonical: CheckoutIntent.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.model }, { member: CheckoutIntent.__teaqlFields.CREATE_TIME_PROPERTY.member, canonical: CheckoutIntent.__teaqlFields.CREATE_TIME_PROPERTY.model }, { member: CheckoutIntent.__teaqlFields.UPDATE_TIME_PROPERTY.member, canonical: CheckoutIntent.__teaqlFields.UPDATE_TIME_PROPERTY.model }, { member: CheckoutIntent.__teaqlFields.VERSION_PROPERTY.member, canonical: CheckoutIntent.__teaqlFields.VERSION_PROPERTY.model }]) {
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
        for (const [index, child] of (this as any)._webhookReceiptList.entries()) {
            if (child.teaqlIsCancelledNew()) continue;
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.checkoutIntent;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("checkoutIntent") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateCheckoutIntent(this);
            try { await child.teaqlSaveWithinGraph(context, service, graph, scope, seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("webhook_receipt_list").index(index);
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
            [CheckoutIntent.__teaqlFields.ID_PROPERTY.model]: this.id,
            [CheckoutIntent.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.model]: this.organizationAccount,
            [CheckoutIntent.__teaqlFields.REQUESTER_SUBJECT_PROPERTY.model]: this.requesterSubject,
            [CheckoutIntent.__teaqlFields.CORRELATION_KEY_PROPERTY.model]: this.correlationKey,
            [CheckoutIntent.__teaqlFields.PLAN_TIER_PROPERTY.model]: this.planTier,
            [CheckoutIntent.__teaqlFields.CHECKOUT_STATE_PROPERTY.model]: this.checkoutState,
            [CheckoutIntent.__teaqlFields.PRICE_KEY_PROPERTY.model]: this.priceKey,
            [CheckoutIntent.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.model]: this.providerTransactionKey,
            [CheckoutIntent.__teaqlFields.CREATE_TIME_PROPERTY.model]: this.createTime,
            [CheckoutIntent.__teaqlFields.UPDATE_TIME_PROPERTY.model]: this.updateTime,
            [CheckoutIntent.__teaqlFields.VERSION_PROPERTY.model]: this.version
        };
    }

    private teaqlScalarSnapshot(): LoadedScalarSnapshot {
        return new LoadedScalarSnapshot(this.teaqlMutationPayload(), this.teaqlEntityKey(), (this as any).version);
    }

    updateId(value: string): this {
        this.id = value;
        this.markLoaded(CheckoutIntent.__teaqlFields.ID_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), CheckoutIntent.__teaqlFields.ID_PROPERTY.model, value);
        return this;
    }

    updateRequesterSubject(value: string): this {
        this.requesterSubject = value;
        this.markLoaded(CheckoutIntent.__teaqlFields.REQUESTER_SUBJECT_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), CheckoutIntent.__teaqlFields.REQUESTER_SUBJECT_PROPERTY.model, value);
        return this;
    }

    updateCorrelationKey(value: string): this {
        this.correlationKey = value;
        this.markLoaded(CheckoutIntent.__teaqlFields.CORRELATION_KEY_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), CheckoutIntent.__teaqlFields.CORRELATION_KEY_PROPERTY.model, value);
        return this;
    }

    updatePriceKey(value: string): this {
        this.priceKey = value;
        this.markLoaded(CheckoutIntent.__teaqlFields.PRICE_KEY_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), CheckoutIntent.__teaqlFields.PRICE_KEY_PROPERTY.model, value);
        return this;
    }

    updateProviderTransactionKey(value: string): this {
        this.providerTransactionKey = value;
        this.markLoaded(CheckoutIntent.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), CheckoutIntent.__teaqlFields.PROVIDER_TRANSACTION_KEY_PROPERTY.model, value);
        return this;
    }

    updateCreateTime(value: string): this {
        this.createTime = value;
        this.markLoaded(CheckoutIntent.__teaqlFields.CREATE_TIME_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), CheckoutIntent.__teaqlFields.CREATE_TIME_PROPERTY.model, value);
        return this;
    }

    updateUpdateTime(value: string): this {
        this.updateTime = value;
        this.markLoaded(CheckoutIntent.__teaqlFields.UPDATE_TIME_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), CheckoutIntent.__teaqlFields.UPDATE_TIME_PROPERTY.model, value);
        return this;
    }

    updateVersion(value: EntityVersion): this {
        this.version = value;
        this.markLoaded(CheckoutIntent.__teaqlFields.VERSION_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), CheckoutIntent.__teaqlFields.VERSION_PROPERTY.model, value);
        return this;
    }
    updateOrganizationAccount(value: any): this {
        this.organizationAccount = value?.id ?? value;
        this.markLoaded(CheckoutIntent.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), CheckoutIntent.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.model, this.organizationAccount);
        return this;
    }


    updatePlanTier(value: any): this {
        this.planTier = value?.id ?? value;
        this.markLoaded(CheckoutIntent.__teaqlFields.PLAN_TIER_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), CheckoutIntent.__teaqlFields.PLAN_TIER_PROPERTY.model, this.planTier);
        return this;
    }
    public updatePlanTierToFree(): CheckoutIntent {
        this.planTier = "1001";
        this.markLoaded(CheckoutIntent.__teaqlFields.PLAN_TIER_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), CheckoutIntent.__teaqlFields.PLAN_TIER_PROPERTY.model, this.planTier);
        return this;
    }
    public updatePlanTierToPlus(): CheckoutIntent {
        this.planTier = "1002";
        this.markLoaded(CheckoutIntent.__teaqlFields.PLAN_TIER_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), CheckoutIntent.__teaqlFields.PLAN_TIER_PROPERTY.model, this.planTier);
        return this;
    }
    public updatePlanTierToPro(): CheckoutIntent {
        this.planTier = "1003";
        this.markLoaded(CheckoutIntent.__teaqlFields.PLAN_TIER_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), CheckoutIntent.__teaqlFields.PLAN_TIER_PROPERTY.model, this.planTier);
        return this;
    }
    public updatePlanTierToMax(): CheckoutIntent {
        this.planTier = "1004";
        this.markLoaded(CheckoutIntent.__teaqlFields.PLAN_TIER_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), CheckoutIntent.__teaqlFields.PLAN_TIER_PROPERTY.model, this.planTier);
        return this;
    }


    updateCheckoutState(value: any): this {
        this.checkoutState = value?.id ?? value;
        this.markLoaded(CheckoutIntent.__teaqlFields.CHECKOUT_STATE_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), CheckoutIntent.__teaqlFields.CHECKOUT_STATE_PROPERTY.model, this.checkoutState);
        return this;
    }
    public updateCheckoutStateToPending(): CheckoutIntent {
        this.checkoutState = "1001";
        this.markLoaded(CheckoutIntent.__teaqlFields.CHECKOUT_STATE_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), CheckoutIntent.__teaqlFields.CHECKOUT_STATE_PROPERTY.model, this.checkoutState);
        return this;
    }
    public updateCheckoutStateToReady(): CheckoutIntent {
        this.checkoutState = "1002";
        this.markLoaded(CheckoutIntent.__teaqlFields.CHECKOUT_STATE_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), CheckoutIntent.__teaqlFields.CHECKOUT_STATE_PROPERTY.model, this.checkoutState);
        return this;
    }
    public updateCheckoutStateToCompleted(): CheckoutIntent {
        this.checkoutState = "1003";
        this.markLoaded(CheckoutIntent.__teaqlFields.CHECKOUT_STATE_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), CheckoutIntent.__teaqlFields.CHECKOUT_STATE_PROPERTY.model, this.checkoutState);
        return this;
    }
    public updateCheckoutStateToClosed(): CheckoutIntent {
        this.checkoutState = "1004";
        this.markLoaded(CheckoutIntent.__teaqlFields.CHECKOUT_STATE_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), CheckoutIntent.__teaqlFields.CHECKOUT_STATE_PROPERTY.model, this.checkoutState);
        return this;
    }

    webhookReceiptList(): SmartList<WebhookReceipt> {
        return (this as any)._webhookReceiptList;
    }
}