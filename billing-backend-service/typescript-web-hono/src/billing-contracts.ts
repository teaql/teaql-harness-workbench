export type PaidPlan = 'PLUS' | 'PRO' | 'MAX';
export type Plan = 'FREE' | PaidPlan;
export interface PriceSpec { priceId: string; plan: PaidPlan; interval: 'month' | 'year' }
export const PLAN_IDS: Record<Plan, string> = { FREE: '1001', PLUS: '1002', PRO: '1003', MAX: '1004' };
export interface Actor { userId: string }
export type Permission = 'billing.subscription.manage' | 'billing.transactions.read' | 'developer.requests.execute';
export interface IamGateway {
  authenticate(request: Request): Promise<Actor | undefined>;
  allowed(request: Request, actor: Actor, organization: string, permission: Permission): Promise<boolean>;
}
export interface PaddleCheckout { transactionId: string; checkoutUrl: string }
export type CheckoutLookup = {
  transactionId: string;
  status: 'open' | 'canceled' | 'payment_pending' | 'completed' | 'other';
};
export interface SubscriptionLifecycle {
  subscriptionId: string;
  customerId: string;
  priceId: string;
  status: 'active' | 'past_due' | 'paused' | 'trialing' | 'canceled';
  periodEndsAt: string | null;
}
export interface PaddleGateway {
  create(price: PriceSpec, correlationKey: string): Promise<PaddleCheckout>;
  resume?(transactionId: string, priceId: string, correlationKey: string): Promise<PaddleCheckout>;
  inspectCheckout?(transactionId: string, priceId: string, correlationKey: string): Promise<CheckoutLookup>;
  subscriptionLifecycle?(subscriptionId: string): Promise<SubscriptionLifecycle>;
}
export class BillingError extends Error {
  constructor(readonly status: 400 | 401 | 403 | 404 | 409 | 413 | 502 | 503, readonly code: string) { super(code); }
}
/** The provider explicitly rejected validation before creating a transaction. */
export class CheckoutCreateRejected extends BillingError {
  constructor() { super(502, 'PADDLE_CREATE_REJECTED'); }
}
export function object(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new BillingError(400, 'INVALID_OBJECT');
  return value as Record<string, unknown>;
}
export function providerId(value: unknown, prefix: string): string {
  if (typeof value !== 'string' || !new RegExp('^' + prefix + '_[a-z0-9]{26}$').test(value)) {
    throw new BillingError(400, 'INVALID_PROVIDER_ID');
  }
  return value;
}
export function planFromId(value: string | number | null | undefined): Plan {
  const entry = Object.entries(PLAN_IDS).find(([, id]) => id === String(value));
  if (!entry) throw new BillingError(503, 'UNKNOWN_PLAN');
  return entry[0] as Plan;
}
export interface SubscriptionSnapshot {
  subscriptionId: string; customerId: string; priceId: string;
  startsAt: string; endsAt: string;
}
export interface SubscriptionSource { subscription(subscriptionId: string): Promise<SubscriptionSnapshot> }
