import type { Decimal, Long, LocalTime, EntityVersion } from 'teaql-ts';
import { BillingPlatform } from './models/BillingPlatform';
import { PlanTier } from './models/PlanTier';
import { CheckoutState } from './models/CheckoutState';
import { OrganizationAccount } from './models/OrganizationAccount';
import { CheckoutIntent } from './models/CheckoutIntent';
import { SubscriptionRecord } from './models/SubscriptionRecord';
import { OrganizationEntitlement } from './models/OrganizationEntitlement';
import { WebhookReceipt } from './models/WebhookReceipt';
import { CommandState } from './models/CommandState';
import { CancellationCommand } from './models/CancellationCommand';
import { CheckException, integer32Error, ExpressionPath, TeaQLNotLoadedError } from '../teaql-ts';
export { TeaQLNotLoadedError } from '../teaql-ts';

export class ValueExpression<T> {
    constructor(
        private readonly value: T | null | undefined,
        private readonly present = true,
        private readonly notLoaded?: TeaQLNotLoadedError,
        private readonly invalidValue?: CheckException,
    ) {}

    static missing<T>(): ValueExpression<T> {
        return new ValueExpression<T>(undefined, false);
    }

    static notLoaded<T>(error: TeaQLNotLoadedError): ValueExpression<T> {
        return new ValueExpression<T>(undefined, false, error);
    }

    static invalid<T>(error: CheckException): ValueExpression<T> {
        return new ValueExpression<T>(undefined, false, undefined, error);
    }

    eval(): T | null | undefined {
        if (this.notLoaded) throw this.notLoaded.terminal('eval()');
        if (this.invalidValue) throw this.invalidValue;
        return this.present ? this.value : undefined;
    }

    isPresent(): boolean {
        if (this.notLoaded) throw this.notLoaded.terminal('isPresent()');
        if (this.invalidValue) throw this.invalidValue;
        return this.present;
    }

    orElse(fallback: T): T {
        if (this.notLoaded) throw this.notLoaded.terminal('orElse(<fallback>)');
        if (this.invalidValue) throw this.invalidValue;
        const value = this.value;
        return this.present && value != null ? value : fallback;
    }
}

export class BillingPlatformExpression {
    constructor(
        private readonly value: BillingPlatform | null | undefined,
        private readonly root = 'BillingPlatform(null)',
        private readonly path = ExpressionPath.root('E.billingPlatform(<root>)', 'camelCase'),
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    eval(): BillingPlatform | null | undefined {
        if (this.notLoaded) throw this.notLoaded.terminal('eval()');
        return this.value;
    }

    id(): ValueExpression<string> {
        const path = this.path.member('id', 'id');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('id')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'id'),
            );
        }
        return new ValueExpression<string>(this.value.id);
    }

    platformName(): ValueExpression<string> {
        const path = this.path.member('platform_name', 'platformName');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('platformName')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'platform_name'),
            );
        }
        return new ValueExpression<string>(this.value.platformName);
    }

    createTime(): ValueExpression<string> {
        const path = this.path.member('create_time', 'createTime');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('createTime')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'create_time'),
            );
        }
        return new ValueExpression<string>(this.value.createTime);
    }

    updateTime(): ValueExpression<string> {
        const path = this.path.member('update_time', 'updateTime');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('updateTime')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'update_time'),
            );
        }
        return new ValueExpression<string>(this.value.updateTime);
    }

    version(): ValueExpression<EntityVersion> {
        const path = this.path.member('version', 'version');
        if (this.notLoaded) return ValueExpression.notLoaded<EntityVersion>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<EntityVersion>();
        if (!this.value.isLoaded('version')) {
            return ValueExpression.notLoaded<EntityVersion>(
                new TeaQLNotLoadedError(path.markMissing(), 'version'),
            );
        }
        return new ValueExpression<EntityVersion>(this.value.version);
    }



    planTierList(): PlanTierListExpression {
        const path = this.path.member('plan_tier_list', 'planTierList');
        if (this.notLoaded) {
            return new PlanTierListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return PlanTierListExpression.missing(this.root, path);
        if (!this.value.isLoaded('planTierList')) {
            return new PlanTierListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'plan_tier_list'));
        }
        return new PlanTierListExpression(
            this.value.planTierList(), this.root, path,
        );
    }

    checkoutStateList(): CheckoutStateListExpression {
        const path = this.path.member('checkout_state_list', 'checkoutStateList');
        if (this.notLoaded) {
            return new CheckoutStateListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return CheckoutStateListExpression.missing(this.root, path);
        if (!this.value.isLoaded('checkoutStateList')) {
            return new CheckoutStateListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'checkout_state_list'));
        }
        return new CheckoutStateListExpression(
            this.value.checkoutStateList(), this.root, path,
        );
    }

    organizationAccountList(): OrganizationAccountListExpression {
        const path = this.path.member('organization_account_list', 'organizationAccountList');
        if (this.notLoaded) {
            return new OrganizationAccountListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return OrganizationAccountListExpression.missing(this.root, path);
        if (!this.value.isLoaded('organizationAccountList')) {
            return new OrganizationAccountListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'organization_account_list'));
        }
        return new OrganizationAccountListExpression(
            this.value.organizationAccountList(), this.root, path,
        );
    }

    commandStateList(): CommandStateListExpression {
        const path = this.path.member('command_state_list', 'commandStateList');
        if (this.notLoaded) {
            return new CommandStateListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return CommandStateListExpression.missing(this.root, path);
        if (!this.value.isLoaded('commandStateList')) {
            return new CommandStateListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'command_state_list'));
        }
        return new CommandStateListExpression(
            this.value.commandStateList(), this.root, path,
        );
    }
}

export class PlanTierExpression {
    constructor(
        private readonly value: PlanTier | null | undefined,
        private readonly root = 'PlanTier(null)',
        private readonly path = ExpressionPath.root('E.planTier(<root>)', 'camelCase'),
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    eval(): PlanTier | null | undefined {
        if (this.notLoaded) throw this.notLoaded.terminal('eval()');
        return this.value;
    }

    id(): ValueExpression<string> {
        const path = this.path.member('id', 'id');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('id')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'id'),
            );
        }
        return new ValueExpression<string>(this.value.id);
    }

    name(): ValueExpression<string> {
        const path = this.path.member('name', 'name');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('name')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'name'),
            );
        }
        return new ValueExpression<string>(this.value.name);
    }

    code(): ValueExpression<string> {
        const path = this.path.member('code', 'code');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('code')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'code'),
            );
        }
        return new ValueExpression<string>(this.value.code);
    }

    displayOrder(): ValueExpression<Decimal> {
        const path = this.path.member('display_order', 'displayOrder');
        if (this.notLoaded) return ValueExpression.notLoaded<Decimal>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<Decimal>();
        if (!this.value.isLoaded('displayOrder')) {
            return ValueExpression.notLoaded<Decimal>(
                new TeaQLNotLoadedError(path.markMissing(), 'display_order'),
            );
        }
        return new ValueExpression<Decimal>(this.value.displayOrder);
    }

    color(): ValueExpression<string> {
        const path = this.path.member('color', 'color');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('color')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'color'),
            );
        }
        return new ValueExpression<string>(this.value.color);
    }

    progress(): ValueExpression<Decimal> {
        const path = this.path.member('progress', 'progress');
        if (this.notLoaded) return ValueExpression.notLoaded<Decimal>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<Decimal>();
        if (!this.value.isLoaded('progress')) {
            return ValueExpression.notLoaded<Decimal>(
                new TeaQLNotLoadedError(path.markMissing(), 'progress'),
            );
        }
        return new ValueExpression<Decimal>(this.value.progress);
    }

    version(): ValueExpression<EntityVersion> {
        const path = this.path.member('version', 'version');
        if (this.notLoaded) return ValueExpression.notLoaded<EntityVersion>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<EntityVersion>();
        if (!this.value.isLoaded('version')) {
            return ValueExpression.notLoaded<EntityVersion>(
                new TeaQLNotLoadedError(path.markMissing(), 'version'),
            );
        }
        return new ValueExpression<EntityVersion>(this.value.version);
    }

    billingPlatformId(): ValueExpression<string | number> {
        const path = this.path.member('billing_platform', 'billingPlatformId');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('billingPlatform')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'billing_platform'),
            );
        }
        const reference = this.value.billingPlatform;
        return new ValueExpression<string | number>(
            reference instanceof BillingPlatform
                ? reference.id : reference as string | number | undefined,
        );
    }

    billingPlatform(): BillingPlatformExpression {
        const path = this.path.member('billing_platform', 'billingPlatform');
        if (this.notLoaded) {
            return new BillingPlatformExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new BillingPlatformExpression(undefined, this.root, path);
        if (!this.value.isLoaded('billingPlatform')) {
            return new BillingPlatformExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'billing_platform'));
        }
        const relation = this.value.billingPlatform;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof BillingPlatform)) {
            return new BillingPlatformExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'billing_platform'));
        }
        const target = relation instanceof BillingPlatform ? relation : undefined;
        return new BillingPlatformExpression(target, this.root, path);
    }

    checkoutIntentList(): CheckoutIntentListExpression {
        const path = this.path.member('checkout_intent_list', 'checkoutIntentList');
        if (this.notLoaded) {
            return new CheckoutIntentListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return CheckoutIntentListExpression.missing(this.root, path);
        if (!this.value.isLoaded('checkoutIntentList')) {
            return new CheckoutIntentListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'checkout_intent_list'));
        }
        return new CheckoutIntentListExpression(
            this.value.checkoutIntentList(), this.root, path,
        );
    }

    subscriptionRecordList(): SubscriptionRecordListExpression {
        const path = this.path.member('subscription_record_list', 'subscriptionRecordList');
        if (this.notLoaded) {
            return new SubscriptionRecordListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return SubscriptionRecordListExpression.missing(this.root, path);
        if (!this.value.isLoaded('subscriptionRecordList')) {
            return new SubscriptionRecordListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'subscription_record_list'));
        }
        return new SubscriptionRecordListExpression(
            this.value.subscriptionRecordList(), this.root, path,
        );
    }

    organizationEntitlementList(): OrganizationEntitlementListExpression {
        const path = this.path.member('organization_entitlement_list', 'organizationEntitlementList');
        if (this.notLoaded) {
            return new OrganizationEntitlementListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return OrganizationEntitlementListExpression.missing(this.root, path);
        if (!this.value.isLoaded('organizationEntitlementList')) {
            return new OrganizationEntitlementListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'organization_entitlement_list'));
        }
        return new OrganizationEntitlementListExpression(
            this.value.organizationEntitlementList(), this.root, path,
        );
    }
}

