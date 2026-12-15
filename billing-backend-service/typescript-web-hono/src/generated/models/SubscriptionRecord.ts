import { CheckException, integer32Error, EntityCreation, EntityCreationError, Decimal, decimal, Long, long, LocalTime, localTime, EntityVersion, entityVersion, nextEntityVersion, EntityKey, EntityRoot, GraphMutationSession, LoadedScalarSnapshot, MutationFieldLayout, MutationIntent, MutationTraceScope, ObjectLocation, SmartList, TeaQLDataService, UserContext } from '../../teaql-ts';
import { OrganizationAccount } from './OrganizationAccount';
import { PlanTier } from './PlanTier';
import { OrganizationEntitlement } from './OrganizationEntitlement';
import { CancellationCommand } from './CancellationCommand';
import { RefundRequest } from './RefundRequest';
import { PlanChangeCommand } from './PlanChangeCommand';

const teaqlConstruction = Symbol("managed entity construction");

export class SubscriptionRecord {
    /** @internal Generated names shared by requests and entity state. */
    static readonly __teaqlFields = {
        ID_PROPERTY: { member: "id", model: "id" },
        ORGANIZATION_ACCOUNT_PROPERTY: { member: "organizationAccount", model: "organization_account" },
        PROVIDER_SUBSCRIPTION_KEY_PROPERTY: { member: "providerSubscriptionKey", model: "provider_subscription_key" },
        PROVIDER_CUSTOMER_KEY_PROPERTY: { member: "providerCustomerKey", model: "provider_customer_key" },
        PRICE_KEY_PROPERTY: { member: "priceKey", model: "price_key" },
        PLAN_TIER_PROPERTY: { member: "planTier", model: "plan_tier" },
        LAST_TRANSACTION_KEY_PROPERTY: { member: "lastTransactionKey", model: "last_transaction_key" },
        CREATE_TIME_PROPERTY: { member: "createTime", model: "create_time" },
        UPDATE_TIME_PROPERTY: { member: "updateTime", model: "update_time" },
        PROVIDER_CLOSED_FLAG_PROPERTY: { member: "providerClosedFlag", model: "provider_closed_flag" },
        VERSION_PROPERTY: { member: "version", model: "version" }
    } as const;

    private static teaqlTemporaryId = 0;
    private static readonly teaqlMutationFields = new MutationFieldLayout("SubscriptionRecord",
        [SubscriptionRecord.__teaqlFields.ID_PROPERTY.model, SubscriptionRecord.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.model, SubscriptionRecord.__teaqlFields.PROVIDER_SUBSCRIPTION_KEY_PROPERTY.model, SubscriptionRecord.__teaqlFields.PROVIDER_CUSTOMER_KEY_PROPERTY.model, SubscriptionRecord.__teaqlFields.PRICE_KEY_PROPERTY.model, SubscriptionRecord.__teaqlFields.PLAN_TIER_PROPERTY.model, SubscriptionRecord.__teaqlFields.LAST_TRANSACTION_KEY_PROPERTY.model, SubscriptionRecord.__teaqlFields.CREATE_TIME_PROPERTY.model, SubscriptionRecord.__teaqlFields.UPDATE_TIME_PROPERTY.model, SubscriptionRecord.__teaqlFields.PROVIDER_CLOSED_FLAG_PROPERTY.model, SubscriptionRecord.__teaqlFields.VERSION_PROPERTY.model], { id: "immutable_field", version: "immutable_field" });
        id?: string;
        organizationAccount?: OrganizationAccount | string;
        providerSubscriptionKey?: string;
        providerCustomerKey?: string;
        priceKey?: string;
        planTier?: PlanTier | string;
        lastTransactionKey?: string;
        createTime?: string;
        updateTime?: string;
        providerClosedFlag?: boolean | null;
        version?: EntityVersion;

