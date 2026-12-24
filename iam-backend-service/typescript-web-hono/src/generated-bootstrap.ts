import { UserContext, decimal, long, localTime } from './teaql-ts';
import { Q } from './generated/Q';
import { IamPlatform } from './generated/models/IamPlatform';
import { AccountState } from './generated/models/AccountState';
import { TeamState } from './generated/models/TeamState';
import { MembershipState } from './generated/models/MembershipState';
import { RoleDefinition } from './generated/models/RoleDefinition';
import { OwnershipTransferState } from './generated/models/OwnershipTransferState';
import { InvitationState } from './generated/models/InvitationState';

/** @internal Generated typed Mutation bootstrap; never call from application code. */
export async function ensureGeneratedBootstrap(context: UserContext): Promise<void> {
  let domainRoot = (await Q.iamPlatforms().withIdIs('1').comment('what: locate generated Domain Root').purpose('why: idempotent runtime bootstrap').executeForList(context))[0];
  if (!domainRoot) {
    domainRoot = IamPlatform.teaqlBootstrapNew(context, '1');
    domainRoot.updatePlatformName("TeaQL IAM");
    await domainRoot.auditAs('create generated Domain Root IamPlatform').save(context);
  }
  context.withActiveRoot({ entity: 'IamPlatform', id: domainRoot.id! });
  let constantAccountState1001 = (await Q.accountStates().withIdIs("1001").comment('what: locate generated constant AccountState(1001)').purpose('why: idempotent runtime bootstrap').executeForList(context))[0];
  if (!constantAccountState1001) {
    constantAccountState1001 = AccountState.teaqlBootstrapNew(context, "1001");
    constantAccountState1001.updateIamPlatform(domainRoot);
    constantAccountState1001.updateName("Active");
    constantAccountState1001.updateCode("ACTIVE");
    constantAccountState1001.updateDisplayOrder(decimal("1"));
    constantAccountState1001.updateColor("#16A34A");
    constantAccountState1001.updateProgress(decimal("0"));
    await constantAccountState1001.auditAs('create model constant AccountState(1001)').save(context);
  } else {
    let changed = false;
    if (String((constantAccountState1001.iamPlatform as any)?.id ?? constantAccountState1001.iamPlatform) !== String(domainRoot.id)) { constantAccountState1001.updateIamPlatform(domainRoot); changed = true; }
    if (constantAccountState1001.name !== "Active") { constantAccountState1001.updateName("Active"); changed = true; }
    if (constantAccountState1001.code !== "ACTIVE") { constantAccountState1001.updateCode("ACTIVE"); changed = true; }
    if (constantAccountState1001.displayOrder !== decimal("1")) { constantAccountState1001.updateDisplayOrder(decimal("1")); changed = true; }
    if (constantAccountState1001.color !== "#16A34A") { constantAccountState1001.updateColor("#16A34A"); changed = true; }
    if (constantAccountState1001.progress !== decimal("0")) { constantAccountState1001.updateProgress(decimal("0")); changed = true; }
    if (changed) await constantAccountState1001.auditAs('reconcile model constant AccountState(1001)').save(context);
  }
  let constantAccountState1002 = (await Q.accountStates().withIdIs("1002").comment('what: locate generated constant AccountState(1002)').purpose('why: idempotent runtime bootstrap').executeForList(context))[0];
  if (!constantAccountState1002) {
    constantAccountState1002 = AccountState.teaqlBootstrapNew(context, "1002");
    constantAccountState1002.updateIamPlatform(domainRoot);
    constantAccountState1002.updateName("Suspended");
    constantAccountState1002.updateCode("SUSPENDED");
    constantAccountState1002.updateDisplayOrder(decimal("2"));
    constantAccountState1002.updateColor("#F59E0B");
    constantAccountState1002.updateProgress(decimal("0"));
    await constantAccountState1002.auditAs('create model constant AccountState(1002)').save(context);
  } else {
    let changed = false;
    if (String((constantAccountState1002.iamPlatform as any)?.id ?? constantAccountState1002.iamPlatform) !== String(domainRoot.id)) { constantAccountState1002.updateIamPlatform(domainRoot); changed = true; }
    if (constantAccountState1002.name !== "Suspended") { constantAccountState1002.updateName("Suspended"); changed = true; }
    if (constantAccountState1002.code !== "SUSPENDED") { constantAccountState1002.updateCode("SUSPENDED"); changed = true; }
    if (constantAccountState1002.displayOrder !== decimal("2")) { constantAccountState1002.updateDisplayOrder(decimal("2")); changed = true; }
    if (constantAccountState1002.color !== "#F59E0B") { constantAccountState1002.updateColor("#F59E0B"); changed = true; }
    if (constantAccountState1002.progress !== decimal("0")) { constantAccountState1002.updateProgress(decimal("0")); changed = true; }
    if (changed) await constantAccountState1002.auditAs('reconcile model constant AccountState(1002)').save(context);
  }
  let constantAccountState1003 = (await Q.accountStates().withIdIs("1003").comment('what: locate generated constant AccountState(1003)').purpose('why: idempotent runtime bootstrap').executeForList(context))[0];
  if (!constantAccountState1003) {
    constantAccountState1003 = AccountState.teaqlBootstrapNew(context, "1003");
    constantAccountState1003.updateIamPlatform(domainRoot);
    constantAccountState1003.updateName("Closed");
    constantAccountState1003.updateCode("CLOSED");
    constantAccountState1003.updateDisplayOrder(decimal("3"));
    constantAccountState1003.updateColor("#6B7280");
    constantAccountState1003.updateProgress(decimal("100"));
    await constantAccountState1003.auditAs('create model constant AccountState(1003)').save(context);
  } else {
    let changed = false;
    if (String((constantAccountState1003.iamPlatform as any)?.id ?? constantAccountState1003.iamPlatform) !== String(domainRoot.id)) { constantAccountState1003.updateIamPlatform(domainRoot); changed = true; }
    if (constantAccountState1003.name !== "Closed") { constantAccountState1003.updateName("Closed"); changed = true; }
    if (constantAccountState1003.code !== "CLOSED") { constantAccountState1003.updateCode("CLOSED"); changed = true; }
    if (constantAccountState1003.displayOrder !== decimal("3")) { constantAccountState1003.updateDisplayOrder(decimal("3")); changed = true; }
    if (constantAccountState1003.color !== "#6B7280") { constantAccountState1003.updateColor("#6B7280"); changed = true; }
    if (constantAccountState1003.progress !== decimal("100")) { constantAccountState1003.updateProgress(decimal("100")); changed = true; }
    if (changed) await constantAccountState1003.auditAs('reconcile model constant AccountState(1003)').save(context);
  }
  let constantTeamState1001 = (await Q.teamStates().withIdIs("1001").comment('what: locate generated constant TeamState(1001)').purpose('why: idempotent runtime bootstrap').executeForList(context))[0];
  if (!constantTeamState1001) {
    constantTeamState1001 = TeamState.teaqlBootstrapNew(context, "1001");
    constantTeamState1001.updateIamPlatform(domainRoot);
    constantTeamState1001.updateName("Active");
    constantTeamState1001.updateCode("ACTIVE");
    constantTeamState1001.updateDisplayOrder(decimal("1"));
    constantTeamState1001.updateColor("#16A34A");
    constantTeamState1001.updateProgress(decimal("0"));
    await constantTeamState1001.auditAs('create model constant TeamState(1001)').save(context);
  } else {
    let changed = false;
    if (String((constantTeamState1001.iamPlatform as any)?.id ?? constantTeamState1001.iamPlatform) !== String(domainRoot.id)) { constantTeamState1001.updateIamPlatform(domainRoot); changed = true; }
    if (constantTeamState1001.name !== "Active") { constantTeamState1001.updateName("Active"); changed = true; }
    if (constantTeamState1001.code !== "ACTIVE") { constantTeamState1001.updateCode("ACTIVE"); changed = true; }
    if (constantTeamState1001.displayOrder !== decimal("1")) { constantTeamState1001.updateDisplayOrder(decimal("1")); changed = true; }
    if (constantTeamState1001.color !== "#16A34A") { constantTeamState1001.updateColor("#16A34A"); changed = true; }
    if (constantTeamState1001.progress !== decimal("0")) { constantTeamState1001.updateProgress(decimal("0")); changed = true; }
    if (changed) await constantTeamState1001.auditAs('reconcile model constant TeamState(1001)').save(context);
  }
  let constantTeamState1002 = (await Q.teamStates().withIdIs("1002").comment('what: locate generated constant TeamState(1002)').purpose('why: idempotent runtime bootstrap').executeForList(context))[0];
  if (!constantTeamState1002) {
    constantTeamState1002 = TeamState.teaqlBootstrapNew(context, "1002");
    constantTeamState1002.updateIamPlatform(domainRoot);
    constantTeamState1002.updateName("Suspended");
    constantTeamState1002.updateCode("SUSPENDED");
    constantTeamState1002.updateDisplayOrder(decimal("2"));
    constantTeamState1002.updateColor("#F59E0B");
    constantTeamState1002.updateProgress(decimal("0"));
    await constantTeamState1002.auditAs('create model constant TeamState(1002)').save(context);
  } else {
    let changed = false;
    if (String((constantTeamState1002.iamPlatform as any)?.id ?? constantTeamState1002.iamPlatform) !== String(domainRoot.id)) { constantTeamState1002.updateIamPlatform(domainRoot); changed = true; }
    if (constantTeamState1002.name !== "Suspended") { constantTeamState1002.updateName("Suspended"); changed = true; }
    if (constantTeamState1002.code !== "SUSPENDED") { constantTeamState1002.updateCode("SUSPENDED"); changed = true; }
    if (constantTeamState1002.displayOrder !== decimal("2")) { constantTeamState1002.updateDisplayOrder(decimal("2")); changed = true; }
    if (constantTeamState1002.color !== "#F59E0B") { constantTeamState1002.updateColor("#F59E0B"); changed = true; }
    if (constantTeamState1002.progress !== decimal("0")) { constantTeamState1002.updateProgress(decimal("0")); changed = true; }
    if (changed) await constantTeamState1002.auditAs('reconcile model constant TeamState(1002)').save(context);
  }
  let constantTeamState1003 = (await Q.teamStates().withIdIs("1003").comment('what: locate generated constant TeamState(1003)').purpose('why: idempotent runtime bootstrap').executeForList(context))[0];
  if (!constantTeamState1003) {
    constantTeamState1003 = TeamState.teaqlBootstrapNew(context, "1003");
    constantTeamState1003.updateIamPlatform(domainRoot);
    constantTeamState1003.updateName("Closed");
    constantTeamState1003.updateCode("CLOSED");
    constantTeamState1003.updateDisplayOrder(decimal("3"));
    constantTeamState1003.updateColor("#6B7280");
    constantTeamState1003.updateProgress(decimal("100"));
    await constantTeamState1003.auditAs('create model constant TeamState(1003)').save(context);
  } else {
    let changed = false;
    if (String((constantTeamState1003.iamPlatform as any)?.id ?? constantTeamState1003.iamPlatform) !== String(domainRoot.id)) { constantTeamState1003.updateIamPlatform(domainRoot); changed = true; }
    if (constantTeamState1003.name !== "Closed") { constantTeamState1003.updateName("Closed"); changed = true; }
    if (constantTeamState1003.code !== "CLOSED") { constantTeamState1003.updateCode("CLOSED"); changed = true; }
    if (constantTeamState1003.displayOrder !== decimal("3")) { constantTeamState1003.updateDisplayOrder(decimal("3")); changed = true; }
    if (constantTeamState1003.color !== "#6B7280") { constantTeamState1003.updateColor("#6B7280"); changed = true; }
    if (constantTeamState1003.progress !== decimal("100")) { constantTeamState1003.updateProgress(decimal("100")); changed = true; }
    if (changed) await constantTeamState1003.auditAs('reconcile model constant TeamState(1003)').save(context);
  }
  let constantMembershipState1001 = (await Q.membershipStates().withIdIs("1001").comment('what: locate generated constant MembershipState(1001)').purpose('why: idempotent runtime bootstrap').executeForList(context))[0];
  if (!constantMembershipState1001) {
    constantMembershipState1001 = MembershipState.teaqlBootstrapNew(context, "1001");
    constantMembershipState1001.updateIamPlatform(domainRoot);
    constantMembershipState1001.updateName("Active");
    constantMembershipState1001.updateCode("ACTIVE");
    constantMembershipState1001.updateDisplayOrder(decimal("1"));
    await constantMembershipState1001.auditAs('create model constant MembershipState(1001)').save(context);
  } else {
    let changed = false;
    if (String((constantMembershipState1001.iamPlatform as any)?.id ?? constantMembershipState1001.iamPlatform) !== String(domainRoot.id)) { constantMembershipState1001.updateIamPlatform(domainRoot); changed = true; }
    if (constantMembershipState1001.name !== "Active") { constantMembershipState1001.updateName("Active"); changed = true; }
    if (constantMembershipState1001.code !== "ACTIVE") { constantMembershipState1001.updateCode("ACTIVE"); changed = true; }
    if (constantMembershipState1001.displayOrder !== decimal("1")) { constantMembershipState1001.updateDisplayOrder(decimal("1")); changed = true; }
    if (changed) await constantMembershipState1001.auditAs('reconcile model constant MembershipState(1001)').save(context);
  }
  let constantMembershipState1002 = (await Q.membershipStates().withIdIs("1002").comment('what: locate generated constant MembershipState(1002)').purpose('why: idempotent runtime bootstrap').executeForList(context))[0];
  if (!constantMembershipState1002) {
    constantMembershipState1002 = MembershipState.teaqlBootstrapNew(context, "1002");
    constantMembershipState1002.updateIamPlatform(domainRoot);
    constantMembershipState1002.updateName("Suspended");
    constantMembershipState1002.updateCode("SUSPENDED");
    constantMembershipState1002.updateDisplayOrder(decimal("2"));
    await constantMembershipState1002.auditAs('create model constant MembershipState(1002)').save(context);
  } else {
    let changed = false;
    if (String((constantMembershipState1002.iamPlatform as any)?.id ?? constantMembershipState1002.iamPlatform) !== String(domainRoot.id)) { constantMembershipState1002.updateIamPlatform(domainRoot); changed = true; }
    if (constantMembershipState1002.name !== "Suspended") { constantMembershipState1002.updateName("Suspended"); changed = true; }
    if (constantMembershipState1002.code !== "SUSPENDED") { constantMembershipState1002.updateCode("SUSPENDED"); changed = true; }
    if (constantMembershipState1002.displayOrder !== decimal("2")) { constantMembershipState1002.updateDisplayOrder(decimal("2")); changed = true; }
    if (changed) await constantMembershipState1002.auditAs('reconcile model constant MembershipState(1002)').save(context);
  }
  let constantMembershipState1003 = (await Q.membershipStates().withIdIs("1003").comment('what: locate generated constant MembershipState(1003)').purpose('why: idempotent runtime bootstrap').executeForList(context))[0];
  if (!constantMembershipState1003) {
    constantMembershipState1003 = MembershipState.teaqlBootstrapNew(context, "1003");
    constantMembershipState1003.updateIamPlatform(domainRoot);
    constantMembershipState1003.updateName("Removed");
    constantMembershipState1003.updateCode("REMOVED");
    constantMembershipState1003.updateDisplayOrder(decimal("3"));
    await constantMembershipState1003.auditAs('create model constant MembershipState(1003)').save(context);
  } else {
    let changed = false;
    if (String((constantMembershipState1003.iamPlatform as any)?.id ?? constantMembershipState1003.iamPlatform) !== String(domainRoot.id)) { constantMembershipState1003.updateIamPlatform(domainRoot); changed = true; }
    if (constantMembershipState1003.name !== "Removed") { constantMembershipState1003.updateName("Removed"); changed = true; }
    if (constantMembershipState1003.code !== "REMOVED") { constantMembershipState1003.updateCode("REMOVED"); changed = true; }
    if (constantMembershipState1003.displayOrder !== decimal("3")) { constantMembershipState1003.updateDisplayOrder(decimal("3")); changed = true; }
    if (changed) await constantMembershipState1003.auditAs('reconcile model constant MembershipState(1003)').save(context);
  }
  let constantRoleDefinition1001 = (await Q.roleDefinitions().withIdIs("1001").comment('what: locate generated constant RoleDefinition(1001)').purpose('why: idempotent runtime bootstrap').executeForList(context))[0];
  if (!constantRoleDefinition1001) {
    constantRoleDefinition1001 = RoleDefinition.teaqlBootstrapNew(context, "1001");
    constantRoleDefinition1001.updateIamPlatform(domainRoot);
    constantRoleDefinition1001.updateName("Owner");
    constantRoleDefinition1001.updateCode("OWNER");
    constantRoleDefinition1001.updateDisplayOrder(decimal("1"));
    await constantRoleDefinition1001.auditAs('create model constant RoleDefinition(1001)').save(context);
  } else {
    let changed = false;
    if (String((constantRoleDefinition1001.iamPlatform as any)?.id ?? constantRoleDefinition1001.iamPlatform) !== String(domainRoot.id)) { constantRoleDefinition1001.updateIamPlatform(domainRoot); changed = true; }
    if (constantRoleDefinition1001.name !== "Owner") { constantRoleDefinition1001.updateName("Owner"); changed = true; }
    if (constantRoleDefinition1001.code !== "OWNER") { constantRoleDefinition1001.updateCode("OWNER"); changed = true; }
    if (constantRoleDefinition1001.displayOrder !== decimal("1")) { constantRoleDefinition1001.updateDisplayOrder(decimal("1")); changed = true; }
    if (changed) await constantRoleDefinition1001.auditAs('reconcile model constant RoleDefinition(1001)').save(context);
  }
  let constantRoleDefinition1002 = (await Q.roleDefinitions().withIdIs("1002").comment('what: locate generated constant RoleDefinition(1002)').purpose('why: idempotent runtime bootstrap').executeForList(context))[0];
  if (!constantRoleDefinition1002) {
    constantRoleDefinition1002 = RoleDefinition.teaqlBootstrapNew(context, "1002");
    constantRoleDefinition1002.updateIamPlatform(domainRoot);
    constantRoleDefinition1002.updateName("Admin");
    constantRoleDefinition1002.updateCode("ADMIN");
    constantRoleDefinition1002.updateDisplayOrder(decimal("2"));
    await constantRoleDefinition1002.auditAs('create model constant RoleDefinition(1002)').save(context);
  } else {
    let changed = false;
    if (String((constantRoleDefinition1002.iamPlatform as any)?.id ?? constantRoleDefinition1002.iamPlatform) !== String(domainRoot.id)) { constantRoleDefinition1002.updateIamPlatform(domainRoot); changed = true; }
    if (constantRoleDefinition1002.name !== "Admin") { constantRoleDefinition1002.updateName("Admin"); changed = true; }
    if (constantRoleDefinition1002.code !== "ADMIN") { constantRoleDefinition1002.updateCode("ADMIN"); changed = true; }
    if (constantRoleDefinition1002.displayOrder !== decimal("2")) { constantRoleDefinition1002.updateDisplayOrder(decimal("2")); changed = true; }
    if (changed) await constantRoleDefinition1002.auditAs('reconcile model constant RoleDefinition(1002)').save(context);
  }
  let constantRoleDefinition1003 = (await Q.roleDefinitions().withIdIs("1003").comment('what: locate generated constant RoleDefinition(1003)').purpose('why: idempotent runtime bootstrap').executeForList(context))[0];
  if (!constantRoleDefinition1003) {
    constantRoleDefinition1003 = RoleDefinition.teaqlBootstrapNew(context, "1003");
    constantRoleDefinition1003.updateIamPlatform(domainRoot);
    constantRoleDefinition1003.updateName("Developer");
    constantRoleDefinition1003.updateCode("DEVELOPER");
    constantRoleDefinition1003.updateDisplayOrder(decimal("3"));
    await constantRoleDefinition1003.auditAs('create model constant RoleDefinition(1003)').save(context);
  } else {
    let changed = false;
    if (String((constantRoleDefinition1003.iamPlatform as any)?.id ?? constantRoleDefinition1003.iamPlatform) !== String(domainRoot.id)) { constantRoleDefinition1003.updateIamPlatform(domainRoot); changed = true; }
    if (constantRoleDefinition1003.name !== "Developer") { constantRoleDefinition1003.updateName("Developer"); changed = true; }
    if (constantRoleDefinition1003.code !== "DEVELOPER") { constantRoleDefinition1003.updateCode("DEVELOPER"); changed = true; }
    if (constantRoleDefinition1003.displayOrder !== decimal("3")) { constantRoleDefinition1003.updateDisplayOrder(decimal("3")); changed = true; }
    if (changed) await constantRoleDefinition1003.auditAs('reconcile model constant RoleDefinition(1003)').save(context);
  }
  let constantRoleDefinition1004 = (await Q.roleDefinitions().withIdIs("1004").comment('what: locate generated constant RoleDefinition(1004)').purpose('why: idempotent runtime bootstrap').executeForList(context))[0];
  if (!constantRoleDefinition1004) {
    constantRoleDefinition1004 = RoleDefinition.teaqlBootstrapNew(context, "1004");
    constantRoleDefinition1004.updateIamPlatform(domainRoot);
    constantRoleDefinition1004.updateName("Finance");
    constantRoleDefinition1004.updateCode("FINANCE");
    constantRoleDefinition1004.updateDisplayOrder(decimal("4"));
    await constantRoleDefinition1004.auditAs('create model constant RoleDefinition(1004)').save(context);
  } else {
    let changed = false;
    if (String((constantRoleDefinition1004.iamPlatform as any)?.id ?? constantRoleDefinition1004.iamPlatform) !== String(domainRoot.id)) { constantRoleDefinition1004.updateIamPlatform(domainRoot); changed = true; }
    if (constantRoleDefinition1004.name !== "Finance") { constantRoleDefinition1004.updateName("Finance"); changed = true; }
    if (constantRoleDefinition1004.code !== "FINANCE") { constantRoleDefinition1004.updateCode("FINANCE"); changed = true; }
    if (constantRoleDefinition1004.displayOrder !== decimal("4")) { constantRoleDefinition1004.updateDisplayOrder(decimal("4")); changed = true; }
    if (changed) await constantRoleDefinition1004.auditAs('reconcile model constant RoleDefinition(1004)').save(context);
  }
  let constantOwnershipTransferState1001 = (await Q.ownershipTransferStates().withIdIs("1001").comment('what: locate generated constant OwnershipTransferState(1001)').purpose('why: idempotent runtime bootstrap').executeForList(context))[0];
  if (!constantOwnershipTransferState1001) {
    constantOwnershipTransferState1001 = OwnershipTransferState.teaqlBootstrapNew(context, "1001");
    constantOwnershipTransferState1001.updateIamPlatform(domainRoot);
    constantOwnershipTransferState1001.updateName("Pending");
    constantOwnershipTransferState1001.updateCode("PENDING");
    constantOwnershipTransferState1001.updateDisplayOrder(decimal("1"));
    constantOwnershipTransferState1001.updateColor("#F59E0B");
    constantOwnershipTransferState1001.updateProgress(decimal("0"));
    await constantOwnershipTransferState1001.auditAs('create model constant OwnershipTransferState(1001)').save(context);
  } else {
    let changed = false;
    if (String((constantOwnershipTransferState1001.iamPlatform as any)?.id ?? constantOwnershipTransferState1001.iamPlatform) !== String(domainRoot.id)) { constantOwnershipTransferState1001.updateIamPlatform(domainRoot); changed = true; }
    if (constantOwnershipTransferState1001.name !== "Pending") { constantOwnershipTransferState1001.updateName("Pending"); changed = true; }
    if (constantOwnershipTransferState1001.code !== "PENDING") { constantOwnershipTransferState1001.updateCode("PENDING"); changed = true; }
    if (constantOwnershipTransferState1001.displayOrder !== decimal("1")) { constantOwnershipTransferState1001.updateDisplayOrder(decimal("1")); changed = true; }
    if (constantOwnershipTransferState1001.color !== "#F59E0B") { constantOwnershipTransferState1001.updateColor("#F59E0B"); changed = true; }
    if (constantOwnershipTransferState1001.progress !== decimal("0")) { constantOwnershipTransferState1001.updateProgress(decimal("0")); changed = true; }
    if (changed) await constantOwnershipTransferState1001.auditAs('reconcile model constant OwnershipTransferState(1001)').save(context);
  }
  let constantOwnershipTransferState1002 = (await Q.ownershipTransferStates().withIdIs("1002").comment('what: locate generated constant OwnershipTransferState(1002)').purpose('why: idempotent runtime bootstrap').executeForList(context))[0];
  if (!constantOwnershipTransferState1002) {
    constantOwnershipTransferState1002 = OwnershipTransferState.teaqlBootstrapNew(context, "1002");
    constantOwnershipTransferState1002.updateIamPlatform(domainRoot);
    constantOwnershipTransferState1002.updateName("Accepted");
    constantOwnershipTransferState1002.updateCode("ACCEPTED");
    constantOwnershipTransferState1002.updateDisplayOrder(decimal("2"));
    constantOwnershipTransferState1002.updateColor("#16A34A");
    constantOwnershipTransferState1002.updateProgress(decimal("100"));
    await constantOwnershipTransferState1002.auditAs('create model constant OwnershipTransferState(1002)').save(context);
  } else {
    let changed = false;
    if (String((constantOwnershipTransferState1002.iamPlatform as any)?.id ?? constantOwnershipTransferState1002.iamPlatform) !== String(domainRoot.id)) { constantOwnershipTransferState1002.updateIamPlatform(domainRoot); changed = true; }
    if (constantOwnershipTransferState1002.name !== "Accepted") { constantOwnershipTransferState1002.updateName("Accepted"); changed = true; }
    if (constantOwnershipTransferState1002.code !== "ACCEPTED") { constantOwnershipTransferState1002.updateCode("ACCEPTED"); changed = true; }
    if (constantOwnershipTransferState1002.displayOrder !== decimal("2")) { constantOwnershipTransferState1002.updateDisplayOrder(decimal("2")); changed = true; }
    if (constantOwnershipTransferState1002.color !== "#16A34A") { constantOwnershipTransferState1002.updateColor("#16A34A"); changed = true; }
    if (constantOwnershipTransferState1002.progress !== decimal("100")) { constantOwnershipTransferState1002.updateProgress(decimal("100")); changed = true; }
    if (changed) await constantOwnershipTransferState1002.auditAs('reconcile model constant OwnershipTransferState(1002)').save(context);
  }
  let constantOwnershipTransferState1003 = (await Q.ownershipTransferStates().withIdIs("1003").comment('what: locate generated constant OwnershipTransferState(1003)').purpose('why: idempotent runtime bootstrap').executeForList(context))[0];
  if (!constantOwnershipTransferState1003) {
    constantOwnershipTransferState1003 = OwnershipTransferState.teaqlBootstrapNew(context, "1003");
    constantOwnershipTransferState1003.updateIamPlatform(domainRoot);
    constantOwnershipTransferState1003.updateName("Cancelled");
    constantOwnershipTransferState1003.updateCode("CANCELLED");
    constantOwnershipTransferState1003.updateDisplayOrder(decimal("3"));
    constantOwnershipTransferState1003.updateColor("#6B7280");
    constantOwnershipTransferState1003.updateProgress(decimal("100"));
    await constantOwnershipTransferState1003.auditAs('create model constant OwnershipTransferState(1003)').save(context);
  } else {
    let changed = false;
    if (String((constantOwnershipTransferState1003.iamPlatform as any)?.id ?? constantOwnershipTransferState1003.iamPlatform) !== String(domainRoot.id)) { constantOwnershipTransferState1003.updateIamPlatform(domainRoot); changed = true; }
    if (constantOwnershipTransferState1003.name !== "Cancelled") { constantOwnershipTransferState1003.updateName("Cancelled"); changed = true; }
    if (constantOwnershipTransferState1003.code !== "CANCELLED") { constantOwnershipTransferState1003.updateCode("CANCELLED"); changed = true; }
    if (constantOwnershipTransferState1003.displayOrder !== decimal("3")) { constantOwnershipTransferState1003.updateDisplayOrder(decimal("3")); changed = true; }
    if (constantOwnershipTransferState1003.color !== "#6B7280") { constantOwnershipTransferState1003.updateColor("#6B7280"); changed = true; }
    if (constantOwnershipTransferState1003.progress !== decimal("100")) { constantOwnershipTransferState1003.updateProgress(decimal("100")); changed = true; }
    if (changed) await constantOwnershipTransferState1003.auditAs('reconcile model constant OwnershipTransferState(1003)').save(context);
  }
  let constantOwnershipTransferState1004 = (await Q.ownershipTransferStates().withIdIs("1004").comment('what: locate generated constant OwnershipTransferState(1004)').purpose('why: idempotent runtime bootstrap').executeForList(context))[0];
  if (!constantOwnershipTransferState1004) {
    constantOwnershipTransferState1004 = OwnershipTransferState.teaqlBootstrapNew(context, "1004");
    constantOwnershipTransferState1004.updateIamPlatform(domainRoot);
    constantOwnershipTransferState1004.updateName("Declined");
    constantOwnershipTransferState1004.updateCode("DECLINED");
    constantOwnershipTransferState1004.updateDisplayOrder(decimal("4"));
    constantOwnershipTransferState1004.updateColor("#6B7280");
    constantOwnershipTransferState1004.updateProgress(decimal("100"));
    await constantOwnershipTransferState1004.auditAs('create model constant OwnershipTransferState(1004)').save(context);
  } else {
    let changed = false;
    if (String((constantOwnershipTransferState1004.iamPlatform as any)?.id ?? constantOwnershipTransferState1004.iamPlatform) !== String(domainRoot.id)) { constantOwnershipTransferState1004.updateIamPlatform(domainRoot); changed = true; }
    if (constantOwnershipTransferState1004.name !== "Declined") { constantOwnershipTransferState1004.updateName("Declined"); changed = true; }
    if (constantOwnershipTransferState1004.code !== "DECLINED") { constantOwnershipTransferState1004.updateCode("DECLINED"); changed = true; }
    if (constantOwnershipTransferState1004.displayOrder !== decimal("4")) { constantOwnershipTransferState1004.updateDisplayOrder(decimal("4")); changed = true; }
    if (constantOwnershipTransferState1004.color !== "#6B7280") { constantOwnershipTransferState1004.updateColor("#6B7280"); changed = true; }
    if (constantOwnershipTransferState1004.progress !== decimal("100")) { constantOwnershipTransferState1004.updateProgress(decimal("100")); changed = true; }
    if (changed) await constantOwnershipTransferState1004.auditAs('reconcile model constant OwnershipTransferState(1004)').save(context);
  }
  let constantInvitationState1001 = (await Q.invitationStates().withIdIs("1001").comment('what: locate generated constant InvitationState(1001)').purpose('why: idempotent runtime bootstrap').executeForList(context))[0];
  if (!constantInvitationState1001) {
    constantInvitationState1001 = InvitationState.teaqlBootstrapNew(context, "1001");
    constantInvitationState1001.updateIamPlatform(domainRoot);
    constantInvitationState1001.updateName("Pending");
    constantInvitationState1001.updateCode("PENDING");
    constantInvitationState1001.updateDisplayOrder(decimal("1"));
    constantInvitationState1001.updateColor("#F59E0B");
    constantInvitationState1001.updateProgress(decimal("0"));
    await constantInvitationState1001.auditAs('create model constant InvitationState(1001)').save(context);
  } else {
    let changed = false;
    if (String((constantInvitationState1001.iamPlatform as any)?.id ?? constantInvitationState1001.iamPlatform) !== String(domainRoot.id)) { constantInvitationState1001.updateIamPlatform(domainRoot); changed = true; }
    if (constantInvitationState1001.name !== "Pending") { constantInvitationState1001.updateName("Pending"); changed = true; }
    if (constantInvitationState1001.code !== "PENDING") { constantInvitationState1001.updateCode("PENDING"); changed = true; }
    if (constantInvitationState1001.displayOrder !== decimal("1")) { constantInvitationState1001.updateDisplayOrder(decimal("1")); changed = true; }
    if (constantInvitationState1001.color !== "#F59E0B") { constantInvitationState1001.updateColor("#F59E0B"); changed = true; }
    if (constantInvitationState1001.progress !== decimal("0")) { constantInvitationState1001.updateProgress(decimal("0")); changed = true; }
    if (changed) await constantInvitationState1001.auditAs('reconcile model constant InvitationState(1001)').save(context);
  }
  let constantInvitationState1002 = (await Q.invitationStates().withIdIs("1002").comment('what: locate generated constant InvitationState(1002)').purpose('why: idempotent runtime bootstrap').executeForList(context))[0];
  if (!constantInvitationState1002) {
    constantInvitationState1002 = InvitationState.teaqlBootstrapNew(context, "1002");
    constantInvitationState1002.updateIamPlatform(domainRoot);
    constantInvitationState1002.updateName("Accepted");
    constantInvitationState1002.updateCode("ACCEPTED");
    constantInvitationState1002.updateDisplayOrder(decimal("2"));
    constantInvitationState1002.updateColor("#16A34A");
    constantInvitationState1002.updateProgress(decimal("100"));
    await constantInvitationState1002.auditAs('create model constant InvitationState(1002)').save(context);
  } else {
    let changed = false;
    if (String((constantInvitationState1002.iamPlatform as any)?.id ?? constantInvitationState1002.iamPlatform) !== String(domainRoot.id)) { constantInvitationState1002.updateIamPlatform(domainRoot); changed = true; }
    if (constantInvitationState1002.name !== "Accepted") { constantInvitationState1002.updateName("Accepted"); changed = true; }
    if (constantInvitationState1002.code !== "ACCEPTED") { constantInvitationState1002.updateCode("ACCEPTED"); changed = true; }
    if (constantInvitationState1002.displayOrder !== decimal("2")) { constantInvitationState1002.updateDisplayOrder(decimal("2")); changed = true; }
    if (constantInvitationState1002.color !== "#16A34A") { constantInvitationState1002.updateColor("#16A34A"); changed = true; }
    if (constantInvitationState1002.progress !== decimal("100")) { constantInvitationState1002.updateProgress(decimal("100")); changed = true; }
    if (changed) await constantInvitationState1002.auditAs('reconcile model constant InvitationState(1002)').save(context);
  }
  let constantInvitationState1003 = (await Q.invitationStates().withIdIs("1003").comment('what: locate generated constant InvitationState(1003)').purpose('why: idempotent runtime bootstrap').executeForList(context))[0];
  if (!constantInvitationState1003) {
    constantInvitationState1003 = InvitationState.teaqlBootstrapNew(context, "1003");
    constantInvitationState1003.updateIamPlatform(domainRoot);
    constantInvitationState1003.updateName("Revoked");
    constantInvitationState1003.updateCode("REVOKED");
    constantInvitationState1003.updateDisplayOrder(decimal("3"));
    constantInvitationState1003.updateColor("#6B7280");
    constantInvitationState1003.updateProgress(decimal("100"));
    await constantInvitationState1003.auditAs('create model constant InvitationState(1003)').save(context);
  } else {
    let changed = false;
    if (String((constantInvitationState1003.iamPlatform as any)?.id ?? constantInvitationState1003.iamPlatform) !== String(domainRoot.id)) { constantInvitationState1003.updateIamPlatform(domainRoot); changed = true; }
    if (constantInvitationState1003.name !== "Revoked") { constantInvitationState1003.updateName("Revoked"); changed = true; }
    if (constantInvitationState1003.code !== "REVOKED") { constantInvitationState1003.updateCode("REVOKED"); changed = true; }
    if (constantInvitationState1003.displayOrder !== decimal("3")) { constantInvitationState1003.updateDisplayOrder(decimal("3")); changed = true; }
    if (constantInvitationState1003.color !== "#6B7280") { constantInvitationState1003.updateColor("#6B7280"); changed = true; }
    if (constantInvitationState1003.progress !== decimal("100")) { constantInvitationState1003.updateProgress(decimal("100")); changed = true; }
    if (changed) await constantInvitationState1003.auditAs('reconcile model constant InvitationState(1003)').save(context);
  }
  let constantInvitationState1004 = (await Q.invitationStates().withIdIs("1004").comment('what: locate generated constant InvitationState(1004)').purpose('why: idempotent runtime bootstrap').executeForList(context))[0];
  if (!constantInvitationState1004) {
    constantInvitationState1004 = InvitationState.teaqlBootstrapNew(context, "1004");
    constantInvitationState1004.updateIamPlatform(domainRoot);
    constantInvitationState1004.updateName("Declined");
    constantInvitationState1004.updateCode("DECLINED");
    constantInvitationState1004.updateDisplayOrder(decimal("4"));
    constantInvitationState1004.updateColor("#6B7280");
    constantInvitationState1004.updateProgress(decimal("100"));
    await constantInvitationState1004.auditAs('create model constant InvitationState(1004)').save(context);
  } else {
    let changed = false;
    if (String((constantInvitationState1004.iamPlatform as any)?.id ?? constantInvitationState1004.iamPlatform) !== String(domainRoot.id)) { constantInvitationState1004.updateIamPlatform(domainRoot); changed = true; }
    if (constantInvitationState1004.name !== "Declined") { constantInvitationState1004.updateName("Declined"); changed = true; }
    if (constantInvitationState1004.code !== "DECLINED") { constantInvitationState1004.updateCode("DECLINED"); changed = true; }
    if (constantInvitationState1004.displayOrder !== decimal("4")) { constantInvitationState1004.updateDisplayOrder(decimal("4")); changed = true; }
    if (constantInvitationState1004.color !== "#6B7280") { constantInvitationState1004.updateColor("#6B7280"); changed = true; }
    if (constantInvitationState1004.progress !== decimal("100")) { constantInvitationState1004.updateProgress(decimal("100")); changed = true; }
    if (changed) await constantInvitationState1004.auditAs('reconcile model constant InvitationState(1004)').save(context);
  }
  let constantInvitationState1005 = (await Q.invitationStates().withIdIs("1005").comment('what: locate generated constant InvitationState(1005)').purpose('why: idempotent runtime bootstrap').executeForList(context))[0];
  if (!constantInvitationState1005) {
    constantInvitationState1005 = InvitationState.teaqlBootstrapNew(context, "1005");
    constantInvitationState1005.updateIamPlatform(domainRoot);
    constantInvitationState1005.updateName("Expired");
    constantInvitationState1005.updateCode("EXPIRED");
    constantInvitationState1005.updateDisplayOrder(decimal("5"));
    constantInvitationState1005.updateColor("#6B7280");
    constantInvitationState1005.updateProgress(decimal("100"));
    await constantInvitationState1005.auditAs('create model constant InvitationState(1005)').save(context);
  } else {
    let changed = false;
    if (String((constantInvitationState1005.iamPlatform as any)?.id ?? constantInvitationState1005.iamPlatform) !== String(domainRoot.id)) { constantInvitationState1005.updateIamPlatform(domainRoot); changed = true; }
    if (constantInvitationState1005.name !== "Expired") { constantInvitationState1005.updateName("Expired"); changed = true; }
    if (constantInvitationState1005.code !== "EXPIRED") { constantInvitationState1005.updateCode("EXPIRED"); changed = true; }
    if (constantInvitationState1005.displayOrder !== decimal("5")) { constantInvitationState1005.updateDisplayOrder(decimal("5")); changed = true; }
    if (constantInvitationState1005.color !== "#6B7280") { constantInvitationState1005.updateColor("#6B7280"); changed = true; }
    if (constantInvitationState1005.progress !== decimal("100")) { constantInvitationState1005.updateProgress(decimal("100")); changed = true; }
    if (changed) await constantInvitationState1005.auditAs('reconcile model constant InvitationState(1005)').save(context);
  }
}