export class CheckoutStateExpression {
    constructor(
        private readonly value: CheckoutState | null | undefined,
        private readonly root = 'CheckoutState(null)',
        private readonly path = ExpressionPath.root('E.checkoutState(<root>)', 'camelCase'),
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    eval(): CheckoutState | null | undefined {
        if (this.notLoaded) throw this.notLoaded.terminal('eval()');
        return this.value;
    }

    id(): ValueExpression<string> {
        const path = this.path.member('id', 'id');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('id')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'id'),
            );
        }
        return new ValueExpression<string>(this.value.id);
    }

    name(): ValueExpression<string> {
        const path = this.path.member('name', 'name');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('name')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'name'),
            );
        }
        return new ValueExpression<string>(this.value.name);
    }

    code(): ValueExpression<string> {
        const path = this.path.member('code', 'code');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('code')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'code'),
            );
        }
        return new ValueExpression<string>(this.value.code);
    }

    displayOrder(): ValueExpression<Decimal> {
        const path = this.path.member('display_order', 'displayOrder');
        if (this.notLoaded) return ValueExpression.notLoaded<Decimal>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<Decimal>();
        if (!this.value.isLoaded('displayOrder')) {
            return ValueExpression.notLoaded<Decimal>(
                new TeaQLNotLoadedError(path.markMissing(), 'display_order'),
            );
        }
        return new ValueExpression<Decimal>(this.value.displayOrder);
    }

    color(): ValueExpression<string> {
        const path = this.path.member('color', 'color');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('color')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'color'),
            );
        }
        return new ValueExpression<string>(this.value.color);
    }

    progress(): ValueExpression<Decimal> {
        const path = this.path.member('progress', 'progress');
        if (this.notLoaded) return ValueExpression.notLoaded<Decimal>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<Decimal>();
        if (!this.value.isLoaded('progress')) {
            return ValueExpression.notLoaded<Decimal>(
                new TeaQLNotLoadedError(path.markMissing(), 'progress'),
            );
        }
        return new ValueExpression<Decimal>(this.value.progress);
    }

    version(): ValueExpression<EntityVersion> {
        const path = this.path.member('version', 'version');
        if (this.notLoaded) return ValueExpression.notLoaded<EntityVersion>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<EntityVersion>();
        if (!this.value.isLoaded('version')) {
            return ValueExpression.notLoaded<EntityVersion>(
                new TeaQLNotLoadedError(path.markMissing(), 'version'),
            );
        }
        return new ValueExpression<EntityVersion>(this.value.version);
    }

    billingPlatformId(): ValueExpression<string | number> {
        const path = this.path.member('billing_platform', 'billingPlatformId');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('billingPlatform')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'billing_platform'),
            );
        }
        const reference = this.value.billingPlatform;
        return new ValueExpression<string | number>(
            reference instanceof BillingPlatform
                ? reference.id : reference as string | number | undefined,
        );
    }

    billingPlatform(): BillingPlatformExpression {
        const path = this.path.member('billing_platform', 'billingPlatform');
        if (this.notLoaded) {
            return new BillingPlatformExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new BillingPlatformExpression(undefined, this.root, path);
        if (!this.value.isLoaded('billingPlatform')) {
            return new BillingPlatformExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'billing_platform'));
        }
        const relation = this.value.billingPlatform;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof BillingPlatform)) {
            return new BillingPlatformExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'billing_platform'));
        }
        const target = relation instanceof BillingPlatform ? relation : undefined;
        return new BillingPlatformExpression(target, this.root, path);
    }

    checkoutIntentList(): CheckoutIntentListExpression {
        const path = this.path.member('checkout_intent_list', 'checkoutIntentList');
        if (this.notLoaded) {
            return new CheckoutIntentListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return CheckoutIntentListExpression.missing(this.root, path);
        if (!this.value.isLoaded('checkoutIntentList')) {
            return new CheckoutIntentListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'checkout_intent_list'));
        }
        return new CheckoutIntentListExpression(
            this.value.checkoutIntentList(), this.root, path,
        );
    }
}