    private constructor(init?: Partial<SubscriptionRecord>, token?: symbol, creation = false) {
        if (token !== teaqlConstruction) throw new EntityCreationError();
        Object.defineProperty(this, "_action", { value: creation ? "Create" : "Update", writable: true, enumerable: false });
        Object.defineProperty(this, "_comment", { value: undefined, writable: true, enumerable: false });
        Object.defineProperty(this, "_fullyLoaded", { value: creation, writable: true, enumerable: false });
        Object.defineProperty(this, "_loadedFields", { value: new Set(Object.keys(init || {})), writable: true, enumerable: false });
        Object.defineProperty(this, "_root", { value: new EntityRoot(), writable: true, enumerable: false });
        Object.defineProperty(this, "_ledgerId", { value: init?.id ?? --SubscriptionRecord.teaqlTemporaryId, writable: true, enumerable: false });
        Object.defineProperty(this, "_organizationEntitlementList", { value: creation ? new SmartList() : SmartList.empty(), writable: true, enumerable: false });
        Object.defineProperty(this, "_cancellationCommandList", { value: creation ? new SmartList() : SmartList.empty(), writable: true, enumerable: false });
        Object.defineProperty(this, "_refundRequestList", { value: creation ? new SmartList() : SmartList.empty(), writable: true, enumerable: false });
        Object.defineProperty(this, "_planChangeCommandList", { value: creation ? new SmartList() : SmartList.empty(), writable: true, enumerable: false });
        if (init) {
            const fields: Record<string, unknown> = { ...(init as Record<string, unknown>) };
            for (const key of ["_action", "_comment", "_fullyLoaded", "_loadedFields", "_root", "_ledgerId"]) delete fields[key];
            delete fields["organizationEntitlementList"];
            delete fields["cancellationCommandList"];
            delete fields["refundRequestList"];
            delete fields["planChangeCommandList"];
            Object.assign(this, fields);
            if ((init as any).organizationAccount && typeof (init as any).organizationAccount === "object") {
                this.organizationAccount = (init as any).organizationAccount instanceof OrganizationAccount
                    ? (init as any).organizationAccount
                    : OrganizationAccount.fromRecord((init as any).organizationAccount);
                this.markLoaded(SubscriptionRecord.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member);
            }
            if ((init as any).planTier && typeof (init as any).planTier === "object") {
                this.planTier = (init as any).planTier instanceof PlanTier
                    ? (init as any).planTier
                    : PlanTier.fromRecord((init as any).planTier);
                this.markLoaded(SubscriptionRecord.__teaqlFields.PLAN_TIER_PROPERTY.member);
            }
            if (Array.isArray((init as any).organizationEntitlementList)) {
                const selected = (init as any).organizationEntitlementList;
                (this as any)._organizationEntitlementList = new SmartList(selected.map(
                    (child: unknown) => child instanceof OrganizationEntitlement
                        ? child
                        : OrganizationEntitlement.fromRecord(child as Record<string, unknown>),
                ), { totalCount: selected.totalCount, aggregations: selected.aggregations,
                    summary: selected.summary, facets: selected.facets, isLoaded: selected.isLoaded ?? true });
                this.markLoaded("organizationEntitlementList");
            }
            if (Array.isArray((init as any).cancellationCommandList)) {
                const selected = (init as any).cancellationCommandList;
                (this as any)._cancellationCommandList = new SmartList(selected.map(
                    (child: unknown) => child instanceof CancellationCommand
                        ? child
                        : CancellationCommand.fromRecord(child as Record<string, unknown>),
                ), { totalCount: selected.totalCount, aggregations: selected.aggregations,
                    summary: selected.summary, facets: selected.facets, isLoaded: selected.isLoaded ?? true });
                this.markLoaded("cancellationCommandList");
            }
            if (Array.isArray((init as any).refundRequestList)) {
                const selected = (init as any).refundRequestList;
                (this as any)._refundRequestList = new SmartList(selected.map(
                    (child: unknown) => child instanceof RefundRequest
                        ? child
                        : RefundRequest.fromRecord(child as Record<string, unknown>),
                ), { totalCount: selected.totalCount, aggregations: selected.aggregations,
                    summary: selected.summary, facets: selected.facets, isLoaded: selected.isLoaded ?? true });
                this.markLoaded("refundRequestList");
            }
            if (Array.isArray((init as any).planChangeCommandList)) {
                const selected = (init as any).planChangeCommandList;
                (this as any)._planChangeCommandList = new SmartList(selected.map(
                    (child: unknown) => child instanceof PlanChangeCommand
                        ? child
                        : PlanChangeCommand.fromRecord(child as Record<string, unknown>),
                ), { totalCount: selected.totalCount, aggregations: selected.aggregations,
                    summary: selected.summary, facets: selected.facets, isLoaded: selected.isLoaded ?? true });
                this.markLoaded("planChangeCommandList");
            }
        }
        const key = this.teaqlEntityKey();
        if ((this as any).version !== undefined) (this as any).version = entityVersion((this as any).version);
        if ((this as any)._action === "Create") (this as any)._root.markAsNew(key);
        else if ((this as any).version !== undefined) (this as any)._root.setOriginalVersion(key, (this as any).version);
        LoadedScalarSnapshot.captureFor(this, this.teaqlMutationPayload(), key, (this as any).version,
            creation ? "creationBaseline" : "hydrated");
    }

    private teaqlEntityKey(): EntityKey { return { entity: "SubscriptionRecord", id: (this as any)._ledgerId }; }
    /** @internal Restore known equal scalars after the prepared graph completes. */
    private teaqlRestoreFixedValues(values: Readonly<Record<string, unknown>>): void {
        for (const field of [{ member: SubscriptionRecord.__teaqlFields.ID_PROPERTY.member, canonical: SubscriptionRecord.__teaqlFields.ID_PROPERTY.model }, { member: SubscriptionRecord.__teaqlFields.PROVIDER_SUBSCRIPTION_KEY_PROPERTY.member, canonical: SubscriptionRecord.__teaqlFields.PROVIDER_SUBSCRIPTION_KEY_PROPERTY.model }, { member: SubscriptionRecord.__teaqlFields.PROVIDER_CUSTOMER_KEY_PROPERTY.member, canonical: SubscriptionRecord.__teaqlFields.PROVIDER_CUSTOMER_KEY_PROPERTY.model }, { member: SubscriptionRecord.__teaqlFields.PRICE_KEY_PROPERTY.member, canonical: SubscriptionRecord.__teaqlFields.PRICE_KEY_PROPERTY.model }, { member: SubscriptionRecord.__teaqlFields.LAST_TRANSACTION_KEY_PROPERTY.member, canonical: SubscriptionRecord.__teaqlFields.LAST_TRANSACTION_KEY_PROPERTY.model }, { member: SubscriptionRecord.__teaqlFields.CREATE_TIME_PROPERTY.member, canonical: SubscriptionRecord.__teaqlFields.CREATE_TIME_PROPERTY.model }, { member: SubscriptionRecord.__teaqlFields.UPDATE_TIME_PROPERTY.member, canonical: SubscriptionRecord.__teaqlFields.UPDATE_TIME_PROPERTY.model }, { member: SubscriptionRecord.__teaqlFields.PROVIDER_CLOSED_FLAG_PROPERTY.member, canonical: SubscriptionRecord.__teaqlFields.PROVIDER_CLOSED_FLAG_PROPERTY.model }, { member: SubscriptionRecord.__teaqlFields.VERSION_PROPERTY.member, canonical: SubscriptionRecord.__teaqlFields.VERSION_PROPERTY.model }]) {
            if (Object.prototype.hasOwnProperty.call(values, field.canonical)) (this as any)[field.member] = values[field.canonical];
        }
    }
    private teaqlAttachRoot(root: EntityRoot, hydration = false): this {
        if ((this as any)._root !== root) {
            root.mergeEntityFrom((this as any)._root, this.teaqlEntityKey());
            (this as any)._root = root;
        }
        for (const child of (this as any)._organizationEntitlementList) child.teaqlAttachRoot(root, hydration);
        for (const child of (this as any)._cancellationCommandList) child.teaqlAttachRoot(root, hydration);
        for (const child of (this as any)._refundRequestList) child.teaqlAttachRoot(root, hydration);
        for (const child of (this as any)._planChangeCommandList) child.teaqlAttachRoot(root, hydration);
        return this;
    }

