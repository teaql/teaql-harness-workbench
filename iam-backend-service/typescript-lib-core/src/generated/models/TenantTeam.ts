import { CheckException, integer32Error, EntityCreation, EntityCreationError, Decimal, decimal, Long, long, LocalTime, localTime, EntityVersion, entityVersion, nextEntityVersion, EntityKey, EntityRoot, GraphMutationSession, LoadedScalarSnapshot, MutationFieldLayout, MutationIntent, MutationTraceScope, ObjectLocation, SmartList, TeaQLDataService, UserContext } from '../../teaql-ts';
import { IamPlatform } from './IamPlatform';
import { UserAccount } from './UserAccount';
import { TeamState } from './TeamState';
import { TeamMembership } from './TeamMembership';
import { AccessChangeRecord } from './AccessChangeRecord';
import { OwnershipTransfer } from './OwnershipTransfer';
import { TeamInvitation } from './TeamInvitation';

const teaqlConstruction = Symbol("managed entity construction");

export class TenantTeam {
    /** @internal Generated names shared by requests and entity state. */
    static readonly __teaqlFields = {
        ID_PROPERTY: { member: "id", model: "id" },
        IAM_PLATFORM_PROPERTY: { member: "iamPlatform", model: "iam_platform" },
        TEAM_NAME_PROPERTY: { member: "teamName", model: "team_name" },
        TEAM_SLUG_PROPERTY: { member: "teamSlug", model: "team_slug" },
        OWNER_USER_PROPERTY: { member: "ownerUser", model: "owner_user" },
        TEAM_STATE_PROPERTY: { member: "teamState", model: "team_state" },
        CREATE_TIME_PROPERTY: { member: "createTime", model: "create_time" },
        UPDATE_TIME_PROPERTY: { member: "updateTime", model: "update_time" },
        VERSION_PROPERTY: { member: "version", model: "version" }
    } as const;

    private static teaqlTemporaryId = 0;
    private static readonly teaqlMutationFields = new MutationFieldLayout("TenantTeam",
        [TenantTeam.__teaqlFields.ID_PROPERTY.model, TenantTeam.__teaqlFields.IAM_PLATFORM_PROPERTY.model, TenantTeam.__teaqlFields.TEAM_NAME_PROPERTY.model, TenantTeam.__teaqlFields.TEAM_SLUG_PROPERTY.model, TenantTeam.__teaqlFields.OWNER_USER_PROPERTY.model, TenantTeam.__teaqlFields.TEAM_STATE_PROPERTY.model, TenantTeam.__teaqlFields.CREATE_TIME_PROPERTY.model, TenantTeam.__teaqlFields.UPDATE_TIME_PROPERTY.model, TenantTeam.__teaqlFields.VERSION_PROPERTY.model], { id: "immutable_field", version: "immutable_field" });
        id?: string;
        iamPlatform?: IamPlatform | string;
        teamName?: string;
        teamSlug?: string;
        ownerUser?: UserAccount | string;
        teamState?: TeamState | string;
        createTime?: string;
        updateTime?: string;
        version?: EntityVersion;