export class OrganizationAccountExpression {
    constructor(
        private readonly value: OrganizationAccount | null | undefined,
        private readonly root = 'OrganizationAccount(null)',
        private readonly path = ExpressionPath.root('E.organizationAccount(<root>)', 'camelCase'),
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    eval(): OrganizationAccount | null | undefined {
        if (this.notLoaded) throw this.notLoaded.terminal('eval()');
        return this.value;
    }

    id(): ValueExpression<string> {
        const path = this.path.member('id', 'id');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('id')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'id'),
            );
        }
        return new ValueExpression<string>(this.value.id);
    }

    iamTeamKey(): ValueExpression<string> {
        const path = this.path.member('iam_team_key', 'iamTeamKey');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('iamTeamKey')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'iam_team_key'),
            );
        }
        return new ValueExpression<string>(this.value.iamTeamKey);
    }

    createTime(): ValueExpression<string> {
        const path = this.path.member('create_time', 'createTime');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('createTime')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'create_time'),
            );
        }
        return new ValueExpression<string>(this.value.createTime);
    }

    updateTime(): ValueExpression<string> {
        const path = this.path.member('update_time', 'updateTime');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('updateTime')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'update_time'),
            );
        }
        return new ValueExpression<string>(this.value.updateTime);
    }

    version(): ValueExpression<EntityVersion> {
        const path = this.path.member('version', 'version');
        if (this.notLoaded) return ValueExpression.notLoaded<EntityVersion>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<EntityVersion>();
        if (!this.value.isLoaded('version')) {
            return ValueExpression.notLoaded<EntityVersion>(
                new TeaQLNotLoadedError(path.markMissing(), 'version'),
            );
        }
        return new ValueExpression<EntityVersion>(this.value.version);
    }

    billingPlatformId(): ValueExpression<string | number> {
        const path = this.path.member('billing_platform', 'billingPlatformId');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('billingPlatform')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'billing_platform'),
            );
        }
        const reference = this.value.billingPlatform;
        return new ValueExpression<string | number>(
            reference instanceof BillingPlatform
                ? reference.id : reference as string | number | undefined,
        );
    }

    billingPlatform(): BillingPlatformExpression {
        const path = this.path.member('billing_platform', 'billingPlatform');
        if (this.notLoaded) {
            return new BillingPlatformExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new BillingPlatformExpression(undefined, this.root, path);
        if (!this.value.isLoaded('billingPlatform')) {
            return new BillingPlatformExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'billing_platform'));
        }
        const relation = this.value.billingPlatform;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof BillingPlatform)) {
            return new BillingPlatformExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'billing_platform'));
        }
        const target = relation instanceof BillingPlatform ? relation : undefined;
        return new BillingPlatformExpression(target, this.root, path);
    }

    checkoutIntentList(): CheckoutIntentListExpression {
        const path = this.path.member('checkout_intent_list', 'checkoutIntentList');
        if (this.notLoaded) {
            return new CheckoutIntentListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return CheckoutIntentListExpression.missing(this.root, path);
        if (!this.value.isLoaded('checkoutIntentList')) {
            return new CheckoutIntentListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'checkout_intent_list'));
        }
        return new CheckoutIntentListExpression(
            this.value.checkoutIntentList(), this.root, path,
        );
    }

    subscriptionRecordList(): SubscriptionRecordListExpression {
        const path = this.path.member('subscription_record_list', 'subscriptionRecordList');
        if (this.notLoaded) {
            return new SubscriptionRecordListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return SubscriptionRecordListExpression.missing(this.root, path);
        if (!this.value.isLoaded('subscriptionRecordList')) {
            return new SubscriptionRecordListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'subscription_record_list'));
        }
        return new SubscriptionRecordListExpression(
            this.value.subscriptionRecordList(), this.root, path,
        );
    }

    organizationEntitlementList(): OrganizationEntitlementListExpression {
        const path = this.path.member('organization_entitlement_list', 'organizationEntitlementList');
        if (this.notLoaded) {
            return new OrganizationEntitlementListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return OrganizationEntitlementListExpression.missing(this.root, path);
        if (!this.value.isLoaded('organizationEntitlementList')) {
            return new OrganizationEntitlementListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'organization_entitlement_list'));
        }
        return new OrganizationEntitlementListExpression(
            this.value.organizationEntitlementList(), this.root, path,
        );
    }

    webhookReceiptList(): WebhookReceiptListExpression {
        const path = this.path.member('webhook_receipt_list', 'webhookReceiptList');
        if (this.notLoaded) {
            return new WebhookReceiptListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return WebhookReceiptListExpression.missing(this.root, path);
        if (!this.value.isLoaded('webhookReceiptList')) {
            return new WebhookReceiptListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'webhook_receipt_list'));
        }
        return new WebhookReceiptListExpression(
            this.value.webhookReceiptList(), this.root, path,
        );
    }

    cancellationCommandList(): CancellationCommandListExpression {
        const path = this.path.member('cancellation_command_list', 'cancellationCommandList');
        if (this.notLoaded) {
            return new CancellationCommandListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return CancellationCommandListExpression.missing(this.root, path);
        if (!this.value.isLoaded('cancellationCommandList')) {
            return new CancellationCommandListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'cancellation_command_list'));
        }
        return new CancellationCommandListExpression(
            this.value.cancellationCommandList(), this.root, path,
        );
    }
}

export class CheckoutIntentExpression {
    constructor(
        private readonly value: CheckoutIntent | null | undefined,
        private readonly root = 'CheckoutIntent(null)',
        private readonly path = ExpressionPath.root('E.checkoutIntent(<root>)', 'camelCase'),
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    eval(): CheckoutIntent | null | undefined {
        if (this.notLoaded) throw this.notLoaded.terminal('eval()');
        return this.value;
    }

    id(): ValueExpression<string> {
        const path = this.path.member('id', 'id');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('id')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'id'),
            );
        }
        return new ValueExpression<string>(this.value.id);
    }

    requesterSubject(): ValueExpression<string> {
        const path = this.path.member('requester_subject', 'requesterSubject');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('requesterSubject')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'requester_subject'),
            );
        }
        return new ValueExpression<string>(this.value.requesterSubject);
    }

    correlationKey(): ValueExpression<string> {
        const path = this.path.member('correlation_key', 'correlationKey');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('correlationKey')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'correlation_key'),
            );
        }
        return new ValueExpression<string>(this.value.correlationKey);
    }

    priceKey(): ValueExpression<string> {
        const path = this.path.member('price_key', 'priceKey');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('priceKey')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'price_key'),
            );
        }
        return new ValueExpression<string>(this.value.priceKey);
    }

    providerTransactionKey(): ValueExpression<string> {
        const path = this.path.member('provider_transaction_key', 'providerTransactionKey');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('providerTransactionKey')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'provider_transaction_key'),
            );
        }
        return new ValueExpression<string>(this.value.providerTransactionKey);
    }

    createTime(): ValueExpression<string> {
        const path = this.path.member('create_time', 'createTime');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('createTime')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'create_time'),
            );
        }
        return new ValueExpression<string>(this.value.createTime);
    }

    updateTime(): ValueExpression<string> {
        const path = this.path.member('update_time', 'updateTime');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('updateTime')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'update_time'),
            );
        }
        return new ValueExpression<string>(this.value.updateTime);
    }

    version(): ValueExpression<EntityVersion> {
        const path = this.path.member('version', 'version');
        if (this.notLoaded) return ValueExpression.notLoaded<EntityVersion>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<EntityVersion>();
        if (!this.value.isLoaded('version')) {
            return ValueExpression.notLoaded<EntityVersion>(
                new TeaQLNotLoadedError(path.markMissing(), 'version'),
            );
        }
        return new ValueExpression<EntityVersion>(this.value.version);
    }

    organizationAccountId(): ValueExpression<string | number> {
        const path = this.path.member('organization_account', 'organizationAccountId');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('organizationAccount')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'organization_account'),
            );
        }
        const reference = this.value.organizationAccount;
        return new ValueExpression<string | number>(
            reference instanceof OrganizationAccount
                ? reference.id : reference as string | number | undefined,
        );
    }

    planTierId(): ValueExpression<string | number> {
        const path = this.path.member('plan_tier', 'planTierId');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('planTier')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'plan_tier'),
            );
        }
        const reference = this.value.planTier;
        return new ValueExpression<string | number>(
            reference instanceof PlanTier
                ? reference.id : reference as string | number | undefined,
        );
    }

    checkoutStateId(): ValueExpression<string | number> {
        const path = this.path.member('checkout_state', 'checkoutStateId');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('checkoutState')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'checkout_state'),
            );
        }
        const reference = this.value.checkoutState;
        return new ValueExpression<string | number>(
            reference instanceof CheckoutState
                ? reference.id : reference as string | number | undefined,
        );
    }

    organizationAccount(): OrganizationAccountExpression {
        const path = this.path.member('organization_account', 'organizationAccount');
        if (this.notLoaded) {
            return new OrganizationAccountExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new OrganizationAccountExpression(undefined, this.root, path);
        if (!this.value.isLoaded('organizationAccount')) {
            return new OrganizationAccountExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'organization_account'));
        }
        const relation = this.value.organizationAccount;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof OrganizationAccount)) {
            return new OrganizationAccountExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'organization_account'));
        }
        const target = relation instanceof OrganizationAccount ? relation : undefined;
        return new OrganizationAccountExpression(target, this.root, path);
    }

    planTier(): PlanTierExpression {
        const path = this.path.member('plan_tier', 'planTier');
        if (this.notLoaded) {
            return new PlanTierExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new PlanTierExpression(undefined, this.root, path);
        if (!this.value.isLoaded('planTier')) {
            return new PlanTierExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'plan_tier'));
        }
        const relation = this.value.planTier;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof PlanTier)) {
            return new PlanTierExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'plan_tier'));
        }
        const target = relation instanceof PlanTier ? relation : undefined;
        return new PlanTierExpression(target, this.root, path);
    }

    checkoutState(): CheckoutStateExpression {
        const path = this.path.member('checkout_state', 'checkoutState');
        if (this.notLoaded) {
            return new CheckoutStateExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new CheckoutStateExpression(undefined, this.root, path);
        if (!this.value.isLoaded('checkoutState')) {
            return new CheckoutStateExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'checkout_state'));
        }
        const relation = this.value.checkoutState;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof CheckoutState)) {
            return new CheckoutStateExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'checkout_state'));
        }
        const target = relation instanceof CheckoutState ? relation : undefined;
        return new CheckoutStateExpression(target, this.root, path);
    }

    webhookReceiptList(): WebhookReceiptListExpression {
        const path = this.path.member('webhook_receipt_list', 'webhookReceiptList');
        if (this.notLoaded) {
            return new WebhookReceiptListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return WebhookReceiptListExpression.missing(this.root, path);
        if (!this.value.isLoaded('webhookReceiptList')) {
            return new WebhookReceiptListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'webhook_receipt_list'));
        }
        return new WebhookReceiptListExpression(
            this.value.webhookReceiptList(), this.root, path,
        );
    }
}

