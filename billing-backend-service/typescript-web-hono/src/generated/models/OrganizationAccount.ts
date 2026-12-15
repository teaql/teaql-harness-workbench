import { CheckException, integer32Error, EntityCreation, EntityCreationError, Decimal, decimal, Long, long, LocalTime, localTime, EntityVersion, entityVersion, nextEntityVersion, EntityKey, EntityRoot, GraphMutationSession, LoadedScalarSnapshot, MutationFieldLayout, MutationIntent, MutationTraceScope, ObjectLocation, SmartList, TeaQLDataService, UserContext } from '../../teaql-ts';
import { BillingPlatform } from './BillingPlatform';
import { CheckoutIntent } from './CheckoutIntent';
import { SubscriptionRecord } from './SubscriptionRecord';
import { OrganizationEntitlement } from './OrganizationEntitlement';
import { WebhookReceipt } from './WebhookReceipt';
import { CancellationCommand } from './CancellationCommand';
import { RefundRequest } from './RefundRequest';
import { PlanChangeCommand } from './PlanChangeCommand';

const teaqlConstruction = Symbol("managed entity construction");

export class OrganizationAccount {
    /** @internal Generated names shared by requests and entity state. */
    static readonly __teaqlFields = {
        ID_PROPERTY: { member: "id", model: "id" },
        BILLING_PLATFORM_PROPERTY: { member: "billingPlatform", model: "billing_platform" },
        IAM_TEAM_KEY_PROPERTY: { member: "iamTeamKey", model: "iam_team_key" },
        CREATE_TIME_PROPERTY: { member: "createTime", model: "create_time" },
        UPDATE_TIME_PROPERTY: { member: "updateTime", model: "update_time" },
        VERSION_PROPERTY: { member: "version", model: "version" }
    } as const;

    private static teaqlTemporaryId = 0;
    private static readonly teaqlMutationFields = new MutationFieldLayout("OrganizationAccount",
        [OrganizationAccount.__teaqlFields.ID_PROPERTY.model, OrganizationAccount.__teaqlFields.BILLING_PLATFORM_PROPERTY.model, OrganizationAccount.__teaqlFields.IAM_TEAM_KEY_PROPERTY.model, OrganizationAccount.__teaqlFields.CREATE_TIME_PROPERTY.model, OrganizationAccount.__teaqlFields.UPDATE_TIME_PROPERTY.model, OrganizationAccount.__teaqlFields.VERSION_PROPERTY.model], { id: "immutable_field", version: "immutable_field" });
        id?: string;
        billingPlatform?: BillingPlatform | string;
        iamTeamKey?: string;
        createTime?: string;
        updateTime?: string;
        version?: EntityVersion;

