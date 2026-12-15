import { BillingError, planFromId } from './billing-contracts';
import { BillingService } from './billing-service';
import { E } from './generated/E';
import { Q } from './generated/Q';
import { UserContext } from './teaql-ts';
import { serviceMonth, units, UsagePolicy } from './usage-policy';

export function persistedUnits(value: unknown): number {
  if (!units(value)) throw new BillingError(503, 'INVALID_USAGE_LEDGER');
  return value;
}

export function stableUsageKey(value: string): boolean {
  return typeof value === 'string' && /^[A-Za-z0-9][A-Za-z0-9._:-]{0,127}$/.test(value);
}

/** Resolve the effective billing entitlement inside the usage transaction. */
export async function planAllowance(
  context: UserContext, billing: BillingService, policy: UsagePolicy, organization: string,
) {
  const account = await billing.account(context, organization);
  const entitlement = account ? await billing.entitlement(context, String(account.id)) : undefined;
  const validUntil = entitlement ? E.organizationEntitlement(entitlement).validUntil().eval() : null;
  if (entitlement && (typeof validUntil !== 'string' || !Number.isFinite(Date.parse(validUntil)))) {
    throw new BillingError(503, 'INVALID_ENTITLEMENT_EXPIRY');
  }
  const now = billing.now();
  const current = entitlement && typeof validUntil === 'string' && now < Date.parse(validUntil) ? entitlement : undefined;
  const plan = current ? planFromId(E.organizationEntitlement(current).planTierId().eval()) : 'FREE';
  const limit = policy.plans[plan];
  if (!limit) throw new BillingError(503, 'PLAN_ALLOWANCE_NOT_CONFIGURED');
  const anchor = current ? E.organizationEntitlement(current).allowanceAnchor().eval() : null;
  return {
    plan, validUntil: validUntil ?? null, limit, anchor, now,
    accountId: account ? String(account.id) : null,
    subscriptionRecordId: current ? E.organizationEntitlement(current).subscriptionRecordId().eval() : null,
  };
}

export async function allowanceFor(
  context: UserContext, billing: BillingService, policy: UsagePolicy, organization: string,
) {
  const allowance = await planAllowance(context, billing, policy, organization);
  return { ...allowance, window: serviceMonth(allowance.plan, allowance.now, allowance.anchor) };
}

export async function confirmPaidUsageOpen(context: UserContext,
  allowance: Awaited<ReturnType<typeof planAllowance>>) {
  if (allowance.plan === 'FREE') return;
  const { accountId, subscriptionRecordId } = allowance;
  if (accountId == null || subscriptionRecordId == null) throw new BillingError(503, 'INVALID_ENTITLEMENT_BINDING');
  const pending = await Q.refundRequests().filterByOrganizationAccount(accountId)
    .filterBySubscriptionRecord(String(subscriptionRecordId)).withRefundStatusIs('REQUESTED').limit(1)
    .comment('Check for a verified refund request on the current subscription')
    .purpose('Pause new paid usage while support processes early termination').executeForOne(context);
  if (pending) throw new BillingError(409, 'REFUND_USAGE_ON_HOLD');
}

export function readUsageWindow(context: UserContext, organization: string, windowKey: string) {
  return Q.usageWindows().withIamTeamKeyIs(organization).withWindowKeyIs(windowKey).limit(1)
    .comment('Load the Organization service month').purpose('Count exclusively within its active allowance window')
    .executeForOne(context);
}

export function readStorageAccount(context: UserContext, organization: string) {
  return Q.storageAccounts().withIamTeamKeyIs(organization).limit(1)
    .comment('Load Organization storage balance').purpose('Account for retained customer content independently of the service month')
    .executeForOne(context);
}