export class SubscriptionRecordExpression {
    constructor(
        private readonly value: SubscriptionRecord | null | undefined,
        private readonly root = 'SubscriptionRecord(null)',
        private readonly path = ExpressionPath.root('E.subscriptionRecord(<root>)', 'camelCase'),
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    eval(): SubscriptionRecord | null | undefined {
        if (this.notLoaded) throw this.notLoaded.terminal('eval()');
        return this.value;
    }

    id(): ValueExpression<string> {
        const path = this.path.member('id', 'id');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('id')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'id'),
            );
        }
        return new ValueExpression<string>(this.value.id);
    }

    providerSubscriptionKey(): ValueExpression<string> {
        const path = this.path.member('provider_subscription_key', 'providerSubscriptionKey');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('providerSubscriptionKey')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'provider_subscription_key'),
            );
        }
        return new ValueExpression<string>(this.value.providerSubscriptionKey);
    }

    providerCustomerKey(): ValueExpression<string> {
        const path = this.path.member('provider_customer_key', 'providerCustomerKey');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('providerCustomerKey')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'provider_customer_key'),
            );
        }
        return new ValueExpression<string>(this.value.providerCustomerKey);
    }

    priceKey(): ValueExpression<string> {
        const path = this.path.member('price_key', 'priceKey');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('priceKey')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'price_key'),
            );
        }
        return new ValueExpression<string>(this.value.priceKey);
    }

    lastTransactionKey(): ValueExpression<string> {
        const path = this.path.member('last_transaction_key', 'lastTransactionKey');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('lastTransactionKey')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'last_transaction_key'),
            );
        }
        return new ValueExpression<string>(this.value.lastTransactionKey);
    }

    createTime(): ValueExpression<string> {
        const path = this.path.member('create_time', 'createTime');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('createTime')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'create_time'),
            );
        }
        return new ValueExpression<string>(this.value.createTime);
    }

    updateTime(): ValueExpression<string> {
        const path = this.path.member('update_time', 'updateTime');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('updateTime')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'update_time'),
            );
        }
        return new ValueExpression<string>(this.value.updateTime);
    }

    version(): ValueExpression<EntityVersion> {
        const path = this.path.member('version', 'version');
        if (this.notLoaded) return ValueExpression.notLoaded<EntityVersion>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<EntityVersion>();
        if (!this.value.isLoaded('version')) {
            return ValueExpression.notLoaded<EntityVersion>(
                new TeaQLNotLoadedError(path.markMissing(), 'version'),
            );
        }
        return new ValueExpression<EntityVersion>(this.value.version);
    }

    organizationAccountId(): ValueExpression<string | number> {
        const path = this.path.member('organization_account', 'organizationAccountId');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('organizationAccount')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'organization_account'),
            );
        }
        const reference = this.value.organizationAccount;
        return new ValueExpression<string | number>(
            reference instanceof OrganizationAccount
                ? reference.id : reference as string | number | undefined,
        );
    }

    planTierId(): ValueExpression<string | number> {
        const path = this.path.member('plan_tier', 'planTierId');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('planTier')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'plan_tier'),
            );
        }
        const reference = this.value.planTier;
        return new ValueExpression<string | number>(
            reference instanceof PlanTier
                ? reference.id : reference as string | number | undefined,
        );
    }

    organizationAccount(): OrganizationAccountExpression {
        const path = this.path.member('organization_account', 'organizationAccount');
        if (this.notLoaded) {
            return new OrganizationAccountExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new OrganizationAccountExpression(undefined, this.root, path);
        if (!this.value.isLoaded('organizationAccount')) {
            return new OrganizationAccountExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'organization_account'));
        }
        const relation = this.value.organizationAccount;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof OrganizationAccount)) {
            return new OrganizationAccountExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'organization_account'));
        }
        const target = relation instanceof OrganizationAccount ? relation : undefined;
        return new OrganizationAccountExpression(target, this.root, path);
    }

    planTier(): PlanTierExpression {
        const path = this.path.member('plan_tier', 'planTier');
        if (this.notLoaded) {
            return new PlanTierExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new PlanTierExpression(undefined, this.root, path);
        if (!this.value.isLoaded('planTier')) {
            return new PlanTierExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'plan_tier'));
        }
        const relation = this.value.planTier;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof PlanTier)) {
            return new PlanTierExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'plan_tier'));
        }
        const target = relation instanceof PlanTier ? relation : undefined;
        return new PlanTierExpression(target, this.root, path);
    }

    organizationEntitlementList(): OrganizationEntitlementListExpression {
        const path = this.path.member('organization_entitlement_list', 'organizationEntitlementList');
        if (this.notLoaded) {
            return new OrganizationEntitlementListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return OrganizationEntitlementListExpression.missing(this.root, path);
        if (!this.value.isLoaded('organizationEntitlementList')) {
            return new OrganizationEntitlementListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'organization_entitlement_list'));
        }
        return new OrganizationEntitlementListExpression(
            this.value.organizationEntitlementList(), this.root, path,
        );
    }

    cancellationCommandList(): CancellationCommandListExpression {
        const path = this.path.member('cancellation_command_list', 'cancellationCommandList');
        if (this.notLoaded) {
            return new CancellationCommandListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return CancellationCommandListExpression.missing(this.root, path);
        if (!this.value.isLoaded('cancellationCommandList')) {
            return new CancellationCommandListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'cancellation_command_list'));
        }
        return new CancellationCommandListExpression(
            this.value.cancellationCommandList(), this.root, path,
        );
    }
}

export class OrganizationEntitlementExpression {
    constructor(
        private readonly value: OrganizationEntitlement | null | undefined,
        private readonly root = 'OrganizationEntitlement(null)',
        private readonly path = ExpressionPath.root('E.organizationEntitlement(<root>)', 'camelCase'),
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    eval(): OrganizationEntitlement | null | undefined {
        if (this.notLoaded) throw this.notLoaded.terminal('eval()');
        return this.value;
    }

    id(): ValueExpression<string> {
        const path = this.path.member('id', 'id');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('id')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'id'),
            );
        }
        return new ValueExpression<string>(this.value.id);
    }

    lastTransactionKey(): ValueExpression<string> {
        const path = this.path.member('last_transaction_key', 'lastTransactionKey');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('lastTransactionKey')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'last_transaction_key'),
            );
        }
        return new ValueExpression<string>(this.value.lastTransactionKey);
    }

    createTime(): ValueExpression<string> {
        const path = this.path.member('create_time', 'createTime');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('createTime')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'create_time'),
            );
        }
        return new ValueExpression<string>(this.value.createTime);
    }

    updateTime(): ValueExpression<string> {
        const path = this.path.member('update_time', 'updateTime');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('updateTime')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'update_time'),
            );
        }
        return new ValueExpression<string>(this.value.updateTime);
    }

    validUntil(): ValueExpression<string> {
        const path = this.path.member('valid_until', 'validUntil');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('validUntil')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'valid_until'),
            );
        }
        return new ValueExpression<string>(this.value.validUntil);
    }

    version(): ValueExpression<EntityVersion> {
        const path = this.path.member('version', 'version');
        if (this.notLoaded) return ValueExpression.notLoaded<EntityVersion>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<EntityVersion>();
        if (!this.value.isLoaded('version')) {
            return ValueExpression.notLoaded<EntityVersion>(
                new TeaQLNotLoadedError(path.markMissing(), 'version'),
            );
        }
        return new ValueExpression<EntityVersion>(this.value.version);
    }

    organizationAccountId(): ValueExpression<string | number> {
        const path = this.path.member('organization_account', 'organizationAccountId');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('organizationAccount')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'organization_account'),
            );
        }
        const reference = this.value.organizationAccount;
        return new ValueExpression<string | number>(
            reference instanceof OrganizationAccount
                ? reference.id : reference as string | number | undefined,
        );
    }

    subscriptionRecordId(): ValueExpression<string | number> {
        const path = this.path.member('subscription_record', 'subscriptionRecordId');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('subscriptionRecord')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'subscription_record'),
            );
        }
        const reference = this.value.subscriptionRecord;
        return new ValueExpression<string | number>(
            reference instanceof SubscriptionRecord
                ? reference.id : reference as string | number | undefined,
        );
    }

    planTierId(): ValueExpression<string | number> {
        const path = this.path.member('plan_tier', 'planTierId');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('planTier')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'plan_tier'),
            );
        }
        const reference = this.value.planTier;
        return new ValueExpression<string | number>(
            reference instanceof PlanTier
                ? reference.id : reference as string | number | undefined,
        );
    }

    organizationAccount(): OrganizationAccountExpression {
        const path = this.path.member('organization_account', 'organizationAccount');
        if (this.notLoaded) {
            return new OrganizationAccountExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new OrganizationAccountExpression(undefined, this.root, path);
        if (!this.value.isLoaded('organizationAccount')) {
            return new OrganizationAccountExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'organization_account'));
        }
        const relation = this.value.organizationAccount;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof OrganizationAccount)) {
            return new OrganizationAccountExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'organization_account'));
        }
        const target = relation instanceof OrganizationAccount ? relation : undefined;
        return new OrganizationAccountExpression(target, this.root, path);
    }

    subscriptionRecord(): SubscriptionRecordExpression {
        const path = this.path.member('subscription_record', 'subscriptionRecord');
        if (this.notLoaded) {
            return new SubscriptionRecordExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new SubscriptionRecordExpression(undefined, this.root, path);
        if (!this.value.isLoaded('subscriptionRecord')) {
            return new SubscriptionRecordExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'subscription_record'));
        }
        const relation = this.value.subscriptionRecord;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof SubscriptionRecord)) {
            return new SubscriptionRecordExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'subscription_record'));
        }
        const target = relation instanceof SubscriptionRecord ? relation : undefined;
        return new SubscriptionRecordExpression(target, this.root, path);
    }

    planTier(): PlanTierExpression {
        const path = this.path.member('plan_tier', 'planTier');
        if (this.notLoaded) {
            return new PlanTierExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new PlanTierExpression(undefined, this.root, path);
        if (!this.value.isLoaded('planTier')) {
            return new PlanTierExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'plan_tier'));
        }
        const relation = this.value.planTier;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof PlanTier)) {
            return new PlanTierExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'plan_tier'));
        }
        const target = relation instanceof PlanTier ? relation : undefined;
        return new PlanTierExpression(target, this.root, path);
    }

}

