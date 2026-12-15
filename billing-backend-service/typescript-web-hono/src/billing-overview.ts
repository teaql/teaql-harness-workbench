import { Q } from './generated/Q';
import { E } from './generated/E';
import { UserContext } from './teaql-ts';
import { BillingError, planFromId } from './billing-contracts';
import { OrganizationEntitlement } from './generated/models/OrganizationEntitlement';

/** The entitlement points to the current subscription. Older bindings remain available for receipts. */
export async function subscriptionForEntitlement(context: UserContext, accountId: string, entitlement?: OrganizationEntitlement) {
  if (!entitlement) return undefined;
  const subscription = await Q.subscriptionRecords()
    .withIdIs(String(E.organizationEntitlement(entitlement).subscriptionRecordId().eval()))
    .filterByOrganizationAccount(accountId).limit(1)
    .comment('Read current subscription binding').purpose('Select the authorized entitlement subscription rather than a historical row')
    .executeForOne(context);
  if (!subscription) throw new BillingError(503, 'ENTITLEMENT_BINDING_CONFLICT');
  return subscription;
}
/** Caller has already authorized billing.transactions.read for this Organization. */
export async function billingOverview(context: UserContext, accountId: string | undefined, now: number) {
  if (!accountId) return { subscriptionId: null, plan: 'FREE', currentPlan: 'FREE', validUntil: null, checkout: null };
  const [entitlement, checkout] = await Promise.all([
    Q.organizationEntitlements().filterByOrganizationAccount(accountId).limit(1)
      .comment('Read billing validity period').purpose('Explain purchased plan and current access separately').executeForOne(context),
    Q.checkoutIntents().filterByOrganizationAccount(accountId).orderByIdDescending().limit(1)
      .comment('Read latest scoped checkout').purpose('Show server-confirmed checkout state after browser return').executeForOne(context),
  ]);
  const subscription = await subscriptionForEntitlement(context, accountId, entitlement);
  const validUntil = entitlement ? E.organizationEntitlement(entitlement).validUntil().eval() : null;
  if (entitlement && (typeof validUntil !== 'string' || !Number.isFinite(Date.parse(validUntil)))) throw new BillingError(503,'INVALID_ENTITLEMENT_EXPIRY');
  const active = typeof validUntil === 'string' && Date.parse(validUntil) > now;
  const state = checkout ? ({'1001':'PENDING','1002':'READY','1003':'COMPLETED','1004':'CLOSED'} as Record<string,string>)[String(E.checkoutIntent(checkout).checkoutStateId().eval())] : undefined;
  if (checkout && !state) throw new BillingError(503,'UNKNOWN_CHECKOUT_STATE');
  return {
    subscriptionId: subscription ? E.subscriptionRecord(subscription).providerSubscriptionKey().eval() : null,
    plan: subscription ? planFromId(E.subscriptionRecord(subscription).planTierId().eval()) : 'FREE',
    currentPlan: entitlement && active ? planFromId(E.organizationEntitlement(entitlement).planTierId().eval()) : 'FREE',
    validUntil,
    checkout: checkout ? { state, transactionId: state === 'PENDING' ? null : E.checkoutIntent(checkout).providerTransactionKey().eval() } : null,
  };
}
