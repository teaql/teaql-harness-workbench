import { UserContext, decimal, long, localTime } from './teaql-ts';
import { Q } from './generated/Q';
import { BillingPlatform } from './generated/models/BillingPlatform';
import { PlanTier } from './generated/models/PlanTier';
import { CheckoutState } from './generated/models/CheckoutState';
import { CommandState } from './generated/models/CommandState';

/** @internal Generated typed Mutation bootstrap; never call from application code. */
export async function ensureGeneratedBootstrap(context: UserContext): Promise<void> {
  let domainRoot = (await Q.billingPlatforms().withIdIs('1').comment('what: locate generated Domain Root').purpose('why: idempotent runtime bootstrap').executeForList(context))[0];
  if (!domainRoot) {
    domainRoot = BillingPlatform.teaqlBootstrapNew(context, '1');
    domainRoot.updatePlatformName("TeaQL Billing");
    await domainRoot.auditAs('create generated Domain Root BillingPlatform').save(context);
  }
  context.withActiveRoot({ entity: 'BillingPlatform', id: domainRoot.id! });
  let constantPlanTier1001 = (await Q.planTiers().withIdIs("1001").comment('what: locate generated constant PlanTier(1001)').purpose('why: idempotent runtime bootstrap').executeForList(context))[0];
  if (!constantPlanTier1001) {
    constantPlanTier1001 = PlanTier.teaqlBootstrapNew(context, "1001");
    constantPlanTier1001.updateBillingPlatform(domainRoot);
    constantPlanTier1001.updateName("Free");
    constantPlanTier1001.updateCode("FREE");
    constantPlanTier1001.updateDisplayOrder(decimal("1"));
    constantPlanTier1001.updateColor("#2563EB");
    constantPlanTier1001.updateProgress(decimal("0"));
    await constantPlanTier1001.auditAs('create model constant PlanTier(1001)').save(context);
  } else {
    let changed = false;
    if (String((constantPlanTier1001.billingPlatform as any)?.id ?? constantPlanTier1001.billingPlatform) !== String(domainRoot.id)) { constantPlanTier1001.updateBillingPlatform(domainRoot); changed = true; }
    if (constantPlanTier1001.name !== "Free") { constantPlanTier1001.updateName("Free"); changed = true; }
    if (constantPlanTier1001.code !== "FREE") { constantPlanTier1001.updateCode("FREE"); changed = true; }
    if (constantPlanTier1001.displayOrder !== decimal("1")) { constantPlanTier1001.updateDisplayOrder(decimal("1")); changed = true; }
    if (constantPlanTier1001.color !== "#2563EB") { constantPlanTier1001.updateColor("#2563EB"); changed = true; }
    if (constantPlanTier1001.progress !== decimal("0")) { constantPlanTier1001.updateProgress(decimal("0")); changed = true; }
    if (changed) await constantPlanTier1001.auditAs('reconcile model constant PlanTier(1001)').save(context);
  }
  let constantPlanTier1002 = (await Q.planTiers().withIdIs("1002").comment('what: locate generated constant PlanTier(1002)').purpose('why: idempotent runtime bootstrap').executeForList(context))[0];
  if (!constantPlanTier1002) {
    constantPlanTier1002 = PlanTier.teaqlBootstrapNew(context, "1002");
    constantPlanTier1002.updateBillingPlatform(domainRoot);
    constantPlanTier1002.updateName("Plus");
    constantPlanTier1002.updateCode("PLUS");
    constantPlanTier1002.updateDisplayOrder(decimal("2"));
    constantPlanTier1002.updateColor("#2563EB");
    constantPlanTier1002.updateProgress(decimal("0"));
    await constantPlanTier1002.auditAs('create model constant PlanTier(1002)').save(context);
  } else {
    let changed = false;
    if (String((constantPlanTier1002.billingPlatform as any)?.id ?? constantPlanTier1002.billingPlatform) !== String(domainRoot.id)) { constantPlanTier1002.updateBillingPlatform(domainRoot); changed = true; }
    if (constantPlanTier1002.name !== "Plus") { constantPlanTier1002.updateName("Plus"); changed = true; }
    if (constantPlanTier1002.code !== "PLUS") { constantPlanTier1002.updateCode("PLUS"); changed = true; }
    if (constantPlanTier1002.displayOrder !== decimal("2")) { constantPlanTier1002.updateDisplayOrder(decimal("2")); changed = true; }
    if (constantPlanTier1002.color !== "#2563EB") { constantPlanTier1002.updateColor("#2563EB"); changed = true; }
    if (constantPlanTier1002.progress !== decimal("0")) { constantPlanTier1002.updateProgress(decimal("0")); changed = true; }
    if (changed) await constantPlanTier1002.auditAs('reconcile model constant PlanTier(1002)').save(context);
  }
  let constantPlanTier1003 = (await Q.planTiers().withIdIs("1003").comment('what: locate generated constant PlanTier(1003)').purpose('why: idempotent runtime bootstrap').executeForList(context))[0];
  if (!constantPlanTier1003) {
    constantPlanTier1003 = PlanTier.teaqlBootstrapNew(context, "1003");
    constantPlanTier1003.updateBillingPlatform(domainRoot);
    constantPlanTier1003.updateName("Pro");
    constantPlanTier1003.updateCode("PRO");
    constantPlanTier1003.updateDisplayOrder(decimal("3"));
    constantPlanTier1003.updateColor("#2563EB");
    constantPlanTier1003.updateProgress(decimal("0"));
    await constantPlanTier1003.auditAs('create model constant PlanTier(1003)').save(context);
  } else {
    let changed = false;
    if (String((constantPlanTier1003.billingPlatform as any)?.id ?? constantPlanTier1003.billingPlatform) !== String(domainRoot.id)) { constantPlanTier1003.updateBillingPlatform(domainRoot); changed = true; }
    if (constantPlanTier1003.name !== "Pro") { constantPlanTier1003.updateName("Pro"); changed = true; }
    if (constantPlanTier1003.code !== "PRO") { constantPlanTier1003.updateCode("PRO"); changed = true; }
    if (constantPlanTier1003.displayOrder !== decimal("3")) { constantPlanTier1003.updateDisplayOrder(decimal("3")); changed = true; }
    if (constantPlanTier1003.color !== "#2563EB") { constantPlanTier1003.updateColor("#2563EB"); changed = true; }
    if (constantPlanTier1003.progress !== decimal("0")) { constantPlanTier1003.updateProgress(decimal("0")); changed = true; }
    if (changed) await constantPlanTier1003.auditAs('reconcile model constant PlanTier(1003)').save(context);
  }
  let constantPlanTier1004 = (await Q.planTiers().withIdIs("1004").comment('what: locate generated constant PlanTier(1004)').purpose('why: idempotent runtime bootstrap').executeForList(context))[0];
  if (!constantPlanTier1004) {
    constantPlanTier1004 = PlanTier.teaqlBootstrapNew(context, "1004");
    constantPlanTier1004.updateBillingPlatform(domainRoot);
    constantPlanTier1004.updateName("Max");
    constantPlanTier1004.updateCode("MAX");
    constantPlanTier1004.updateDisplayOrder(decimal("4"));
    constantPlanTier1004.updateColor("#2563EB");
    constantPlanTier1004.updateProgress(decimal("0"));
    await constantPlanTier1004.auditAs('create model constant PlanTier(1004)').save(context);
  } else {
    let changed = false;
    if (String((constantPlanTier1004.billingPlatform as any)?.id ?? constantPlanTier1004.billingPlatform) !== String(domainRoot.id)) { constantPlanTier1004.updateBillingPlatform(domainRoot); changed = true; }
    if (constantPlanTier1004.name !== "Max") { constantPlanTier1004.updateName("Max"); changed = true; }
    if (constantPlanTier1004.code !== "MAX") { constantPlanTier1004.updateCode("MAX"); changed = true; }
    if (constantPlanTier1004.displayOrder !== decimal("4")) { constantPlanTier1004.updateDisplayOrder(decimal("4")); changed = true; }
    if (constantPlanTier1004.color !== "#2563EB") { constantPlanTier1004.updateColor("#2563EB"); changed = true; }
    if (constantPlanTier1004.progress !== decimal("0")) { constantPlanTier1004.updateProgress(decimal("0")); changed = true; }
    if (changed) await constantPlanTier1004.auditAs('reconcile model constant PlanTier(1004)').save(context);
  }
  let constantCheckoutState1001 = (await Q.checkoutStates().withIdIs("1001").comment('what: locate generated constant CheckoutState(1001)').purpose('why: idempotent runtime bootstrap').executeForList(context))[0];
  if (!constantCheckoutState1001) {
    constantCheckoutState1001 = CheckoutState.teaqlBootstrapNew(context, "1001");
    constantCheckoutState1001.updateBillingPlatform(domainRoot);
    constantCheckoutState1001.updateName("Pending");
    constantCheckoutState1001.updateCode("PENDING");
    constantCheckoutState1001.updateDisplayOrder(decimal("1"));
    constantCheckoutState1001.updateColor("#2563EB");
    constantCheckoutState1001.updateProgress(decimal("0"));
    await constantCheckoutState1001.auditAs('create model constant CheckoutState(1001)').save(context);
  } else {
    let changed = false;
    if (String((constantCheckoutState1001.billingPlatform as any)?.id ?? constantCheckoutState1001.billingPlatform) !== String(domainRoot.id)) { constantCheckoutState1001.updateBillingPlatform(domainRoot); changed = true; }
    if (constantCheckoutState1001.name !== "Pending") { constantCheckoutState1001.updateName("Pending"); changed = true; }
    if (constantCheckoutState1001.code !== "PENDING") { constantCheckoutState1001.updateCode("PENDING"); changed = true; }
    if (constantCheckoutState1001.displayOrder !== decimal("1")) { constantCheckoutState1001.updateDisplayOrder(decimal("1")); changed = true; }
    if (constantCheckoutState1001.color !== "#2563EB") { constantCheckoutState1001.updateColor("#2563EB"); changed = true; }
    if (constantCheckoutState1001.progress !== decimal("0")) { constantCheckoutState1001.updateProgress(decimal("0")); changed = true; }
    if (changed) await constantCheckoutState1001.auditAs('reconcile model constant CheckoutState(1001)').save(context);
  }
  let constantCheckoutState1002 = (await Q.checkoutStates().withIdIs("1002").comment('what: locate generated constant CheckoutState(1002)').purpose('why: idempotent runtime bootstrap').executeForList(context))[0];
  if (!constantCheckoutState1002) {
    constantCheckoutState1002 = CheckoutState.teaqlBootstrapNew(context, "1002");
    constantCheckoutState1002.updateBillingPlatform(domainRoot);
    constantCheckoutState1002.updateName("Ready");
    constantCheckoutState1002.updateCode("READY");
    constantCheckoutState1002.updateDisplayOrder(decimal("2"));
    constantCheckoutState1002.updateColor("#2563EB");
    constantCheckoutState1002.updateProgress(decimal("0"));
    await constantCheckoutState1002.auditAs('create model constant CheckoutState(1002)').save(context);
  } else {
    let changed = false;
    if (String((constantCheckoutState1002.billingPlatform as any)?.id ?? constantCheckoutState1002.billingPlatform) !== String(domainRoot.id)) { constantCheckoutState1002.updateBillingPlatform(domainRoot); changed = true; }
    if (constantCheckoutState1002.name !== "Ready") { constantCheckoutState1002.updateName("Ready"); changed = true; }
    if (constantCheckoutState1002.code !== "READY") { constantCheckoutState1002.updateCode("READY"); changed = true; }
    if (constantCheckoutState1002.displayOrder !== decimal("2")) { constantCheckoutState1002.updateDisplayOrder(decimal("2")); changed = true; }
    if (constantCheckoutState1002.color !== "#2563EB") { constantCheckoutState1002.updateColor("#2563EB"); changed = true; }
    if (constantCheckoutState1002.progress !== decimal("0")) { constantCheckoutState1002.updateProgress(decimal("0")); changed = true; }
    if (changed) await constantCheckoutState1002.auditAs('reconcile model constant CheckoutState(1002)').save(context);
  }
  let constantCheckoutState1003 = (await Q.checkoutStates().withIdIs("1003").comment('what: locate generated constant CheckoutState(1003)').purpose('why: idempotent runtime bootstrap').executeForList(context))[0];
  if (!constantCheckoutState1003) {
    constantCheckoutState1003 = CheckoutState.teaqlBootstrapNew(context, "1003");
    constantCheckoutState1003.updateBillingPlatform(domainRoot);
    constantCheckoutState1003.updateName("Completed");
    constantCheckoutState1003.updateCode("COMPLETED");
    constantCheckoutState1003.updateDisplayOrder(decimal("3"));
    constantCheckoutState1003.updateColor("#2563EB");
    constantCheckoutState1003.updateProgress(decimal("0"));
    await constantCheckoutState1003.auditAs('create model constant CheckoutState(1003)').save(context);
  } else {
    let changed = false;
    if (String((constantCheckoutState1003.billingPlatform as any)?.id ?? constantCheckoutState1003.billingPlatform) !== String(domainRoot.id)) { constantCheckoutState1003.updateBillingPlatform(domainRoot); changed = true; }
    if (constantCheckoutState1003.name !== "Completed") { constantCheckoutState1003.updateName("Completed"); changed = true; }
    if (constantCheckoutState1003.code !== "COMPLETED") { constantCheckoutState1003.updateCode("COMPLETED"); changed = true; }
    if (constantCheckoutState1003.displayOrder !== decimal("3")) { constantCheckoutState1003.updateDisplayOrder(decimal("3")); changed = true; }
    if (constantCheckoutState1003.color !== "#2563EB") { constantCheckoutState1003.updateColor("#2563EB"); changed = true; }
    if (constantCheckoutState1003.progress !== decimal("0")) { constantCheckoutState1003.updateProgress(decimal("0")); changed = true; }
    if (changed) await constantCheckoutState1003.auditAs('reconcile model constant CheckoutState(1003)').save(context);
  }
  let constantCheckoutState1004 = (await Q.checkoutStates().withIdIs("1004").comment('what: locate generated constant CheckoutState(1004)').purpose('why: idempotent runtime bootstrap').executeForList(context))[0];
  if (!constantCheckoutState1004) {
    constantCheckoutState1004 = CheckoutState.teaqlBootstrapNew(context, "1004");
    constantCheckoutState1004.updateBillingPlatform(domainRoot);
    constantCheckoutState1004.updateName("Closed");
    constantCheckoutState1004.updateCode("CLOSED");
    constantCheckoutState1004.updateDisplayOrder(decimal("4"));
    constantCheckoutState1004.updateColor("#6B7280");
    constantCheckoutState1004.updateProgress(decimal("0"));
    await constantCheckoutState1004.auditAs('create model constant CheckoutState(1004)').save(context);
  } else {
    let changed = false;
    if (String((constantCheckoutState1004.billingPlatform as any)?.id ?? constantCheckoutState1004.billingPlatform) !== String(domainRoot.id)) { constantCheckoutState1004.updateBillingPlatform(domainRoot); changed = true; }
    if (constantCheckoutState1004.name !== "Closed") { constantCheckoutState1004.updateName("Closed"); changed = true; }
    if (constantCheckoutState1004.code !== "CLOSED") { constantCheckoutState1004.updateCode("CLOSED"); changed = true; }
    if (constantCheckoutState1004.displayOrder !== decimal("4")) { constantCheckoutState1004.updateDisplayOrder(decimal("4")); changed = true; }
    if (constantCheckoutState1004.color !== "#6B7280") { constantCheckoutState1004.updateColor("#6B7280"); changed = true; }
    if (constantCheckoutState1004.progress !== decimal("0")) { constantCheckoutState1004.updateProgress(decimal("0")); changed = true; }
    if (changed) await constantCheckoutState1004.auditAs('reconcile model constant CheckoutState(1004)').save(context);
  }
  let constantCommandState1001 = (await Q.commandStates().withIdIs("1001").comment('what: locate generated constant CommandState(1001)').purpose('why: idempotent runtime bootstrap').executeForList(context))[0];
  if (!constantCommandState1001) {
    constantCommandState1001 = CommandState.teaqlBootstrapNew(context, "1001");
    constantCommandState1001.updateBillingPlatform(domainRoot);
    constantCommandState1001.updateName("Prepared");
    constantCommandState1001.updateCode("PREPARED");
    constantCommandState1001.updateDisplayOrder(decimal("1"));
    constantCommandState1001.updateColor("#2563EB");
    constantCommandState1001.updateProgress(decimal("0"));
    await constantCommandState1001.auditAs('create model constant CommandState(1001)').save(context);
  } else {
    let changed = false;
    if (String((constantCommandState1001.billingPlatform as any)?.id ?? constantCommandState1001.billingPlatform) !== String(domainRoot.id)) { constantCommandState1001.updateBillingPlatform(domainRoot); changed = true; }
    if (constantCommandState1001.name !== "Prepared") { constantCommandState1001.updateName("Prepared"); changed = true; }
    if (constantCommandState1001.code !== "PREPARED") { constantCommandState1001.updateCode("PREPARED"); changed = true; }
    if (constantCommandState1001.displayOrder !== decimal("1")) { constantCommandState1001.updateDisplayOrder(decimal("1")); changed = true; }
    if (constantCommandState1001.color !== "#2563EB") { constantCommandState1001.updateColor("#2563EB"); changed = true; }
    if (constantCommandState1001.progress !== decimal("0")) { constantCommandState1001.updateProgress(decimal("0")); changed = true; }
    if (changed) await constantCommandState1001.auditAs('reconcile model constant CommandState(1001)').save(context);
  }
  let constantCommandState1002 = (await Q.commandStates().withIdIs("1002").comment('what: locate generated constant CommandState(1002)').purpose('why: idempotent runtime bootstrap').executeForList(context))[0];
  if (!constantCommandState1002) {
    constantCommandState1002 = CommandState.teaqlBootstrapNew(context, "1002");
    constantCommandState1002.updateBillingPlatform(domainRoot);
    constantCommandState1002.updateName("Confirmed");
    constantCommandState1002.updateCode("CONFIRMED");
    constantCommandState1002.updateDisplayOrder(decimal("2"));
    constantCommandState1002.updateColor("#2563EB");
    constantCommandState1002.updateProgress(decimal("0"));
    await constantCommandState1002.auditAs('create model constant CommandState(1002)').save(context);
  } else {
    let changed = false;
    if (String((constantCommandState1002.billingPlatform as any)?.id ?? constantCommandState1002.billingPlatform) !== String(domainRoot.id)) { constantCommandState1002.updateBillingPlatform(domainRoot); changed = true; }
    if (constantCommandState1002.name !== "Confirmed") { constantCommandState1002.updateName("Confirmed"); changed = true; }
    if (constantCommandState1002.code !== "CONFIRMED") { constantCommandState1002.updateCode("CONFIRMED"); changed = true; }
    if (constantCommandState1002.displayOrder !== decimal("2")) { constantCommandState1002.updateDisplayOrder(decimal("2")); changed = true; }
    if (constantCommandState1002.color !== "#2563EB") { constantCommandState1002.updateColor("#2563EB"); changed = true; }
    if (constantCommandState1002.progress !== decimal("0")) { constantCommandState1002.updateProgress(decimal("0")); changed = true; }
    if (changed) await constantCommandState1002.auditAs('reconcile model constant CommandState(1002)').save(context);
  }
  let constantCommandState1003 = (await Q.commandStates().withIdIs("1003").comment('what: locate generated constant CommandState(1003)').purpose('why: idempotent runtime bootstrap').executeForList(context))[0];
  if (!constantCommandState1003) {
    constantCommandState1003 = CommandState.teaqlBootstrapNew(context, "1003");
    constantCommandState1003.updateBillingPlatform(domainRoot);
    constantCommandState1003.updateName("Uncertain");
    constantCommandState1003.updateCode("UNCERTAIN");
    constantCommandState1003.updateDisplayOrder(decimal("3"));
    constantCommandState1003.updateColor("#2563EB");
    constantCommandState1003.updateProgress(decimal("0"));
    await constantCommandState1003.auditAs('create model constant CommandState(1003)').save(context);
  } else {
    let changed = false;
    if (String((constantCommandState1003.billingPlatform as any)?.id ?? constantCommandState1003.billingPlatform) !== String(domainRoot.id)) { constantCommandState1003.updateBillingPlatform(domainRoot); changed = true; }
    if (constantCommandState1003.name !== "Uncertain") { constantCommandState1003.updateName("Uncertain"); changed = true; }
    if (constantCommandState1003.code !== "UNCERTAIN") { constantCommandState1003.updateCode("UNCERTAIN"); changed = true; }
    if (constantCommandState1003.displayOrder !== decimal("3")) { constantCommandState1003.updateDisplayOrder(decimal("3")); changed = true; }
    if (constantCommandState1003.color !== "#2563EB") { constantCommandState1003.updateColor("#2563EB"); changed = true; }
    if (constantCommandState1003.progress !== decimal("0")) { constantCommandState1003.updateProgress(decimal("0")); changed = true; }
    if (changed) await constantCommandState1003.auditAs('reconcile model constant CommandState(1003)').save(context);
  }
  let constantCommandState1004 = (await Q.commandStates().withIdIs("1004").comment('what: locate generated constant CommandState(1004)').purpose('why: idempotent runtime bootstrap').executeForList(context))[0];
  if (!constantCommandState1004) {
    constantCommandState1004 = CommandState.teaqlBootstrapNew(context, "1004");
    constantCommandState1004.updateBillingPlatform(domainRoot);
    constantCommandState1004.updateName("Rejected");
    constantCommandState1004.updateCode("REJECTED");
    constantCommandState1004.updateDisplayOrder(decimal("4"));
    constantCommandState1004.updateColor("#2563EB");
    constantCommandState1004.updateProgress(decimal("0"));
    await constantCommandState1004.auditAs('create model constant CommandState(1004)').save(context);
  } else {
    let changed = false;
    if (String((constantCommandState1004.billingPlatform as any)?.id ?? constantCommandState1004.billingPlatform) !== String(domainRoot.id)) { constantCommandState1004.updateBillingPlatform(domainRoot); changed = true; }
    if (constantCommandState1004.name !== "Rejected") { constantCommandState1004.updateName("Rejected"); changed = true; }
    if (constantCommandState1004.code !== "REJECTED") { constantCommandState1004.updateCode("REJECTED"); changed = true; }
    if (constantCommandState1004.displayOrder !== decimal("4")) { constantCommandState1004.updateDisplayOrder(decimal("4")); changed = true; }
    if (constantCommandState1004.color !== "#2563EB") { constantCommandState1004.updateColor("#2563EB"); changed = true; }
    if (constantCommandState1004.progress !== decimal("0")) { constantCommandState1004.updateProgress(decimal("0")); changed = true; }
    if (changed) await constantCommandState1004.auditAs('reconcile model constant CommandState(1004)').save(context);
  }
  let constantCommandState1005 = (await Q.commandStates().withIdIs("1005").comment('what: locate generated constant CommandState(1005)').purpose('why: idempotent runtime bootstrap').executeForList(context))[0];
  if (!constantCommandState1005) {
    constantCommandState1005 = CommandState.teaqlBootstrapNew(context, "1005");
    constantCommandState1005.updateBillingPlatform(domainRoot);
    constantCommandState1005.updateName("Observed");
    constantCommandState1005.updateCode("OBSERVED");
    constantCommandState1005.updateDisplayOrder(decimal("5"));
    constantCommandState1005.updateColor("#2563EB");
    constantCommandState1005.updateProgress(decimal("0"));
    await constantCommandState1005.auditAs('create model constant CommandState(1005)').save(context);
  } else {
    let changed = false;
    if (String((constantCommandState1005.billingPlatform as any)?.id ?? constantCommandState1005.billingPlatform) !== String(domainRoot.id)) { constantCommandState1005.updateBillingPlatform(domainRoot); changed = true; }
    if (constantCommandState1005.name !== "Observed") { constantCommandState1005.updateName("Observed"); changed = true; }
    if (constantCommandState1005.code !== "OBSERVED") { constantCommandState1005.updateCode("OBSERVED"); changed = true; }
    if (constantCommandState1005.displayOrder !== decimal("5")) { constantCommandState1005.updateDisplayOrder(decimal("5")); changed = true; }
    if (constantCommandState1005.color !== "#2563EB") { constantCommandState1005.updateColor("#2563EB"); changed = true; }
    if (constantCommandState1005.progress !== decimal("0")) { constantCommandState1005.updateProgress(decimal("0")); changed = true; }
    if (changed) await constantCommandState1005.auditAs('reconcile model constant CommandState(1005)').save(context);
  }
}