export class WebhookReceiptExpression {
    constructor(
        private readonly value: WebhookReceipt | null | undefined,
        private readonly root = 'WebhookReceipt(null)',
        private readonly path = ExpressionPath.root('E.webhookReceipt(<root>)', 'camelCase'),
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    eval(): WebhookReceipt | null | undefined {
        if (this.notLoaded) throw this.notLoaded.terminal('eval()');
        return this.value;
    }

    id(): ValueExpression<string> {
        const path = this.path.member('id', 'id');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('id')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'id'),
            );
        }
        return new ValueExpression<string>(this.value.id);
    }

    eventKey(): ValueExpression<string> {
        const path = this.path.member('event_key', 'eventKey');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('eventKey')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'event_key'),
            );
        }
        return new ValueExpression<string>(this.value.eventKey);
    }

    transactionKey(): ValueExpression<string> {
        const path = this.path.member('transaction_key', 'transactionKey');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('transactionKey')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'transaction_key'),
            );
        }
        return new ValueExpression<string>(this.value.transactionKey);
    }

    payloadDigest(): ValueExpression<string> {
        const path = this.path.member('payload_digest', 'payloadDigest');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('payloadDigest')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'payload_digest'),
            );
        }
        return new ValueExpression<string>(this.value.payloadDigest);
    }

    eventKind(): ValueExpression<string> {
        const path = this.path.member('event_kind', 'eventKind');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('eventKind')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'event_kind'),
            );
        }
        return new ValueExpression<string>(this.value.eventKind);
    }

    actorSubject(): ValueExpression<string> {
        const path = this.path.member('actor_subject', 'actorSubject');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('actorSubject')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'actor_subject'),
            );
        }
        return new ValueExpression<string>(this.value.actorSubject);
    }

    occurredAt(): ValueExpression<string> {
        const path = this.path.member('occurred_at', 'occurredAt');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('occurredAt')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'occurred_at'),
            );
        }
        return new ValueExpression<string>(this.value.occurredAt);
    }

    createTime(): ValueExpression<string> {
        const path = this.path.member('create_time', 'createTime');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('createTime')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'create_time'),
            );
        }
        return new ValueExpression<string>(this.value.createTime);
    }

    updateTime(): ValueExpression<string> {
        const path = this.path.member('update_time', 'updateTime');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('updateTime')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'update_time'),
            );
        }
        return new ValueExpression<string>(this.value.updateTime);
    }

    version(): ValueExpression<EntityVersion> {
        const path = this.path.member('version', 'version');
        if (this.notLoaded) return ValueExpression.notLoaded<EntityVersion>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<EntityVersion>();
        if (!this.value.isLoaded('version')) {
            return ValueExpression.notLoaded<EntityVersion>(
                new TeaQLNotLoadedError(path.markMissing(), 'version'),
            );
        }
        return new ValueExpression<EntityVersion>(this.value.version);
    }

    organizationAccountId(): ValueExpression<string | number> {
        const path = this.path.member('organization_account', 'organizationAccountId');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('organizationAccount')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'organization_account'),
            );
        }
        const reference = this.value.organizationAccount;
        return new ValueExpression<string | number>(
            reference instanceof OrganizationAccount
                ? reference.id : reference as string | number | undefined,
        );
    }

    checkoutIntentId(): ValueExpression<string | number> {
        const path = this.path.member('checkout_intent', 'checkoutIntentId');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('checkoutIntent')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'checkout_intent'),
            );
        }
        const reference = this.value.checkoutIntent;
        return new ValueExpression<string | number>(
            reference instanceof CheckoutIntent
                ? reference.id : reference as string | number | undefined,
        );
    }

    organizationAccount(): OrganizationAccountExpression {
        const path = this.path.member('organization_account', 'organizationAccount');
        if (this.notLoaded) {
            return new OrganizationAccountExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new OrganizationAccountExpression(undefined, this.root, path);
        if (!this.value.isLoaded('organizationAccount')) {
            return new OrganizationAccountExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'organization_account'));
        }
        const relation = this.value.organizationAccount;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof OrganizationAccount)) {
            return new OrganizationAccountExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'organization_account'));
        }
        const target = relation instanceof OrganizationAccount ? relation : undefined;
        return new OrganizationAccountExpression(target, this.root, path);
    }

    checkoutIntent(): CheckoutIntentExpression {
        const path = this.path.member('checkout_intent', 'checkoutIntent');
        if (this.notLoaded) {
            return new CheckoutIntentExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new CheckoutIntentExpression(undefined, this.root, path);
        if (!this.value.isLoaded('checkoutIntent')) {
            return new CheckoutIntentExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'checkout_intent'));
        }
        const relation = this.value.checkoutIntent;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof CheckoutIntent)) {
            return new CheckoutIntentExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'checkout_intent'));
        }
        const target = relation instanceof CheckoutIntent ? relation : undefined;
        return new CheckoutIntentExpression(target, this.root, path);
    }

}