    private constructor(init?: Partial<OrganizationAccount>, token?: symbol, creation = false) {
        if (token !== teaqlConstruction) throw new EntityCreationError();
        Object.defineProperty(this, "_action", { value: creation ? "Create" : "Update", writable: true, enumerable: false });
        Object.defineProperty(this, "_comment", { value: undefined, writable: true, enumerable: false });
        Object.defineProperty(this, "_fullyLoaded", { value: creation, writable: true, enumerable: false });
        Object.defineProperty(this, "_loadedFields", { value: new Set(Object.keys(init || {})), writable: true, enumerable: false });
        Object.defineProperty(this, "_root", { value: new EntityRoot(), writable: true, enumerable: false });
        Object.defineProperty(this, "_ledgerId", { value: init?.id ?? --OrganizationAccount.teaqlTemporaryId, writable: true, enumerable: false });
        Object.defineProperty(this, "_checkoutIntentList", { value: creation ? new SmartList() : SmartList.empty(), writable: true, enumerable: false });
        Object.defineProperty(this, "_subscriptionRecordList", { value: creation ? new SmartList() : SmartList.empty(), writable: true, enumerable: false });
        Object.defineProperty(this, "_organizationEntitlementList", { value: creation ? new SmartList() : SmartList.empty(), writable: true, enumerable: false });
        Object.defineProperty(this, "_webhookReceiptList", { value: creation ? new SmartList() : SmartList.empty(), writable: true, enumerable: false });
        Object.defineProperty(this, "_cancellationCommandList", { value: creation ? new SmartList() : SmartList.empty(), writable: true, enumerable: false });
        Object.defineProperty(this, "_refundRequestList", { value: creation ? new SmartList() : SmartList.empty(), writable: true, enumerable: false });
        Object.defineProperty(this, "_planChangeCommandList", { value: creation ? new SmartList() : SmartList.empty(), writable: true, enumerable: false });
        if (init) {
            const fields: Record<string, unknown> = { ...(init as Record<string, unknown>) };
            for (const key of ["_action", "_comment", "_fullyLoaded", "_loadedFields", "_root", "_ledgerId"]) delete fields[key];
            delete fields["checkoutIntentList"];
            delete fields["subscriptionRecordList"];
            delete fields["organizationEntitlementList"];
            delete fields["webhookReceiptList"];
            delete fields["cancellationCommandList"];
            delete fields["refundRequestList"];
            delete fields["planChangeCommandList"];
            Object.assign(this, fields);
            if ((init as any).billingPlatform && typeof (init as any).billingPlatform === "object") {
                this.billingPlatform = (init as any).billingPlatform instanceof BillingPlatform
                    ? (init as any).billingPlatform
                    : BillingPlatform.fromRecord((init as any).billingPlatform);
                this.markLoaded(OrganizationAccount.__teaqlFields.BILLING_PLATFORM_PROPERTY.member);
            }
            if (Array.isArray((init as any).checkoutIntentList)) {
                const selected = (init as any).checkoutIntentList;
                (this as any)._checkoutIntentList = new SmartList(selected.map(
                    (child: unknown) => child instanceof CheckoutIntent
                        ? child
                        : CheckoutIntent.fromRecord(child as Record<string, unknown>),
                ), { totalCount: selected.totalCount, aggregations: selected.aggregations,
                    summary: selected.summary, facets: selected.facets, isLoaded: selected.isLoaded ?? true });
                this.markLoaded("checkoutIntentList");
            }
            if (Array.isArray((init as any).subscriptionRecordList)) {
                const selected = (init as any).subscriptionRecordList;
                (this as any)._subscriptionRecordList = new SmartList(selected.map(
                    (child: unknown) => child instanceof SubscriptionRecord
                        ? child
                        : SubscriptionRecord.fromRecord(child as Record<string, unknown>),
                ), { totalCount: selected.totalCount, aggregations: selected.aggregations,
                    summary: selected.summary, facets: selected.facets, isLoaded: selected.isLoaded ?? true });
                this.markLoaded("subscriptionRecordList");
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

    private teaqlEntityKey(): EntityKey { return { entity: "OrganizationAccount", id: (this as any)._ledgerId }; }
    /** @internal Restore known equal scalars after the prepared graph completes. */
    private teaqlRestoreFixedValues(values: Readonly<Record<string, unknown>>): void {
        for (const field of [{ member: OrganizationAccount.__teaqlFields.ID_PROPERTY.member, canonical: OrganizationAccount.__teaqlFields.ID_PROPERTY.model }, { member: OrganizationAccount.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member, canonical: OrganizationAccount.__teaqlFields.IAM_TEAM_KEY_PROPERTY.model }, { member: OrganizationAccount.__teaqlFields.CREATE_TIME_PROPERTY.member, canonical: OrganizationAccount.__teaqlFields.CREATE_TIME_PROPERTY.model }, { member: OrganizationAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member, canonical: OrganizationAccount.__teaqlFields.UPDATE_TIME_PROPERTY.model }, { member: OrganizationAccount.__teaqlFields.VERSION_PROPERTY.member, canonical: OrganizationAccount.__teaqlFields.VERSION_PROPERTY.model }]) {
            if (Object.prototype.hasOwnProperty.call(values, field.canonical)) (this as any)[field.member] = values[field.canonical];
        }
    }
    private teaqlAttachRoot(root: EntityRoot, hydration = false): this {
        if ((this as any)._root !== root) {
            root.mergeEntityFrom((this as any)._root, this.teaqlEntityKey());
            (this as any)._root = root;
        }
        for (const child of (this as any)._checkoutIntentList) child.teaqlAttachRoot(root, hydration);
        for (const child of (this as any)._subscriptionRecordList) child.teaqlAttachRoot(root, hydration);
        for (const child of (this as any)._organizationEntitlementList) child.teaqlAttachRoot(root, hydration);
        for (const child of (this as any)._webhookReceiptList) child.teaqlAttachRoot(root, hydration);
        for (const child of (this as any)._cancellationCommandList) child.teaqlAttachRoot(root, hydration);
        for (const child of (this as any)._refundRequestList) child.teaqlAttachRoot(root, hydration);
        for (const child of (this as any)._planChangeCommandList) child.teaqlAttachRoot(root, hydration);
        return this;
    }

    static fromRecord(record: Record<string, unknown>, root?: EntityRoot): OrganizationAccount {
        const entity = EntityCreation.hydrated(new OrganizationAccount(record as Partial<OrganizationAccount>, teaqlConstruction));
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
                .map(([key, value]) => [key, OrganizationAccount.teaqlJsonValue(value, active)]));
            const childrenCheckoutIntentList = this.checkoutIntentList();
            if (childrenCheckoutIntentList.isLoaded || childrenCheckoutIntentList.some(child =>
                (child as any)._root.hasPending((child as any).teaqlEntityKey()))) {
                payload["checkoutIntentList"] = OrganizationAccount.teaqlJsonValue(childrenCheckoutIntentList, active);
            }
            const childrenSubscriptionRecordList = this.subscriptionRecordList();
            if (childrenSubscriptionRecordList.isLoaded || childrenSubscriptionRecordList.some(child =>
                (child as any)._root.hasPending((child as any).teaqlEntityKey()))) {
                payload["subscriptionRecordList"] = OrganizationAccount.teaqlJsonValue(childrenSubscriptionRecordList, active);
            }
            const childrenOrganizationEntitlementList = this.organizationEntitlementList();
            if (childrenOrganizationEntitlementList.isLoaded || childrenOrganizationEntitlementList.some(child =>
                (child as any)._root.hasPending((child as any).teaqlEntityKey()))) {
                payload["organizationEntitlementList"] = OrganizationAccount.teaqlJsonValue(childrenOrganizationEntitlementList, active);
            }
            const childrenWebhookReceiptList = this.webhookReceiptList();
            if (childrenWebhookReceiptList.isLoaded || childrenWebhookReceiptList.some(child =>
                (child as any)._root.hasPending((child as any).teaqlEntityKey()))) {
                payload["webhookReceiptList"] = OrganizationAccount.teaqlJsonValue(childrenWebhookReceiptList, active);
            }
            const childrenCancellationCommandList = this.cancellationCommandList();
            if (childrenCancellationCommandList.isLoaded || childrenCancellationCommandList.some(child =>
                (child as any)._root.hasPending((child as any).teaqlEntityKey()))) {
                payload["cancellationCommandList"] = OrganizationAccount.teaqlJsonValue(childrenCancellationCommandList, active);
            }
            const childrenRefundRequestList = this.refundRequestList();
            if (childrenRefundRequestList.isLoaded || childrenRefundRequestList.some(child =>
                (child as any)._root.hasPending((child as any).teaqlEntityKey()))) {
                payload["refundRequestList"] = OrganizationAccount.teaqlJsonValue(childrenRefundRequestList, active);
            }
            const childrenPlanChangeCommandList = this.planChangeCommandList();
            if (childrenPlanChangeCommandList.isLoaded || childrenPlanChangeCommandList.some(child =>
                (child as any)._root.hasPending((child as any).teaqlEntityKey()))) {
                payload["planChangeCommandList"] = OrganizationAccount.teaqlJsonValue(childrenPlanChangeCommandList, active);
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

    static refer(id: string | number): OrganizationAccount {
        return OrganizationAccount.fromRecord({ id: String(id) });
    }

    /** @internal Generated Runtime Module fixed-ID construction capability. */
    static teaqlBootstrapNew(context: UserContext, id: string | number): OrganizationAccount {
        return EntityCreation.bootstrap(context, "OrganizationAccount", id,
            reserved => new OrganizationAccount({id: reserved} as Partial<OrganizationAccount>, teaqlConstruction, true));
    }

    /** @internal Q owns the awaited public creation entry point. */
    static teaqlCreate(context: UserContext): Promise<OrganizationAccount> {
        return EntityCreation.create(context, "OrganizationAccount",
            reserved => new OrganizationAccount({id: reserved} as Partial<OrganizationAccount>, teaqlConstruction, true));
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

    async save(context: UserContext): Promise<OrganizationAccount> {
        try {
            const intent = new MutationIntent((this as any)._comment);
            this.teaqlValidateLoadedIdentities();
            if (this.teaqlIsCancelledNew()) throw new CheckException([{ruleId: "invalid_deletion_state",
                entityType: "OrganizationAccount", location: ObjectLocation.property("id"),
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
        for (const child of (this as any)._checkoutIntentList) {
            if (child.teaqlHasPendingGraph(new Set<object>([this]))) throw new CheckException([{ruleId: "invalid_deletion_state",
                entityType: "OrganizationAccount", location: ObjectLocation.property("checkout_intent_list"),
                message: "Cancelled new entity has pending descendants; explicit resolution is required"}]);
        }
        for (const child of (this as any)._subscriptionRecordList) {
            if (child.teaqlHasPendingGraph(new Set<object>([this]))) throw new CheckException([{ruleId: "invalid_deletion_state",
                entityType: "OrganizationAccount", location: ObjectLocation.property("subscription_record_list"),
                message: "Cancelled new entity has pending descendants; explicit resolution is required"}]);
        }
        for (const child of (this as any)._organizationEntitlementList) {
            if (child.teaqlHasPendingGraph(new Set<object>([this]))) throw new CheckException([{ruleId: "invalid_deletion_state",
                entityType: "OrganizationAccount", location: ObjectLocation.property("organization_entitlement_list"),
                message: "Cancelled new entity has pending descendants; explicit resolution is required"}]);
        }
        for (const child of (this as any)._webhookReceiptList) {
            if (child.teaqlHasPendingGraph(new Set<object>([this]))) throw new CheckException([{ruleId: "invalid_deletion_state",
                entityType: "OrganizationAccount", location: ObjectLocation.property("webhook_receipt_list"),
                message: "Cancelled new entity has pending descendants; explicit resolution is required"}]);
        }
        for (const child of (this as any)._cancellationCommandList) {
            if (child.teaqlHasPendingGraph(new Set<object>([this]))) throw new CheckException([{ruleId: "invalid_deletion_state",
                entityType: "OrganizationAccount", location: ObjectLocation.property("cancellation_command_list"),
                message: "Cancelled new entity has pending descendants; explicit resolution is required"}]);
        }
        for (const child of (this as any)._refundRequestList) {
            if (child.teaqlHasPendingGraph(new Set<object>([this]))) throw new CheckException([{ruleId: "invalid_deletion_state",
                entityType: "OrganizationAccount", location: ObjectLocation.property("refund_request_list"),
                message: "Cancelled new entity has pending descendants; explicit resolution is required"}]);
        }
        for (const child of (this as any)._planChangeCommandList) {
            if (child.teaqlHasPendingGraph(new Set<object>([this]))) throw new CheckException([{ruleId: "invalid_deletion_state",
                entityType: "OrganizationAccount", location: ObjectLocation.property("plan_change_command_list"),
                message: "Cancelled new entity has pending descendants; explicit resolution is required"}]);
        }
        return true;
    }

    /** @internal Pure pending-state check; nested cancellation is not an implicit cascade. */
    private teaqlHasPendingGraph(seen = new Set<object>()): boolean {
        if (seen.has(this)) return false;
        seen.add(this);
        let pending = (this as any)._action !== "Update" || (this as any)._root.hasPending(this.teaqlEntityKey());
        for (const child of (this as any)._checkoutIntentList) pending = child.teaqlHasPendingGraph(seen) || pending;
        for (const child of (this as any)._subscriptionRecordList) pending = child.teaqlHasPendingGraph(seen) || pending;
        for (const child of (this as any)._organizationEntitlementList) pending = child.teaqlHasPendingGraph(seen) || pending;
        for (const child of (this as any)._webhookReceiptList) pending = child.teaqlHasPendingGraph(seen) || pending;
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
        for (const child of (this as any)._checkoutIntentList) pending = child.teaqlValidateMutationOrigins(seen) || pending;
        for (const child of (this as any)._subscriptionRecordList) pending = child.teaqlValidateMutationOrigins(seen) || pending;
        for (const child of (this as any)._organizationEntitlementList) pending = child.teaqlValidateMutationOrigins(seen) || pending;
        for (const child of (this as any)._webhookReceiptList) pending = child.teaqlValidateMutationOrigins(seen) || pending;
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
        for (const [index, child] of (this as any)._checkoutIntentList.entries()) {
            try { child.teaqlValidateLoadedIdentities(seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("checkout_intent_list").index(index);
                throw new CheckException(error.violations.map(violation => ({ ...violation, location: violation.location.prefixedBy(prefix) })));
            }
        }
        for (const [index, child] of (this as any)._subscriptionRecordList.entries()) {
            try { child.teaqlValidateLoadedIdentities(seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("subscription_record_list").index(index);
                throw new CheckException(error.violations.map(violation => ({ ...violation, location: violation.location.prefixedBy(prefix) })));
            }
        }
        for (const [index, child] of (this as any)._organizationEntitlementList.entries()) {
            try { child.teaqlValidateLoadedIdentities(seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("organization_entitlement_list").index(index);
                throw new CheckException(error.violations.map(violation => ({ ...violation, location: violation.location.prefixedBy(prefix) })));
            }
        }
        for (const [index, child] of (this as any)._webhookReceiptList.entries()) {
            try { child.teaqlValidateLoadedIdentities(seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("webhook_receipt_list").index(index);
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
        graph.discardRestoredFields(OrganizationAccount.teaqlMutationFields,
            (this as any)._root, this.teaqlEntityKey(), LoadedScalarSnapshot.forEntity(this));
        for (const child of (this as any)._checkoutIntentList) child.teaqlDiscardRestoredGraph(graph, seen);
        for (const child of (this as any)._subscriptionRecordList) child.teaqlDiscardRestoredGraph(graph, seen);
        for (const child of (this as any)._organizationEntitlementList) child.teaqlDiscardRestoredGraph(graph, seen);
        for (const child of (this as any)._webhookReceiptList) child.teaqlDiscardRestoredGraph(graph, seen);
        for (const child of (this as any)._cancellationCommandList) child.teaqlDiscardRestoredGraph(graph, seen);
        for (const child of (this as any)._refundRequestList) child.teaqlDiscardRestoredGraph(graph, seen);
        for (const child of (this as any)._planChangeCommandList) child.teaqlDiscardRestoredGraph(graph, seen);
    }

    /** @internal Model-key admission precedes restoration; only intended edits may normalize FKs. */
    private teaqlNormalizeGraph(graph: GraphMutationSession, seen = new Set<object>()): void {
        if (seen.has(this)) return;
        seen.add(this);
        graph.discardRestoredFields(OrganizationAccount.teaqlMutationFields,
            (this as any)._root, this.teaqlEntityKey(), LoadedScalarSnapshot.forEntity(this));
        graph.registerSource(this, (this as any)._root, this.teaqlEntityKey(), {
            [OrganizationAccount.__teaqlFields.BILLING_PLATFORM_PROPERTY.model]: "BillingPlatform"
        }, () => ({ ...this.teaqlMutationPayload(),
            __teaql_key: this.teaqlEntityKey(), __teaql_action: (this as any)._action,
            __teaql_comment: (this as any)._comment,
            __teaql_load: {fullyLoaded: (this as any)._fullyLoaded, fields: [...(this as any)._loadedFields].sort()},
            "checkout_intent_list": graph.sourceMembers((this as any)._checkoutIntentList),
            "subscription_record_list": graph.sourceMembers((this as any)._subscriptionRecordList),
            "organization_entitlement_list": graph.sourceMembers((this as any)._organizationEntitlementList),
            "webhook_receipt_list": graph.sourceMembers((this as any)._webhookReceiptList),
            "cancellation_command_list": graph.sourceMembers((this as any)._cancellationCommandList),
            "refund_request_list": graph.sourceMembers((this as any)._refundRequestList),
            "plan_change_command_list": graph.sourceMembers((this as any)._planChangeCommandList)
        }));
        // Keep omitted nodes in the immutable input review, not in the write plan.
        if (this.teaqlIsCancelledNew()) return;
        for (const child of (this as any)._checkoutIntentList) {
            if (child.teaqlIsCancelledNew()) { child.teaqlNormalizeGraph(graph, seen); continue; }
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.organizationAccount;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("organizationAccount") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateOrganizationAccount(this);
            child.teaqlNormalizeGraph(graph, seen);
        }
        for (const child of (this as any)._subscriptionRecordList) {
            if (child.teaqlIsCancelledNew()) { child.teaqlNormalizeGraph(graph, seen); continue; }
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.organizationAccount;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("organizationAccount") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateOrganizationAccount(this);
            child.teaqlNormalizeGraph(graph, seen);
        }
        for (const child of (this as any)._organizationEntitlementList) {
            if (child.teaqlIsCancelledNew()) { child.teaqlNormalizeGraph(graph, seen); continue; }
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.organizationAccount;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("organizationAccount") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateOrganizationAccount(this);
            child.teaqlNormalizeGraph(graph, seen);
        }
        for (const child of (this as any)._webhookReceiptList) {
            if (child.teaqlIsCancelledNew()) { child.teaqlNormalizeGraph(graph, seen); continue; }
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.organizationAccount;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("organizationAccount") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateOrganizationAccount(this);
            child.teaqlNormalizeGraph(graph, seen);
        }
        for (const child of (this as any)._cancellationCommandList) {
            if (child.teaqlIsCancelledNew()) { child.teaqlNormalizeGraph(graph, seen); continue; }
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.organizationAccount;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("organizationAccount") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateOrganizationAccount(this);
            child.teaqlNormalizeGraph(graph, seen);
        }
        for (const child of (this as any)._refundRequestList) {
            if (child.teaqlIsCancelledNew()) { child.teaqlNormalizeGraph(graph, seen); continue; }
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.organizationAccount;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("organizationAccount") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateOrganizationAccount(this);
            child.teaqlNormalizeGraph(graph, seen);
        }
        for (const child of (this as any)._planChangeCommandList) {
            if (child.teaqlIsCancelledNew()) { child.teaqlNormalizeGraph(graph, seen); continue; }
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.organizationAccount;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("organizationAccount") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateOrganizationAccount(this);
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
        OrganizationAccount.teaqlMutationFields.validate((this as any)._root.change(this.teaqlEntityKey()), action === "Update");
        if (pending) {
            nextEntityVersion(action, LoadedScalarSnapshot.forEntity(this)?.persistedVersion);
            if (action === "Update") {
                const notLoaded = [{ member: OrganizationAccount.__teaqlFields.ID_PROPERTY.member, canonical: OrganizationAccount.__teaqlFields.ID_PROPERTY.model }, { member: OrganizationAccount.__teaqlFields.BILLING_PLATFORM_PROPERTY.member, canonical: OrganizationAccount.__teaqlFields.BILLING_PLATFORM_PROPERTY.model }, { member: OrganizationAccount.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member, canonical: OrganizationAccount.__teaqlFields.IAM_TEAM_KEY_PROPERTY.model }, { member: OrganizationAccount.__teaqlFields.CREATE_TIME_PROPERTY.member, canonical: OrganizationAccount.__teaqlFields.CREATE_TIME_PROPERTY.model }, { member: OrganizationAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member, canonical: OrganizationAccount.__teaqlFields.UPDATE_TIME_PROPERTY.model }, { member: OrganizationAccount.__teaqlFields.VERSION_PROPERTY.member, canonical: OrganizationAccount.__teaqlFields.VERSION_PROPERTY.model }].find(field => !this.isLoaded(field.member));
                if (notLoaded) throw new CheckException([{ruleId: "invalid_type", entityType: "OrganizationAccount", location: ObjectLocation.property(notLoaded.canonical),
                    message: "Mutation requires a fully loaded entity"}]);
            }
        }
        let graphPending = pending;
        for (const [index, child] of (this as any)._checkoutIntentList.entries()) {
            try { graphPending = child.teaqlAdmitGraph(seen) || graphPending; }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("checkout_intent_list").index(index);
                throw new CheckException(error.violations.map(violation => ({ ...violation, location: violation.location.prefixedBy(prefix) })));
            }
        }
        for (const [index, child] of (this as any)._subscriptionRecordList.entries()) {
            try { graphPending = child.teaqlAdmitGraph(seen) || graphPending; }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("subscription_record_list").index(index);
                throw new CheckException(error.violations.map(violation => ({ ...violation, location: violation.location.prefixedBy(prefix) })));
            }
        }
        for (const [index, child] of (this as any)._organizationEntitlementList.entries()) {
            try { graphPending = child.teaqlAdmitGraph(seen) || graphPending; }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("organization_entitlement_list").index(index);
                throw new CheckException(error.violations.map(violation => ({ ...violation, location: violation.location.prefixedBy(prefix) })));
            }
        }
        for (const [index, child] of (this as any)._webhookReceiptList.entries()) {
            try { graphPending = child.teaqlAdmitGraph(seen) || graphPending; }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("webhook_receipt_list").index(index);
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
        graph.discardRestoredFields(OrganizationAccount.teaqlMutationFields,
            (this as any)._root, this.teaqlEntityKey(), LoadedScalarSnapshot.forEntity(this));
        const pending = action !== "Update" || (this as any)._root.hasPending(this.teaqlEntityKey());
        if (action === "Update" && pending) {
            const notLoaded = [{ member: OrganizationAccount.__teaqlFields.ID_PROPERTY.member, canonical: OrganizationAccount.__teaqlFields.ID_PROPERTY.model }, { member: OrganizationAccount.__teaqlFields.BILLING_PLATFORM_PROPERTY.member, canonical: OrganizationAccount.__teaqlFields.BILLING_PLATFORM_PROPERTY.model }, { member: OrganizationAccount.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member, canonical: OrganizationAccount.__teaqlFields.IAM_TEAM_KEY_PROPERTY.model }, { member: OrganizationAccount.__teaqlFields.CREATE_TIME_PROPERTY.member, canonical: OrganizationAccount.__teaqlFields.CREATE_TIME_PROPERTY.model }, { member: OrganizationAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member, canonical: OrganizationAccount.__teaqlFields.UPDATE_TIME_PROPERTY.model }, { member: OrganizationAccount.__teaqlFields.VERSION_PROPERTY.member, canonical: OrganizationAccount.__teaqlFields.VERSION_PROPERTY.model }]
                .find(field => !this.isLoaded(field.member));
            if (notLoaded) {
                throw new CheckException([{
                    ruleId: "invalid_type",
                    entityType: "OrganizationAccount",
                    location: ObjectLocation.property(notLoaded.canonical),
                    message: "Mutation requires a fully loaded entity",
                }]);
            }
        }
        const request = graph.request({
            entity: "OrganizationAccount", action,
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
        for (const [index, child] of (this as any)._checkoutIntentList.entries()) {
            if (child.teaqlIsCancelledNew()) continue;
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.organizationAccount;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("organizationAccount") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateOrganizationAccount(this);
            try { child.teaqlPreflightGraph(context, service, graph, scope, seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("checkout_intent_list").index(index);
                throw new CheckException(context.translateCheckResults(error.violations.map(violation => ({
                    ...violation, location: violation.location.prefixedBy(prefix),
                }))));
            }
        }
        for (const [index, child] of (this as any)._subscriptionRecordList.entries()) {
            if (child.teaqlIsCancelledNew()) continue;
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.organizationAccount;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("organizationAccount") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateOrganizationAccount(this);
            try { child.teaqlPreflightGraph(context, service, graph, scope, seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("subscription_record_list").index(index);
                throw new CheckException(context.translateCheckResults(error.violations.map(violation => ({
                    ...violation, location: violation.location.prefixedBy(prefix),
                }))));
            }
        }
        for (const [index, child] of (this as any)._organizationEntitlementList.entries()) {
            if (child.teaqlIsCancelledNew()) continue;
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.organizationAccount;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("organizationAccount") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateOrganizationAccount(this);
            try { child.teaqlPreflightGraph(context, service, graph, scope, seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("organization_entitlement_list").index(index);
                throw new CheckException(context.translateCheckResults(error.violations.map(violation => ({
                    ...violation, location: violation.location.prefixedBy(prefix),
                }))));
            }
        }
        for (const [index, child] of (this as any)._webhookReceiptList.entries()) {
            if (child.teaqlIsCancelledNew()) continue;
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.organizationAccount;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("organizationAccount") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateOrganizationAccount(this);
            try { child.teaqlPreflightGraph(context, service, graph, scope, seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("webhook_receipt_list").index(index);
                throw new CheckException(context.translateCheckResults(error.violations.map(violation => ({
                    ...violation, location: violation.location.prefixedBy(prefix),
                }))));
            }
        }
        for (const [index, child] of (this as any)._cancellationCommandList.entries()) {
            if (child.teaqlIsCancelledNew()) continue;
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.organizationAccount;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("organizationAccount") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateOrganizationAccount(this);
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
            const currentParent = child.organizationAccount;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("organizationAccount") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateOrganizationAccount(this);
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
            const currentParent = child.organizationAccount;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("organizationAccount") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateOrganizationAccount(this);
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
    async teaqlSaveWithinGraph(context: UserContext, service: TeaQLDataService, graph: GraphMutationSession, parent?: MutationTraceScope, seen = new Set<object>()): Promise<OrganizationAccount> {
        if (this.teaqlIsCancelledNew()) { graph.validatePreparedSources(); return this; }
        if (!parent) new MutationIntent((this as any)._comment);
        if (seen.has(this)) return this;
        seen.add(this);
        const action = (this as any)._action;
        const ledgerPayload = (this as any)._root.change(this.teaqlEntityKey());
        const mutation = {
            entity: "OrganizationAccount",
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
            for (const [index, child] of (this as any)._checkoutIntentList.entries()) {
                if (child.teaqlIsCancelledNew()) continue;
                child.teaqlAttachRoot((this as any)._root);
                const currentParent = child.organizationAccount;
                if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                    && (this.id === undefined || !child.isLoaded("organizationAccount") || (typeof currentParent === "object" && currentParent !== null
                    ? currentParent.id : currentParent) !== this.id)) child.updateOrganizationAccount(this);
                try { await child.teaqlSaveWithinGraph(context, service, graph, scope, seen); }
                catch (error) {
                    if (!(error instanceof CheckException)) throw error;
                    const prefix = ObjectLocation.property("checkout_intent_list").index(index);
                    throw new CheckException(context.translateCheckResults(error.violations.map(violation => ({
                        ...violation, location: violation.location.prefixedBy(prefix),
                    }))));
                }
            }
            for (const [index, child] of (this as any)._subscriptionRecordList.entries()) {
                if (child.teaqlIsCancelledNew()) continue;
                child.teaqlAttachRoot((this as any)._root);
                const currentParent = child.organizationAccount;
                if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                    && (this.id === undefined || !child.isLoaded("organizationAccount") || (typeof currentParent === "object" && currentParent !== null
                    ? currentParent.id : currentParent) !== this.id)) child.updateOrganizationAccount(this);
                try { await child.teaqlSaveWithinGraph(context, service, graph, scope, seen); }
                catch (error) {
                    if (!(error instanceof CheckException)) throw error;
                    const prefix = ObjectLocation.property("subscription_record_list").index(index);
                    throw new CheckException(context.translateCheckResults(error.violations.map(violation => ({
                        ...violation, location: violation.location.prefixedBy(prefix),
                    }))));
                }
            }
            for (const [index, child] of (this as any)._organizationEntitlementList.entries()) {
                if (child.teaqlIsCancelledNew()) continue;
                child.teaqlAttachRoot((this as any)._root);
                const currentParent = child.organizationAccount;
                if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                    && (this.id === undefined || !child.isLoaded("organizationAccount") || (typeof currentParent === "object" && currentParent !== null
                    ? currentParent.id : currentParent) !== this.id)) child.updateOrganizationAccount(this);
                try { await child.teaqlSaveWithinGraph(context, service, graph, scope, seen); }
                catch (error) {
                    if (!(error instanceof CheckException)) throw error;
                    const prefix = ObjectLocation.property("organization_entitlement_list").index(index);
                    throw new CheckException(context.translateCheckResults(error.violations.map(violation => ({
                        ...violation, location: violation.location.prefixedBy(prefix),
                    }))));
                }
            }
            for (const [index, child] of (this as any)._webhookReceiptList.entries()) {
                if (child.teaqlIsCancelledNew()) continue;
                child.teaqlAttachRoot((this as any)._root);
                const currentParent = child.organizationAccount;
                if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                    && (this.id === undefined || !child.isLoaded("organizationAccount") || (typeof currentParent === "object" && currentParent !== null
                    ? currentParent.id : currentParent) !== this.id)) child.updateOrganizationAccount(this);
                try { await child.teaqlSaveWithinGraph(context, service, graph, scope, seen); }
                catch (error) {
                    if (!(error instanceof CheckException)) throw error;
                    const prefix = ObjectLocation.property("webhook_receipt_list").index(index);
                    throw new CheckException(context.translateCheckResults(error.violations.map(violation => ({
                        ...violation, location: violation.location.prefixedBy(prefix),
                    }))));
                }
            }
            for (const [index, child] of (this as any)._cancellationCommandList.entries()) {
                if (child.teaqlIsCancelledNew()) continue;
                child.teaqlAttachRoot((this as any)._root);
                const currentParent = child.organizationAccount;
                if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                    && (this.id === undefined || !child.isLoaded("organizationAccount") || (typeof currentParent === "object" && currentParent !== null
                    ? currentParent.id : currentParent) !== this.id)) child.updateOrganizationAccount(this);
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
                const currentParent = child.organizationAccount;
                if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                    && (this.id === undefined || !child.isLoaded("organizationAccount") || (typeof currentParent === "object" && currentParent !== null
                    ? currentParent.id : currentParent) !== this.id)) child.updateOrganizationAccount(this);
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
                const currentParent = child.organizationAccount;
                if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                    && (this.id === undefined || !child.isLoaded("organizationAccount") || (typeof currentParent === "object" && currentParent !== null
                    ? currentParent.id : currentParent) !== this.id)) child.updateOrganizationAccount(this);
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
                for (const field of [{ member: OrganizationAccount.__teaqlFields.ID_PROPERTY.member, canonical: OrganizationAccount.__teaqlFields.ID_PROPERTY.model }, { member: OrganizationAccount.__teaqlFields.BILLING_PLATFORM_PROPERTY.member, canonical: OrganizationAccount.__teaqlFields.BILLING_PLATFORM_PROPERTY.model }, { member: OrganizationAccount.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member, canonical: OrganizationAccount.__teaqlFields.IAM_TEAM_KEY_PROPERTY.model }, { member: OrganizationAccount.__teaqlFields.CREATE_TIME_PROPERTY.member, canonical: OrganizationAccount.__teaqlFields.CREATE_TIME_PROPERTY.model }, { member: OrganizationAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member, canonical: OrganizationAccount.__teaqlFields.UPDATE_TIME_PROPERTY.model }, { member: OrganizationAccount.__teaqlFields.VERSION_PROPERTY.member, canonical: OrganizationAccount.__teaqlFields.VERSION_PROPERTY.model }]) {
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
        for (const [index, child] of (this as any)._checkoutIntentList.entries()) {
            if (child.teaqlIsCancelledNew()) continue;
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.organizationAccount;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("organizationAccount") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateOrganizationAccount(this);
            try { await child.teaqlSaveWithinGraph(context, service, graph, scope, seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("checkout_intent_list").index(index);
                throw new CheckException(context.translateCheckResults(error.violations.map(violation => ({
                    ...violation, location: violation.location.prefixedBy(prefix),
                }))));
            }
        }
        for (const [index, child] of (this as any)._subscriptionRecordList.entries()) {
            if (child.teaqlIsCancelledNew()) continue;
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.organizationAccount;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("organizationAccount") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateOrganizationAccount(this);
            try { await child.teaqlSaveWithinGraph(context, service, graph, scope, seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("subscription_record_list").index(index);
                throw new CheckException(context.translateCheckResults(error.violations.map(violation => ({
                    ...violation, location: violation.location.prefixedBy(prefix),
                }))));
            }
        }
        for (const [index, child] of (this as any)._organizationEntitlementList.entries()) {
            if (child.teaqlIsCancelledNew()) continue;
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.organizationAccount;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("organizationAccount") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateOrganizationAccount(this);
            try { await child.teaqlSaveWithinGraph(context, service, graph, scope, seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("organization_entitlement_list").index(index);
                throw new CheckException(context.translateCheckResults(error.violations.map(violation => ({
                    ...violation, location: violation.location.prefixedBy(prefix),
                }))));
            }
        }
        for (const [index, child] of (this as any)._webhookReceiptList.entries()) {
            if (child.teaqlIsCancelledNew()) continue;
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.organizationAccount;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("organizationAccount") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateOrganizationAccount(this);
            try { await child.teaqlSaveWithinGraph(context, service, graph, scope, seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("webhook_receipt_list").index(index);
                throw new CheckException(context.translateCheckResults(error.violations.map(violation => ({
                    ...violation, location: violation.location.prefixedBy(prefix),
                }))));
            }
        }
        for (const [index, child] of (this as any)._cancellationCommandList.entries()) {
            if (child.teaqlIsCancelledNew()) continue;
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.organizationAccount;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("organizationAccount") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateOrganizationAccount(this);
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
            const currentParent = child.organizationAccount;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("organizationAccount") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateOrganizationAccount(this);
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
            const currentParent = child.organizationAccount;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("organizationAccount") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateOrganizationAccount(this);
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
            [OrganizationAccount.__teaqlFields.ID_PROPERTY.model]: this.id,
            [OrganizationAccount.__teaqlFields.BILLING_PLATFORM_PROPERTY.model]: this.billingPlatform,
            [OrganizationAccount.__teaqlFields.IAM_TEAM_KEY_PROPERTY.model]: this.iamTeamKey,
            [OrganizationAccount.__teaqlFields.CREATE_TIME_PROPERTY.model]: this.createTime,
            [OrganizationAccount.__teaqlFields.UPDATE_TIME_PROPERTY.model]: this.updateTime,
            [OrganizationAccount.__teaqlFields.VERSION_PROPERTY.model]: this.version
        };
    }

    private teaqlScalarSnapshot(): LoadedScalarSnapshot {
        return new LoadedScalarSnapshot(this.teaqlMutationPayload(), this.teaqlEntityKey(), (this as any).version);
    }

    updateId(value: string): this {
        this.id = value;
        this.markLoaded(OrganizationAccount.__teaqlFields.ID_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), OrganizationAccount.__teaqlFields.ID_PROPERTY.model, value);
        return this;
    }

    updateIamTeamKey(value: string): this {
        this.iamTeamKey = value;
        this.markLoaded(OrganizationAccount.__teaqlFields.IAM_TEAM_KEY_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), OrganizationAccount.__teaqlFields.IAM_TEAM_KEY_PROPERTY.model, value);
        return this;
    }

    updateCreateTime(value: string): this {
        this.createTime = value;
        this.markLoaded(OrganizationAccount.__teaqlFields.CREATE_TIME_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), OrganizationAccount.__teaqlFields.CREATE_TIME_PROPERTY.model, value);
        return this;
    }

    updateUpdateTime(value: string): this {
        this.updateTime = value;
        this.markLoaded(OrganizationAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), OrganizationAccount.__teaqlFields.UPDATE_TIME_PROPERTY.model, value);
        return this;
    }

    updateVersion(value: EntityVersion): this {
        this.version = value;
        this.markLoaded(OrganizationAccount.__teaqlFields.VERSION_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), OrganizationAccount.__teaqlFields.VERSION_PROPERTY.model, value);
        return this;
    }
    updateBillingPlatform(value: any): this {
        this.billingPlatform = value?.id ?? value;
        this.markLoaded(OrganizationAccount.__teaqlFields.BILLING_PLATFORM_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), OrganizationAccount.__teaqlFields.BILLING_PLATFORM_PROPERTY.model, this.billingPlatform);
        return this;
    }

    checkoutIntentList(): SmartList<CheckoutIntent> {
        return (this as any)._checkoutIntentList;
    }

    subscriptionRecordList(): SmartList<SubscriptionRecord> {
        return (this as any)._subscriptionRecordList;
    }

    organizationEntitlementList(): SmartList<OrganizationEntitlement> {
        return (this as any)._organizationEntitlementList;
    }

    webhookReceiptList(): SmartList<WebhookReceipt> {
        return (this as any)._webhookReceiptList;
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