    private constructor(init?: Partial<TenantTeam>, token?: symbol, creation = false) {
        if (token !== teaqlConstruction) throw new EntityCreationError();
        Object.defineProperty(this, "_action", { value: creation ? "Create" : "Update", writable: true, enumerable: false });
        Object.defineProperty(this, "_comment", { value: undefined, writable: true, enumerable: false });
        Object.defineProperty(this, "_fullyLoaded", { value: creation, writable: true, enumerable: false });
        Object.defineProperty(this, "_loadedFields", { value: new Set(Object.keys(init || {})), writable: true, enumerable: false });
        Object.defineProperty(this, "_root", { value: new EntityRoot(), writable: true, enumerable: false });
        Object.defineProperty(this, "_ledgerId", { value: init?.id ?? --TenantTeam.teaqlTemporaryId, writable: true, enumerable: false });
        Object.defineProperty(this, "_teamMembershipList", { value: creation ? new SmartList() : SmartList.empty(), writable: true, enumerable: false });
        Object.defineProperty(this, "_accessChangeRecordList", { value: creation ? new SmartList() : SmartList.empty(), writable: true, enumerable: false });
        Object.defineProperty(this, "_ownershipTransferList", { value: creation ? new SmartList() : SmartList.empty(), writable: true, enumerable: false });
        Object.defineProperty(this, "_teamInvitationList", { value: creation ? new SmartList() : SmartList.empty(), writable: true, enumerable: false });
        if (init) {
            const fields: Record<string, unknown> = { ...(init as Record<string, unknown>) };
            for (const key of ["_action", "_comment", "_fullyLoaded", "_loadedFields", "_root", "_ledgerId"]) delete fields[key];
            delete fields["teamMembershipList"];
            delete fields["accessChangeRecordList"];
            delete fields["ownershipTransferList"];
            delete fields["teamInvitationList"];
            Object.assign(this, fields);
            if ((init as any).iamPlatform && typeof (init as any).iamPlatform === "object") {
                this.iamPlatform = (init as any).iamPlatform instanceof IamPlatform
                    ? (init as any).iamPlatform
                    : IamPlatform.fromRecord((init as any).iamPlatform);
                this.markLoaded(TenantTeam.__teaqlFields.IAM_PLATFORM_PROPERTY.member);
            }
            if ((init as any).ownerUser && typeof (init as any).ownerUser === "object") {
                this.ownerUser = (init as any).ownerUser instanceof UserAccount
                    ? (init as any).ownerUser
                    : UserAccount.fromRecord((init as any).ownerUser);
                this.markLoaded(TenantTeam.__teaqlFields.OWNER_USER_PROPERTY.member);
            }
            if ((init as any).teamState && typeof (init as any).teamState === "object") {
                this.teamState = (init as any).teamState instanceof TeamState
                    ? (init as any).teamState
                    : TeamState.fromRecord((init as any).teamState);
                this.markLoaded(TenantTeam.__teaqlFields.TEAM_STATE_PROPERTY.member);
            }
            if (Array.isArray((init as any).teamMembershipList)) {
                const selected = (init as any).teamMembershipList;
                (this as any)._teamMembershipList = new SmartList(selected.map(
                    (child: unknown) => child instanceof TeamMembership
                        ? child
                        : TeamMembership.fromRecord(child as Record<string, unknown>),
                ), { totalCount: selected.totalCount, aggregations: selected.aggregations,
                    summary: selected.summary, facets: selected.facets, isLoaded: selected.isLoaded ?? true });
                this.markLoaded("teamMembershipList");
            }
            if (Array.isArray((init as any).accessChangeRecordList)) {
                const selected = (init as any).accessChangeRecordList;
                (this as any)._accessChangeRecordList = new SmartList(selected.map(
                    (child: unknown) => child instanceof AccessChangeRecord
                        ? child
                        : AccessChangeRecord.fromRecord(child as Record<string, unknown>),
                ), { totalCount: selected.totalCount, aggregations: selected.aggregations,
                    summary: selected.summary, facets: selected.facets, isLoaded: selected.isLoaded ?? true });
                this.markLoaded("accessChangeRecordList");
            }
            if (Array.isArray((init as any).ownershipTransferList)) {
                const selected = (init as any).ownershipTransferList;
                (this as any)._ownershipTransferList = new SmartList(selected.map(
                    (child: unknown) => child instanceof OwnershipTransfer
                        ? child
                        : OwnershipTransfer.fromRecord(child as Record<string, unknown>),
                ), { totalCount: selected.totalCount, aggregations: selected.aggregations,
                    summary: selected.summary, facets: selected.facets, isLoaded: selected.isLoaded ?? true });
                this.markLoaded("ownershipTransferList");
            }
            if (Array.isArray((init as any).teamInvitationList)) {
                const selected = (init as any).teamInvitationList;
                (this as any)._teamInvitationList = new SmartList(selected.map(
                    (child: unknown) => child instanceof TeamInvitation
                        ? child
                        : TeamInvitation.fromRecord(child as Record<string, unknown>),
                ), { totalCount: selected.totalCount, aggregations: selected.aggregations,
                    summary: selected.summary, facets: selected.facets, isLoaded: selected.isLoaded ?? true });
                this.markLoaded("teamInvitationList");
            }
        }
        const key = this.teaqlEntityKey();
        if ((this as any).version !== undefined) (this as any).version = entityVersion((this as any).version);
        if ((this as any)._action === "Create") (this as any)._root.markAsNew(key);
        else if ((this as any).version !== undefined) (this as any)._root.setOriginalVersion(key, (this as any).version);
        LoadedScalarSnapshot.captureFor(this, this.teaqlMutationPayload(), key, (this as any).version,
            creation ? "creationBaseline" : "hydrated");
    }

    private teaqlEntityKey(): EntityKey { return { entity: "TenantTeam", id: (this as any)._ledgerId }; }
    /** @internal Restore known equal scalars after the prepared graph completes. */
    private teaqlRestoreFixedValues(values: Readonly<Record<string, unknown>>): void {
        for (const field of [{ member: TenantTeam.__teaqlFields.ID_PROPERTY.member, canonical: TenantTeam.__teaqlFields.ID_PROPERTY.model }, { member: TenantTeam.__teaqlFields.TEAM_NAME_PROPERTY.member, canonical: TenantTeam.__teaqlFields.TEAM_NAME_PROPERTY.model }, { member: TenantTeam.__teaqlFields.TEAM_SLUG_PROPERTY.member, canonical: TenantTeam.__teaqlFields.TEAM_SLUG_PROPERTY.model }, { member: TenantTeam.__teaqlFields.CREATE_TIME_PROPERTY.member, canonical: TenantTeam.__teaqlFields.CREATE_TIME_PROPERTY.model }, { member: TenantTeam.__teaqlFields.UPDATE_TIME_PROPERTY.member, canonical: TenantTeam.__teaqlFields.UPDATE_TIME_PROPERTY.model }, { member: TenantTeam.__teaqlFields.VERSION_PROPERTY.member, canonical: TenantTeam.__teaqlFields.VERSION_PROPERTY.model }]) {
            if (Object.prototype.hasOwnProperty.call(values, field.canonical)) (this as any)[field.member] = values[field.canonical];
        }
    }
    private teaqlAttachRoot(root: EntityRoot, hydration = false): this {
        if ((this as any)._root !== root) {
            root.mergeEntityFrom((this as any)._root, this.teaqlEntityKey());
            (this as any)._root = root;
        }
        for (const child of (this as any)._teamMembershipList) child.teaqlAttachRoot(root, hydration);
        for (const child of (this as any)._accessChangeRecordList) child.teaqlAttachRoot(root, hydration);
        for (const child of (this as any)._ownershipTransferList) child.teaqlAttachRoot(root, hydration);
        for (const child of (this as any)._teamInvitationList) child.teaqlAttachRoot(root, hydration);
        return this;
    }