export class CommandStateExpression {
    constructor(
        private readonly value: CommandState | null | undefined,
        private readonly root = 'CommandState(null)',
        private readonly path = ExpressionPath.root('E.commandState(<root>)', 'camelCase'),
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    eval(): CommandState | null | undefined {
        if (this.notLoaded) throw this.notLoaded.terminal('eval()');
        return this.value;
    }

    id(): ValueExpression<string> {
        const path = this.path.member('id', 'id');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('id')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'id'),
            );
        }
        return new ValueExpression<string>(this.value.id);
    }

    name(): ValueExpression<string> {
        const path = this.path.member('name', 'name');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('name')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'name'),
            );
        }
        return new ValueExpression<string>(this.value.name);
    }

    code(): ValueExpression<string> {
        const path = this.path.member('code', 'code');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('code')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'code'),
            );
        }
        return new ValueExpression<string>(this.value.code);
    }

    displayOrder(): ValueExpression<Decimal> {
        const path = this.path.member('display_order', 'displayOrder');
        if (this.notLoaded) return ValueExpression.notLoaded<Decimal>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<Decimal>();
        if (!this.value.isLoaded('displayOrder')) {
            return ValueExpression.notLoaded<Decimal>(
                new TeaQLNotLoadedError(path.markMissing(), 'display_order'),
            );
        }
        return new ValueExpression<Decimal>(this.value.displayOrder);
    }

    color(): ValueExpression<string> {
        const path = this.path.member('color', 'color');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('color')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'color'),
            );
        }
        return new ValueExpression<string>(this.value.color);
    }

    progress(): ValueExpression<Decimal> {
        const path = this.path.member('progress', 'progress');
        if (this.notLoaded) return ValueExpression.notLoaded<Decimal>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<Decimal>();
        if (!this.value.isLoaded('progress')) {
            return ValueExpression.notLoaded<Decimal>(
                new TeaQLNotLoadedError(path.markMissing(), 'progress'),
            );
        }
        return new ValueExpression<Decimal>(this.value.progress);
    }

    version(): ValueExpression<EntityVersion> {
        const path = this.path.member('version', 'version');
        if (this.notLoaded) return ValueExpression.notLoaded<EntityVersion>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<EntityVersion>();
        if (!this.value.isLoaded('version')) {
            return ValueExpression.notLoaded<EntityVersion>(
                new TeaQLNotLoadedError(path.markMissing(), 'version'),
            );
        }
        return new ValueExpression<EntityVersion>(this.value.version);
    }

    billingPlatformId(): ValueExpression<string | number> {
        const path = this.path.member('billing_platform', 'billingPlatformId');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('billingPlatform')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'billing_platform'),
            );
        }
        const reference = this.value.billingPlatform;
        return new ValueExpression<string | number>(
            reference instanceof BillingPlatform
                ? reference.id : reference as string | number | undefined,
        );
    }

    billingPlatform(): BillingPlatformExpression {
        const path = this.path.member('billing_platform', 'billingPlatform');
        if (this.notLoaded) {
            return new BillingPlatformExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new BillingPlatformExpression(undefined, this.root, path);
        if (!this.value.isLoaded('billingPlatform')) {
            return new BillingPlatformExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'billing_platform'));
        }
        const relation = this.value.billingPlatform;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof BillingPlatform)) {
            return new BillingPlatformExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'billing_platform'));
        }
        const target = relation instanceof BillingPlatform ? relation : undefined;
        return new BillingPlatformExpression(target, this.root, path);
    }

    cancellationCommandList(): CancellationCommandListExpression {
        const path = this.path.member('cancellation_command_list', 'cancellationCommandList');
        if (this.notLoaded) {
            return new CancellationCommandListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return CancellationCommandListExpression.missing(this.root, path);
        if (!this.value.isLoaded('cancellationCommandList')) {
            return new CancellationCommandListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'cancellation_command_list'));
        }
        return new CancellationCommandListExpression(
            this.value.cancellationCommandList(), this.root, path,
        );
    }
}

export class CancellationCommandExpression {
    constructor(
        private readonly value: CancellationCommand | null | undefined,
        private readonly root = 'CancellationCommand(null)',
        private readonly path = ExpressionPath.root('E.cancellationCommand(<root>)', 'camelCase'),
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    eval(): CancellationCommand | null | undefined {
        if (this.notLoaded) throw this.notLoaded.terminal('eval()');
        return this.value;
    }

    id(): ValueExpression<string> {
        const path = this.path.member('id', 'id');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('id')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'id'),
            );
        }
        return new ValueExpression<string>(this.value.id);
    }

    commandKey(): ValueExpression<string> {
        const path = this.path.member('command_key', 'commandKey');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('commandKey')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'command_key'),
            );
        }
        return new ValueExpression<string>(this.value.commandKey);
    }

    operationKey(): ValueExpression<string> {
        const path = this.path.member('operation_key', 'operationKey');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('operationKey')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'operation_key'),
            );
        }
        return new ValueExpression<string>(this.value.operationKey);
    }

    actorSubject(): ValueExpression<string> {
        const path = this.path.member('actor_subject', 'actorSubject');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('actorSubject')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'actor_subject'),
            );
        }
        return new ValueExpression<string>(this.value.actorSubject);
    }

    expectedPeriodEnd(): ValueExpression<string> {
        const path = this.path.member('expected_period_end', 'expectedPeriodEnd');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('expectedPeriodEnd')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'expected_period_end'),
            );
        }
        return new ValueExpression<string>(this.value.expectedPeriodEnd);
    }

    requestedAt(): ValueExpression<string> {
        const path = this.path.member('requested_at', 'requestedAt');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('requestedAt')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'requested_at'),
            );
        }
        return new ValueExpression<string>(this.value.requestedAt);
    }

    resultCode(): ValueExpression<string> {
        const path = this.path.member('result_code', 'resultCode');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('resultCode')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'result_code'),
            );
        }
        return new ValueExpression<string>(this.value.resultCode);
    }

    createTime(): ValueExpression<string> {
        const path = this.path.member('create_time', 'createTime');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('createTime')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'create_time'),
            );
        }
        return new ValueExpression<string>(this.value.createTime);
    }

    updateTime(): ValueExpression<string> {
        const path = this.path.member('update_time', 'updateTime');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('updateTime')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'update_time'),
            );
        }
        return new ValueExpression<string>(this.value.updateTime);
    }

    version(): ValueExpression<EntityVersion> {
        const path = this.path.member('version', 'version');
        if (this.notLoaded) return ValueExpression.notLoaded<EntityVersion>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<EntityVersion>();
        if (!this.value.isLoaded('version')) {
            return ValueExpression.notLoaded<EntityVersion>(
                new TeaQLNotLoadedError(path.markMissing(), 'version'),
            );
        }
        return new ValueExpression<EntityVersion>(this.value.version);
    }

    organizationAccountId(): ValueExpression<string | number> {
        const path = this.path.member('organization_account', 'organizationAccountId');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('organizationAccount')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'organization_account'),
            );
        }
        const reference = this.value.organizationAccount;
        return new ValueExpression<string | number>(
            reference instanceof OrganizationAccount
                ? reference.id : reference as string | number | undefined,
        );
    }

    subscriptionRecordId(): ValueExpression<string | number> {
        const path = this.path.member('subscription_record', 'subscriptionRecordId');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('subscriptionRecord')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'subscription_record'),
            );
        }
        const reference = this.value.subscriptionRecord;
        return new ValueExpression<string | number>(
            reference instanceof SubscriptionRecord
                ? reference.id : reference as string | number | undefined,
        );
    }

    commandStateId(): ValueExpression<string | number> {
        const path = this.path.member('command_state', 'commandStateId');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('commandState')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'command_state'),
            );
        }
        const reference = this.value.commandState;
        return new ValueExpression<string | number>(
            reference instanceof CommandState
                ? reference.id : reference as string | number | undefined,
        );
    }

    organizationAccount(): OrganizationAccountExpression {
        const path = this.path.member('organization_account', 'organizationAccount');
        if (this.notLoaded) {
            return new OrganizationAccountExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new OrganizationAccountExpression(undefined, this.root, path);
        if (!this.value.isLoaded('organizationAccount')) {
            return new OrganizationAccountExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'organization_account'));
        }
        const relation = this.value.organizationAccount;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof OrganizationAccount)) {
            return new OrganizationAccountExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'organization_account'));
        }
        const target = relation instanceof OrganizationAccount ? relation : undefined;
        return new OrganizationAccountExpression(target, this.root, path);
    }

    subscriptionRecord(): SubscriptionRecordExpression {
        const path = this.path.member('subscription_record', 'subscriptionRecord');
        if (this.notLoaded) {
            return new SubscriptionRecordExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new SubscriptionRecordExpression(undefined, this.root, path);
        if (!this.value.isLoaded('subscriptionRecord')) {
            return new SubscriptionRecordExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'subscription_record'));
        }
        const relation = this.value.subscriptionRecord;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof SubscriptionRecord)) {
            return new SubscriptionRecordExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'subscription_record'));
        }
        const target = relation instanceof SubscriptionRecord ? relation : undefined;
        return new SubscriptionRecordExpression(target, this.root, path);
    }

    commandState(): CommandStateExpression {
        const path = this.path.member('command_state', 'commandState');
        if (this.notLoaded) {
            return new CommandStateExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new CommandStateExpression(undefined, this.root, path);
        if (!this.value.isLoaded('commandState')) {
            return new CommandStateExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'command_state'));
        }
        const relation = this.value.commandState;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof CommandState)) {
            return new CommandStateExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'command_state'));
        }
        const target = relation instanceof CommandState ? relation : undefined;
        return new CommandStateExpression(target, this.root, path);
    }

}

