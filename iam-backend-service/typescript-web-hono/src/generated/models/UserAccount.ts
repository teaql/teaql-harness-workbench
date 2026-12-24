import { CheckException, integer32Error, EntityCreation, EntityCreationError, Decimal, decimal, Long, long, LocalTime, localTime, EntityVersion, entityVersion, nextEntityVersion, EntityKey, EntityRoot, GraphMutationSession, LoadedScalarSnapshot, MutationFieldLayout, MutationIntent, MutationTraceScope, ObjectLocation, SmartList, TeaQLDataService, UserContext } from '../../teaql-ts';
import { IamPlatform } from './IamPlatform';
import { AccountState } from './AccountState';
import { TenantTeam } from './TenantTeam';
import { TeamMembership } from './TeamMembership';
import { AccessChangeRecord } from './AccessChangeRecord';
import { OwnershipTransfer } from './OwnershipTransfer';
import { LoginSession } from './LoginSession';
import { AuthenticationEvent } from './AuthenticationEvent';
import { TeamInvitation } from './TeamInvitation';

const teaqlConstruction = Symbol("managed entity construction");

export class UserAccount {
    /** @internal Generated names shared by requests and entity state. */
    static readonly __teaqlFields = {
        ID_PROPERTY: { member: "id", model: "id" },
        IAM_PLATFORM_PROPERTY: { member: "iamPlatform", model: "iam_platform" },
        GITHUB_USERNAME_PROPERTY: { member: "githubUsername", model: "github_username" },
        VERIFIED_EMAIL_PROPERTY: { member: "verifiedEmail", model: "verified_email" },
        ACCOUNT_STATE_PROPERTY: { member: "accountState", model: "account_state" },
        CREATE_TIME_PROPERTY: { member: "createTime", model: "create_time" },
        UPDATE_TIME_PROPERTY: { member: "updateTime", model: "update_time" },
        GITHUB_SUBJECT_PROPERTY: { member: "githubSubject", model: "github_subject" },
        VERSION_PROPERTY: { member: "version", model: "version" }
    } as const;

    private static teaqlTemporaryId = 0;
    private static readonly teaqlMutationFields = new MutationFieldLayout("UserAccount",
        [UserAccount.__teaqlFields.ID_PROPERTY.model, UserAccount.__teaqlFields.IAM_PLATFORM_PROPERTY.model, UserAccount.__teaqlFields.GITHUB_USERNAME_PROPERTY.model, UserAccount.__teaqlFields.VERIFIED_EMAIL_PROPERTY.model, UserAccount.__teaqlFields.ACCOUNT_STATE_PROPERTY.model, UserAccount.__teaqlFields.CREATE_TIME_PROPERTY.model, UserAccount.__teaqlFields.UPDATE_TIME_PROPERTY.model, UserAccount.__teaqlFields.GITHUB_SUBJECT_PROPERTY.model, UserAccount.__teaqlFields.VERSION_PROPERTY.model], { id: "immutable_field", version: "immutable_field" });
        id?: string;
        iamPlatform?: IamPlatform | string;
        githubUsername?: string;
        verifiedEmail?: string;
        accountState?: AccountState | string;
        createTime?: string;
        updateTime?: string;
        githubSubject?: string;
        version?: EntityVersion;

