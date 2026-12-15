import { compatibleSubscriptionPrice, deferredSubscriptionPrice, readActivePlanChange } from './deferred-subscription-price';
import { randomUUID } from 'node:crypto';
import { Q } from './generated/Q';
import { E } from './generated/E';
import { UserContext } from './teaql-ts';
import { BillingRuntime } from './billing-runtime';
import { billingOverview, subscriptionForEntitlement } from './billing-overview';
import { Actor, BillingError, CheckoutCreateRejected, IamGateway, PaddleGateway, Permission, PriceSpec, PLAN_IDS, planFromId, providerId } from './billing-contracts';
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
    if (!/^[1-9][0-9]{0,29}$/.test(organization)) throw new BillingError(400, 'INVALID_ORGANIZATION');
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
  private async paymentBinding(actor: Actor, organization: string) {
    return this.runtime.context(actor.userId).transaction(async context => {
      const account = await this.account(context, organization);
      if (!account) return { checkoutState: null, paidAccessUntil: null, subscription: null };
      const accountId = String(account.id);
      const entitlement = await this.entitlement(context, accountId);
      const reference = await subscriptionForEntitlement(context, accountId, entitlement);
      const checkout = await this.latestCheckout(context, accountId);
      const checkoutStates: Record<string, string> = {
        '1001': 'PENDING', '1002': 'READY', '1003': 'COMPLETED', '1004': 'CLOSED',
      };
      const checkoutState = checkout
        ? checkoutStates[String(E.checkoutIntent(checkout).checkoutStateId().eval())]
        : null;
      if (checkout && !checkoutState) throw new BillingError(503, 'UNKNOWN_CHECKOUT_STATE');
      const paidAccessUntil = entitlement ? E.organizationEntitlement(entitlement).validUntil().eval() : null;
      if (entitlement && (typeof paidAccessUntil !== 'string' || !Number.isFinite(Date.parse(paidAccessUntil)))) {
        throw new BillingError(503, 'INVALID_ENTITLEMENT_EXPIRY');
      }
      let subscription = null;
      if (reference) {
        const binding = E.subscriptionRecord(reference);
        const priceId = providerId(binding.priceKey().eval(), 'pri');
        const pending = await readActivePlanChange(context, accountId, String(reference.id));
        subscription = {
          subscriptionId: providerId(binding.providerSubscriptionKey().eval(), 'sub'),
          customerId: providerId(binding.providerCustomerKey().eval(), 'ctm'),
          priceId,
          deferredPrice: deferredSubscriptionPrice(pending, this.prices, priceId, paidAccessUntil),
        };
      }
      return { checkoutState, paidAccessUntil, subscription };
    });
  }

  async paymentStatus(request: Request, organization: string) {
    const actor = await this.authorize(request, organization, 'billing.transactions.read');
    const saved = await this.paymentBinding(actor, organization);
    if (!saved.subscription) return { organizationId: organization, providerStatus: null,
      checkoutState: saved.checkoutState, paidAccessUntil: saved.paidAccessUntil };
    if (!this.paddle.subscriptionLifecycle) throw new BillingError(503, 'SUBSCRIPTION_LIFECYCLE_UNAVAILABLE');
    const provider = await this.paddle.subscriptionLifecycle(saved.subscription.subscriptionId);
    const currentActor = await this.authorize(request, organization, 'billing.transactions.read');
    if (currentActor.userId !== actor.userId) throw new BillingError(403, 'FORBIDDEN');
    const current = await this.paymentBinding(currentActor, organization);
    if (provider.subscriptionId !== saved.subscription.subscriptionId || provider.customerId !== saved.subscription.customerId ||
        !compatibleSubscriptionPrice(provider, saved.subscription) ||
        current.subscription?.subscriptionId !== saved.subscription.subscriptionId ||
        current.subscription?.customerId !== saved.subscription.customerId || current.subscription?.priceId !== saved.subscription.priceId ||
        !compatibleSubscriptionPrice(provider, current.subscription)) {
      throw new BillingError(409, 'SUBSCRIPTION_BINDING_CONFLICT');
    }
    return { organizationId: organization, providerStatus: provider.status,
      checkoutState: current.checkoutState, paidAccessUntil: current.paidAccessUntil };
  }

  private async expiredBinding(context: UserContext, accountId: string) {
    const entitlement = await this.entitlement(context, accountId);
    if (!entitlement) {
      const orphan = await Q.subscriptionRecords().filterByOrganizationAccount(accountId).limit(1)
        .comment('Check the billing binding before checkout').purpose('Do not open checkout when a local subscription is missing its entitlement')
        .executeForOne(context);
      if (orphan) throw new BillingError(503, 'ENTITLEMENT_BINDING_CONFLICT');
      return undefined;
    }
    const access = E.organizationEntitlement(entitlement);
    const until = access.validUntil().eval();
    if (typeof until !== 'string' || !Number.isFinite(Date.parse(until))) {
      throw new BillingError(503, 'INVALID_ENTITLEMENT_EXPIRY');
    }
    if (Date.parse(until) > this.now()) throw new BillingError(409, 'SUBSCRIPTION_ALREADY_ACTIVE');
    const subscription = await subscriptionForEntitlement(context, accountId, entitlement);
    if (!subscription) throw new BillingError(503, 'ENTITLEMENT_BINDING_CONFLICT');
    const binding = E.subscriptionRecord(subscription);
    const priceId = providerId(binding.priceKey().eval(), 'pri');
    const pending = await readActivePlanChange(context, accountId, String(subscription.id));
    return {
      subscription, until, id: String(subscription.id), lastTransactionKey: access.lastTransactionKey().eval(),
      subscriptionId: providerId(binding.providerSubscriptionKey().eval(), 'sub'),
      customerId: providerId(binding.providerCustomerKey().eval(), 'ctm'),
      priceId,
      deferredPrice: deferredSubscriptionPrice(pending, this.prices, priceId, until),
    };
  }

  private async rejectOpenCheckout(context: UserContext, accountId: string) {
    const existing = await this.latestCheckout(context, accountId);
    if (existing && ['1001', '1002'].includes(String(E.checkoutIntent(existing).checkoutStateId().eval()))) {
      throw new BillingError(409, 'CHECKOUT_PENDING_RECONCILIATION');
    }
  }

  async checkout(request: Request, organization: string, plan: unknown, interval: unknown) {
    const actor = await this.authorize(request, organization, 'billing.subscription.manage');
    const price = this.prices.find(p => p.plan === plan && p.interval === interval);
    if (!price) throw new BillingError(400, 'PRICE_NOT_CONFIGURED');
    const previous = await this.runtime.context(actor.userId).transaction(async context => {
      const account = await this.account(context, organization);
      if (!account) return undefined;
      await this.rejectOpenCheckout(context, String(account.id));
      return this.expiredBinding(context, String(account.id));
    });
    let canceledSubscription: Awaited<ReturnType<NonNullable<PaddleGateway['subscriptionLifecycle']>>> | undefined;
    if (previous) {
      if (!this.paddle.subscriptionLifecycle) throw new BillingError(503, 'SUBSCRIPTION_LIFECYCLE_UNAVAILABLE');
      const provider = await this.paddle.subscriptionLifecycle(previous.subscriptionId);
      if (provider.subscriptionId !== previous.subscriptionId || provider.customerId !== previous.customerId ||
          !compatibleSubscriptionPrice(provider, previous)) throw new BillingError(409, 'SUBSCRIPTION_BINDING_CONFLICT');
      if (provider.status !== 'canceled') throw new BillingError(409, 'PREVIOUS_SUBSCRIPTION_NOT_CANCELED');
      canceledSubscription = provider;
      const currentActor = await this.authorize(request, organization, 'billing.subscription.manage');
      if (currentActor.userId !== actor.userId) throw new BillingError(403, 'FORBIDDEN');
    }
    const key = randomUUID();
    await this.runtime.context(actor.userId).transaction(async context => {
      let account = await this.account(context, organization);
      if (!account) {
        account = await Q.organizationAccounts().comment('Create billing mirror').purpose('Bind a checkout to its IAM Organization').newEntity(context);
        account.updateBillingPlatform('1'); account.updateIamTeamKey(organization);
        await account.auditAs('Initialize authorized Organization billing account').save(context);
      }
      const accountId = String(account.id);
      await this.rejectOpenCheckout(context, accountId);
      const current = await this.expiredBinding(context, accountId);
      if (current?.id !== previous?.id || current?.until !== previous?.until ||
          current?.lastTransactionKey !== previous?.lastTransactionKey ||
          current?.subscriptionId !== previous?.subscriptionId || current?.customerId !== previous?.customerId ||
          current?.priceId !== previous?.priceId ||
          (canceledSubscription && (!current || !compatibleSubscriptionPrice(canceledSubscription, current)))) {
        throw new BillingError(409, 'SUBSCRIPTION_BINDING_CONFLICT');
      }
      if (current && E.subscriptionRecord(current.subscription).providerClosedFlag().eval() !== true) {
        current.subscription.updateProviderClosedFlag(true);
        await current.subscription.auditAs('Retain the expired subscription after verifying terminal Paddle cancellation').save(context);
      }
      const intent = await Q.checkoutIntents().comment('Reserve checkout correlation').purpose('Record server-authorized plan before contacting Paddle').newEntity(context);
      intent.updateOrganizationAccount(account.id!); intent.updateRequesterSubject(actor.userId);
      intent.updateCorrelationKey(key); intent.updatePlanTier(PLAN_IDS[price.plan]); intent.updateCheckoutStateToPending();
      intent.updatePriceKey(price.priceId); intent.updateProviderTransactionKey('pending-' + key);
      await intent.auditAs('Reserve initial Sandbox checkout').save(context);
    });
    try {
      const dispatchActor = await this.authorize(request, organization, 'billing.subscription.manage');
      if (dispatchActor.userId !== actor.userId) throw new BillingError(403, 'FORBIDDEN');
    } catch (error) {
      await this.releaseUnboundCheckout(actor, key, 'Release checkout before provider dispatch because authorization could not be confirmed');
      throw error;
    }
    // The durable intent remains pending after an uncertain create for reconciliation.
    let result;
    try {
      result = await this.paddle.create(price, key);
    } catch (error) {
      if (error instanceof CheckoutCreateRejected) {
        await this.releaseUnboundCheckout(actor, key, 'Release checkout after confirmed Paddle validation rejection');
      }
      throw error;
    }
    await this.runtime.context(actor.userId).transaction(async context => {
      const intent = await Q.checkoutIntents().withCorrelationKeyIs(key).limit(1)
        .comment('Bind provider checkout result').purpose('Prevent custom_data alone from authorizing a payment').executeForOne(context);
      if (!intent) throw new BillingError(409, 'CHECKOUT_STATE_CONFLICT');
      const saved = E.checkoutIntent(intent);
      const state = String(saved.checkoutStateId().eval());
      if (state === '1002' && saved.providerTransactionKey().eval() === result.transactionId) return;
      if (state !== '1001' || saved.providerTransactionKey().eval() !== 'pending-' + key) {
        throw new BillingError(409, 'CHECKOUT_STATE_CONFLICT');
      }
      intent.updateProviderTransactionKey(result.transactionId); intent.updateCheckoutStateToReady();
      await intent.auditAs('Bind server-created Paddle Sandbox transaction').save(context);
    });
    const currentActor = await this.authorize(request, organization, 'billing.subscription.manage');
    if (currentActor.userId !== actor.userId) throw new BillingError(403, 'FORBIDDEN');
    return { organizationId: organization, transactionId: result.transactionId, checkoutUrl: result.checkoutUrl, environment: 'sandbox' };
  }
  private async releaseUnboundCheckout(actor: Actor, key: string, reason: string) {
    await this.runtime.context(actor.userId).transaction(async context => {
      const intent = await Q.checkoutIntents().withCorrelationKeyIs(key).limit(1)
        .comment('Read the unopened checkout attempt').purpose('Release only an unbound attempt with verified absence of provider side effects').executeForOne(context);
      if (!intent || String(E.checkoutIntent(intent).checkoutStateId().eval()) !== '1001' ||
          E.checkoutIntent(intent).providerTransactionKey().eval() !== 'pending-' + key) {
        throw new BillingError(409, 'CHECKOUT_STATE_CONFLICT');
      }
      await intent.markForDeletion().auditAs(reason).save(context);
    });
  }
  private latestCheckout(context: UserContext, accountId: string) {
    return Q.checkoutIntents().filterByOrganizationAccount(accountId).orderByIdDescending().limit(1)
      .comment('Read latest checkout').purpose('Resolve the authorized Organization checkout and its retained state').executeForOne(context);
  }

  private async reconcilableCheckout(actor: Actor, organization: string) {
    return this.runtime.context(actor.userId).transaction(async context => {
      const account = await this.account(context, organization);
      if (!account) throw new BillingError(409, 'CHECKOUT_NOT_RECONCILABLE');
      const intent = await this.latestCheckout(context, String(account.id));
      if (!intent) throw new BillingError(409, 'CHECKOUT_NOT_RECONCILABLE');

      const checkout = E.checkoutIntent(intent);
      const state = String(checkout.checkoutStateId().eval());
      if (!['1001', '1002'].includes(state)) throw new BillingError(409, 'CHECKOUT_NOT_RECONCILABLE');
      const priceId = providerId(checkout.priceKey().eval(), 'pri');
      const correlationKey = checkout.correlationKey().eval();
      if (typeof correlationKey !== 'string' || !correlationKey) {
        throw new BillingError(503, 'CHECKOUT_BINDING_CONFLICT');
      }
      const storedKey = checkout.providerTransactionKey().eval();
      if (state === '1001' && storedKey !== 'pending-' + correlationKey) {
        throw new BillingError(503, 'CHECKOUT_BINDING_CONFLICT');
      }
      return { accountId: String(account.id), correlationKey, priceId, state,
        transactionId: state === '1002' ? providerId(storedKey, 'txn') : null };
    });
  }

  async reconcileCheckout(request: Request, organization: string, providerTransactionId?: string) {
    const actor = await this.authorize(request, organization, 'billing.subscription.manage');
    const saved = await this.reconcilableCheckout(actor, organization);
    const candidate = providerTransactionId === undefined ? null : providerId(providerTransactionId, 'txn');
    if (saved.transactionId !== null && candidate !== null && saved.transactionId !== candidate) {
      throw new BillingError(409, 'CHECKOUT_BINDING_CONFLICT');
    }
    const transactionId = saved.transactionId ?? candidate;
    if (!transactionId) throw new BillingError(409, 'CHECKOUT_PROVIDER_REFERENCE_REQUIRED');
    if (!this.paddle.inspectCheckout) throw new BillingError(503, 'CHECKOUT_RECONCILIATION_UNAVAILABLE');
    const provider = await this.paddle.inspectCheckout(transactionId, saved.priceId, saved.correlationKey);
    if (provider.transactionId !== transactionId) throw new BillingError(409, 'CHECKOUT_BINDING_CONFLICT');
    if (!['open', 'canceled', 'payment_pending', 'completed'].includes(provider.status)) {
      throw new BillingError(409, 'CHECKOUT_PROVIDER_RECONCILIATION_REQUIRED');
    }

    const currentActor = await this.authorize(request, organization, 'billing.subscription.manage');
    if (currentActor.userId !== actor.userId) throw new BillingError(403, 'FORBIDDEN');
    return this.runtime.context(currentActor.userId).transaction(async context => {
      const intent = await this.latestCheckout(context, saved.accountId);
      if (!intent) throw new BillingError(409, 'CHECKOUT_STATE_CONFLICT');
      const current = E.checkoutIntent(intent);
      const state = String(current.checkoutStateId().eval());
      const key = current.providerTransactionKey().eval();
      if (current.correlationKey().eval() !== saved.correlationKey || current.priceKey().eval() !== saved.priceId ||
          !(state === '1001' && key === 'pending-' + saved.correlationKey || state === '1002' && key === transactionId)) {
        throw new BillingError(409, 'CHECKOUT_STATE_CONFLICT');
      }
      if (provider.status === 'canceled') {
        intent.updateProviderTransactionKey(transactionId);
        intent.updateCheckoutStateToClosed();
        await intent.auditAs('Retain and close the checkout definitively canceled by Paddle').save(context);
        return { organizationId: organization, state: 'CLOSED' as const, transactionId };
      }
      if (state === '1001') {
        intent.updateProviderTransactionKey(transactionId);
        intent.updateCheckoutStateToReady();
        await intent.auditAs('Recover the matching Paddle checkout binding after an uncertain create').save(context);
      }
      const result = provider.status === 'open' ? 'READY' as const : 'PAYMENT_PENDING' as const;
      return { organizationId: organization, state: result, transactionId };
    });
  }

  private async resumableCheckout(actor: Actor, organization: string) {
    return this.runtime.context(actor.userId).transaction(async context => {
      const account = await this.account(context, organization);
      if (!account) throw new BillingError(409, 'CHECKOUT_NOT_RESUMABLE');
      const intent = await this.latestCheckout(context, String(account.id));
      if (!intent || String(E.checkoutIntent(intent).checkoutStateId().eval()) !== '1002') {
        throw new BillingError(409, 'CHECKOUT_NOT_RESUMABLE');
      }
      const transactionId = providerId(E.checkoutIntent(intent).providerTransactionKey().eval(), 'txn');
      const priceId = providerId(E.checkoutIntent(intent).priceKey().eval(), 'pri');
      const planId = String(E.checkoutIntent(intent).planTierId().eval());
      const correlationKey = E.checkoutIntent(intent).correlationKey().eval();
      if (typeof correlationKey !== 'string' || !correlationKey ||
          !this.prices.some(price => price.priceId === priceId && PLAN_IDS[price.plan] === planId)) {
        throw new BillingError(409, 'CHECKOUT_NOT_RESUMABLE');
      }
      return { transactionId, priceId, correlationKey };
    });
  }
  async resumeCheckout(request: Request, organization: string) {
    const actor = await this.authorize(request, organization, 'billing.subscription.manage');
    const saved = await this.resumableCheckout(actor, organization);
    if (!this.paddle.resume) throw new BillingError(503, 'CHECKOUT_RESUME_UNAVAILABLE');
    const result = await this.paddle.resume(saved.transactionId, saved.priceId, saved.correlationKey);
    const currentActor = await this.authorize(request, organization, 'billing.subscription.manage');
    const current = await this.resumableCheckout(currentActor, organization);
    if (currentActor.userId !== actor.userId || current.correlationKey !== saved.correlationKey ||
        current.priceId !== saved.priceId || current.transactionId !== saved.transactionId ||
        result.transactionId !== saved.transactionId) {
      throw new BillingError(409, 'CHECKOUT_STATE_CONFLICT');
    }
    return { organizationId: organization, transactionId: result.transactionId, checkoutUrl: result.checkoutUrl, environment: 'sandbox' };
  }
}
