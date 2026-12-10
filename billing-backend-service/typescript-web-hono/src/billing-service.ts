import { randomUUID } from 'node:crypto';
import { Q } from './generated/Q';
import { E } from './generated/E';
import { UserContext } from './teaql-ts';
import { BillingRuntime } from './billing-runtime';
import { billingOverview } from './billing-overview';
import { Actor, BillingError, IamGateway, PaddleGateway, Permission, PriceSpec, PLAN_IDS, planFromId, providerId } from './billing-contracts';
export class BillingService {
  constructor(readonly runtime: BillingRuntime, readonly iam: IamGateway,
    readonly paddle: PaddleGateway, readonly prices: readonly PriceSpec[], readonly now: () => number = Date.now) {
    const seen = new Set<string>();
    for (const p of prices) {
      providerId(p.priceId, 'pri');
      if (!PLAN_IDS[p.plan] || !['month','year'].includes(p.interval) || seen.has(p.priceId)) throw new Error('Invalid price configuration');
      seen.add(p.priceId);
    }
  }
  async authorize(request: Request, organization: string, permission: Permission): Promise<Actor> {
    if (!/^[A-Za-z0-9_-]{1,80}$/.test(organization)) throw new BillingError(400, 'INVALID_ORGANIZATION');
    const actor = await this.iam.authenticate(request);
    if (!actor) throw new BillingError(401, 'UNAUTHENTICATED');
    if (!await this.iam.allowed(request, actor, organization, permission)) throw new BillingError(403, 'FORBIDDEN');
    return actor;
  }
  async account(context: UserContext, organization: string) {
    return Q.organizationAccounts().withIamTeamKeyIs(organization).limit(2)
      .comment('Resolve IAM Organization billing mirror').purpose('Scope billing data to the authorized Organization').executeForOne(context);
  }
  async entitlement(context: UserContext, accountId: string) {
    return Q.organizationEntitlements().filterByOrganizationAccount(accountId).limit(2)
      .comment('Read Organization entitlement').purpose('Resolve paid access without changing membership permissions').executeForOne(context);
  }
  async view(request: Request, organization: string, permission: Permission) {
    const actor = await this.authorize(request, organization, permission);
    return this.runtime.context(actor.userId).transaction(async context => {
      const account = await this.account(context, organization);
      const row = account ? await this.entitlement(context, String(account.id)) : undefined;
      const validUntil = row ? E.organizationEntitlement(row).validUntil().eval() : null;
      if (row && (typeof validUntil !== 'string' || !Number.isFinite(Date.parse(validUntil)))) throw new BillingError(503, 'INVALID_ENTITLEMENT_EXPIRY');
      const active = validUntil !== null && validUntil !== undefined && Date.parse(validUntil) > this.now();
      return { organizationId: organization, plan: row && active ? planFromId(E.organizationEntitlement(row).planTierId().eval()) : 'FREE' as const,
        validUntil, environment: 'sandbox' as const, allowance: 'not-configured' as const };
    });
  }
  async subscription(request: Request, organization: string) {
    const actor = await this.authorize(request, organization, 'billing.transactions.read');
    return this.runtime.context(actor.userId).transaction(async context => {
      const account = await this.account(context, organization);
      return { organizationId: organization, ...await billingOverview(context, account ? String(account.id) : undefined, this.now()) };
    });
  }
  async checkout(request: Request, organization: string, plan: unknown, interval: unknown) {
    const actor = await this.authorize(request, organization, 'billing.subscription.manage');
    const price = this.prices.find(p => p.plan === plan && p.interval === interval);
    if (!price) throw new BillingError(400, 'PRICE_NOT_CONFIGURED');
    const key = randomUUID();
    await this.runtime.context(actor.userId).transaction(async context => {
      let account = await this.account(context, organization);
      if (!account) {
        account = await Q.organizationAccounts().comment('Create billing mirror').purpose('Bind a checkout to its IAM Organization').newEntity(context);
        account.updateBillingPlatform('1'); account.updateIamTeamKey(organization);
        await account.auditAs('Initialize authorized Organization billing account').save(context);
      }
      if (await this.entitlement(context, String(account.id))) throw new BillingError(409, 'SUBSCRIPTION_ALREADY_ACTIVE');
      const old = await Q.checkoutIntents().filterByOrganizationAccount(String(account.id)).limit(2)
        .comment('Check outstanding checkout').purpose('Avoid parallel initial subscriptions for one Organization').executeForList(context);
      if (old.some(row => String(E.checkoutIntent(row).checkoutStateId().eval()) !== '1003')) throw new BillingError(409, 'CHECKOUT_PENDING_RECONCILIATION');
      const intent = await Q.checkoutIntents().comment('Reserve checkout correlation').purpose('Record server-authorized plan before contacting Paddle').newEntity(context);
      intent.updateOrganizationAccount(account.id!); intent.updateRequesterSubject(actor.userId);
      intent.updateCorrelationKey(key); intent.updatePlanTier(PLAN_IDS[price.plan]); intent.updateCheckoutStateToPending();
      intent.updatePriceKey(price.priceId); intent.updateProviderTransactionKey('pending-' + key);
      await intent.auditAs('Reserve initial Sandbox checkout').save(context);
    });
    // No automatic retry after an uncertain create: reconcile the pending intent first.
    const result = await this.paddle.create(price, key);
    await this.runtime.context(actor.userId).transaction(async context => {
      const intent = await Q.checkoutIntents().withCorrelationKeyIs(key).limit(1)
        .comment('Bind provider checkout result').purpose('Prevent custom_data alone from authorizing a payment').executeForOne(context);
      if (!intent || String(E.checkoutIntent(intent).checkoutStateId().eval()) !== '1001') throw new BillingError(409, 'CHECKOUT_STATE_CONFLICT');
      intent.updateProviderTransactionKey(result.transactionId); intent.updateCheckoutStateToReady();
      await intent.auditAs('Bind server-created Paddle Sandbox transaction').save(context);
    });
    return { organizationId: organization, transactionId: result.transactionId, checkoutUrl: result.checkoutUrl, environment: 'sandbox' };
  }
}