export class BillingPlatformListExpression {
    constructor(
        private readonly items: readonly BillingPlatform[],
        private readonly root = 'BillingPlatform(null)',
        private readonly path = ExpressionPath.root('E.entity(<root>)', 'camelCase'),
        private readonly present = true,
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    static missing(root?: string, path = ExpressionPath.root('E.entity(<root>)', 'camelCase')): BillingPlatformListExpression {
        return new BillingPlatformListExpression([], root, path, false);
    }

    size(): ValueExpression<number> {
        if (this.notLoaded) return ValueExpression.notLoaded<number>(this.notLoaded.withPath(this.path.operation('size()')));
        return this.present
            ? new ValueExpression<number>(this.items.length)
            : ValueExpression.missing<number>();
    }

    first(): BillingPlatformExpression {
        return this.item(0, true);
    }

    get(index: number): BillingPlatformExpression {
        return this.item(index, false);
    }

    private item(index: number, first: boolean): BillingPlatformExpression {
        const itemPath = this.path.index(index, first);
        if (this.notLoaded) {
            return new BillingPlatformExpression(undefined, this.root, itemPath, this.notLoaded.withPath(itemPath));
        }
        return !this.present || index < 0 || index >= this.items.length
            ? new BillingPlatformExpression(undefined, this.root, itemPath)
            : new BillingPlatformExpression(this.items[index], this.root, itemPath);
    }
}

export class PlanTierListExpression {
    constructor(
        private readonly items: readonly PlanTier[],
        private readonly root = 'PlanTier(null)',
        private readonly path = ExpressionPath.root('E.entity(<root>)', 'camelCase'),
        private readonly present = true,
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    static missing(root?: string, path = ExpressionPath.root('E.entity(<root>)', 'camelCase')): PlanTierListExpression {
        return new PlanTierListExpression([], root, path, false);
    }

    size(): ValueExpression<number> {
        if (this.notLoaded) return ValueExpression.notLoaded<number>(this.notLoaded.withPath(this.path.operation('size()')));
        return this.present
            ? new ValueExpression<number>(this.items.length)
            : ValueExpression.missing<number>();
    }

    first(): PlanTierExpression {
        return this.item(0, true);
    }

    get(index: number): PlanTierExpression {
        return this.item(index, false);
    }

    private item(index: number, first: boolean): PlanTierExpression {
        const itemPath = this.path.index(index, first);
        if (this.notLoaded) {
            return new PlanTierExpression(undefined, this.root, itemPath, this.notLoaded.withPath(itemPath));
        }
        return !this.present || index < 0 || index >= this.items.length
            ? new PlanTierExpression(undefined, this.root, itemPath)
            : new PlanTierExpression(this.items[index], this.root, itemPath);
    }
}

export class CheckoutStateListExpression {
    constructor(
        private readonly items: readonly CheckoutState[],
        private readonly root = 'CheckoutState(null)',
        private readonly path = ExpressionPath.root('E.entity(<root>)', 'camelCase'),
        private readonly present = true,
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    static missing(root?: string, path = ExpressionPath.root('E.entity(<root>)', 'camelCase')): CheckoutStateListExpression {
        return new CheckoutStateListExpression([], root, path, false);
    }

    size(): ValueExpression<number> {
        if (this.notLoaded) return ValueExpression.notLoaded<number>(this.notLoaded.withPath(this.path.operation('size()')));
        return this.present
            ? new ValueExpression<number>(this.items.length)
            : ValueExpression.missing<number>();
    }

    first(): CheckoutStateExpression {
        return this.item(0, true);
    }

    get(index: number): CheckoutStateExpression {
        return this.item(index, false);
    }

    private item(index: number, first: boolean): CheckoutStateExpression {
        const itemPath = this.path.index(index, first);
        if (this.notLoaded) {
            return new CheckoutStateExpression(undefined, this.root, itemPath, this.notLoaded.withPath(itemPath));
        }
        return !this.present || index < 0 || index >= this.items.length
            ? new CheckoutStateExpression(undefined, this.root, itemPath)
            : new CheckoutStateExpression(this.items[index], this.root, itemPath);
    }
}

export class OrganizationAccountListExpression {
    constructor(
        private readonly items: readonly OrganizationAccount[],
        private readonly root = 'OrganizationAccount(null)',
        private readonly path = ExpressionPath.root('E.entity(<root>)', 'camelCase'),
        private readonly present = true,
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    static missing(root?: string, path = ExpressionPath.root('E.entity(<root>)', 'camelCase')): OrganizationAccountListExpression {
        return new OrganizationAccountListExpression([], root, path, false);
    }

    size(): ValueExpression<number> {
        if (this.notLoaded) return ValueExpression.notLoaded<number>(this.notLoaded.withPath(this.path.operation('size()')));
        return this.present
            ? new ValueExpression<number>(this.items.length)
            : ValueExpression.missing<number>();
    }

    first(): OrganizationAccountExpression {
        return this.item(0, true);
    }

    get(index: number): OrganizationAccountExpression {
        return this.item(index, false);
    }

    private item(index: number, first: boolean): OrganizationAccountExpression {
        const itemPath = this.path.index(index, first);
        if (this.notLoaded) {
            return new OrganizationAccountExpression(undefined, this.root, itemPath, this.notLoaded.withPath(itemPath));
        }
        return !this.present || index < 0 || index >= this.items.length
            ? new OrganizationAccountExpression(undefined, this.root, itemPath)
            : new OrganizationAccountExpression(this.items[index], this.root, itemPath);
    }
}

export class CheckoutIntentListExpression {
    constructor(
        private readonly items: readonly CheckoutIntent[],
        private readonly root = 'CheckoutIntent(null)',
        private readonly path = ExpressionPath.root('E.entity(<root>)', 'camelCase'),
        private readonly present = true,
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    static missing(root?: string, path = ExpressionPath.root('E.entity(<root>)', 'camelCase')): CheckoutIntentListExpression {
        return new CheckoutIntentListExpression([], root, path, false);
    }

    size(): ValueExpression<number> {
        if (this.notLoaded) return ValueExpression.notLoaded<number>(this.notLoaded.withPath(this.path.operation('size()')));
        return this.present
            ? new ValueExpression<number>(this.items.length)
            : ValueExpression.missing<number>();
    }

    first(): CheckoutIntentExpression {
        return this.item(0, true);
    }

    get(index: number): CheckoutIntentExpression {
        return this.item(index, false);
    }

    private item(index: number, first: boolean): CheckoutIntentExpression {
        const itemPath = this.path.index(index, first);
        if (this.notLoaded) {
            return new CheckoutIntentExpression(undefined, this.root, itemPath, this.notLoaded.withPath(itemPath));
        }
        return !this.present || index < 0 || index >= this.items.length
            ? new CheckoutIntentExpression(undefined, this.root, itemPath)
            : new CheckoutIntentExpression(this.items[index], this.root, itemPath);
    }
}

export class SubscriptionRecordListExpression {
    constructor(
        private readonly items: readonly SubscriptionRecord[],
        private readonly root = 'SubscriptionRecord(null)',
        private readonly path = ExpressionPath.root('E.entity(<root>)', 'camelCase'),
        private readonly present = true,
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    static missing(root?: string, path = ExpressionPath.root('E.entity(<root>)', 'camelCase')): SubscriptionRecordListExpression {
        return new SubscriptionRecordListExpression([], root, path, false);
    }

    size(): ValueExpression<number> {
        if (this.notLoaded) return ValueExpression.notLoaded<number>(this.notLoaded.withPath(this.path.operation('size()')));
        return this.present
            ? new ValueExpression<number>(this.items.length)
            : ValueExpression.missing<number>();
    }

    first(): SubscriptionRecordExpression {
        return this.item(0, true);
    }

    get(index: number): SubscriptionRecordExpression {
        return this.item(index, false);
    }

    private item(index: number, first: boolean): SubscriptionRecordExpression {
        const itemPath = this.path.index(index, first);
        if (this.notLoaded) {
            return new SubscriptionRecordExpression(undefined, this.root, itemPath, this.notLoaded.withPath(itemPath));
        }
        return !this.present || index < 0 || index >= this.items.length
            ? new SubscriptionRecordExpression(undefined, this.root, itemPath)
            : new SubscriptionRecordExpression(this.items[index], this.root, itemPath);
    }
}

export class OrganizationEntitlementListExpression {
    constructor(
        private readonly items: readonly OrganizationEntitlement[],
        private readonly root = 'OrganizationEntitlement(null)',
        private readonly path = ExpressionPath.root('E.entity(<root>)', 'camelCase'),
        private readonly present = true,
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    static missing(root?: string, path = ExpressionPath.root('E.entity(<root>)', 'camelCase')): OrganizationEntitlementListExpression {
        return new OrganizationEntitlementListExpression([], root, path, false);
    }

    size(): ValueExpression<number> {
        if (this.notLoaded) return ValueExpression.notLoaded<number>(this.notLoaded.withPath(this.path.operation('size()')));
        return this.present
            ? new ValueExpression<number>(this.items.length)
            : ValueExpression.missing<number>();
    }

    first(): OrganizationEntitlementExpression {
        return this.item(0, true);
    }

    get(index: number): OrganizationEntitlementExpression {
        return this.item(index, false);
    }

    private item(index: number, first: boolean): OrganizationEntitlementExpression {
        const itemPath = this.path.index(index, first);
        if (this.notLoaded) {
            return new OrganizationEntitlementExpression(undefined, this.root, itemPath, this.notLoaded.withPath(itemPath));
        }
        return !this.present || index < 0 || index >= this.items.length
            ? new OrganizationEntitlementExpression(undefined, this.root, itemPath)
            : new OrganizationEntitlementExpression(this.items[index], this.root, itemPath);
    }
}

export class WebhookReceiptListExpression {
    constructor(
        private readonly items: readonly WebhookReceipt[],
        private readonly root = 'WebhookReceipt(null)',
        private readonly path = ExpressionPath.root('E.entity(<root>)', 'camelCase'),
        private readonly present = true,
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    static missing(root?: string, path = ExpressionPath.root('E.entity(<root>)', 'camelCase')): WebhookReceiptListExpression {
        return new WebhookReceiptListExpression([], root, path, false);
    }

    size(): ValueExpression<number> {
        if (this.notLoaded) return ValueExpression.notLoaded<number>(this.notLoaded.withPath(this.path.operation('size()')));
        return this.present
            ? new ValueExpression<number>(this.items.length)
            : ValueExpression.missing<number>();
    }

    first(): WebhookReceiptExpression {
        return this.item(0, true);
    }

    get(index: number): WebhookReceiptExpression {
        return this.item(index, false);
    }

    private item(index: number, first: boolean): WebhookReceiptExpression {
        const itemPath = this.path.index(index, first);
        if (this.notLoaded) {
            return new WebhookReceiptExpression(undefined, this.root, itemPath, this.notLoaded.withPath(itemPath));
        }
        return !this.present || index < 0 || index >= this.items.length
            ? new WebhookReceiptExpression(undefined, this.root, itemPath)
            : new WebhookReceiptExpression(this.items[index], this.root, itemPath);
    }
}

export class CommandStateListExpression {
    constructor(
        private readonly items: readonly CommandState[],
        private readonly root = 'CommandState(null)',
        private readonly path = ExpressionPath.root('E.entity(<root>)', 'camelCase'),
        private readonly present = true,
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    static missing(root?: string, path = ExpressionPath.root('E.entity(<root>)', 'camelCase')): CommandStateListExpression {
        return new CommandStateListExpression([], root, path, false);
    }

    size(): ValueExpression<number> {
        if (this.notLoaded) return ValueExpression.notLoaded<number>(this.notLoaded.withPath(this.path.operation('size()')));
        return this.present
            ? new ValueExpression<number>(this.items.length)
            : ValueExpression.missing<number>();
    }

    first(): CommandStateExpression {
        return this.item(0, true);
    }

    get(index: number): CommandStateExpression {
        return this.item(index, false);
    }

    private item(index: number, first: boolean): CommandStateExpression {
        const itemPath = this.path.index(index, first);
        if (this.notLoaded) {
            return new CommandStateExpression(undefined, this.root, itemPath, this.notLoaded.withPath(itemPath));
        }
        return !this.present || index < 0 || index >= this.items.length
            ? new CommandStateExpression(undefined, this.root, itemPath)
            : new CommandStateExpression(this.items[index], this.root, itemPath);
    }
}

export class CancellationCommandListExpression {
    constructor(
        private readonly items: readonly CancellationCommand[],
        private readonly root = 'CancellationCommand(null)',
        private readonly path = ExpressionPath.root('E.entity(<root>)', 'camelCase'),
        private readonly present = true,
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    static missing(root?: string, path = ExpressionPath.root('E.entity(<root>)', 'camelCase')): CancellationCommandListExpression {
        return new CancellationCommandListExpression([], root, path, false);
    }

    size(): ValueExpression<number> {
        if (this.notLoaded) return ValueExpression.notLoaded<number>(this.notLoaded.withPath(this.path.operation('size()')));
        return this.present
            ? new ValueExpression<number>(this.items.length)
            : ValueExpression.missing<number>();
    }

    first(): CancellationCommandExpression {
        return this.item(0, true);
    }

    get(index: number): CancellationCommandExpression {
        return this.item(index, false);
    }

    private item(index: number, first: boolean): CancellationCommandExpression {
        const itemPath = this.path.index(index, first);
        if (this.notLoaded) {
            return new CancellationCommandExpression(undefined, this.root, itemPath, this.notLoaded.withPath(itemPath));
        }
        return !this.present || index < 0 || index >= this.items.length
            ? new CancellationCommandExpression(undefined, this.root, itemPath)
            : new CancellationCommandExpression(this.items[index], this.root, itemPath);
    }
}

export class E {
    static billingPlatform(
        value: BillingPlatform | null | undefined,
    ): BillingPlatformExpression {
        return new BillingPlatformExpression(
            value, 'BillingPlatform', ExpressionPath.root('E.billingPlatform(<root>)', 'camelCase'),
        );
    }

