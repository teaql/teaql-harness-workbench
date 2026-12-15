import { PLAN_IDS, PriceSpec } from './billing-contracts';
import { E } from './generated/E';
import { Q } from './generated/Q';
import { PlanChangeCommand } from './generated/models/PlanChangeCommand';
import { UserContext } from './teaql-ts';

export interface DeferredSubscriptionPrice {
  priceId: string;
  periodEndsAt: string;
}

function sameDate(left?: string | null, right?: string | null): boolean {
  return typeof left === 'string' && typeof right === 'string' && Date.parse(left) === Date.parse(right);
}

export function readActivePlanChange(context: UserContext, accountId: string, subscriptionRecordId: string) {
  return Q.planChangeCommands().filterByOrganizationAccount(accountId).filterBySubscriptionRecord(subscriptionRecordId)
    .withChangeStatusIn('PREPARED', 'SCHEDULED').limit(1)
    .comment('Check the plan change scoped to the current subscription')
    .purpose('Keep overlapping provider writes separate and identify an authorized deferred price')
    .executeForOne(context);
}

export function deferredSubscriptionPrice(
  command: PlanChangeCommand | undefined | null,
  prices: readonly PriceSpec[],
  originalPrice: string,
  paidUntil: string | null | undefined,
): DeferredSubscriptionPrice | undefined {
  if (!command || typeof paidUntil !== 'string') return undefined;
  const change = E.planChangeCommand(command);
  if (change.changeStatus().eval() !== 'SCHEDULED' || change.fromPriceKey().eval() !== originalPrice ||
      !sameDate(change.effectiveAt().eval(), paidUntil) || !sameDate(change.paidUntil().eval(), paidUntil) ||
      !sameDate(change.expectedUntil().eval(), paidUntil)) return undefined;

  const targetKey = change.targetPriceKey().eval();
  const from = prices.find(price => price.priceId === originalPrice);
  const target = prices.find(price => price.priceId === targetKey);
  if (!from || !target || target.interval !== from.interval || Number(PLAN_IDS[target.plan]) >= Number(PLAN_IDS[from.plan])) return undefined;
  return { priceId: target.priceId, periodEndsAt: paidUntil };
}

export function compatibleSubscriptionPrice(
  provider: { priceId: string; periodEndsAt: string | null; status: string },
  binding: { priceId: string; deferredPrice?: DeferredSubscriptionPrice },
): boolean {
  if (provider.priceId === binding.priceId) return true;
  const deferred = binding.deferredPrice;
  return !!deferred && provider.priceId === deferred.priceId &&
    (sameDate(provider.periodEndsAt, deferred.periodEndsAt) || (provider.status === 'canceled' && provider.periodEndsAt === null));
}