    static fromRecord(record: Record<string, unknown>, root?: EntityRoot): TenantTeam {
        const entity = EntityCreation.hydrated(new TenantTeam(record as Partial<TenantTeam>, teaqlConstruction));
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
                .map(([key, value]) => [key, TenantTeam.teaqlJsonValue(value, active)]));
            const childrenTeamMembershipList = this.teamMembershipList();
            if (childrenTeamMembershipList.isLoaded || childrenTeamMembershipList.some(child =>
                (child as any)._root.hasPending((child as any).teaqlEntityKey()))) {
                payload["teamMembershipList"] = TenantTeam.teaqlJsonValue(childrenTeamMembershipList, active);
            }
            const childrenAccessChangeRecordList = this.accessChangeRecordList();
            if (childrenAccessChangeRecordList.isLoaded || childrenAccessChangeRecordList.some(child =>
                (child as any)._root.hasPending((child as any).teaqlEntityKey()))) {
                payload["accessChangeRecordList"] = TenantTeam.teaqlJsonValue(childrenAccessChangeRecordList, active);
            }
            const childrenOwnershipTransferList = this.ownershipTransferList();
            if (childrenOwnershipTransferList.isLoaded || childrenOwnershipTransferList.some(child =>
                (child as any)._root.hasPending((child as any).teaqlEntityKey()))) {
                payload["ownershipTransferList"] = TenantTeam.teaqlJsonValue(childrenOwnershipTransferList, active);
            }
            const childrenTeamInvitationList = this.teamInvitationList();
            if (childrenTeamInvitationList.isLoaded || childrenTeamInvitationList.some(child =>
                (child as any)._root.hasPending((child as any).teaqlEntityKey()))) {
                payload["teamInvitationList"] = TenantTeam.teaqlJsonValue(childrenTeamInvitationList, active);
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

    static refer(id: string | number): TenantTeam {
        return TenantTeam.fromRecord({ id: String(id) });
    }

    /** @internal Generated Runtime Module fixed-ID construction capability. */
    static teaqlBootstrapNew(context: UserContext, id: string | number): TenantTeam {
        return EntityCreation.bootstrap(context, "TenantTeam", id,
            reserved => new TenantTeam({id: reserved} as Partial<TenantTeam>, teaqlConstruction, true));
    }

    /** @internal Q owns the awaited public creation entry point. */
    static teaqlCreate(context: UserContext): Promise<TenantTeam> {
        return EntityCreation.create(context, "TenantTeam",
            reserved => new TenantTeam({id: reserved} as Partial<TenantTeam>, teaqlConstruction, true));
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

    async save(context: UserContext): Promise<TenantTeam> {
        try {
            const intent = new MutationIntent((this as any)._comment);
            this.teaqlValidateLoadedIdentities();
            if (this.teaqlIsCancelledNew()) throw new CheckException([{ruleId: "invalid_deletion_state",
                entityType: "TenantTeam", location: ObjectLocation.property("id"),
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
        for (const child of (this as any)._teamMembershipList) {
            if (child.teaqlHasPendingGraph(new Set<object>([this]))) throw new CheckException([{ruleId: "invalid_deletion_state",
                entityType: "TenantTeam", location: ObjectLocation.property("team_membership_list"),
                message: "Cancelled new entity has pending descendants; explicit resolution is required"}]);
        }
        for (const child of (this as any)._accessChangeRecordList) {
            if (child.teaqlHasPendingGraph(new Set<object>([this]))) throw new CheckException([{ruleId: "invalid_deletion_state",
                entityType: "TenantTeam", location: ObjectLocation.property("access_change_record_list"),
                message: "Cancelled new entity has pending descendants; explicit resolution is required"}]);
        }
        for (const child of (this as any)._ownershipTransferList) {
            if (child.teaqlHasPendingGraph(new Set<object>([this]))) throw new CheckException([{ruleId: "invalid_deletion_state",
                entityType: "TenantTeam", location: ObjectLocation.property("ownership_transfer_list"),
                message: "Cancelled new entity has pending descendants; explicit resolution is required"}]);
        }
        for (const child of (this as any)._teamInvitationList) {
            if (child.teaqlHasPendingGraph(new Set<object>([this]))) throw new CheckException([{ruleId: "invalid_deletion_state",
                entityType: "TenantTeam", location: ObjectLocation.property("team_invitation_list"),
                message: "Cancelled new entity has pending descendants; explicit resolution is required"}]);
        }
        return true;
    }

    /** @internal Pure pending-state check; nested cancellation is not an implicit cascade. */
    private teaqlHasPendingGraph(seen = new Set<object>()): boolean {
        if (seen.has(this)) return false;
        seen.add(this);
        let pending = (this as any)._action !== "Update" || (this as any)._root.hasPending(this.teaqlEntityKey());
        for (const child of (this as any)._teamMembershipList) pending = child.teaqlHasPendingGraph(seen) || pending;
        for (const child of (this as any)._accessChangeRecordList) pending = child.teaqlHasPendingGraph(seen) || pending;
        for (const child of (this as any)._ownershipTransferList) pending = child.teaqlHasPendingGraph(seen) || pending;
        for (const child of (this as any)._teamInvitationList) pending = child.teaqlHasPendingGraph(seen) || pending;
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
        for (const child of (this as any)._teamMembershipList) pending = child.teaqlValidateMutationOrigins(seen) || pending;
        for (const child of (this as any)._accessChangeRecordList) pending = child.teaqlValidateMutationOrigins(seen) || pending;
        for (const child of (this as any)._ownershipTransferList) pending = child.teaqlValidateMutationOrigins(seen) || pending;
        for (const child of (this as any)._teamInvitationList) pending = child.teaqlValidateMutationOrigins(seen) || pending;
        return pending;
    }

    /** @internal Read-only first pass: no ledger attachment, FK edits or no-op shortcut. */
    private teaqlValidateLoadedIdentities(seen = new Set<object>()): void {
        if (seen.has(this)) return;
        seen.add(this);
        LoadedScalarSnapshot.forEntity(this)?.validateNativeIdentity(this.teaqlEntityKey(), this.id, this.version);
        for (const [index, child] of (this as any)._teamMembershipList.entries()) {
            try { child.teaqlValidateLoadedIdentities(seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("team_membership_list").index(index);
                throw new CheckException(error.violations.map(violation => ({ ...violation, location: violation.location.prefixedBy(prefix) })));
            }
        }
        for (const [index, child] of (this as any)._accessChangeRecordList.entries()) {
            try { child.teaqlValidateLoadedIdentities(seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("access_change_record_list").index(index);
                throw new CheckException(error.violations.map(violation => ({ ...violation, location: violation.location.prefixedBy(prefix) })));
            }
        }
        for (const [index, child] of (this as any)._ownershipTransferList.entries()) {
            try { child.teaqlValidateLoadedIdentities(seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("ownership_transfer_list").index(index);
                throw new CheckException(error.violations.map(violation => ({ ...violation, location: violation.location.prefixedBy(prefix) })));
            }
        }
        for (const [index, child] of (this as any)._teamInvitationList.entries()) {
            try { child.teaqlValidateLoadedIdentities(seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("team_invitation_list").index(index);
                throw new CheckException(error.violations.map(violation => ({ ...violation, location: violation.location.prefixedBy(prefix) })));
            }
        }
    }

    /** @internal Cancel known no-ops across the graph before any derived FK edits. */
    private teaqlDiscardRestoredGraph(graph: GraphMutationSession, seen = new Set<object>()): void {
        if (this.teaqlIsCancelledNew()) return;
        if (seen.has(this)) return;
        seen.add(this);
        graph.discardRestoredFields(TenantTeam.teaqlMutationFields,
            (this as any)._root, this.teaqlEntityKey(), LoadedScalarSnapshot.forEntity(this));
        for (const child of (this as any)._teamMembershipList) child.teaqlDiscardRestoredGraph(graph, seen);
        for (const child of (this as any)._accessChangeRecordList) child.teaqlDiscardRestoredGraph(graph, seen);
        for (const child of (this as any)._ownershipTransferList) child.teaqlDiscardRestoredGraph(graph, seen);
        for (const child of (this as any)._teamInvitationList) child.teaqlDiscardRestoredGraph(graph, seen);
    }

    /** @internal Model-key admission precedes restoration; only intended edits may normalize FKs. */
    private teaqlNormalizeGraph(graph: GraphMutationSession, seen = new Set<object>()): void {
        if (seen.has(this)) return;
        seen.add(this);
        graph.discardRestoredFields(TenantTeam.teaqlMutationFields,
            (this as any)._root, this.teaqlEntityKey(), LoadedScalarSnapshot.forEntity(this));
        graph.registerSource(this, (this as any)._root, this.teaqlEntityKey(), {
            [TenantTeam.__teaqlFields.IAM_PLATFORM_PROPERTY.model]: "IamPlatform",
            [TenantTeam.__teaqlFields.OWNER_USER_PROPERTY.model]: "UserAccount",
            [TenantTeam.__teaqlFields.TEAM_STATE_PROPERTY.model]: "TeamState"
        }, () => ({ ...this.teaqlMutationPayload(),
            __teaql_key: this.teaqlEntityKey(), __teaql_action: (this as any)._action,
            __teaql_comment: (this as any)._comment,
            __teaql_load: {fullyLoaded: (this as any)._fullyLoaded, fields: [...(this as any)._loadedFields].sort()},
            "team_membership_list": graph.sourceMembers((this as any)._teamMembershipList),
            "access_change_record_list": graph.sourceMembers((this as any)._accessChangeRecordList),
            "ownership_transfer_list": graph.sourceMembers((this as any)._ownershipTransferList),
            "team_invitation_list": graph.sourceMembers((this as any)._teamInvitationList)
        }));
        // Keep omitted nodes in the immutable input review, not in the write plan.
        if (this.teaqlIsCancelledNew()) return;
        for (const child of (this as any)._teamMembershipList) {
            if (child.teaqlIsCancelledNew()) { child.teaqlNormalizeGraph(graph, seen); continue; }
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.tenantTeam;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("tenantTeam") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateTenantTeam(this);
            child.teaqlNormalizeGraph(graph, seen);
        }
        for (const child of (this as any)._accessChangeRecordList) {
            if (child.teaqlIsCancelledNew()) { child.teaqlNormalizeGraph(graph, seen); continue; }
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.tenantTeam;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("tenantTeam") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateTenantTeam(this);
            child.teaqlNormalizeGraph(graph, seen);
        }
        for (const child of (this as any)._ownershipTransferList) {
            if (child.teaqlIsCancelledNew()) { child.teaqlNormalizeGraph(graph, seen); continue; }
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.tenantTeam;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("tenantTeam") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateTenantTeam(this);
            child.teaqlNormalizeGraph(graph, seen);
        }
        for (const child of (this as any)._teamInvitationList) {
            if (child.teaqlIsCancelledNew()) { child.teaqlNormalizeGraph(graph, seen); continue; }
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.tenantTeam;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("tenantTeam") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateTenantTeam(this);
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
        TenantTeam.teaqlMutationFields.validate((this as any)._root.change(this.teaqlEntityKey()), action === "Update");
        if (pending) {
            nextEntityVersion(action, LoadedScalarSnapshot.forEntity(this)?.persistedVersion);
            if (action === "Update") {
                const notLoaded = [{ member: TenantTeam.__teaqlFields.ID_PROPERTY.member, canonical: TenantTeam.__teaqlFields.ID_PROPERTY.model }, { member: TenantTeam.__teaqlFields.IAM_PLATFORM_PROPERTY.member, canonical: TenantTeam.__teaqlFields.IAM_PLATFORM_PROPERTY.model }, { member: TenantTeam.__teaqlFields.TEAM_NAME_PROPERTY.member, canonical: TenantTeam.__teaqlFields.TEAM_NAME_PROPERTY.model }, { member: TenantTeam.__teaqlFields.TEAM_SLUG_PROPERTY.member, canonical: TenantTeam.__teaqlFields.TEAM_SLUG_PROPERTY.model }, { member: TenantTeam.__teaqlFields.OWNER_USER_PROPERTY.member, canonical: TenantTeam.__teaqlFields.OWNER_USER_PROPERTY.model }, { member: TenantTeam.__teaqlFields.TEAM_STATE_PROPERTY.member, canonical: TenantTeam.__teaqlFields.TEAM_STATE_PROPERTY.model }, { member: TenantTeam.__teaqlFields.CREATE_TIME_PROPERTY.member, canonical: TenantTeam.__teaqlFields.CREATE_TIME_PROPERTY.model }, { member: TenantTeam.__teaqlFields.UPDATE_TIME_PROPERTY.member, canonical: TenantTeam.__teaqlFields.UPDATE_TIME_PROPERTY.model }, { member: TenantTeam.__teaqlFields.VERSION_PROPERTY.member, canonical: TenantTeam.__teaqlFields.VERSION_PROPERTY.model }].find(field => !this.isLoaded(field.member));
                if (notLoaded) throw new CheckException([{ruleId: "invalid_type", entityType: "TenantTeam", location: ObjectLocation.property(notLoaded.canonical),
                    message: "Mutation requires a fully loaded entity"}]);
            }
        }
        let graphPending = pending;
        for (const [index, child] of (this as any)._teamMembershipList.entries()) {
            try { graphPending = child.teaqlAdmitGraph(seen) || graphPending; }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("team_membership_list").index(index);
                throw new CheckException(error.violations.map(violation => ({ ...violation, location: violation.location.prefixedBy(prefix) })));
            }
        }
        for (const [index, child] of (this as any)._accessChangeRecordList.entries()) {
            try { graphPending = child.teaqlAdmitGraph(seen) || graphPending; }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("access_change_record_list").index(index);
                throw new CheckException(error.violations.map(violation => ({ ...violation, location: violation.location.prefixedBy(prefix) })));
            }
        }
        for (const [index, child] of (this as any)._ownershipTransferList.entries()) {
            try { graphPending = child.teaqlAdmitGraph(seen) || graphPending; }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("ownership_transfer_list").index(index);
                throw new CheckException(error.violations.map(violation => ({ ...violation, location: violation.location.prefixedBy(prefix) })));
            }
        }
        for (const [index, child] of (this as any)._teamInvitationList.entries()) {
            try { graphPending = child.teaqlAdmitGraph(seen) || graphPending; }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("team_invitation_list").index(index);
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
        graph.discardRestoredFields(TenantTeam.teaqlMutationFields,
            (this as any)._root, this.teaqlEntityKey(), LoadedScalarSnapshot.forEntity(this));
        const pending = action !== "Update" || (this as any)._root.hasPending(this.teaqlEntityKey());
        if (action === "Update" && pending) {
            const notLoaded = [{ member: TenantTeam.__teaqlFields.ID_PROPERTY.member, canonical: TenantTeam.__teaqlFields.ID_PROPERTY.model }, { member: TenantTeam.__teaqlFields.IAM_PLATFORM_PROPERTY.member, canonical: TenantTeam.__teaqlFields.IAM_PLATFORM_PROPERTY.model }, { member: TenantTeam.__teaqlFields.TEAM_NAME_PROPERTY.member, canonical: TenantTeam.__teaqlFields.TEAM_NAME_PROPERTY.model }, { member: TenantTeam.__teaqlFields.TEAM_SLUG_PROPERTY.member, canonical: TenantTeam.__teaqlFields.TEAM_SLUG_PROPERTY.model }, { member: TenantTeam.__teaqlFields.OWNER_USER_PROPERTY.member, canonical: TenantTeam.__teaqlFields.OWNER_USER_PROPERTY.model }, { member: TenantTeam.__teaqlFields.TEAM_STATE_PROPERTY.member, canonical: TenantTeam.__teaqlFields.TEAM_STATE_PROPERTY.model }, { member: TenantTeam.__teaqlFields.CREATE_TIME_PROPERTY.member, canonical: TenantTeam.__teaqlFields.CREATE_TIME_PROPERTY.model }, { member: TenantTeam.__teaqlFields.UPDATE_TIME_PROPERTY.member, canonical: TenantTeam.__teaqlFields.UPDATE_TIME_PROPERTY.model }, { member: TenantTeam.__teaqlFields.VERSION_PROPERTY.member, canonical: TenantTeam.__teaqlFields.VERSION_PROPERTY.model }]
                .find(field => !this.isLoaded(field.member));
            if (notLoaded) {
                throw new CheckException([{
                    ruleId: "invalid_type",
                    entityType: "TenantTeam",
                    location: ObjectLocation.property(notLoaded.canonical),
                    message: "Mutation requires a fully loaded entity",
                }]);
            }
        }
        const request = graph.request({
            entity: "TenantTeam", action,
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
        for (const [index, child] of (this as any)._teamMembershipList.entries()) {
            if (child.teaqlIsCancelledNew()) continue;
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.tenantTeam;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("tenantTeam") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateTenantTeam(this);
            try { child.teaqlPreflightGraph(context, service, graph, scope, seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("team_membership_list").index(index);
                throw new CheckException(context.translateCheckResults(error.violations.map(violation => ({
                    ...violation, location: violation.location.prefixedBy(prefix),
                }))));
            }
        }
        for (const [index, child] of (this as any)._accessChangeRecordList.entries()) {
            if (child.teaqlIsCancelledNew()) continue;
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.tenantTeam;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("tenantTeam") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateTenantTeam(this);
            try { child.teaqlPreflightGraph(context, service, graph, scope, seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("access_change_record_list").index(index);
                throw new CheckException(context.translateCheckResults(error.violations.map(violation => ({
                    ...violation, location: violation.location.prefixedBy(prefix),
                }))));
            }
        }
        for (const [index, child] of (this as any)._ownershipTransferList.entries()) {
            if (child.teaqlIsCancelledNew()) continue;
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.tenantTeam;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("tenantTeam") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateTenantTeam(this);
            try { child.teaqlPreflightGraph(context, service, graph, scope, seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("ownership_transfer_list").index(index);
                throw new CheckException(context.translateCheckResults(error.violations.map(violation => ({
                    ...violation, location: violation.location.prefixedBy(prefix),
                }))));
            }
        }
        for (const [index, child] of (this as any)._teamInvitationList.entries()) {
            if (child.teaqlIsCancelledNew()) continue;
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.tenantTeam;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("tenantTeam") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateTenantTeam(this);
            try { child.teaqlPreflightGraph(context, service, graph, scope, seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("team_invitation_list").index(index);
                throw new CheckException(context.translateCheckResults(error.violations.map(violation => ({
                    ...violation, location: violation.location.prefixedBy(prefix),
                }))));
            }
        }
    }

    /** @internal Used by generated relation cascades inside the root graph transaction. */
    async teaqlSaveWithinGraph(context: UserContext, service: TeaQLDataService, graph: GraphMutationSession, parent?: MutationTraceScope, seen = new Set<object>()): Promise<TenantTeam> {
        if (this.teaqlIsCancelledNew()) { graph.validatePreparedSources(); return this; }
        if (!parent) new MutationIntent((this as any)._comment);
        if (seen.has(this)) return this;
        seen.add(this);
        const action = (this as any)._action;
        const ledgerPayload = (this as any)._root.change(this.teaqlEntityKey());
        const mutation = {
            entity: "TenantTeam",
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
            for (const [index, child] of (this as any)._teamMembershipList.entries()) {
                if (child.teaqlIsCancelledNew()) continue;
                child.teaqlAttachRoot((this as any)._root);
                const currentParent = child.tenantTeam;
                if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                    && (this.id === undefined || !child.isLoaded("tenantTeam") || (typeof currentParent === "object" && currentParent !== null
                    ? currentParent.id : currentParent) !== this.id)) child.updateTenantTeam(this);
                try { await child.teaqlSaveWithinGraph(context, service, graph, scope, seen); }
                catch (error) {
                    if (!(error instanceof CheckException)) throw error;
                    const prefix = ObjectLocation.property("team_membership_list").index(index);
                    throw new CheckException(context.translateCheckResults(error.violations.map(violation => ({
                        ...violation, location: violation.location.prefixedBy(prefix),
                    }))));
                }
            }
            for (const [index, child] of (this as any)._accessChangeRecordList.entries()) {
                if (child.teaqlIsCancelledNew()) continue;
                child.teaqlAttachRoot((this as any)._root);
                const currentParent = child.tenantTeam;
                if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                    && (this.id === undefined || !child.isLoaded("tenantTeam") || (typeof currentParent === "object" && currentParent !== null
                    ? currentParent.id : currentParent) !== this.id)) child.updateTenantTeam(this);
                try { await child.teaqlSaveWithinGraph(context, service, graph, scope, seen); }
                catch (error) {
                    if (!(error instanceof CheckException)) throw error;
                    const prefix = ObjectLocation.property("access_change_record_list").index(index);
                    throw new CheckException(context.translateCheckResults(error.violations.map(violation => ({
                        ...violation, location: violation.location.prefixedBy(prefix),
                    }))));
                }
            }
            for (const [index, child] of (this as any)._ownershipTransferList.entries()) {
                if (child.teaqlIsCancelledNew()) continue;
                child.teaqlAttachRoot((this as any)._root);
                const currentParent = child.tenantTeam;
                if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                    && (this.id === undefined || !child.isLoaded("tenantTeam") || (typeof currentParent === "object" && currentParent !== null
                    ? currentParent.id : currentParent) !== this.id)) child.updateTenantTeam(this);
                try { await child.teaqlSaveWithinGraph(context, service, graph, scope, seen); }
                catch (error) {
                    if (!(error instanceof CheckException)) throw error;
                    const prefix = ObjectLocation.property("ownership_transfer_list").index(index);
                    throw new CheckException(context.translateCheckResults(error.violations.map(violation => ({
                        ...violation, location: violation.location.prefixedBy(prefix),
                    }))));
                }
            }
            for (const [index, child] of (this as any)._teamInvitationList.entries()) {
                if (child.teaqlIsCancelledNew()) continue;
                child.teaqlAttachRoot((this as any)._root);
                const currentParent = child.tenantTeam;
                if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                    && (this.id === undefined || !child.isLoaded("tenantTeam") || (typeof currentParent === "object" && currentParent !== null
                    ? currentParent.id : currentParent) !== this.id)) child.updateTenantTeam(this);
                try { await child.teaqlSaveWithinGraph(context, service, graph, scope, seen); }
                catch (error) {
                    if (!(error instanceof CheckException)) throw error;
                    const prefix = ObjectLocation.property("team_invitation_list").index(index);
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
                for (const field of [{ member: TenantTeam.__teaqlFields.ID_PROPERTY.member, canonical: TenantTeam.__teaqlFields.ID_PROPERTY.model }, { member: TenantTeam.__teaqlFields.IAM_PLATFORM_PROPERTY.member, canonical: TenantTeam.__teaqlFields.IAM_PLATFORM_PROPERTY.model }, { member: TenantTeam.__teaqlFields.TEAM_NAME_PROPERTY.member, canonical: TenantTeam.__teaqlFields.TEAM_NAME_PROPERTY.model }, { member: TenantTeam.__teaqlFields.TEAM_SLUG_PROPERTY.member, canonical: TenantTeam.__teaqlFields.TEAM_SLUG_PROPERTY.model }, { member: TenantTeam.__teaqlFields.OWNER_USER_PROPERTY.member, canonical: TenantTeam.__teaqlFields.OWNER_USER_PROPERTY.model }, { member: TenantTeam.__teaqlFields.TEAM_STATE_PROPERTY.member, canonical: TenantTeam.__teaqlFields.TEAM_STATE_PROPERTY.model }, { member: TenantTeam.__teaqlFields.CREATE_TIME_PROPERTY.member, canonical: TenantTeam.__teaqlFields.CREATE_TIME_PROPERTY.model }, { member: TenantTeam.__teaqlFields.UPDATE_TIME_PROPERTY.member, canonical: TenantTeam.__teaqlFields.UPDATE_TIME_PROPERTY.model }, { member: TenantTeam.__teaqlFields.VERSION_PROPERTY.member, canonical: TenantTeam.__teaqlFields.VERSION_PROPERTY.model }]) {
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
        for (const [index, child] of (this as any)._teamMembershipList.entries()) {
            if (child.teaqlIsCancelledNew()) continue;
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.tenantTeam;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("tenantTeam") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateTenantTeam(this);
            try { await child.teaqlSaveWithinGraph(context, service, graph, scope, seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("team_membership_list").index(index);
                throw new CheckException(context.translateCheckResults(error.violations.map(violation => ({
                    ...violation, location: violation.location.prefixedBy(prefix),
                }))));
            }
        }
        for (const [index, child] of (this as any)._accessChangeRecordList.entries()) {
            if (child.teaqlIsCancelledNew()) continue;
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.tenantTeam;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("tenantTeam") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateTenantTeam(this);
            try { await child.teaqlSaveWithinGraph(context, service, graph, scope, seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("access_change_record_list").index(index);
                throw new CheckException(context.translateCheckResults(error.violations.map(violation => ({
                    ...violation, location: violation.location.prefixedBy(prefix),
                }))));
            }
        }
        for (const [index, child] of (this as any)._ownershipTransferList.entries()) {
            if (child.teaqlIsCancelledNew()) continue;
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.tenantTeam;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("tenantTeam") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateTenantTeam(this);
            try { await child.teaqlSaveWithinGraph(context, service, graph, scope, seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("ownership_transfer_list").index(index);
                throw new CheckException(context.translateCheckResults(error.violations.map(violation => ({
                    ...violation, location: violation.location.prefixedBy(prefix),
                }))));
            }
        }
        for (const [index, child] of (this as any)._teamInvitationList.entries()) {
            if (child.teaqlIsCancelledNew()) continue;
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.tenantTeam;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("tenantTeam") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateTenantTeam(this);
            try { await child.teaqlSaveWithinGraph(context, service, graph, scope, seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("team_invitation_list").index(index);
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
            [TenantTeam.__teaqlFields.ID_PROPERTY.model]: this.id,
            [TenantTeam.__teaqlFields.IAM_PLATFORM_PROPERTY.model]: this.iamPlatform,
            [TenantTeam.__teaqlFields.TEAM_NAME_PROPERTY.model]: this.teamName,
            [TenantTeam.__teaqlFields.TEAM_SLUG_PROPERTY.model]: this.teamSlug,
            [TenantTeam.__teaqlFields.OWNER_USER_PROPERTY.model]: this.ownerUser,
            [TenantTeam.__teaqlFields.TEAM_STATE_PROPERTY.model]: this.teamState,
            [TenantTeam.__teaqlFields.CREATE_TIME_PROPERTY.model]: this.createTime,
            [TenantTeam.__teaqlFields.UPDATE_TIME_PROPERTY.model]: this.updateTime,
            [TenantTeam.__teaqlFields.VERSION_PROPERTY.model]: this.version
        };
    }

    private teaqlScalarSnapshot(): LoadedScalarSnapshot {
        return new LoadedScalarSnapshot(this.teaqlMutationPayload(), this.teaqlEntityKey(), (this as any).version);
    }

    updateId(value: string): this {
        this.id = value;
        this.markLoaded(TenantTeam.__teaqlFields.ID_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), TenantTeam.__teaqlFields.ID_PROPERTY.model, value);
        return this;
    }

    updateTeamName(value: string): this {
        this.teamName = value;
        this.markLoaded(TenantTeam.__teaqlFields.TEAM_NAME_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), TenantTeam.__teaqlFields.TEAM_NAME_PROPERTY.model, value);
        return this;
    }

    updateTeamSlug(value: string): this {
        this.teamSlug = value;
        this.markLoaded(TenantTeam.__teaqlFields.TEAM_SLUG_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), TenantTeam.__teaqlFields.TEAM_SLUG_PROPERTY.model, value);
        return this;
    }

    updateCreateTime(value: string): this {
        this.createTime = value;
        this.markLoaded(TenantTeam.__teaqlFields.CREATE_TIME_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), TenantTeam.__teaqlFields.CREATE_TIME_PROPERTY.model, value);
        return this;
    }

    updateUpdateTime(value: string): this {
        this.updateTime = value;
        this.markLoaded(TenantTeam.__teaqlFields.UPDATE_TIME_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), TenantTeam.__teaqlFields.UPDATE_TIME_PROPERTY.model, value);
        return this;
    }

    updateVersion(value: EntityVersion): this {
        this.version = value;
        this.markLoaded(TenantTeam.__teaqlFields.VERSION_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), TenantTeam.__teaqlFields.VERSION_PROPERTY.model, value);
        return this;
    }
    updateIamPlatform(value: any): this {
        this.iamPlatform = value?.id ?? value;
        this.markLoaded(TenantTeam.__teaqlFields.IAM_PLATFORM_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), TenantTeam.__teaqlFields.IAM_PLATFORM_PROPERTY.model, this.iamPlatform);
        return this;
    }


    updateOwnerUser(value: any): this {
        this.ownerUser = value?.id ?? value;
        this.markLoaded(TenantTeam.__teaqlFields.OWNER_USER_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), TenantTeam.__teaqlFields.OWNER_USER_PROPERTY.model, this.ownerUser);
        return this;
    }


    updateTeamState(value: any): this {
        this.teamState = value?.id ?? value;
        this.markLoaded(TenantTeam.__teaqlFields.TEAM_STATE_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), TenantTeam.__teaqlFields.TEAM_STATE_PROPERTY.model, this.teamState);
        return this;
    }
    public updateTeamStateToActive(): TenantTeam {
        this.teamState = "1001";
        this.markLoaded(TenantTeam.__teaqlFields.TEAM_STATE_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), TenantTeam.__teaqlFields.TEAM_STATE_PROPERTY.model, this.teamState);
        return this;
    }
    public updateTeamStateToSuspended(): TenantTeam {
        this.teamState = "1002";
        this.markLoaded(TenantTeam.__teaqlFields.TEAM_STATE_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), TenantTeam.__teaqlFields.TEAM_STATE_PROPERTY.model, this.teamState);
        return this;
    }
    public updateTeamStateToClosed(): TenantTeam {
        this.teamState = "1003";
        this.markLoaded(TenantTeam.__teaqlFields.TEAM_STATE_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), TenantTeam.__teaqlFields.TEAM_STATE_PROPERTY.model, this.teamState);
        return this;
    }

    teamMembershipList(): SmartList<TeamMembership> {
        return (this as any)._teamMembershipList;
    }

    accessChangeRecordList(): SmartList<AccessChangeRecord> {
        return (this as any)._accessChangeRecordList;
    }

    ownershipTransferList(): SmartList<OwnershipTransfer> {
        return (this as any)._ownershipTransferList;
    }

    teamInvitationList(): SmartList<TeamInvitation> {
        return (this as any)._teamInvitationList;
    }
}