    private constructor(init?: Partial<UserAccount>, token?: symbol, creation = false) {
        if (token !== teaqlConstruction) throw new EntityCreationError();
        Object.defineProperty(this, "_action", { value: creation ? "Create" : "Update", writable: true, enumerable: false });
        Object.defineProperty(this, "_comment", { value: undefined, writable: true, enumerable: false });
        Object.defineProperty(this, "_fullyLoaded", { value: creation, writable: true, enumerable: false });
        Object.defineProperty(this, "_loadedFields", { value: new Set(Object.keys(init || {})), writable: true, enumerable: false });
        Object.defineProperty(this, "_root", { value: new EntityRoot(), writable: true, enumerable: false });
        Object.defineProperty(this, "_ledgerId", { value: init?.id ?? --UserAccount.teaqlTemporaryId, writable: true, enumerable: false });
        Object.defineProperty(this, "_tenantTeamList", { value: creation ? new SmartList() : SmartList.empty(), writable: true, enumerable: false });
        Object.defineProperty(this, "_teamMembershipList", { value: creation ? new SmartList() : SmartList.empty(), writable: true, enumerable: false });
        Object.defineProperty(this, "_accessChangeRecordListAsSubjectUser", { value: creation ? new SmartList() : SmartList.empty(), writable: true, enumerable: false });
        Object.defineProperty(this, "_accessChangeRecordListAsActionOperator", { value: creation ? new SmartList() : SmartList.empty(), writable: true, enumerable: false });
        Object.defineProperty(this, "_ownershipTransferListAsInitiatingOwner", { value: creation ? new SmartList() : SmartList.empty(), writable: true, enumerable: false });
        Object.defineProperty(this, "_ownershipTransferListAsRecipientUser", { value: creation ? new SmartList() : SmartList.empty(), writable: true, enumerable: false });
        Object.defineProperty(this, "_loginSessionList", { value: creation ? new SmartList() : SmartList.empty(), writable: true, enumerable: false });
        Object.defineProperty(this, "_authenticationEventList", { value: creation ? new SmartList() : SmartList.empty(), writable: true, enumerable: false });
        Object.defineProperty(this, "_teamInvitationListAsInvitedBy", { value: creation ? new SmartList() : SmartList.empty(), writable: true, enumerable: false });
        Object.defineProperty(this, "_teamInvitationListAsAcceptedBy", { value: creation ? new SmartList() : SmartList.empty(), writable: true, enumerable: false });
        if (init) {
            const fields: Record<string, unknown> = { ...(init as Record<string, unknown>) };
            for (const key of ["_action", "_comment", "_fullyLoaded", "_loadedFields", "_root", "_ledgerId"]) delete fields[key];
            delete fields["tenantTeamList"];
            delete fields["teamMembershipList"];
            delete fields["accessChangeRecordListAsSubjectUser"];
            delete fields["accessChangeRecordListAsActionOperator"];
            delete fields["ownershipTransferListAsInitiatingOwner"];
            delete fields["ownershipTransferListAsRecipientUser"];
            delete fields["loginSessionList"];
            delete fields["authenticationEventList"];
            delete fields["teamInvitationListAsInvitedBy"];
            delete fields["teamInvitationListAsAcceptedBy"];
            Object.assign(this, fields);
            if ((init as any).iamPlatform && typeof (init as any).iamPlatform === "object") {
                this.iamPlatform = (init as any).iamPlatform instanceof IamPlatform
                    ? (init as any).iamPlatform
                    : IamPlatform.fromRecord((init as any).iamPlatform);
                this.markLoaded(UserAccount.__teaqlFields.IAM_PLATFORM_PROPERTY.member);
            }
            if ((init as any).accountState && typeof (init as any).accountState === "object") {
                this.accountState = (init as any).accountState instanceof AccountState
                    ? (init as any).accountState
                    : AccountState.fromRecord((init as any).accountState);
                this.markLoaded(UserAccount.__teaqlFields.ACCOUNT_STATE_PROPERTY.member);
            }
            if (Array.isArray((init as any).tenantTeamList)) {
                const selected = (init as any).tenantTeamList;
                (this as any)._tenantTeamList = new SmartList(selected.map(
                    (child: unknown) => child instanceof TenantTeam
                        ? child
                        : TenantTeam.fromRecord(child as Record<string, unknown>),
                ), { totalCount: selected.totalCount, aggregations: selected.aggregations,
                    summary: selected.summary, facets: selected.facets, isLoaded: selected.isLoaded ?? true });
                this.markLoaded("tenantTeamList");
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
            if (Array.isArray((init as any).accessChangeRecordListAsSubjectUser)) {
                const selected = (init as any).accessChangeRecordListAsSubjectUser;
                (this as any)._accessChangeRecordListAsSubjectUser = new SmartList(selected.map(
                    (child: unknown) => child instanceof AccessChangeRecord
                        ? child
                        : AccessChangeRecord.fromRecord(child as Record<string, unknown>),
                ), { totalCount: selected.totalCount, aggregations: selected.aggregations,
                    summary: selected.summary, facets: selected.facets, isLoaded: selected.isLoaded ?? true });
                this.markLoaded("accessChangeRecordListAsSubjectUser");
            }
            if (Array.isArray((init as any).accessChangeRecordListAsActionOperator)) {
                const selected = (init as any).accessChangeRecordListAsActionOperator;
                (this as any)._accessChangeRecordListAsActionOperator = new SmartList(selected.map(
                    (child: unknown) => child instanceof AccessChangeRecord
                        ? child
                        : AccessChangeRecord.fromRecord(child as Record<string, unknown>),
                ), { totalCount: selected.totalCount, aggregations: selected.aggregations,
                    summary: selected.summary, facets: selected.facets, isLoaded: selected.isLoaded ?? true });
                this.markLoaded("accessChangeRecordListAsActionOperator");
            }
            if (Array.isArray((init as any).ownershipTransferListAsInitiatingOwner)) {
                const selected = (init as any).ownershipTransferListAsInitiatingOwner;
                (this as any)._ownershipTransferListAsInitiatingOwner = new SmartList(selected.map(
                    (child: unknown) => child instanceof OwnershipTransfer
                        ? child
                        : OwnershipTransfer.fromRecord(child as Record<string, unknown>),
                ), { totalCount: selected.totalCount, aggregations: selected.aggregations,
                    summary: selected.summary, facets: selected.facets, isLoaded: selected.isLoaded ?? true });
                this.markLoaded("ownershipTransferListAsInitiatingOwner");
            }
            if (Array.isArray((init as any).ownershipTransferListAsRecipientUser)) {
                const selected = (init as any).ownershipTransferListAsRecipientUser;
                (this as any)._ownershipTransferListAsRecipientUser = new SmartList(selected.map(
                    (child: unknown) => child instanceof OwnershipTransfer
                        ? child
                        : OwnershipTransfer.fromRecord(child as Record<string, unknown>),
                ), { totalCount: selected.totalCount, aggregations: selected.aggregations,
                    summary: selected.summary, facets: selected.facets, isLoaded: selected.isLoaded ?? true });
                this.markLoaded("ownershipTransferListAsRecipientUser");
            }
            if (Array.isArray((init as any).loginSessionList)) {
                const selected = (init as any).loginSessionList;
                (this as any)._loginSessionList = new SmartList(selected.map(
                    (child: unknown) => child instanceof LoginSession
                        ? child
                        : LoginSession.fromRecord(child as Record<string, unknown>),
                ), { totalCount: selected.totalCount, aggregations: selected.aggregations,
                    summary: selected.summary, facets: selected.facets, isLoaded: selected.isLoaded ?? true });
                this.markLoaded("loginSessionList");
            }
            if (Array.isArray((init as any).authenticationEventList)) {
                const selected = (init as any).authenticationEventList;
                (this as any)._authenticationEventList = new SmartList(selected.map(
                    (child: unknown) => child instanceof AuthenticationEvent
                        ? child
                        : AuthenticationEvent.fromRecord(child as Record<string, unknown>),
                ), { totalCount: selected.totalCount, aggregations: selected.aggregations,
                    summary: selected.summary, facets: selected.facets, isLoaded: selected.isLoaded ?? true });
                this.markLoaded("authenticationEventList");
            }
            if (Array.isArray((init as any).teamInvitationListAsInvitedBy)) {
                const selected = (init as any).teamInvitationListAsInvitedBy;
                (this as any)._teamInvitationListAsInvitedBy = new SmartList(selected.map(
                    (child: unknown) => child instanceof TeamInvitation
                        ? child
                        : TeamInvitation.fromRecord(child as Record<string, unknown>),
                ), { totalCount: selected.totalCount, aggregations: selected.aggregations,
                    summary: selected.summary, facets: selected.facets, isLoaded: selected.isLoaded ?? true });
                this.markLoaded("teamInvitationListAsInvitedBy");
            }
            if (Array.isArray((init as any).teamInvitationListAsAcceptedBy)) {
                const selected = (init as any).teamInvitationListAsAcceptedBy;
                (this as any)._teamInvitationListAsAcceptedBy = new SmartList(selected.map(
                    (child: unknown) => child instanceof TeamInvitation
                        ? child
                        : TeamInvitation.fromRecord(child as Record<string, unknown>),
                ), { totalCount: selected.totalCount, aggregations: selected.aggregations,
                    summary: selected.summary, facets: selected.facets, isLoaded: selected.isLoaded ?? true });
                this.markLoaded("teamInvitationListAsAcceptedBy");
            }
        }
        const key = this.teaqlEntityKey();
        if ((this as any).version !== undefined) (this as any).version = entityVersion((this as any).version);
        if ((this as any)._action === "Create") (this as any)._root.markAsNew(key);
        else if ((this as any).version !== undefined) (this as any)._root.setOriginalVersion(key, (this as any).version);
        LoadedScalarSnapshot.captureFor(this, this.teaqlMutationPayload(), key, (this as any).version,
            creation ? "creationBaseline" : "hydrated");
    }

    private teaqlEntityKey(): EntityKey { return { entity: "UserAccount", id: (this as any)._ledgerId }; }
    /** @internal Restore known equal scalars after the prepared graph completes. */
    private teaqlRestoreFixedValues(values: Readonly<Record<string, unknown>>): void {
        for (const field of [{ member: UserAccount.__teaqlFields.ID_PROPERTY.member, canonical: UserAccount.__teaqlFields.ID_PROPERTY.model }, { member: UserAccount.__teaqlFields.GITHUB_USERNAME_PROPERTY.member, canonical: UserAccount.__teaqlFields.GITHUB_USERNAME_PROPERTY.model }, { member: UserAccount.__teaqlFields.VERIFIED_EMAIL_PROPERTY.member, canonical: UserAccount.__teaqlFields.VERIFIED_EMAIL_PROPERTY.model }, { member: UserAccount.__teaqlFields.CREATE_TIME_PROPERTY.member, canonical: UserAccount.__teaqlFields.CREATE_TIME_PROPERTY.model }, { member: UserAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member, canonical: UserAccount.__teaqlFields.UPDATE_TIME_PROPERTY.model }, { member: UserAccount.__teaqlFields.GITHUB_SUBJECT_PROPERTY.member, canonical: UserAccount.__teaqlFields.GITHUB_SUBJECT_PROPERTY.model }, { member: UserAccount.__teaqlFields.VERSION_PROPERTY.member, canonical: UserAccount.__teaqlFields.VERSION_PROPERTY.model }]) {
            if (Object.prototype.hasOwnProperty.call(values, field.canonical)) (this as any)[field.member] = values[field.canonical];
        }
    }
    private teaqlAttachRoot(root: EntityRoot, hydration = false): this {
        if ((this as any)._root !== root) {
            root.mergeEntityFrom((this as any)._root, this.teaqlEntityKey());
            (this as any)._root = root;
        }
        for (const child of (this as any)._tenantTeamList) child.teaqlAttachRoot(root, hydration);
        for (const child of (this as any)._teamMembershipList) child.teaqlAttachRoot(root, hydration);
        for (const child of (this as any)._accessChangeRecordListAsSubjectUser) child.teaqlAttachRoot(root, hydration);
        for (const child of (this as any)._accessChangeRecordListAsActionOperator) child.teaqlAttachRoot(root, hydration);
        for (const child of (this as any)._ownershipTransferListAsInitiatingOwner) child.teaqlAttachRoot(root, hydration);
        for (const child of (this as any)._ownershipTransferListAsRecipientUser) child.teaqlAttachRoot(root, hydration);
        for (const child of (this as any)._loginSessionList) child.teaqlAttachRoot(root, hydration);
        for (const child of (this as any)._authenticationEventList) child.teaqlAttachRoot(root, hydration);
        for (const child of (this as any)._teamInvitationListAsInvitedBy) child.teaqlAttachRoot(root, hydration);
        for (const child of (this as any)._teamInvitationListAsAcceptedBy) child.teaqlAttachRoot(root, hydration);
        return this;
    }

    static fromRecord(record: Record<string, unknown>, root?: EntityRoot): UserAccount {
        const entity = EntityCreation.hydrated(new UserAccount(record as Partial<UserAccount>, teaqlConstruction));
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
                .map(([key, value]) => [key, UserAccount.teaqlJsonValue(value, active)]));
            const childrenTenantTeamList = this.tenantTeamList();
            if (childrenTenantTeamList.isLoaded || childrenTenantTeamList.some(child =>
                (child as any)._root.hasPending((child as any).teaqlEntityKey()))) {
                payload["tenantTeamList"] = UserAccount.teaqlJsonValue(childrenTenantTeamList, active);
            }
            const childrenTeamMembershipList = this.teamMembershipList();
            if (childrenTeamMembershipList.isLoaded || childrenTeamMembershipList.some(child =>
                (child as any)._root.hasPending((child as any).teaqlEntityKey()))) {
                payload["teamMembershipList"] = UserAccount.teaqlJsonValue(childrenTeamMembershipList, active);
            }
            const childrenAccessChangeRecordListAsSubjectUser = this.accessChangeRecordListAsSubjectUser();
            if (childrenAccessChangeRecordListAsSubjectUser.isLoaded || childrenAccessChangeRecordListAsSubjectUser.some(child =>
                (child as any)._root.hasPending((child as any).teaqlEntityKey()))) {
                payload["accessChangeRecordListAsSubjectUser"] = UserAccount.teaqlJsonValue(childrenAccessChangeRecordListAsSubjectUser, active);
            }
            const childrenAccessChangeRecordListAsActionOperator = this.accessChangeRecordListAsActionOperator();
            if (childrenAccessChangeRecordListAsActionOperator.isLoaded || childrenAccessChangeRecordListAsActionOperator.some(child =>
                (child as any)._root.hasPending((child as any).teaqlEntityKey()))) {
                payload["accessChangeRecordListAsActionOperator"] = UserAccount.teaqlJsonValue(childrenAccessChangeRecordListAsActionOperator, active);
            }
            const childrenOwnershipTransferListAsInitiatingOwner = this.ownershipTransferListAsInitiatingOwner();
            if (childrenOwnershipTransferListAsInitiatingOwner.isLoaded || childrenOwnershipTransferListAsInitiatingOwner.some(child =>
                (child as any)._root.hasPending((child as any).teaqlEntityKey()))) {
                payload["ownershipTransferListAsInitiatingOwner"] = UserAccount.teaqlJsonValue(childrenOwnershipTransferListAsInitiatingOwner, active);
            }
            const childrenOwnershipTransferListAsRecipientUser = this.ownershipTransferListAsRecipientUser();
            if (childrenOwnershipTransferListAsRecipientUser.isLoaded || childrenOwnershipTransferListAsRecipientUser.some(child =>
                (child as any)._root.hasPending((child as any).teaqlEntityKey()))) {
                payload["ownershipTransferListAsRecipientUser"] = UserAccount.teaqlJsonValue(childrenOwnershipTransferListAsRecipientUser, active);
            }
            const childrenLoginSessionList = this.loginSessionList();
            if (childrenLoginSessionList.isLoaded || childrenLoginSessionList.some(child =>
                (child as any)._root.hasPending((child as any).teaqlEntityKey()))) {
                payload["loginSessionList"] = UserAccount.teaqlJsonValue(childrenLoginSessionList, active);
            }
            const childrenAuthenticationEventList = this.authenticationEventList();
            if (childrenAuthenticationEventList.isLoaded || childrenAuthenticationEventList.some(child =>
                (child as any)._root.hasPending((child as any).teaqlEntityKey()))) {
                payload["authenticationEventList"] = UserAccount.teaqlJsonValue(childrenAuthenticationEventList, active);
            }
            const childrenTeamInvitationListAsInvitedBy = this.teamInvitationListAsInvitedBy();
            if (childrenTeamInvitationListAsInvitedBy.isLoaded || childrenTeamInvitationListAsInvitedBy.some(child =>
                (child as any)._root.hasPending((child as any).teaqlEntityKey()))) {
                payload["teamInvitationListAsInvitedBy"] = UserAccount.teaqlJsonValue(childrenTeamInvitationListAsInvitedBy, active);
            }
            const childrenTeamInvitationListAsAcceptedBy = this.teamInvitationListAsAcceptedBy();
            if (childrenTeamInvitationListAsAcceptedBy.isLoaded || childrenTeamInvitationListAsAcceptedBy.some(child =>
                (child as any)._root.hasPending((child as any).teaqlEntityKey()))) {
                payload["teamInvitationListAsAcceptedBy"] = UserAccount.teaqlJsonValue(childrenTeamInvitationListAsAcceptedBy, active);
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

    static refer(id: string | number): UserAccount {
        return UserAccount.fromRecord({ id: String(id) });
    }

    /** @internal Generated Runtime Module fixed-ID construction capability. */
    static teaqlBootstrapNew(context: UserContext, id: string | number): UserAccount {
        return EntityCreation.bootstrap(context, "UserAccount", id,
            reserved => new UserAccount({id: reserved} as Partial<UserAccount>, teaqlConstruction, true));
    }

    /** @internal Q owns the awaited public creation entry point. */
    static teaqlCreate(context: UserContext): Promise<UserAccount> {
        return EntityCreation.create(context, "UserAccount",
            reserved => new UserAccount({id: reserved} as Partial<UserAccount>, teaqlConstruction, true));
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

    async save(context: UserContext): Promise<UserAccount> {
        try {
            const intent = new MutationIntent((this as any)._comment);
            this.teaqlValidateLoadedIdentities();
            if (this.teaqlIsCancelledNew()) throw new CheckException([{ruleId: "invalid_deletion_state",
                entityType: "UserAccount", location: ObjectLocation.property("id"),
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
        for (const child of (this as any)._tenantTeamList) {
            if (child.teaqlHasPendingGraph(new Set<object>([this]))) throw new CheckException([{ruleId: "invalid_deletion_state",
                entityType: "UserAccount", location: ObjectLocation.property("tenant_team_list"),
                message: "Cancelled new entity has pending descendants; explicit resolution is required"}]);
        }
        for (const child of (this as any)._teamMembershipList) {
            if (child.teaqlHasPendingGraph(new Set<object>([this]))) throw new CheckException([{ruleId: "invalid_deletion_state",
                entityType: "UserAccount", location: ObjectLocation.property("team_membership_list"),
                message: "Cancelled new entity has pending descendants; explicit resolution is required"}]);
        }
        for (const child of (this as any)._accessChangeRecordListAsSubjectUser) {
            if (child.teaqlHasPendingGraph(new Set<object>([this]))) throw new CheckException([{ruleId: "invalid_deletion_state",
                entityType: "UserAccount", location: ObjectLocation.property("access_change_record_list_as_subject_user"),
                message: "Cancelled new entity has pending descendants; explicit resolution is required"}]);
        }
        for (const child of (this as any)._accessChangeRecordListAsActionOperator) {
            if (child.teaqlHasPendingGraph(new Set<object>([this]))) throw new CheckException([{ruleId: "invalid_deletion_state",
                entityType: "UserAccount", location: ObjectLocation.property("access_change_record_list_as_action_operator"),
                message: "Cancelled new entity has pending descendants; explicit resolution is required"}]);
        }
        for (const child of (this as any)._ownershipTransferListAsInitiatingOwner) {
            if (child.teaqlHasPendingGraph(new Set<object>([this]))) throw new CheckException([{ruleId: "invalid_deletion_state",
                entityType: "UserAccount", location: ObjectLocation.property("ownership_transfer_list_as_initiating_owner"),
                message: "Cancelled new entity has pending descendants; explicit resolution is required"}]);
        }
        for (const child of (this as any)._ownershipTransferListAsRecipientUser) {
            if (child.teaqlHasPendingGraph(new Set<object>([this]))) throw new CheckException([{ruleId: "invalid_deletion_state",
                entityType: "UserAccount", location: ObjectLocation.property("ownership_transfer_list_as_recipient_user"),
                message: "Cancelled new entity has pending descendants; explicit resolution is required"}]);
        }
        for (const child of (this as any)._loginSessionList) {
            if (child.teaqlHasPendingGraph(new Set<object>([this]))) throw new CheckException([{ruleId: "invalid_deletion_state",
                entityType: "UserAccount", location: ObjectLocation.property("login_session_list"),
                message: "Cancelled new entity has pending descendants; explicit resolution is required"}]);
        }
        for (const child of (this as any)._authenticationEventList) {
            if (child.teaqlHasPendingGraph(new Set<object>([this]))) throw new CheckException([{ruleId: "invalid_deletion_state",
                entityType: "UserAccount", location: ObjectLocation.property("authentication_event_list"),
                message: "Cancelled new entity has pending descendants; explicit resolution is required"}]);
        }
        for (const child of (this as any)._teamInvitationListAsInvitedBy) {
            if (child.teaqlHasPendingGraph(new Set<object>([this]))) throw new CheckException([{ruleId: "invalid_deletion_state",
                entityType: "UserAccount", location: ObjectLocation.property("team_invitation_list_as_invited_by"),
                message: "Cancelled new entity has pending descendants; explicit resolution is required"}]);
        }
        for (const child of (this as any)._teamInvitationListAsAcceptedBy) {
            if (child.teaqlHasPendingGraph(new Set<object>([this]))) throw new CheckException([{ruleId: "invalid_deletion_state",
                entityType: "UserAccount", location: ObjectLocation.property("team_invitation_list_as_accepted_by"),
                message: "Cancelled new entity has pending descendants; explicit resolution is required"}]);
        }
        return true;
    }

    /** @internal Pure pending-state check; nested cancellation is not an implicit cascade. */
    private teaqlHasPendingGraph(seen = new Set<object>()): boolean {
        if (seen.has(this)) return false;
        seen.add(this);
        let pending = (this as any)._action !== "Update" || (this as any)._root.hasPending(this.teaqlEntityKey());
        for (const child of (this as any)._tenantTeamList) pending = child.teaqlHasPendingGraph(seen) || pending;
        for (const child of (this as any)._teamMembershipList) pending = child.teaqlHasPendingGraph(seen) || pending;
        for (const child of (this as any)._accessChangeRecordListAsSubjectUser) pending = child.teaqlHasPendingGraph(seen) || pending;
        for (const child of (this as any)._accessChangeRecordListAsActionOperator) pending = child.teaqlHasPendingGraph(seen) || pending;
        for (const child of (this as any)._ownershipTransferListAsInitiatingOwner) pending = child.teaqlHasPendingGraph(seen) || pending;
        for (const child of (this as any)._ownershipTransferListAsRecipientUser) pending = child.teaqlHasPendingGraph(seen) || pending;
        for (const child of (this as any)._loginSessionList) pending = child.teaqlHasPendingGraph(seen) || pending;
        for (const child of (this as any)._authenticationEventList) pending = child.teaqlHasPendingGraph(seen) || pending;
        for (const child of (this as any)._teamInvitationListAsInvitedBy) pending = child.teaqlHasPendingGraph(seen) || pending;
        for (const child of (this as any)._teamInvitationListAsAcceptedBy) pending = child.teaqlHasPendingGraph(seen) || pending;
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
        for (const child of (this as any)._tenantTeamList) pending = child.teaqlValidateMutationOrigins(seen) || pending;
        for (const child of (this as any)._teamMembershipList) pending = child.teaqlValidateMutationOrigins(seen) || pending;
        for (const child of (this as any)._accessChangeRecordListAsSubjectUser) pending = child.teaqlValidateMutationOrigins(seen) || pending;
        for (const child of (this as any)._accessChangeRecordListAsActionOperator) pending = child.teaqlValidateMutationOrigins(seen) || pending;
        for (const child of (this as any)._ownershipTransferListAsInitiatingOwner) pending = child.teaqlValidateMutationOrigins(seen) || pending;
        for (const child of (this as any)._ownershipTransferListAsRecipientUser) pending = child.teaqlValidateMutationOrigins(seen) || pending;
        for (const child of (this as any)._loginSessionList) pending = child.teaqlValidateMutationOrigins(seen) || pending;
        for (const child of (this as any)._authenticationEventList) pending = child.teaqlValidateMutationOrigins(seen) || pending;
        for (const child of (this as any)._teamInvitationListAsInvitedBy) pending = child.teaqlValidateMutationOrigins(seen) || pending;
        for (const child of (this as any)._teamInvitationListAsAcceptedBy) pending = child.teaqlValidateMutationOrigins(seen) || pending;
        return pending;
    }

    /** @internal Read-only first pass: no ledger attachment, FK edits or no-op shortcut. */
    private teaqlValidateLoadedIdentities(seen = new Set<object>()): void {
        if (seen.has(this)) return;
        seen.add(this);
        LoadedScalarSnapshot.forEntity(this)?.validateNativeIdentity(this.teaqlEntityKey(), this.id, this.version);
        for (const [index, child] of (this as any)._tenantTeamList.entries()) {
            try { child.teaqlValidateLoadedIdentities(seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("tenant_team_list").index(index);
                throw new CheckException(error.violations.map(violation => ({ ...violation, location: violation.location.prefixedBy(prefix) })));
            }
        }
        for (const [index, child] of (this as any)._teamMembershipList.entries()) {
            try { child.teaqlValidateLoadedIdentities(seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("team_membership_list").index(index);
                throw new CheckException(error.violations.map(violation => ({ ...violation, location: violation.location.prefixedBy(prefix) })));
            }
        }
        for (const [index, child] of (this as any)._accessChangeRecordListAsSubjectUser.entries()) {
            try { child.teaqlValidateLoadedIdentities(seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("access_change_record_list_as_subject_user").index(index);
                throw new CheckException(error.violations.map(violation => ({ ...violation, location: violation.location.prefixedBy(prefix) })));
            }
        }
        for (const [index, child] of (this as any)._accessChangeRecordListAsActionOperator.entries()) {
            try { child.teaqlValidateLoadedIdentities(seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("access_change_record_list_as_action_operator").index(index);
                throw new CheckException(error.violations.map(violation => ({ ...violation, location: violation.location.prefixedBy(prefix) })));
            }
        }
        for (const [index, child] of (this as any)._ownershipTransferListAsInitiatingOwner.entries()) {
            try { child.teaqlValidateLoadedIdentities(seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("ownership_transfer_list_as_initiating_owner").index(index);
                throw new CheckException(error.violations.map(violation => ({ ...violation, location: violation.location.prefixedBy(prefix) })));
            }
        }
        for (const [index, child] of (this as any)._ownershipTransferListAsRecipientUser.entries()) {
            try { child.teaqlValidateLoadedIdentities(seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("ownership_transfer_list_as_recipient_user").index(index);
                throw new CheckException(error.violations.map(violation => ({ ...violation, location: violation.location.prefixedBy(prefix) })));
            }
        }
        for (const [index, child] of (this as any)._loginSessionList.entries()) {
            try { child.teaqlValidateLoadedIdentities(seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("login_session_list").index(index);
                throw new CheckException(error.violations.map(violation => ({ ...violation, location: violation.location.prefixedBy(prefix) })));
            }
        }
        for (const [index, child] of (this as any)._authenticationEventList.entries()) {
            try { child.teaqlValidateLoadedIdentities(seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("authentication_event_list").index(index);
                throw new CheckException(error.violations.map(violation => ({ ...violation, location: violation.location.prefixedBy(prefix) })));
            }
        }
        for (const [index, child] of (this as any)._teamInvitationListAsInvitedBy.entries()) {
            try { child.teaqlValidateLoadedIdentities(seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("team_invitation_list_as_invited_by").index(index);
                throw new CheckException(error.violations.map(violation => ({ ...violation, location: violation.location.prefixedBy(prefix) })));
            }
        }
        for (const [index, child] of (this as any)._teamInvitationListAsAcceptedBy.entries()) {
            try { child.teaqlValidateLoadedIdentities(seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("team_invitation_list_as_accepted_by").index(index);
                throw new CheckException(error.violations.map(violation => ({ ...violation, location: violation.location.prefixedBy(prefix) })));
            }
        }
    }

    /** @internal Cancel known no-ops across the graph before any derived FK edits. */
    private teaqlDiscardRestoredGraph(graph: GraphMutationSession, seen = new Set<object>()): void {
        if (this.teaqlIsCancelledNew()) return;
        if (seen.has(this)) return;
        seen.add(this);
        graph.discardRestoredFields(UserAccount.teaqlMutationFields,
            (this as any)._root, this.teaqlEntityKey(), LoadedScalarSnapshot.forEntity(this));
        for (const child of (this as any)._tenantTeamList) child.teaqlDiscardRestoredGraph(graph, seen);
        for (const child of (this as any)._teamMembershipList) child.teaqlDiscardRestoredGraph(graph, seen);
        for (const child of (this as any)._accessChangeRecordListAsSubjectUser) child.teaqlDiscardRestoredGraph(graph, seen);
        for (const child of (this as any)._accessChangeRecordListAsActionOperator) child.teaqlDiscardRestoredGraph(graph, seen);
        for (const child of (this as any)._ownershipTransferListAsInitiatingOwner) child.teaqlDiscardRestoredGraph(graph, seen);
        for (const child of (this as any)._ownershipTransferListAsRecipientUser) child.teaqlDiscardRestoredGraph(graph, seen);
        for (const child of (this as any)._loginSessionList) child.teaqlDiscardRestoredGraph(graph, seen);
        for (const child of (this as any)._authenticationEventList) child.teaqlDiscardRestoredGraph(graph, seen);
        for (const child of (this as any)._teamInvitationListAsInvitedBy) child.teaqlDiscardRestoredGraph(graph, seen);
        for (const child of (this as any)._teamInvitationListAsAcceptedBy) child.teaqlDiscardRestoredGraph(graph, seen);
    }

    /** @internal Model-key admission precedes restoration; only intended edits may normalize FKs. */
    private teaqlNormalizeGraph(graph: GraphMutationSession, seen = new Set<object>()): void {
        if (seen.has(this)) return;
        seen.add(this);
        graph.discardRestoredFields(UserAccount.teaqlMutationFields,
            (this as any)._root, this.teaqlEntityKey(), LoadedScalarSnapshot.forEntity(this));
        graph.registerSource(this, (this as any)._root, this.teaqlEntityKey(), {
            [UserAccount.__teaqlFields.IAM_PLATFORM_PROPERTY.model]: "IamPlatform",
            [UserAccount.__teaqlFields.ACCOUNT_STATE_PROPERTY.model]: "AccountState"
        }, () => ({ ...this.teaqlMutationPayload(),
            __teaql_key: this.teaqlEntityKey(), __teaql_action: (this as any)._action,
            __teaql_comment: (this as any)._comment,
            __teaql_load: {fullyLoaded: (this as any)._fullyLoaded, fields: [...(this as any)._loadedFields].sort()},
            "tenant_team_list": graph.sourceMembers((this as any)._tenantTeamList),
            "team_membership_list": graph.sourceMembers((this as any)._teamMembershipList),
            "access_change_record_list_as_subject_user": graph.sourceMembers((this as any)._accessChangeRecordListAsSubjectUser),
            "access_change_record_list_as_action_operator": graph.sourceMembers((this as any)._accessChangeRecordListAsActionOperator),
            "ownership_transfer_list_as_initiating_owner": graph.sourceMembers((this as any)._ownershipTransferListAsInitiatingOwner),
            "ownership_transfer_list_as_recipient_user": graph.sourceMembers((this as any)._ownershipTransferListAsRecipientUser),
            "login_session_list": graph.sourceMembers((this as any)._loginSessionList),
            "authentication_event_list": graph.sourceMembers((this as any)._authenticationEventList),
            "team_invitation_list_as_invited_by": graph.sourceMembers((this as any)._teamInvitationListAsInvitedBy),
            "team_invitation_list_as_accepted_by": graph.sourceMembers((this as any)._teamInvitationListAsAcceptedBy)
        }));
        // Keep omitted nodes in the immutable input review, not in the write plan.
        if (this.teaqlIsCancelledNew()) return;
        for (const child of (this as any)._tenantTeamList) {
            if (child.teaqlIsCancelledNew()) { child.teaqlNormalizeGraph(graph, seen); continue; }
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.ownerUser;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("ownerUser") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateOwnerUser(this);
            child.teaqlNormalizeGraph(graph, seen);
        }
        for (const child of (this as any)._teamMembershipList) {
            if (child.teaqlIsCancelledNew()) { child.teaqlNormalizeGraph(graph, seen); continue; }
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.userAccount;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("userAccount") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateUserAccount(this);
            child.teaqlNormalizeGraph(graph, seen);
        }
        for (const child of (this as any)._accessChangeRecordListAsSubjectUser) {
            if (child.teaqlIsCancelledNew()) { child.teaqlNormalizeGraph(graph, seen); continue; }
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.subjectUser;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("subjectUser") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateSubjectUser(this);
            child.teaqlNormalizeGraph(graph, seen);
        }
        for (const child of (this as any)._accessChangeRecordListAsActionOperator) {
            if (child.teaqlIsCancelledNew()) { child.teaqlNormalizeGraph(graph, seen); continue; }
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.actionOperator;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("actionOperator") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateActionOperator(this);
            child.teaqlNormalizeGraph(graph, seen);
        }
        for (const child of (this as any)._ownershipTransferListAsInitiatingOwner) {
            if (child.teaqlIsCancelledNew()) { child.teaqlNormalizeGraph(graph, seen); continue; }
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.initiatingOwner;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("initiatingOwner") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateInitiatingOwner(this);
            child.teaqlNormalizeGraph(graph, seen);
        }
        for (const child of (this as any)._ownershipTransferListAsRecipientUser) {
            if (child.teaqlIsCancelledNew()) { child.teaqlNormalizeGraph(graph, seen); continue; }
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.recipientUser;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("recipientUser") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateRecipientUser(this);
            child.teaqlNormalizeGraph(graph, seen);
        }
        for (const child of (this as any)._loginSessionList) {
            if (child.teaqlIsCancelledNew()) { child.teaqlNormalizeGraph(graph, seen); continue; }
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.userAccount;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("userAccount") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateUserAccount(this);
            child.teaqlNormalizeGraph(graph, seen);
        }
        for (const child of (this as any)._authenticationEventList) {
            if (child.teaqlIsCancelledNew()) { child.teaqlNormalizeGraph(graph, seen); continue; }
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.userAccount;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("userAccount") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateUserAccount(this);
            child.teaqlNormalizeGraph(graph, seen);
        }
        for (const child of (this as any)._teamInvitationListAsInvitedBy) {
            if (child.teaqlIsCancelledNew()) { child.teaqlNormalizeGraph(graph, seen); continue; }
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.invitedBy;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("invitedBy") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateInvitedBy(this);
            child.teaqlNormalizeGraph(graph, seen);
        }
        for (const child of (this as any)._teamInvitationListAsAcceptedBy) {
            if (child.teaqlIsCancelledNew()) { child.teaqlNormalizeGraph(graph, seen); continue; }
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.acceptedBy;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("acceptedBy") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateAcceptedBy(this);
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
        UserAccount.teaqlMutationFields.validate((this as any)._root.change(this.teaqlEntityKey()), action === "Update");
        if (pending) {
            nextEntityVersion(action, LoadedScalarSnapshot.forEntity(this)?.persistedVersion);
            if (action === "Update") {
                const notLoaded = [{ member: UserAccount.__teaqlFields.ID_PROPERTY.member, canonical: UserAccount.__teaqlFields.ID_PROPERTY.model }, { member: UserAccount.__teaqlFields.IAM_PLATFORM_PROPERTY.member, canonical: UserAccount.__teaqlFields.IAM_PLATFORM_PROPERTY.model }, { member: UserAccount.__teaqlFields.GITHUB_USERNAME_PROPERTY.member, canonical: UserAccount.__teaqlFields.GITHUB_USERNAME_PROPERTY.model }, { member: UserAccount.__teaqlFields.VERIFIED_EMAIL_PROPERTY.member, canonical: UserAccount.__teaqlFields.VERIFIED_EMAIL_PROPERTY.model }, { member: UserAccount.__teaqlFields.ACCOUNT_STATE_PROPERTY.member, canonical: UserAccount.__teaqlFields.ACCOUNT_STATE_PROPERTY.model }, { member: UserAccount.__teaqlFields.CREATE_TIME_PROPERTY.member, canonical: UserAccount.__teaqlFields.CREATE_TIME_PROPERTY.model }, { member: UserAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member, canonical: UserAccount.__teaqlFields.UPDATE_TIME_PROPERTY.model }, { member: UserAccount.__teaqlFields.GITHUB_SUBJECT_PROPERTY.member, canonical: UserAccount.__teaqlFields.GITHUB_SUBJECT_PROPERTY.model }, { member: UserAccount.__teaqlFields.VERSION_PROPERTY.member, canonical: UserAccount.__teaqlFields.VERSION_PROPERTY.model }].find(field => !this.isLoaded(field.member));
                if (notLoaded) throw new CheckException([{ruleId: "invalid_type", entityType: "UserAccount", location: ObjectLocation.property(notLoaded.canonical),
                    message: "Mutation requires a fully loaded entity"}]);
            }
        }
        let graphPending = pending;
        for (const [index, child] of (this as any)._tenantTeamList.entries()) {
            try { graphPending = child.teaqlAdmitGraph(seen) || graphPending; }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("tenant_team_list").index(index);
                throw new CheckException(error.violations.map(violation => ({ ...violation, location: violation.location.prefixedBy(prefix) })));
            }
        }
        for (const [index, child] of (this as any)._teamMembershipList.entries()) {
            try { graphPending = child.teaqlAdmitGraph(seen) || graphPending; }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("team_membership_list").index(index);
                throw new CheckException(error.violations.map(violation => ({ ...violation, location: violation.location.prefixedBy(prefix) })));
            }
        }
        for (const [index, child] of (this as any)._accessChangeRecordListAsSubjectUser.entries()) {
            try { graphPending = child.teaqlAdmitGraph(seen) || graphPending; }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("access_change_record_list_as_subject_user").index(index);
                throw new CheckException(error.violations.map(violation => ({ ...violation, location: violation.location.prefixedBy(prefix) })));
            }
        }
        for (const [index, child] of (this as any)._accessChangeRecordListAsActionOperator.entries()) {
            try { graphPending = child.teaqlAdmitGraph(seen) || graphPending; }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("access_change_record_list_as_action_operator").index(index);
                throw new CheckException(error.violations.map(violation => ({ ...violation, location: violation.location.prefixedBy(prefix) })));
            }
        }
        for (const [index, child] of (this as any)._ownershipTransferListAsInitiatingOwner.entries()) {
            try { graphPending = child.teaqlAdmitGraph(seen) || graphPending; }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("ownership_transfer_list_as_initiating_owner").index(index);
                throw new CheckException(error.violations.map(violation => ({ ...violation, location: violation.location.prefixedBy(prefix) })));
            }
        }
        for (const [index, child] of (this as any)._ownershipTransferListAsRecipientUser.entries()) {
            try { graphPending = child.teaqlAdmitGraph(seen) || graphPending; }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("ownership_transfer_list_as_recipient_user").index(index);
                throw new CheckException(error.violations.map(violation => ({ ...violation, location: violation.location.prefixedBy(prefix) })));
            }
        }
        for (const [index, child] of (this as any)._loginSessionList.entries()) {
            try { graphPending = child.teaqlAdmitGraph(seen) || graphPending; }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("login_session_list").index(index);
                throw new CheckException(error.violations.map(violation => ({ ...violation, location: violation.location.prefixedBy(prefix) })));
            }
        }
        for (const [index, child] of (this as any)._authenticationEventList.entries()) {
            try { graphPending = child.teaqlAdmitGraph(seen) || graphPending; }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("authentication_event_list").index(index);
                throw new CheckException(error.violations.map(violation => ({ ...violation, location: violation.location.prefixedBy(prefix) })));
            }
        }
        for (const [index, child] of (this as any)._teamInvitationListAsInvitedBy.entries()) {
            try { graphPending = child.teaqlAdmitGraph(seen) || graphPending; }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("team_invitation_list_as_invited_by").index(index);
                throw new CheckException(error.violations.map(violation => ({ ...violation, location: violation.location.prefixedBy(prefix) })));
            }
        }
        for (const [index, child] of (this as any)._teamInvitationListAsAcceptedBy.entries()) {
            try { graphPending = child.teaqlAdmitGraph(seen) || graphPending; }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("team_invitation_list_as_accepted_by").index(index);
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
        graph.discardRestoredFields(UserAccount.teaqlMutationFields,
            (this as any)._root, this.teaqlEntityKey(), LoadedScalarSnapshot.forEntity(this));
        const pending = action !== "Update" || (this as any)._root.hasPending(this.teaqlEntityKey());
        if (action === "Update" && pending) {
            const notLoaded = [{ member: UserAccount.__teaqlFields.ID_PROPERTY.member, canonical: UserAccount.__teaqlFields.ID_PROPERTY.model }, { member: UserAccount.__teaqlFields.IAM_PLATFORM_PROPERTY.member, canonical: UserAccount.__teaqlFields.IAM_PLATFORM_PROPERTY.model }, { member: UserAccount.__teaqlFields.GITHUB_USERNAME_PROPERTY.member, canonical: UserAccount.__teaqlFields.GITHUB_USERNAME_PROPERTY.model }, { member: UserAccount.__teaqlFields.VERIFIED_EMAIL_PROPERTY.member, canonical: UserAccount.__teaqlFields.VERIFIED_EMAIL_PROPERTY.model }, { member: UserAccount.__teaqlFields.ACCOUNT_STATE_PROPERTY.member, canonical: UserAccount.__teaqlFields.ACCOUNT_STATE_PROPERTY.model }, { member: UserAccount.__teaqlFields.CREATE_TIME_PROPERTY.member, canonical: UserAccount.__teaqlFields.CREATE_TIME_PROPERTY.model }, { member: UserAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member, canonical: UserAccount.__teaqlFields.UPDATE_TIME_PROPERTY.model }, { member: UserAccount.__teaqlFields.GITHUB_SUBJECT_PROPERTY.member, canonical: UserAccount.__teaqlFields.GITHUB_SUBJECT_PROPERTY.model }, { member: UserAccount.__teaqlFields.VERSION_PROPERTY.member, canonical: UserAccount.__teaqlFields.VERSION_PROPERTY.model }]
                .find(field => !this.isLoaded(field.member));
            if (notLoaded) {
                throw new CheckException([{
                    ruleId: "invalid_type",
                    entityType: "UserAccount",
                    location: ObjectLocation.property(notLoaded.canonical),
                    message: "Mutation requires a fully loaded entity",
                }]);
            }
        }
        const request = graph.request({
            entity: "UserAccount", action,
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
        for (const [index, child] of (this as any)._tenantTeamList.entries()) {
            if (child.teaqlIsCancelledNew()) continue;
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.ownerUser;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("ownerUser") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateOwnerUser(this);
            try { child.teaqlPreflightGraph(context, service, graph, scope, seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("tenant_team_list").index(index);
                throw new CheckException(context.translateCheckResults(error.violations.map(violation => ({
                    ...violation, location: violation.location.prefixedBy(prefix),
                }))));
            }
        }
        for (const [index, child] of (this as any)._teamMembershipList.entries()) {
            if (child.teaqlIsCancelledNew()) continue;
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.userAccount;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("userAccount") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateUserAccount(this);
            try { child.teaqlPreflightGraph(context, service, graph, scope, seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("team_membership_list").index(index);
                throw new CheckException(context.translateCheckResults(error.violations.map(violation => ({
                    ...violation, location: violation.location.prefixedBy(prefix),
                }))));
            }
        }
        for (const [index, child] of (this as any)._accessChangeRecordListAsSubjectUser.entries()) {
            if (child.teaqlIsCancelledNew()) continue;
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.subjectUser;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("subjectUser") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateSubjectUser(this);
            try { child.teaqlPreflightGraph(context, service, graph, scope, seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("access_change_record_list_as_subject_user").index(index);
                throw new CheckException(context.translateCheckResults(error.violations.map(violation => ({
                    ...violation, location: violation.location.prefixedBy(prefix),
                }))));
            }
        }
        for (const [index, child] of (this as any)._accessChangeRecordListAsActionOperator.entries()) {
            if (child.teaqlIsCancelledNew()) continue;
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.actionOperator;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("actionOperator") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateActionOperator(this);
            try { child.teaqlPreflightGraph(context, service, graph, scope, seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("access_change_record_list_as_action_operator").index(index);
                throw new CheckException(context.translateCheckResults(error.violations.map(violation => ({
                    ...violation, location: violation.location.prefixedBy(prefix),
                }))));
            }
        }
        for (const [index, child] of (this as any)._ownershipTransferListAsInitiatingOwner.entries()) {
            if (child.teaqlIsCancelledNew()) continue;
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.initiatingOwner;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("initiatingOwner") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateInitiatingOwner(this);
            try { child.teaqlPreflightGraph(context, service, graph, scope, seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("ownership_transfer_list_as_initiating_owner").index(index);
                throw new CheckException(context.translateCheckResults(error.violations.map(violation => ({
                    ...violation, location: violation.location.prefixedBy(prefix),
                }))));
            }
        }
        for (const [index, child] of (this as any)._ownershipTransferListAsRecipientUser.entries()) {
            if (child.teaqlIsCancelledNew()) continue;
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.recipientUser;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("recipientUser") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateRecipientUser(this);
            try { child.teaqlPreflightGraph(context, service, graph, scope, seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("ownership_transfer_list_as_recipient_user").index(index);
                throw new CheckException(context.translateCheckResults(error.violations.map(violation => ({
                    ...violation, location: violation.location.prefixedBy(prefix),
                }))));
            }
        }
        for (const [index, child] of (this as any)._loginSessionList.entries()) {
            if (child.teaqlIsCancelledNew()) continue;
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.userAccount;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("userAccount") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateUserAccount(this);
            try { child.teaqlPreflightGraph(context, service, graph, scope, seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("login_session_list").index(index);
                throw new CheckException(context.translateCheckResults(error.violations.map(violation => ({
                    ...violation, location: violation.location.prefixedBy(prefix),
                }))));
            }
        }
        for (const [index, child] of (this as any)._authenticationEventList.entries()) {
            if (child.teaqlIsCancelledNew()) continue;
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.userAccount;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("userAccount") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateUserAccount(this);
            try { child.teaqlPreflightGraph(context, service, graph, scope, seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("authentication_event_list").index(index);
                throw new CheckException(context.translateCheckResults(error.violations.map(violation => ({
                    ...violation, location: violation.location.prefixedBy(prefix),
                }))));
            }
        }
        for (const [index, child] of (this as any)._teamInvitationListAsInvitedBy.entries()) {
            if (child.teaqlIsCancelledNew()) continue;
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.invitedBy;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("invitedBy") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateInvitedBy(this);
            try { child.teaqlPreflightGraph(context, service, graph, scope, seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("team_invitation_list_as_invited_by").index(index);
                throw new CheckException(context.translateCheckResults(error.violations.map(violation => ({
                    ...violation, location: violation.location.prefixedBy(prefix),
                }))));
            }
        }
        for (const [index, child] of (this as any)._teamInvitationListAsAcceptedBy.entries()) {
            if (child.teaqlIsCancelledNew()) continue;
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.acceptedBy;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("acceptedBy") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateAcceptedBy(this);
            try { child.teaqlPreflightGraph(context, service, graph, scope, seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("team_invitation_list_as_accepted_by").index(index);
                throw new CheckException(context.translateCheckResults(error.violations.map(violation => ({
                    ...violation, location: violation.location.prefixedBy(prefix),
                }))));
            }
        }
    }

    /** @internal Used by generated relation cascades inside the root graph transaction. */
    async teaqlSaveWithinGraph(context: UserContext, service: TeaQLDataService, graph: GraphMutationSession, parent?: MutationTraceScope, seen = new Set<object>()): Promise<UserAccount> {
        if (this.teaqlIsCancelledNew()) { graph.validatePreparedSources(); return this; }
        if (!parent) new MutationIntent((this as any)._comment);
        if (seen.has(this)) return this;
        seen.add(this);
        const action = (this as any)._action;
        const ledgerPayload = (this as any)._root.change(this.teaqlEntityKey());
        const mutation = {
            entity: "UserAccount",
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
            for (const [index, child] of (this as any)._tenantTeamList.entries()) {
                if (child.teaqlIsCancelledNew()) continue;
                child.teaqlAttachRoot((this as any)._root);
                const currentParent = child.ownerUser;
                if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                    && (this.id === undefined || !child.isLoaded("ownerUser") || (typeof currentParent === "object" && currentParent !== null
                    ? currentParent.id : currentParent) !== this.id)) child.updateOwnerUser(this);
                try { await child.teaqlSaveWithinGraph(context, service, graph, scope, seen); }
                catch (error) {
                    if (!(error instanceof CheckException)) throw error;
                    const prefix = ObjectLocation.property("tenant_team_list").index(index);
                    throw new CheckException(context.translateCheckResults(error.violations.map(violation => ({
                        ...violation, location: violation.location.prefixedBy(prefix),
                    }))));
                }
            }
            for (const [index, child] of (this as any)._teamMembershipList.entries()) {
                if (child.teaqlIsCancelledNew()) continue;
                child.teaqlAttachRoot((this as any)._root);
                const currentParent = child.userAccount;
                if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                    && (this.id === undefined || !child.isLoaded("userAccount") || (typeof currentParent === "object" && currentParent !== null
                    ? currentParent.id : currentParent) !== this.id)) child.updateUserAccount(this);
                try { await child.teaqlSaveWithinGraph(context, service, graph, scope, seen); }
                catch (error) {
                    if (!(error instanceof CheckException)) throw error;
                    const prefix = ObjectLocation.property("team_membership_list").index(index);
                    throw new CheckException(context.translateCheckResults(error.violations.map(violation => ({
                        ...violation, location: violation.location.prefixedBy(prefix),
                    }))));
                }
            }
            for (const [index, child] of (this as any)._accessChangeRecordListAsSubjectUser.entries()) {
                if (child.teaqlIsCancelledNew()) continue;
                child.teaqlAttachRoot((this as any)._root);
                const currentParent = child.subjectUser;
                if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                    && (this.id === undefined || !child.isLoaded("subjectUser") || (typeof currentParent === "object" && currentParent !== null
                    ? currentParent.id : currentParent) !== this.id)) child.updateSubjectUser(this);
                try { await child.teaqlSaveWithinGraph(context, service, graph, scope, seen); }
                catch (error) {
                    if (!(error instanceof CheckException)) throw error;
                    const prefix = ObjectLocation.property("access_change_record_list_as_subject_user").index(index);
                    throw new CheckException(context.translateCheckResults(error.violations.map(violation => ({
                        ...violation, location: violation.location.prefixedBy(prefix),
                    }))));
                }
            }
            for (const [index, child] of (this as any)._accessChangeRecordListAsActionOperator.entries()) {
                if (child.teaqlIsCancelledNew()) continue;
                child.teaqlAttachRoot((this as any)._root);
                const currentParent = child.actionOperator;
                if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                    && (this.id === undefined || !child.isLoaded("actionOperator") || (typeof currentParent === "object" && currentParent !== null
                    ? currentParent.id : currentParent) !== this.id)) child.updateActionOperator(this);
                try { await child.teaqlSaveWithinGraph(context, service, graph, scope, seen); }
                catch (error) {
                    if (!(error instanceof CheckException)) throw error;
                    const prefix = ObjectLocation.property("access_change_record_list_as_action_operator").index(index);
                    throw new CheckException(context.translateCheckResults(error.violations.map(violation => ({
                        ...violation, location: violation.location.prefixedBy(prefix),
                    }))));
                }
            }
            for (const [index, child] of (this as any)._ownershipTransferListAsInitiatingOwner.entries()) {
                if (child.teaqlIsCancelledNew()) continue;
                child.teaqlAttachRoot((this as any)._root);
                const currentParent = child.initiatingOwner;
                if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                    && (this.id === undefined || !child.isLoaded("initiatingOwner") || (typeof currentParent === "object" && currentParent !== null
                    ? currentParent.id : currentParent) !== this.id)) child.updateInitiatingOwner(this);
                try { await child.teaqlSaveWithinGraph(context, service, graph, scope, seen); }
                catch (error) {
                    if (!(error instanceof CheckException)) throw error;
                    const prefix = ObjectLocation.property("ownership_transfer_list_as_initiating_owner").index(index);
                    throw new CheckException(context.translateCheckResults(error.violations.map(violation => ({
                        ...violation, location: violation.location.prefixedBy(prefix),
                    }))));
                }
            }
            for (const [index, child] of (this as any)._ownershipTransferListAsRecipientUser.entries()) {
                if (child.teaqlIsCancelledNew()) continue;
                child.teaqlAttachRoot((this as any)._root);
                const currentParent = child.recipientUser;
                if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                    && (this.id === undefined || !child.isLoaded("recipientUser") || (typeof currentParent === "object" && currentParent !== null
                    ? currentParent.id : currentParent) !== this.id)) child.updateRecipientUser(this);
                try { await child.teaqlSaveWithinGraph(context, service, graph, scope, seen); }
                catch (error) {
                    if (!(error instanceof CheckException)) throw error;
                    const prefix = ObjectLocation.property("ownership_transfer_list_as_recipient_user").index(index);
                    throw new CheckException(context.translateCheckResults(error.violations.map(violation => ({
                        ...violation, location: violation.location.prefixedBy(prefix),
                    }))));
                }
            }
            for (const [index, child] of (this as any)._loginSessionList.entries()) {
                if (child.teaqlIsCancelledNew()) continue;
                child.teaqlAttachRoot((this as any)._root);
                const currentParent = child.userAccount;
                if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                    && (this.id === undefined || !child.isLoaded("userAccount") || (typeof currentParent === "object" && currentParent !== null
                    ? currentParent.id : currentParent) !== this.id)) child.updateUserAccount(this);
                try { await child.teaqlSaveWithinGraph(context, service, graph, scope, seen); }
                catch (error) {
                    if (!(error instanceof CheckException)) throw error;
                    const prefix = ObjectLocation.property("login_session_list").index(index);
                    throw new CheckException(context.translateCheckResults(error.violations.map(violation => ({
                        ...violation, location: violation.location.prefixedBy(prefix),
                    }))));
                }
            }
            for (const [index, child] of (this as any)._authenticationEventList.entries()) {
                if (child.teaqlIsCancelledNew()) continue;
                child.teaqlAttachRoot((this as any)._root);
                const currentParent = child.userAccount;
                if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                    && (this.id === undefined || !child.isLoaded("userAccount") || (typeof currentParent === "object" && currentParent !== null
                    ? currentParent.id : currentParent) !== this.id)) child.updateUserAccount(this);
                try { await child.teaqlSaveWithinGraph(context, service, graph, scope, seen); }
                catch (error) {
                    if (!(error instanceof CheckException)) throw error;
                    const prefix = ObjectLocation.property("authentication_event_list").index(index);
                    throw new CheckException(context.translateCheckResults(error.violations.map(violation => ({
                        ...violation, location: violation.location.prefixedBy(prefix),
                    }))));
                }
            }
            for (const [index, child] of (this as any)._teamInvitationListAsInvitedBy.entries()) {
                if (child.teaqlIsCancelledNew()) continue;
                child.teaqlAttachRoot((this as any)._root);
                const currentParent = child.invitedBy;
                if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                    && (this.id === undefined || !child.isLoaded("invitedBy") || (typeof currentParent === "object" && currentParent !== null
                    ? currentParent.id : currentParent) !== this.id)) child.updateInvitedBy(this);
                try { await child.teaqlSaveWithinGraph(context, service, graph, scope, seen); }
                catch (error) {
                    if (!(error instanceof CheckException)) throw error;
                    const prefix = ObjectLocation.property("team_invitation_list_as_invited_by").index(index);
                    throw new CheckException(context.translateCheckResults(error.violations.map(violation => ({
                        ...violation, location: violation.location.prefixedBy(prefix),
                    }))));
                }
            }
            for (const [index, child] of (this as any)._teamInvitationListAsAcceptedBy.entries()) {
                if (child.teaqlIsCancelledNew()) continue;
                child.teaqlAttachRoot((this as any)._root);
                const currentParent = child.acceptedBy;
                if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                    && (this.id === undefined || !child.isLoaded("acceptedBy") || (typeof currentParent === "object" && currentParent !== null
                    ? currentParent.id : currentParent) !== this.id)) child.updateAcceptedBy(this);
                try { await child.teaqlSaveWithinGraph(context, service, graph, scope, seen); }
                catch (error) {
                    if (!(error instanceof CheckException)) throw error;
                    const prefix = ObjectLocation.property("team_invitation_list_as_accepted_by").index(index);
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
                for (const field of [{ member: UserAccount.__teaqlFields.ID_PROPERTY.member, canonical: UserAccount.__teaqlFields.ID_PROPERTY.model }, { member: UserAccount.__teaqlFields.IAM_PLATFORM_PROPERTY.member, canonical: UserAccount.__teaqlFields.IAM_PLATFORM_PROPERTY.model }, { member: UserAccount.__teaqlFields.GITHUB_USERNAME_PROPERTY.member, canonical: UserAccount.__teaqlFields.GITHUB_USERNAME_PROPERTY.model }, { member: UserAccount.__teaqlFields.VERIFIED_EMAIL_PROPERTY.member, canonical: UserAccount.__teaqlFields.VERIFIED_EMAIL_PROPERTY.model }, { member: UserAccount.__teaqlFields.ACCOUNT_STATE_PROPERTY.member, canonical: UserAccount.__teaqlFields.ACCOUNT_STATE_PROPERTY.model }, { member: UserAccount.__teaqlFields.CREATE_TIME_PROPERTY.member, canonical: UserAccount.__teaqlFields.CREATE_TIME_PROPERTY.model }, { member: UserAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member, canonical: UserAccount.__teaqlFields.UPDATE_TIME_PROPERTY.model }, { member: UserAccount.__teaqlFields.GITHUB_SUBJECT_PROPERTY.member, canonical: UserAccount.__teaqlFields.GITHUB_SUBJECT_PROPERTY.model }, { member: UserAccount.__teaqlFields.VERSION_PROPERTY.member, canonical: UserAccount.__teaqlFields.VERSION_PROPERTY.model }]) {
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
        for (const [index, child] of (this as any)._tenantTeamList.entries()) {
            if (child.teaqlIsCancelledNew()) continue;
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.ownerUser;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("ownerUser") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateOwnerUser(this);
            try { await child.teaqlSaveWithinGraph(context, service, graph, scope, seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("tenant_team_list").index(index);
                throw new CheckException(context.translateCheckResults(error.violations.map(violation => ({
                    ...violation, location: violation.location.prefixedBy(prefix),
                }))));
            }
        }
        for (const [index, child] of (this as any)._teamMembershipList.entries()) {
            if (child.teaqlIsCancelledNew()) continue;
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.userAccount;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("userAccount") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateUserAccount(this);
            try { await child.teaqlSaveWithinGraph(context, service, graph, scope, seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("team_membership_list").index(index);
                throw new CheckException(context.translateCheckResults(error.violations.map(violation => ({
                    ...violation, location: violation.location.prefixedBy(prefix),
                }))));
            }
        }
        for (const [index, child] of (this as any)._accessChangeRecordListAsSubjectUser.entries()) {
            if (child.teaqlIsCancelledNew()) continue;
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.subjectUser;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("subjectUser") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateSubjectUser(this);
            try { await child.teaqlSaveWithinGraph(context, service, graph, scope, seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("access_change_record_list_as_subject_user").index(index);
                throw new CheckException(context.translateCheckResults(error.violations.map(violation => ({
                    ...violation, location: violation.location.prefixedBy(prefix),
                }))));
            }
        }
        for (const [index, child] of (this as any)._accessChangeRecordListAsActionOperator.entries()) {
            if (child.teaqlIsCancelledNew()) continue;
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.actionOperator;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("actionOperator") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateActionOperator(this);
            try { await child.teaqlSaveWithinGraph(context, service, graph, scope, seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("access_change_record_list_as_action_operator").index(index);
                throw new CheckException(context.translateCheckResults(error.violations.map(violation => ({
                    ...violation, location: violation.location.prefixedBy(prefix),
                }))));
            }
        }
        for (const [index, child] of (this as any)._ownershipTransferListAsInitiatingOwner.entries()) {
            if (child.teaqlIsCancelledNew()) continue;
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.initiatingOwner;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("initiatingOwner") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateInitiatingOwner(this);
            try { await child.teaqlSaveWithinGraph(context, service, graph, scope, seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("ownership_transfer_list_as_initiating_owner").index(index);
                throw new CheckException(context.translateCheckResults(error.violations.map(violation => ({
                    ...violation, location: violation.location.prefixedBy(prefix),
                }))));
            }
        }
        for (const [index, child] of (this as any)._ownershipTransferListAsRecipientUser.entries()) {
            if (child.teaqlIsCancelledNew()) continue;
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.recipientUser;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("recipientUser") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateRecipientUser(this);
            try { await child.teaqlSaveWithinGraph(context, service, graph, scope, seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("ownership_transfer_list_as_recipient_user").index(index);
                throw new CheckException(context.translateCheckResults(error.violations.map(violation => ({
                    ...violation, location: violation.location.prefixedBy(prefix),
                }))));
            }
        }
        for (const [index, child] of (this as any)._loginSessionList.entries()) {
            if (child.teaqlIsCancelledNew()) continue;
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.userAccount;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("userAccount") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateUserAccount(this);
            try { await child.teaqlSaveWithinGraph(context, service, graph, scope, seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("login_session_list").index(index);
                throw new CheckException(context.translateCheckResults(error.violations.map(violation => ({
                    ...violation, location: violation.location.prefixedBy(prefix),
                }))));
            }
        }
        for (const [index, child] of (this as any)._authenticationEventList.entries()) {
            if (child.teaqlIsCancelledNew()) continue;
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.userAccount;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("userAccount") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateUserAccount(this);
            try { await child.teaqlSaveWithinGraph(context, service, graph, scope, seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("authentication_event_list").index(index);
                throw new CheckException(context.translateCheckResults(error.violations.map(violation => ({
                    ...violation, location: violation.location.prefixedBy(prefix),
                }))));
            }
        }
        for (const [index, child] of (this as any)._teamInvitationListAsInvitedBy.entries()) {
            if (child.teaqlIsCancelledNew()) continue;
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.invitedBy;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("invitedBy") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateInvitedBy(this);
            try { await child.teaqlSaveWithinGraph(context, service, graph, scope, seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("team_invitation_list_as_invited_by").index(index);
                throw new CheckException(context.translateCheckResults(error.violations.map(violation => ({
                    ...violation, location: violation.location.prefixedBy(prefix),
                }))));
            }
        }
        for (const [index, child] of (this as any)._teamInvitationListAsAcceptedBy.entries()) {
            if (child.teaqlIsCancelledNew()) continue;
            child.teaqlAttachRoot((this as any)._root);
            const currentParent = child.acceptedBy;
            if (((child as any)._action !== "Update" || (child as any)._root.hasPending(child.teaqlEntityKey()))
                && (this.id === undefined || !child.isLoaded("acceptedBy") || (typeof currentParent === "object" && currentParent !== null
                ? currentParent.id : currentParent) !== this.id)) child.updateAcceptedBy(this);
            try { await child.teaqlSaveWithinGraph(context, service, graph, scope, seen); }
            catch (error) {
                if (!(error instanceof CheckException)) throw error;
                const prefix = ObjectLocation.property("team_invitation_list_as_accepted_by").index(index);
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
            [UserAccount.__teaqlFields.ID_PROPERTY.model]: this.id,
            [UserAccount.__teaqlFields.IAM_PLATFORM_PROPERTY.model]: this.iamPlatform,
            [UserAccount.__teaqlFields.GITHUB_USERNAME_PROPERTY.model]: this.githubUsername,
            [UserAccount.__teaqlFields.VERIFIED_EMAIL_PROPERTY.model]: this.verifiedEmail,
            [UserAccount.__teaqlFields.ACCOUNT_STATE_PROPERTY.model]: this.accountState,
            [UserAccount.__teaqlFields.CREATE_TIME_PROPERTY.model]: this.createTime,
            [UserAccount.__teaqlFields.UPDATE_TIME_PROPERTY.model]: this.updateTime,
            [UserAccount.__teaqlFields.GITHUB_SUBJECT_PROPERTY.model]: this.githubSubject,
            [UserAccount.__teaqlFields.VERSION_PROPERTY.model]: this.version
        };
    }

    private teaqlScalarSnapshot(): LoadedScalarSnapshot {
        return new LoadedScalarSnapshot(this.teaqlMutationPayload(), this.teaqlEntityKey(), (this as any).version);
    }

    updateId(value: string): this {
        this.id = value;
        this.markLoaded(UserAccount.__teaqlFields.ID_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), UserAccount.__teaqlFields.ID_PROPERTY.model, value);
        return this;
    }

    updateGithubUsername(value: string): this {
        this.githubUsername = value;
        this.markLoaded(UserAccount.__teaqlFields.GITHUB_USERNAME_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), UserAccount.__teaqlFields.GITHUB_USERNAME_PROPERTY.model, value);
        return this;
    }

    updateVerifiedEmail(value: string): this {
        this.verifiedEmail = value;
        this.markLoaded(UserAccount.__teaqlFields.VERIFIED_EMAIL_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), UserAccount.__teaqlFields.VERIFIED_EMAIL_PROPERTY.model, value);
        return this;
    }

    updateCreateTime(value: string): this {
        this.createTime = value;
        this.markLoaded(UserAccount.__teaqlFields.CREATE_TIME_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), UserAccount.__teaqlFields.CREATE_TIME_PROPERTY.model, value);
        return this;
    }

    updateUpdateTime(value: string): this {
        this.updateTime = value;
        this.markLoaded(UserAccount.__teaqlFields.UPDATE_TIME_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), UserAccount.__teaqlFields.UPDATE_TIME_PROPERTY.model, value);
        return this;
    }

    updateGithubSubject(value: string): this {
        this.githubSubject = value;
        this.markLoaded(UserAccount.__teaqlFields.GITHUB_SUBJECT_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), UserAccount.__teaqlFields.GITHUB_SUBJECT_PROPERTY.model, value);
        return this;
    }

    updateVersion(value: EntityVersion): this {
        this.version = value;
        this.markLoaded(UserAccount.__teaqlFields.VERSION_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), UserAccount.__teaqlFields.VERSION_PROPERTY.model, value);
        return this;
    }
    updateIamPlatform(value: any): this {
        this.iamPlatform = value?.id ?? value;
        this.markLoaded(UserAccount.__teaqlFields.IAM_PLATFORM_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), UserAccount.__teaqlFields.IAM_PLATFORM_PROPERTY.model, this.iamPlatform);
        return this;
    }


    updateAccountState(value: any): this {
        this.accountState = value?.id ?? value;
        this.markLoaded(UserAccount.__teaqlFields.ACCOUNT_STATE_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), UserAccount.__teaqlFields.ACCOUNT_STATE_PROPERTY.model, this.accountState);
        return this;
    }
    public updateAccountStateToActive(): UserAccount {
        this.accountState = "1001";
        this.markLoaded(UserAccount.__teaqlFields.ACCOUNT_STATE_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), UserAccount.__teaqlFields.ACCOUNT_STATE_PROPERTY.model, this.accountState);
        return this;
    }
    public updateAccountStateToSuspended(): UserAccount {
        this.accountState = "1002";
        this.markLoaded(UserAccount.__teaqlFields.ACCOUNT_STATE_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), UserAccount.__teaqlFields.ACCOUNT_STATE_PROPERTY.model, this.accountState);
        return this;
    }
    public updateAccountStateToClosed(): UserAccount {
        this.accountState = "1003";
        this.markLoaded(UserAccount.__teaqlFields.ACCOUNT_STATE_PROPERTY.member);
        (this as any)._root.set(this.teaqlEntityKey(), UserAccount.__teaqlFields.ACCOUNT_STATE_PROPERTY.model, this.accountState);
        return this;
    }

    tenantTeamList(): SmartList<TenantTeam> {
        return (this as any)._tenantTeamList;
    }

    teamMembershipList(): SmartList<TeamMembership> {
        return (this as any)._teamMembershipList;
    }

    accessChangeRecordListAsSubjectUser(): SmartList<AccessChangeRecord> {
        return (this as any)._accessChangeRecordListAsSubjectUser;
    }

    accessChangeRecordListAsActionOperator(): SmartList<AccessChangeRecord> {
        return (this as any)._accessChangeRecordListAsActionOperator;
    }

    ownershipTransferListAsInitiatingOwner(): SmartList<OwnershipTransfer> {
        return (this as any)._ownershipTransferListAsInitiatingOwner;
    }

    ownershipTransferListAsRecipientUser(): SmartList<OwnershipTransfer> {
        return (this as any)._ownershipTransferListAsRecipientUser;
    }

    loginSessionList(): SmartList<LoginSession> {
        return (this as any)._loginSessionList;
    }

    authenticationEventList(): SmartList<AuthenticationEvent> {
        return (this as any)._authenticationEventList;
    }

    teamInvitationListAsInvitedBy(): SmartList<TeamInvitation> {
        return (this as any)._teamInvitationListAsInvitedBy;
    }

    teamInvitationListAsAcceptedBy(): SmartList<TeamInvitation> {
        return (this as any)._teamInvitationListAsAcceptedBy;
    }
}