    static fromRecord(record: Record<string, unknown>, root?: EntityRoot): SubscriptionRecord {
        const entity = EntityCreation.hydrated(new SubscriptionRecord(record as Partial<SubscriptionRecord>, teaqlConstruction));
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
                .map(([key, value]) => [key, SubscriptionRecord.teaqlJsonValue(value, active)]));
            const childrenOrganizationEntitlementList = this.organizationEntitlementList();
            if (childrenOrganizationEntitlementList.isLoaded || childrenOrganizationEntitlementList.some(child =>
                (child as any)._root.hasPending((child as any).teaqlEntityKey()))) {
                payload["organizationEntitlementList"] = SubscriptionRecord.teaqlJsonValue(childrenOrganizationEntitlementList, active);
            }
            const childrenCancellationCommandList = this.cancellationCommandList();
            if (childrenCancellationCommandList.isLoaded || childrenCancellationCommandList.some(child =>
                (child as any)._root.hasPending((child as any).teaqlEntityKey()))) {
                payload["cancellationCommandList"] = SubscriptionRecord.teaqlJsonValue(childrenCancellationCommandList, active);
            }
            const childrenRefundRequestList = this.refundRequestList();
            if (childrenRefundRequestList.isLoaded || childrenRefundRequestList.some(child =>
                (child as any)._root.hasPending((child as any).teaqlEntityKey()))) {
                payload["refundRequestList"] = SubscriptionRecord.teaqlJsonValue(childrenRefundRequestList, active);
            }
            const childrenPlanChangeCommandList = this.planChangeCommandList();
            if (childrenPlanChangeCommandList.isLoaded || childrenPlanChangeCommandList.some(child =>
                (child as any)._root.hasPending((child as any).teaqlEntityKey()))) {
                payload["planChangeCommandList"] = SubscriptionRecord.teaqlJsonValue(childrenPlanChangeCommandList, active);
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

    static refer(id: string | number): SubscriptionRecord {
        return SubscriptionRecord.fromRecord({ id: String(id) });
    }

    /** @internal Generated Runtime Module fixed-ID construction capability. */
    static teaqlBootstrapNew(context: UserContext, id: string | number): SubscriptionRecord {
        return EntityCreation.bootstrap(context, "SubscriptionRecord", id,
            reserved => new SubscriptionRecord({id: reserved} as Partial<SubscriptionRecord>, teaqlConstruction, true));
    }

    /** @internal Q owns the awaited public creation entry point. */
    static teaqlCreate(context: UserContext): Promise<SubscriptionRecord> {
        return EntityCreation.create(context, "SubscriptionRecord",
            reserved => new SubscriptionRecord({id: reserved} as Partial<SubscriptionRecord>, teaqlConstruction, true));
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

    async save(context: UserContext): Promise<SubscriptionRecord> {
        try {
            const intent = new MutationIntent((this as any)._comment);
            this.teaqlValidateLoadedIdentities();
            if (this.teaqlIsCancelledNew()) throw new CheckException([{ruleId: "invalid_deletion_state",
                entityType: "SubscriptionRecord", location: ObjectLocation.property("id"),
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
        for (const child of (this as any)._organizationEntitlementList) {
            if (child.teaqlHasPendingGraph(new Set<object>([this]))) throw new CheckException([{ruleId: "invalid_deletion_state",
                entityType: "SubscriptionRecord", location: ObjectLocation.property("organization_entitlement_list"),
                message: "Cancelled new entity has pending descendants; explicit resolution is required"}]);
        }
        for (const child of (this as any)._cancellationCommandList) {
            if (child.teaqlHasPendingGraph(new Set<object>([this]))) throw new CheckException([{ruleId: "invalid_deletion_state",
                entityType: "SubscriptionRecord", location: ObjectLocation.property("cancellation_command_list"),
                message: "Cancelled new entity has pending descendants; explicit resolution is required"}]);
        }
        for (const child of (this as any)._refundRequestList) {
            if (child.teaqlHasPendingGraph(new Set<object>([this]))) throw new CheckException([{ruleId: "invalid_deletion_state",
                entityType: "SubscriptionRecord", location: ObjectLocation.property("refund_request_list"),
                message: "Cancelled new entity has pending descendants; explicit resolution is required"}]);
        }
        for (const child of (this as any)._planChangeCommandList) {
            if (child.teaqlHasPendingGraph(new Set<object>([this]))) throw new CheckException([{ruleId: "invalid_deletion_state",
                entityType: "SubscriptionRecord", location: ObjectLocation.property("plan_change_command_list"),
                message: "Cancelled new entity has pending descendants; explicit resolution is required"}]);
        }
        return true;
    }

    /** @internal Pure pending-state check; nested cancellation is not an implicit cascade. */
    private teaqlHasPendingGraph(seen = new Set<object>()): boolean {
        if (seen.has(this)) return false;
        seen.add(this);
        let pending = (this as any)._action !== "Update" || (this as any)._root.hasPending(this.teaqlEntityKey());
        for (const child of (this as any)._organizationEntitlementList) pending = child.teaqlHasPendingGraph(seen) || pending;
        for (const child of (this as any)._cancellationCommandList) pending = child.teaqlHasPendingGraph(seen) || pending;
        for (const child of (this as any)._refundRequestList) pending = child.teaqlHasPendingGraph(seen) || pending;
        for (const child of (this as any)._planChangeCommandList) pending = child.teaqlHasPendingGraph(seen) || pending;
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
        for (const child of (this as any)._organizationEntitlementList) pending = child.teaqlValidateMutationOrigins(seen) || pending;
        for (const child of (this as any)._cancellationCommandList) pending = child.teaqlValidateMutationOrigins(seen) || pending;
        for (const child of (this as any)._refundRequestList) pending = child.teaqlValidateMutationOrigins(seen) || pending;
        for (const child of (this as any)._planChangeCommandList) pending = child.teaqlValidateMutationOrigins(seen) || pending;
        return pending;
    }

    /** @internal Read-only first pass: no ledger attachment, FK edits or no-op shortcut. */
    private teaqlValidateLoadedIdentities(seen = new Set<object>()): void {
        if (seen.has(this)) return;
        seen.add(this);
        LoadedScalarSnapshot.forEntity(this)?.validateNativeIdentity(this.teaqlEntityKey(), this.id, this.version);
        for (const [index, child] of (this as any)._organizationEntitlementList.entries()) {
            try { child.teaqlValidateLoadedIdentities(seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("organization_entitlement_list").index(index);
                throw new CheckException(error.violations.map(violation => ({ ...violation, location: violation.location.prefixedBy(prefix) })));
            }
        }
        for (const [index, child] of (this as any)._cancellationCommandList.entries()) {
            try { child.teaqlValidateLoadedIdentities(seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("cancellation_command_list").index(index);
                throw new CheckException(error.violations.map(violation => ({ ...violation, location: violation.location.prefixedBy(prefix) })));
            }
        }
        for (const [index, child] of (this as any)._refundRequestList.entries()) {
            try { child.teaqlValidateLoadedIdentities(seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("refund_request_list").index(index);
                throw new CheckException(error.violations.map(violation => ({ ...violation, location: violation.location.prefixedBy(prefix) })));
            }
        }
        for (const [index, child] of (this as any)._planChangeCommandList.entries()) {
            try { child.teaqlValidateLoadedIdentities(seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("plan_change_command_list").index(index);
                throw new CheckException(error.violations.map(violation => ({ ...violation, location: violation.location.prefixedBy(prefix) })));
            }
        }
    }

    /** @internal Cancel known no-ops across the graph before any derived FK edits. */
    private teaqlDiscardRestoredGraph(graph: GraphMutationSession, seen = new Set<object>()): void {
        if (this.teaqlIsCancelledNew()) return;
        if (seen.has(this)) return;
        seen.add(this);
        graph.discardRestoredFields(SubscriptionRecord.teaqlMutationFields,
            (this as any)._root, this.teaqlEntityKey(), LoadedScalarSnapshot.forEntity(this));
        for (const child of (this as any)._organizationEntitlementList) child.teaqlDiscardRestoredGraph(graph, seen);
        for (const child of (this as any)._cancellationCommandList) child.teaqlDiscardRestoredGraph(graph, seen);
        for (const child of (this as any)._refundRequestList) child.teaqlDiscardRestoredGraph(graph, seen);
        for (const child of (this as any)._planChangeCommandList) child.teaqlDiscardRestoredGraph(graph, seen);
    }

    /** @internal Model-key admission precedes restoration; only intended edits may normalize FKs. */
    private teaqlNormalizeGraph(graph: GraphMutationSession, seen = new Set<object>()): void {
        if (seen.has(this)) return;
        seen.add(this);
        graph.discardRestoredFields(SubscriptionRecord.teaqlMutationFields,
            (this as any)._root, this.teaqlEntityKey(), LoadedScalarSnapshot.forEntity(this));
        graph.registerSource(this, (this as any)._root, this.teaqlEntityKey(), {
            [SubscriptionRecord.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.model]: "OrganizationAccount",
            [SubscriptionRecord.__teaqlFields.PLAN_TIER_PROPERTY.model]: "PlanTier"
        }, () => ({ ...this.teaqlMutationPayload(),
            __teaql_key: this.teaqlEntityKey(), __teaql_action: (this as any)._action,
            __teaql_comment: (this as any)._comment,
            __teaql_load: {fullyLoaded: (this as any)._fullyLoaded, fields: [...(this as any)._loadedFields].sort()},
            "organization_entitlement_list": graph.sourceMembers((this as any)._organizationEntitlementList),
            "cancellation_command_list": graph.sourceMembers((this as any)._cancellationCommandList),
            "refund_request_list": graph.sourceMembers((this as any)._refundRequestList),
            "plan_change_command_list": graph.sourceMembers((this as any)._planChangeCommandList)
        }));
        // Keep omitted nodes in the immutable input review, not in the write plan.
        if (this.teaqlIsCancelledNew()) return;
        for (const child of (this as any)._organizationEntitlementList) {
            if (child.teaqlIsCancelledNew()) { child.teaqlNormalizeGraph(graph, seen); continue; }
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.subscriptionRecord;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("subscriptionRecord") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateSubscriptionRecord(this);
            child.teaqlNormalizeGraph(graph, seen);
        }
        for (const child of (this as any)._cancellationCommandList) {
            if (child.teaqlIsCancelledNew()) { child.teaqlNormalizeGraph(graph, seen); continue; }
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.subscriptionRecord;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("subscriptionRecord") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateSubscriptionRecord(this);
            child.teaqlNormalizeGraph(graph, seen);
        }
        for (const child of (this as any)._refundRequestList) {
            if (child.teaqlIsCancelledNew()) { child.teaqlNormalizeGraph(graph, seen); continue; }
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.subscriptionRecord;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("subscriptionRecord") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateSubscriptionRecord(this);
            child.teaqlNormalizeGraph(graph, seen);
        }
        for (const child of (this as any)._planChangeCommandList) {
            if (child.teaqlIsCancelledNew()) { child.teaqlNormalizeGraph(graph, seen); continue; }
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.subscriptionRecord;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("subscriptionRecord") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateSubscriptionRecord(this);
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
        SubscriptionRecord.teaqlMutationFields.validate((this as any)._root.change(this.teaqlEntityKey()), action === "Update");
        if (pending) {
            nextEntityVersion(action, LoadedScalarSnapshot.forEntity(this)?.persistedVersion);
            if (action === "Update") {
                const notLoaded = [{ member: SubscriptionRecord.__teaqlFields.ID_PROPERTY.member, canonical: SubscriptionRecord.__teaqlFields.ID_PROPERTY.model }, { member: SubscriptionRecord.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member, canonical: SubscriptionRecord.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.model }, { member: SubscriptionRecord.__teaqlFields.PROVIDER_SUBSCRIPTION_KEY_PROPERTY.member, canonical: SubscriptionRecord.__teaqlFields.PROVIDER_SUBSCRIPTION_KEY_PROPERTY.model }, { member: SubscriptionRecord.__teaqlFields.PROVIDER_CUSTOMER_KEY_PROPERTY.member, canonical: SubscriptionRecord.__teaqlFields.PROVIDER_CUSTOMER_KEY_PROPERTY.model }, { member: SubscriptionRecord.__teaqlFields.PRICE_KEY_PROPERTY.member, canonical: SubscriptionRecord.__teaqlFields.PRICE_KEY_PROPERTY.model }, { member: SubscriptionRecord.__teaqlFields.PLAN_TIER_PROPERTY.member, canonical: SubscriptionRecord.__teaqlFields.PLAN_TIER_PROPERTY.model }, { member: SubscriptionRecord.__teaqlFields.LAST_TRANSACTION_KEY_PROPERTY.member, canonical: SubscriptionRecord.__teaqlFields.LAST_TRANSACTION_KEY_PROPERTY.model }, { member: SubscriptionRecord.__teaqlFields.CREATE_TIME_PROPERTY.member, canonical: SubscriptionRecord.__teaqlFields.CREATE_TIME_PROPERTY.model }, { member: SubscriptionRecord.__teaqlFields.UPDATE_TIME_PROPERTY.member, canonical: SubscriptionRecord.__teaqlFields.UPDATE_TIME_PROPERTY.model }, { member: SubscriptionRecord.__teaqlFields.PROVIDER_CLOSED_FLAG_PROPERTY.member, canonical: SubscriptionRecord.__teaqlFields.PROVIDER_CLOSED_FLAG_PROPERTY.model }, { member: SubscriptionRecord.__teaqlFields.VERSION_PROPERTY.member, canonical: SubscriptionRecord.__teaqlFields.VERSION_PROPERTY.model }].find(field => !this.isLoaded(field.member));
                if (notLoaded) throw new CheckException([{ruleId: "invalid_type", entityType: "SubscriptionRecord", location: ObjectLocation.property(notLoaded.canonical),
                    message: "Mutation requires a fully loaded entity"}]);
            }
        }
        let graphPending = pending;
        for (const [index, child] of (this as any)._organizationEntitlementList.entries()) {
            try { graphPending = child.teaqlAdmitGraph(seen) || graphPending; }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("organization_entitlement_list").index(index);
                throw new CheckException(error.violations.map(violation => ({ ...violation, location: violation.location.prefixedBy(prefix) })));
            }
        }
        for (const [index, child] of (this as any)._cancellationCommandList.entries()) {
            try { graphPending = child.teaqlAdmitGraph(seen) || graphPending; }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("cancellation_command_list").index(index);
                throw new CheckException(error.violations.map(violation => ({ ...violation, location: violation.location.prefixedBy(prefix) })));
            }
        }
        for (const [index, child] of (this as any)._refundRequestList.entries()) {
            try { graphPending = child.teaqlAdmitGraph(seen) || graphPending; }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("refund_request_list").index(index);
                throw new CheckException(error.violations.map(violation => ({ ...violation, location: violation.location.prefixedBy(prefix) })));
            }
        }
        for (const [index, child] of (this as any)._planChangeCommandList.entries()) {
            try { graphPending = child.teaqlAdmitGraph(seen) || graphPending; }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("plan_change_command_list").index(index);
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
        graph.discardRestoredFields(SubscriptionRecord.teaqlMutationFields,
            (this as any)._root, this.teaqlEntityKey(), LoadedScalarSnapshot.forEntity(this));
        const pending = action !== "Update" || (this as any)._root.hasPending(this.teaqlEntityKey());
        if (action === "Update" && pending) {
            const notLoaded = [{ member: SubscriptionRecord.__teaqlFields.ID_PROPERTY.member, canonical: SubscriptionRecord.__teaqlFields.ID_PROPERTY.model }, { member: SubscriptionRecord.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member, canonical: SubscriptionRecord.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.model }, { member: SubscriptionRecord.__teaqlFields.PROVIDER_SUBSCRIPTION_KEY_PROPERTY.member, canonical: SubscriptionRecord.__teaqlFields.PROVIDER_SUBSCRIPTION_KEY_PROPERTY.model }, { member: SubscriptionRecord.__teaqlFields.PROVIDER_CUSTOMER_KEY_PROPERTY.member, canonical: SubscriptionRecord.__teaqlFields.PROVIDER_CUSTOMER_KEY_PROPERTY.model }, { member: SubscriptionRecord.__teaqlFields.PRICE_KEY_PROPERTY.member, canonical: SubscriptionRecord.__teaqlFields.PRICE_KEY_PROPERTY.model }, { member: SubscriptionRecord.__teaqlFields.PLAN_TIER_PROPERTY.member, canonical: SubscriptionRecord.__teaqlFields.PLAN_TIER_PROPERTY.model }, { member: SubscriptionRecord.__teaqlFields.LAST_TRANSACTION_KEY_PROPERTY.member, canonical: SubscriptionRecord.__teaqlFields.LAST_TRANSACTION_KEY_PROPERTY.model }, { member: SubscriptionRecord.__teaqlFields.CREATE_TIME_PROPERTY.member, canonical: SubscriptionRecord.__teaqlFields.CREATE_TIME_PROPERTY.model }, { member: SubscriptionRecord.__teaqlFields.UPDATE_TIME_PROPERTY.member, canonical: SubscriptionRecord.__teaqlFields.UPDATE_TIME_PROPERTY.model }, { member: SubscriptionRecord.__teaqlFields.PROVIDER_CLOSED_FLAG_PROPERTY.member, canonical: SubscriptionRecord.__teaqlFields.PROVIDER_CLOSED_FLAG_PROPERTY.model }, { member: SubscriptionRecord.__teaqlFields.VERSION_PROPERTY.member, canonical: SubscriptionRecord.__teaqlFields.VERSION_PROPERTY.model }]
                .find(field => !this.isLoaded(field.member));
            if (notLoaded) {
                throw new CheckException([{
                    ruleId: "invalid_type",
                    entityType: "SubscriptionRecord",
                    location: ObjectLocation.property(notLoaded.canonical),
                    message: "Mutation requires a fully loaded entity",
                }]);
            }
        }
        const request = graph.request({
            entity: "SubscriptionRecord", action,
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
        for (const [index, child] of (this as any)._organizationEntitlementList.entries()) {
            if (child.teaqlIsCancelledNew()) continue;
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.subscriptionRecord;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("subscriptionRecord") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateSubscriptionRecord(this);
            try { child.teaqlPreflightGraph(context, service, graph, scope, seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("organization_entitlement_list").index(index);
                throw new CheckException(context.translateCheckResults(error.violations.map(violation => ({
                    ...violation, location: violation.location.prefixedBy(prefix),
                }))));
            }
        }
        for (const [index, child] of (this as any)._cancellationCommandList.entries()) {
            if (child.teaqlIsCancelledNew()) continue;
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.subscriptionRecord;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("subscriptionRecord") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateSubscriptionRecord(this);
            try { child.teaqlPreflightGraph(context, service, graph, scope, seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("cancellation_command_list").index(index);
                throw new CheckException(context.translateCheckResults(error.violations.map(violation => ({
                    ...violation, location: violation.location.prefixedBy(prefix),
                }))));
            }
        }
        for (const [index, child] of (this as any)._refundRequestList.entries()) {
            if (child.teaqlIsCancelledNew()) continue;
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.subscriptionRecord;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("subscriptionRecord") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateSubscriptionRecord(this);
            try { child.teaqlPreflightGraph(context, service, graph, scope, seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("refund_request_list").index(index);
                throw new CheckException(context.translateCheckResults(error.violations.map(violation => ({
                    ...violation, location: violation.location.prefixedBy(prefix),
                }))));
            }
        }
        for (const [index, child] of (this as any)._planChangeCommandList.entries()) {
            if (child.teaqlIsCancelledNew()) continue;
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.subscriptionRecord;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("subscriptionRecord") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateSubscriptionRecord(this);
            try { child.teaqlPreflightGraph(context, service, graph, scope, seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("plan_change_command_list").index(index);
                throw new CheckException(context.translateCheckResults(error.violations.map(violation => ({
                    ...violation, location: violation.location.prefixedBy(prefix),
                }))));
            }
        }
    }

    /** @internal Used by generated relation cascades inside the root graph transaction. */
    async teaqlSaveWithinGraph(context: UserContext, service: TeaQLDataService, graph: GraphMutationSession, parent?: MutationTraceScope, seen = new Set<object>()): Promise<SubscriptionRecord> {
        if (this.teaqlIsCancelledNew()) { graph.validatePreparedSources(); return this; }
        if (!parent) new MutationIntent((this as any)._comment);
        if (seen.has(this)) return this;
        seen.add(this);
        const action = (this as any)._action;
        const ledgerPayload = (this as any)._root.change(this.teaqlEntityKey());
        const mutation = {
            entity: "SubscriptionRecord",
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
            for (const [index, child] of (this as any)._organizationEntitlementList.entries()) {
                if (child.teaqlIsCancelledNew()) continue;
                child.teaqlAttachRoot((this as any)._root);
                const currentParent = child.subscriptionRecord;
                if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                    && (this.id === undefined || !child.isLoaded("subscriptionRecord") || (typeof currentParent === "object" && currentParent !== null
                    ? currentParent.id : currentParent) !== this.id)) child.updateSubscriptionRecord(this);
                try { await child.teaqlSaveWithinGraph(context, service, graph, scope, seen); }
                catch (error) {
                    if (!(error instanceof CheckException)) throw error;
                    const prefix = ObjectLocation.property("organization_entitlement_list").index(index);
                    throw new CheckException(context.translateCheckResults(error.violations.map(violation => ({
                        ...violation, location: violation.location.prefixedBy(prefix),
                    }))));
                }
            }
            for (const [index, child] of (this as any)._cancellationCommandList.entries()) {
                if (child.teaqlIsCancelledNew()) continue;
                child.teaqlAttachRoot((this as any)._root);
                const currentParent = child.subscriptionRecord;
                if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                    && (this.id === undefined || !child.isLoaded("subscriptionRecord") || (typeof currentParent === "object" && currentParent !== null
                    ? currentParent.id : currentParent) !== this.id)) child.updateSubscriptionRecord(this);
                try { await child.teaqlSaveWithinGraph(context, service, graph, scope, seen); }
                catch (error) {
                    if (!(error instanceof CheckException)) throw error;
                    const prefix = ObjectLocation.property("cancellation_command_list").index(index);
                    throw new CheckException(context.translateCheckResults(error.violations.map(violation => ({
                        ...violation, location: violation.location.prefixedBy(prefix),
                    }))));
                }
            }
            for (const [index, child] of (this as any)._refundRequestList.entries()) {
                if (child.teaqlIsCancelledNew()) continue;
                child.teaqlAttachRoot((this as any)._root);
                const currentParent = child.subscriptionRecord;
                if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                    && (this.id === undefined || !child.isLoaded("subscriptionRecord") || (typeof currentParent === "object" && currentParent !== null
                    ? currentParent.id : currentParent) !== this.id)) child.updateSubscriptionRecord(this);
                try { await child.teaqlSaveWithinGraph(context, service, graph, scope, seen); }
                catch (error) {
                    if (!(error instanceof CheckException)) throw error;
                    const prefix = ObjectLocation.property("refund_request_list").index(index);
                    throw new CheckException(context.translateCheckResults(error.violations.map(violation => ({
                        ...violation, location: violation.location.prefixedBy(prefix),
                    }))));
                }
            }
            for (const [index, child] of (this as any)._planChangeCommandList.entries()) {
                if (child.teaqlIsCancelledNew()) continue;
                child.teaqlAttachRoot((this as any)._root);
                const currentParent = child.subscriptionRecord;
                if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                    && (this.id === undefined || !child.isLoaded("subscriptionRecord") || (typeof currentParent === "object" && currentParent !== null
                    ? currentParent.id : currentParent) !== this.id)) child.updateSubscriptionRecord(this);
                try { await child.teaqlSaveWithinGraph(context, service, graph, scope, seen); }
                catch (error) {
                    if (!(error instanceof CheckException)) throw error;
                    const prefix = ObjectLocation.property("plan_change_command_list").index(index);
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
                for (const field of [{ member: SubscriptionRecord.__teaqlFields.ID_PROPERTY.member, canonical: SubscriptionRecord.__teaqlFields.ID_PROPERTY.model }, { member: SubscriptionRecord.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member, canonical: SubscriptionRecord.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.model }, { member: SubscriptionRecord.__teaqlFields.PROVIDER_SUBSCRIPTION_KEY_PROPERTY.member, canonical: SubscriptionRecord.__teaqlFields.PROVIDER_SUBSCRIPTION_KEY_PROPERTY.model }, { member: SubscriptionRecord.__teaqlFields.PROVIDER_CUSTOMER_KEY_PROPERTY.member, canonical: SubscriptionRecord.__teaqlFields.PROVIDER_CUSTOMER_KEY_PROPERTY.model }, { member: SubscriptionRecord.__teaqlFields.PRICE_KEY_PROPERTY.member, canonical: SubscriptionRecord.__teaqlFields.PRICE_KEY_PROPERTY.model }, { member: SubscriptionRecord.__teaqlFields.PLAN_TIER_PROPERTY.member, canonical: SubscriptionRecord.__teaqlFields.PLAN_TIER_PROPERTY.model }, { member: SubscriptionRecord.__teaqlFields.LAST_TRANSACTION_KEY_PROPERTY.member, canonical: SubscriptionRecord.__teaqlFields.LAST_TRANSACTION_KEY_PROPERTY.model }, { member: SubscriptionRecord.__teaqlFields.CREATE_TIME_PROPERTY.member, canonical: SubscriptionRecord.__teaqlFields.CREATE_TIME_PROPERTY.model }, { member: SubscriptionRecord.__teaqlFields.UPDATE_TIME_PROPERTY.member, canonical: SubscriptionRecord.__teaqlFields.UPDATE_TIME_PROPERTY.model }, { member: SubscriptionRecord.__teaqlFields.PROVIDER_CLOSED_FLAG_PROPERTY.member, canonical: SubscriptionRecord.__teaqlFields.PROVIDER_CLOSED_FLAG_PROPERTY.model }, { member: SubscriptionRecord.__teaqlFields.VERSION_PROPERTY.member, canonical: SubscriptionRecord.__teaqlFields.VERSION_PROPERTY.model }]) {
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
        for (const [index, child] of (this as any)._organizationEntitlementList.entries()) {
            if (child.teaqlIsCancelledNew()) continue;
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.subscriptionRecord;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("subscriptionRecord") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateSubscriptionRecord(this);
            try { await child.teaqlSaveWithinGraph(context, service, graph, scope, seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("organization_entitlement_list").index(index);
                throw new CheckException(context.translateCheckResults(error.violations.map(violation => ({
                    ...violation, location: violation.location.prefixedBy(prefix),
                }))));
            }
        }
        for (const [index, child] of (this as any)._cancellationCommandList.entries()) {
            if (child.teaqlIsCancelledNew()) continue;
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.subscriptionRecord;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("subscriptionRecord") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateSubscriptionRecord(this);
            try { await child.teaqlSaveWithinGraph(context, service, graph, scope, seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("cancellation_command_list").index(index);
                throw new CheckException(context.translateCheckResults(error.violations.map(violation => ({
                    ...violation, location: violation.location.prefixedBy(prefix),
                }))));
            }
        }
        for (const [index, child] of (this as any)._refundRequestList.entries()) {
            if (child.teaqlIsCancelledNew()) continue;
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.subscriptionRecord;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("subscriptionRecord") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateSubscriptionRecord(this);
            try { await child.teaqlSaveWithinGraph(context, service, graph, scope, seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("refund_request_list").index(index);
                throw new CheckException(context.translateCheckResults(error.violations.map(violation => ({
                    ...violation, location: violation.location.prefixedBy(prefix),
                }))));
            }
        }
        for (const [index, child] of (this as any)._planChangeCommandList.entries()) {
            if (child.teaqlIsCancelledNew()) continue;
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.subscriptionRecord;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("subscriptionRecord") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateSubscriptionRecord(this);
            try { await child.teaqlSaveWithinGraph(context, service, graph, scope, seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("plan_change_command_list").index(index);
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
            [SubscriptionRecord.__teaqlFields.ID_PROPERTY.model]: this.id,
            [SubscriptionRecord.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.model]: this.organizationAccount,
            [SubscriptionRecord.__teaqlFields.PROVIDER_SUBSCRIPTION_KEY_PROPERTY.model]: this.providerSubscriptionKey,
            [SubscriptionRecord.__teaqlFields.PROVIDER_CUSTOMER_KEY_PROPERTY.model]: this.providerCustomerKey,
            [SubscriptionRecord.__teaqlFields.PRICE_KEY_PROPERTY.model]: this.priceKey,
            [SubscriptionRecord.__teaqlFields.PLAN_TIER_PROPERTY.model]: this.planTier,
            [SubscriptionRecord.__teaqlFields.LAST_TRANSACTION_KEY_PROPERTY.model]: this.lastTransactionKey,
            [SubscriptionRecord.__teaqlFields.CREATE_TIME_PROPERTY.model]: this.createTime,
            [SubscriptionRecord.__teaqlFields.UPDATE_TIME_PROPERTY.model]: this.updateTime,
            [SubscriptionRecord.__teaqlFields.PROVIDER_CLOSED_FLAG_PROPERTY.model]: this.providerClosedFlag,
            [SubscriptionRecord.__teaqlFields.VERSION_PROPERTY.model]: this.version
        };
    }

    private teaqlScalarSnapshot(): LoadedScalarSnapshot {
        return new LoadedScalarSnapshot(this.teaqlMutationPayload(), this.teaqlEntityKey(), (this as any).version);
    }

    updateId(value: string): this {
        this.id = value;
        this.markLoaded(SubscriptionRecord.__teaqlFields.ID_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), SubscriptionRecord.__teaqlFields.ID_PROPERTY.model, value);
        return this;
    }

    updateProviderSubscriptionKey(value: string): this {
        this.providerSubscriptionKey = value;
        this.markLoaded(SubscriptionRecord.__teaqlFields.PROVIDER_SUBSCRIPTION_KEY_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), SubscriptionRecord.__teaqlFields.PROVIDER_SUBSCRIPTION_KEY_PROPERTY.model, value);
        return this;
    }

    updateProviderCustomerKey(value: string): this {
        this.providerCustomerKey = value;
        this.markLoaded(SubscriptionRecord.__teaqlFields.PROVIDER_CUSTOMER_KEY_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), SubscriptionRecord.__teaqlFields.PROVIDER_CUSTOMER_KEY_PROPERTY.model, value);
        return this;
    }

    updatePriceKey(value: string): this {
        this.priceKey = value;
        this.markLoaded(SubscriptionRecord.__teaqlFields.PRICE_KEY_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), SubscriptionRecord.__teaqlFields.PRICE_KEY_PROPERTY.model, value);
        return this;
    }

    updateLastTransactionKey(value: string): this {
        this.lastTransactionKey = value;
        this.markLoaded(SubscriptionRecord.__teaqlFields.LAST_TRANSACTION_KEY_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), SubscriptionRecord.__teaqlFields.LAST_TRANSACTION_KEY_PROPERTY.model, value);
        return this;
    }

    updateCreateTime(value: string): this {
        this.createTime = value;
        this.markLoaded(SubscriptionRecord.__teaqlFields.CREATE_TIME_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), SubscriptionRecord.__teaqlFields.CREATE_TIME_PROPERTY.model, value);
        return this;
    }

    updateUpdateTime(value: string): this {
        this.updateTime = value;
        this.markLoaded(SubscriptionRecord.__teaqlFields.UPDATE_TIME_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), SubscriptionRecord.__teaqlFields.UPDATE_TIME_PROPERTY.model, value);
        return this;
    }

    updateProviderClosedFlag(value: boolean | null): this {
        this.providerClosedFlag = value;
        this.markLoaded(SubscriptionRecord.__teaqlFields.PROVIDER_CLOSED_FLAG_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), SubscriptionRecord.__teaqlFields.PROVIDER_CLOSED_FLAG_PROPERTY.model, value);
        return this;
    }

    updateVersion(value: EntityVersion): this {
        this.version = value;
        this.markLoaded(SubscriptionRecord.__teaqlFields.VERSION_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), SubscriptionRecord.__teaqlFields.VERSION_PROPERTY.model, value);
        return this;
    }
    updateOrganizationAccount(value: any): this {
        this.organizationAccount = value?.id ?? value;
        this.markLoaded(SubscriptionRecord.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), SubscriptionRecord.__teaqlFields.ORGANIZATION_ACCOUNT_PROPERTY.model, this.organizationAccount);
        return this;
    }


    updatePlanTier(value: any): this {
        this.planTier = value?.id ?? value;
        this.markLoaded(SubscriptionRecord.__teaqlFields.PLAN_TIER_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), SubscriptionRecord.__teaqlFields.PLAN_TIER_PROPERTY.model, this.planTier);
        return this;
    }
    public updatePlanTierToFree(): SubscriptionRecord {
        this.planTier = "1001";
        this.markLoaded(SubscriptionRecord.__teaqlFields.PLAN_TIER_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), SubscriptionRecord.__teaqlFields.PLAN_TIER_PROPERTY.model, this.planTier);
        return this;
    }
    public updatePlanTierToPlus(): SubscriptionRecord {
        this.planTier = "1002";
        this.markLoaded(SubscriptionRecord.__teaqlFields.PLAN_TIER_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), SubscriptionRecord.__teaqlFields.PLAN_TIER_PROPERTY.model, this.planTier);
        return this;
    }
    public updatePlanTierToPro(): SubscriptionRecord {
        this.planTier = "1003";
        this.markLoaded(SubscriptionRecord.__teaqlFields.PLAN_TIER_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), SubscriptionRecord.__teaqlFields.PLAN_TIER_PROPERTY.model, this.planTier);
        return this;
    }
    public updatePlanTierToMax(): SubscriptionRecord {
        this.planTier = "1004";
        this.markLoaded(SubscriptionRecord.__teaqlFields.PLAN_TIER_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), SubscriptionRecord.__teaqlFields.PLAN_TIER_PROPERTY.model, this.planTier);
        return this;
    }

    organizationEntitlementList(): SmartList<OrganizationEntitlement> {
        return (this as any)._organizationEntitlementList;
    }

    cancellationCommandList(): SmartList<CancellationCommand> {
        return (this as any)._cancellationCommandList;
    }

    refundRequestList(): SmartList<RefundRequest> {
        return (this as any)._refundRequestList;
    }

    planChangeCommandList(): SmartList<PlanChangeCommand> {
        return (this as any)._planChangeCommandList;
    }
}