    static planTier(
        value: PlanTier | null | undefined,
    ): PlanTierExpression {
        return new PlanTierExpression(
            value, 'PlanTier', ExpressionPath.root('E.planTier(<root>)', 'camelCase'),
        );
    }

    static checkoutState(
        value: CheckoutState | null | undefined,
    ): CheckoutStateExpression {
        return new CheckoutStateExpression(
            value, 'CheckoutState', ExpressionPath.root('E.checkoutState(<root>)', 'camelCase'),
        );
    }

    static organizationAccount(
        value: OrganizationAccount | null | undefined,
    ): OrganizationAccountExpression {
        return new OrganizationAccountExpression(
            value, 'OrganizationAccount', ExpressionPath.root('E.organizationAccount(<root>)', 'camelCase'),
        );
    }

    static checkoutIntent(
        value: CheckoutIntent | null | undefined,
    ): CheckoutIntentExpression {
        return new CheckoutIntentExpression(
            value, 'CheckoutIntent', ExpressionPath.root('E.checkoutIntent(<root>)', 'camelCase'),
        );
    }

    static subscriptionRecord(
        value: SubscriptionRecord | null | undefined,
    ): SubscriptionRecordExpression {
        return new SubscriptionRecordExpression(
            value, 'SubscriptionRecord', ExpressionPath.root('E.subscriptionRecord(<root>)', 'camelCase'),
        );
    }

    static organizationEntitlement(
        value: OrganizationEntitlement | null | undefined,
    ): OrganizationEntitlementExpression {
        return new OrganizationEntitlementExpression(
            value, 'OrganizationEntitlement', ExpressionPath.root('E.organizationEntitlement(<root>)', 'camelCase'),
        );
    }

    static webhookReceipt(
        value: WebhookReceipt | null | undefined,
    ): WebhookReceiptExpression {
        return new WebhookReceiptExpression(
            value, 'WebhookReceipt', ExpressionPath.root('E.webhookReceipt(<root>)', 'camelCase'),
        );
    }

    static commandState(
        value: CommandState | null | undefined,
    ): CommandStateExpression {
        return new CommandStateExpression(
            value, 'CommandState', ExpressionPath.root('E.commandState(<root>)', 'camelCase'),
        );
    }

    static cancellationCommand(
        value: CancellationCommand | null | undefined,
    ): CancellationCommandExpression {
        return new CancellationCommandExpression(
            value, 'CancellationCommand', ExpressionPath.root('E.cancellationCommand(<root>)', 'camelCase'),
        );
    }
}