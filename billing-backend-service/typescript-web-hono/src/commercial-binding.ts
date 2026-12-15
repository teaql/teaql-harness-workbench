import { E } from './generated/E';
import { BillingError, providerId } from './billing-contracts';
import { subscriptionForEntitlement } from './billing-overview';
import { BillingService } from './billing-service';
import { UserContext } from './teaql-ts';

/** Call only inside a transaction after checking the caller's billing permission. */
export async function commercialBinding(billing: BillingService, context: UserContext, organization: string) {
  const account = await billing.account(context, organization);
  if (!account) throw new BillingError(409, 'NO_CURRENT_SUBSCRIPTION');
  const accountId = String(account.id);
  const entitlement = await billing.entitlement(context, accountId);
  const subscription = await subscriptionForEntitlement(context, accountId, entitlement);
  if (!entitlement || !subscription) throw new BillingError(409, 'NO_CURRENT_SUBSCRIPTION');
  const row = E.subscriptionRecord(subscription);
  const access = E.organizationEntitlement(entitlement);
  const price = billing.prices.find(p => p.priceId === row.priceKey().eval());
  const paidUntil = access.validUntil().eval();
  if (!price || !paidUntil || !Number.isFinite(Date.parse(paidUntil))) {
    throw new BillingError(503, 'INVALID_SUBSCRIPTION_BINDING');
  }
  return {
    accountId, entitlement, subscription, price, paidUntil,
    subscriptionId: providerId(row.providerSubscriptionKey().eval(), 'sub'),
    customerId: providerId(row.providerCustomerKey().eval(), 'ctm'),
    transactionId: providerId(access.lastTransactionKey().eval(), 'txn'),
  };
}

export type CommercialBinding = Awaited<ReturnType<typeof commercialBinding>>;

export function sameCommercialBinding(a: CommercialBinding, b: CommercialBinding) {
  return a.accountId === b.accountId && a.subscriptionId === b.subscriptionId &&
    a.customerId === b.customerId && a.price.priceId === b.price.priceId &&
    a.transactionId === b.transactionId && Date.parse(a.paidUntil) === Date.parse(b.paidUntil);
}
