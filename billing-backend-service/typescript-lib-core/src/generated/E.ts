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
import { UsageWindow } from './models/UsageWindow';
import { UsageOperation } from './models/UsageOperation';
import { StorageAccount } from './models/StorageAccount';
import { StoredAsset } from './models/StoredAsset';
import { RefundRequest } from './models/RefundRequest';
import { PlanChangeCommand } from './models/PlanChangeCommand';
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

    usageWindowList(): UsageWindowListExpression {
        const path = this.path.member('usage_window_list', 'usageWindowList');
        if (this.notLoaded) {
            return new UsageWindowListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return UsageWindowListExpression.missing(this.root, path);
        if (!this.value.isLoaded('usageWindowList')) {
            return new UsageWindowListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'usage_window_list'));
        }
        return new UsageWindowListExpression(
            this.value.usageWindowList(), this.root, path,
        );
    }

    usageOperationList(): UsageOperationListExpression {
        const path = this.path.member('usage_operation_list', 'usageOperationList');
        if (this.notLoaded) {
            return new UsageOperationListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return UsageOperationListExpression.missing(this.root, path);
        if (!this.value.isLoaded('usageOperationList')) {
            return new UsageOperationListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'usage_operation_list'));
        }
        return new UsageOperationListExpression(
            this.value.usageOperationList(), this.root, path,
        );
    }

    storageAccountList(): StorageAccountListExpression {
        const path = this.path.member('storage_account_list', 'storageAccountList');
        if (this.notLoaded) {
            return new StorageAccountListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return StorageAccountListExpression.missing(this.root, path);
        if (!this.value.isLoaded('storageAccountList')) {
            return new StorageAccountListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'storage_account_list'));
        }
        return new StorageAccountListExpression(
            this.value.storageAccountList(), this.root, path,
        );
    }

    storedAssetList(): StoredAssetListExpression {
        const path = this.path.member('stored_asset_list', 'storedAssetList');
        if (this.notLoaded) {
            return new StoredAssetListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return StoredAssetListExpression.missing(this.root, path);
        if (!this.value.isLoaded('storedAssetList')) {
            return new StoredAssetListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'stored_asset_list'));
        }
        return new StoredAssetListExpression(
            this.value.storedAssetList(), this.root, path,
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

    refundRequestList(): RefundRequestListExpression {
        const path = this.path.member('refund_request_list', 'refundRequestList');
        if (this.notLoaded) {
            return new RefundRequestListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return RefundRequestListExpression.missing(this.root, path);
        if (!this.value.isLoaded('refundRequestList')) {
            return new RefundRequestListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'refund_request_list'));
        }
        return new RefundRequestListExpression(
            this.value.refundRequestList(), this.root, path,
        );
    }

    planChangeCommandList(): PlanChangeCommandListExpression {
        const path = this.path.member('plan_change_command_list', 'planChangeCommandList');
        if (this.notLoaded) {
            return new PlanChangeCommandListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return PlanChangeCommandListExpression.missing(this.root, path);
        if (!this.value.isLoaded('planChangeCommandList')) {
            return new PlanChangeCommandListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'plan_change_command_list'));
        }
        return new PlanChangeCommandListExpression(
            this.value.planChangeCommandList(), this.root, path,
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

    providerClosedFlag(): ValueExpression<boolean | null> {
        const path = this.path.member('provider_closed_flag', 'providerClosedFlag');
        if (this.notLoaded) return ValueExpression.notLoaded<boolean | null>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<boolean | null>();
        if (!this.value.isLoaded('providerClosedFlag')) {
            return ValueExpression.notLoaded<boolean | null>(
                new TeaQLNotLoadedError(path.markMissing(), 'provider_closed_flag'),
            );
        }
        return new ValueExpression<boolean | null>(this.value.providerClosedFlag);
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

    refundRequestList(): RefundRequestListExpression {
        const path = this.path.member('refund_request_list', 'refundRequestList');
        if (this.notLoaded) {
            return new RefundRequestListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return RefundRequestListExpression.missing(this.root, path);
        if (!this.value.isLoaded('refundRequestList')) {
            return new RefundRequestListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'refund_request_list'));
        }
        return new RefundRequestListExpression(
            this.value.refundRequestList(), this.root, path,
        );
    }

    planChangeCommandList(): PlanChangeCommandListExpression {
        const path = this.path.member('plan_change_command_list', 'planChangeCommandList');
        if (this.notLoaded) {
            return new PlanChangeCommandListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return PlanChangeCommandListExpression.missing(this.root, path);
        if (!this.value.isLoaded('planChangeCommandList')) {
            return new PlanChangeCommandListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'plan_change_command_list'));
        }
        return new PlanChangeCommandListExpression(
            this.value.planChangeCommandList(), this.root, path,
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

    allowanceAnchor(): ValueExpression<string | null> {
        const path = this.path.member('allowance_anchor', 'allowanceAnchor');
        if (this.notLoaded) return ValueExpression.notLoaded<string | null>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | null>();
        if (!this.value.isLoaded('allowanceAnchor')) {
            return ValueExpression.notLoaded<string | null>(
                new TeaQLNotLoadedError(path.markMissing(), 'allowance_anchor'),
            );
        }
        return new ValueExpression<string | null>(this.value.allowanceAnchor);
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

export class UsageWindowExpression {
    constructor(
        private readonly value: UsageWindow | null | undefined,
        private readonly root = 'UsageWindow(null)',
        private readonly path = ExpressionPath.root('E.usageWindow(<root>)', 'camelCase'),
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    eval(): UsageWindow | null | undefined {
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

    windowKey(): ValueExpression<string> {
        const path = this.path.member('window_key', 'windowKey');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('windowKey')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'window_key'),
            );
        }
        return new ValueExpression<string>(this.value.windowKey);
    }

    periodStart(): ValueExpression<string> {
        const path = this.path.member('period_start', 'periodStart');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('periodStart')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'period_start'),
            );
        }
        return new ValueExpression<string>(this.value.periodStart);
    }

    periodEnd(): ValueExpression<string> {
        const path = this.path.member('period_end', 'periodEnd');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('periodEnd')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'period_end'),
            );
        }
        return new ValueExpression<string>(this.value.periodEnd);
    }

    chargedUnits(): ValueExpression<number> {
        const path = this.path.member('charged_units', 'chargedUnits');
        if (this.notLoaded) return ValueExpression.notLoaded<number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<number>();
        if (!this.value.isLoaded('chargedUnits')) {
            return ValueExpression.notLoaded<number>(
                new TeaQLNotLoadedError(path.markMissing(), 'charged_units'),
            );
        }
        const error = integer32Error(this.value.chargedUnits, 'UsageWindow', 'charged_units');
        if (error) return ValueExpression.invalid<number>(error);
        return new ValueExpression<number>(this.value.chargedUnits);
    }

    reservedUnits(): ValueExpression<number> {
        const path = this.path.member('reserved_units', 'reservedUnits');
        if (this.notLoaded) return ValueExpression.notLoaded<number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<number>();
        if (!this.value.isLoaded('reservedUnits')) {
            return ValueExpression.notLoaded<number>(
                new TeaQLNotLoadedError(path.markMissing(), 'reserved_units'),
            );
        }
        const error = integer32Error(this.value.reservedUnits, 'UsageWindow', 'reserved_units');
        if (error) return ValueExpression.invalid<number>(error);
        return new ValueExpression<number>(this.value.reservedUnits);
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

    usageOperationList(): UsageOperationListExpression {
        const path = this.path.member('usage_operation_list', 'usageOperationList');
        if (this.notLoaded) {
            return new UsageOperationListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return UsageOperationListExpression.missing(this.root, path);
        if (!this.value.isLoaded('usageOperationList')) {
            return new UsageOperationListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'usage_operation_list'));
        }
        return new UsageOperationListExpression(
            this.value.usageOperationList(), this.root, path,
        );
    }
}

export class UsageOperationExpression {
    constructor(
        private readonly value: UsageOperation | null | undefined,
        private readonly root = 'UsageOperation(null)',
        private readonly path = ExpressionPath.root('E.usageOperation(<root>)', 'camelCase'),
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    eval(): UsageOperation | null | undefined {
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

    requestFingerprint(): ValueExpression<string> {
        const path = this.path.member('request_fingerprint', 'requestFingerprint');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('requestFingerprint')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'request_fingerprint'),
            );
        }
        return new ValueExpression<string>(this.value.requestFingerprint);
    }

    operationKind(): ValueExpression<string> {
        const path = this.path.member('operation_kind', 'operationKind');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('operationKind')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'operation_kind'),
            );
        }
        return new ValueExpression<string>(this.value.operationKind);
    }

    operationStatus(): ValueExpression<string> {
        const path = this.path.member('operation_status', 'operationStatus');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('operationStatus')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'operation_status'),
            );
        }
        return new ValueExpression<string>(this.value.operationStatus);
    }

    policyRevision(): ValueExpression<string> {
        const path = this.path.member('policy_revision', 'policyRevision');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('policyRevision')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'policy_revision'),
            );
        }
        return new ValueExpression<string>(this.value.policyRevision);
    }

    inputWeight(): ValueExpression<number> {
        const path = this.path.member('input_weight', 'inputWeight');
        if (this.notLoaded) return ValueExpression.notLoaded<number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<number>();
        if (!this.value.isLoaded('inputWeight')) {
            return ValueExpression.notLoaded<number>(
                new TeaQLNotLoadedError(path.markMissing(), 'input_weight'),
            );
        }
        const error = integer32Error(this.value.inputWeight, 'UsageOperation', 'input_weight');
        if (error) return ValueExpression.invalid<number>(error);
        return new ValueExpression<number>(this.value.inputWeight);
    }

    outputWeight(): ValueExpression<number> {
        const path = this.path.member('output_weight', 'outputWeight');
        if (this.notLoaded) return ValueExpression.notLoaded<number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<number>();
        if (!this.value.isLoaded('outputWeight')) {
            return ValueExpression.notLoaded<number>(
                new TeaQLNotLoadedError(path.markMissing(), 'output_weight'),
            );
        }
        const error = integer32Error(this.value.outputWeight, 'UsageOperation', 'output_weight');
        if (error) return ValueExpression.invalid<number>(error);
        return new ValueExpression<number>(this.value.outputWeight);
    }

    reservedUnits(): ValueExpression<number> {
        const path = this.path.member('reserved_units', 'reservedUnits');
        if (this.notLoaded) return ValueExpression.notLoaded<number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<number>();
        if (!this.value.isLoaded('reservedUnits')) {
            return ValueExpression.notLoaded<number>(
                new TeaQLNotLoadedError(path.markMissing(), 'reserved_units'),
            );
        }
        const error = integer32Error(this.value.reservedUnits, 'UsageOperation', 'reserved_units');
        if (error) return ValueExpression.invalid<number>(error);
        return new ValueExpression<number>(this.value.reservedUnits);
    }

    chargedUnits(): ValueExpression<number> {
        const path = this.path.member('charged_units', 'chargedUnits');
        if (this.notLoaded) return ValueExpression.notLoaded<number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<number>();
        if (!this.value.isLoaded('chargedUnits')) {
            return ValueExpression.notLoaded<number>(
                new TeaQLNotLoadedError(path.markMissing(), 'charged_units'),
            );
        }
        const error = integer32Error(this.value.chargedUnits, 'UsageOperation', 'charged_units');
        if (error) return ValueExpression.invalid<number>(error);
        return new ValueExpression<number>(this.value.chargedUnits);
    }

    inputUnits(): ValueExpression<number> {
        const path = this.path.member('input_units', 'inputUnits');
        if (this.notLoaded) return ValueExpression.notLoaded<number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<number>();
        if (!this.value.isLoaded('inputUnits')) {
            return ValueExpression.notLoaded<number>(
                new TeaQLNotLoadedError(path.markMissing(), 'input_units'),
            );
        }
        const error = integer32Error(this.value.inputUnits, 'UsageOperation', 'input_units');
        if (error) return ValueExpression.invalid<number>(error);
        return new ValueExpression<number>(this.value.inputUnits);
    }

    outputUnits(): ValueExpression<number> {
        const path = this.path.member('output_units', 'outputUnits');
        if (this.notLoaded) return ValueExpression.notLoaded<number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<number>();
        if (!this.value.isLoaded('outputUnits')) {
            return ValueExpression.notLoaded<number>(
                new TeaQLNotLoadedError(path.markMissing(), 'output_units'),
            );
        }
        const error = integer32Error(this.value.outputUnits, 'UsageOperation', 'output_units');
        if (error) return ValueExpression.invalid<number>(error);
        return new ValueExpression<number>(this.value.outputUnits);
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

    usageWindowId(): ValueExpression<string | number> {
        const path = this.path.member('usage_window', 'usageWindowId');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('usageWindow')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'usage_window'),
            );
        }
        const reference = this.value.usageWindow;
        return new ValueExpression<string | number>(
            reference instanceof UsageWindow
                ? reference.id : reference as string | number | undefined,
        );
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

    usageWindow(): UsageWindowExpression {
        const path = this.path.member('usage_window', 'usageWindow');
        if (this.notLoaded) {
            return new UsageWindowExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new UsageWindowExpression(undefined, this.root, path);
        if (!this.value.isLoaded('usageWindow')) {
            return new UsageWindowExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'usage_window'));
        }
        const relation = this.value.usageWindow;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof UsageWindow)) {
            return new UsageWindowExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'usage_window'));
        }
        const target = relation instanceof UsageWindow ? relation : undefined;
        return new UsageWindowExpression(target, this.root, path);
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

}

export class StorageAccountExpression {
    constructor(
        private readonly value: StorageAccount | null | undefined,
        private readonly root = 'StorageAccount(null)',
        private readonly path = ExpressionPath.root('E.storageAccount(<root>)', 'camelCase'),
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    eval(): StorageAccount | null | undefined {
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

    occupiedBytes(): ValueExpression<number> {
        const path = this.path.member('occupied_bytes', 'occupiedBytes');
        if (this.notLoaded) return ValueExpression.notLoaded<number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<number>();
        if (!this.value.isLoaded('occupiedBytes')) {
            return ValueExpression.notLoaded<number>(
                new TeaQLNotLoadedError(path.markMissing(), 'occupied_bytes'),
            );
        }
        const error = integer32Error(this.value.occupiedBytes, 'StorageAccount', 'occupied_bytes');
        if (error) return ValueExpression.invalid<number>(error);
        return new ValueExpression<number>(this.value.occupiedBytes);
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

    storedAssetList(): StoredAssetListExpression {
        const path = this.path.member('stored_asset_list', 'storedAssetList');
        if (this.notLoaded) {
            return new StoredAssetListExpression([], this.root, path, false, this.notLoaded.withPath(path));
        }
        if (!this.value) return StoredAssetListExpression.missing(this.root, path);
        if (!this.value.isLoaded('storedAssetList')) {
            return new StoredAssetListExpression([], this.root, path, false,
                new TeaQLNotLoadedError(path.markMissing(), 'stored_asset_list'));
        }
        return new StoredAssetListExpression(
            this.value.storedAssetList(), this.root, path,
        );
    }
}

export class StoredAssetExpression {
    constructor(
        private readonly value: StoredAsset | null | undefined,
        private readonly root = 'StoredAsset(null)',
        private readonly path = ExpressionPath.root('E.storedAsset(<root>)', 'camelCase'),
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    eval(): StoredAsset | null | undefined {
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

    objectKey(): ValueExpression<string> {
        const path = this.path.member('object_key', 'objectKey');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('objectKey')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'object_key'),
            );
        }
        return new ValueExpression<string>(this.value.objectKey);
    }

    contentKind(): ValueExpression<string> {
        const path = this.path.member('content_kind', 'contentKind');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('contentKind')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'content_kind'),
            );
        }
        return new ValueExpression<string>(this.value.contentKind);
    }

    byteCount(): ValueExpression<number> {
        const path = this.path.member('byte_count', 'byteCount');
        if (this.notLoaded) return ValueExpression.notLoaded<number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<number>();
        if (!this.value.isLoaded('byteCount')) {
            return ValueExpression.notLoaded<number>(
                new TeaQLNotLoadedError(path.markMissing(), 'byte_count'),
            );
        }
        const error = integer32Error(this.value.byteCount, 'StoredAsset', 'byte_count');
        if (error) return ValueExpression.invalid<number>(error);
        return new ValueExpression<number>(this.value.byteCount);
    }

    retentionState(): ValueExpression<string> {
        const path = this.path.member('retention_state', 'retentionState');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('retentionState')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'retention_state'),
            );
        }
        return new ValueExpression<string>(this.value.retentionState);
    }

    recoverUntil(): ValueExpression<string | null> {
        const path = this.path.member('recover_until', 'recoverUntil');
        if (this.notLoaded) return ValueExpression.notLoaded<string | null>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | null>();
        if (!this.value.isLoaded('recoverUntil')) {
            return ValueExpression.notLoaded<string | null>(
                new TeaQLNotLoadedError(path.markMissing(), 'recover_until'),
            );
        }
        return new ValueExpression<string | null>(this.value.recoverUntil);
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

    storageAccountId(): ValueExpression<string | number> {
        const path = this.path.member('storage_account', 'storageAccountId');
        if (this.notLoaded) return ValueExpression.notLoaded<string | number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | number>();
        if (!this.value.isLoaded('storageAccount')) {
            return ValueExpression.notLoaded<string | number>(
                new TeaQLNotLoadedError(path.markMissing(), 'storage_account'),
            );
        }
        const reference = this.value.storageAccount;
        return new ValueExpression<string | number>(
            reference instanceof StorageAccount
                ? reference.id : reference as string | number | undefined,
        );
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

    storageAccount(): StorageAccountExpression {
        const path = this.path.member('storage_account', 'storageAccount');
        if (this.notLoaded) {
            return new StorageAccountExpression(undefined, this.root, path, this.notLoaded.withPath(path));
        }
        if (!this.value) return new StorageAccountExpression(undefined, this.root, path);
        if (!this.value.isLoaded('storageAccount')) {
            return new StorageAccountExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'storage_account'));
        }
        const relation = this.value.storageAccount;
        // An available FK is not an eagerly loaded relation. Keep the FK
        // readable through the Id accessor, without fabricating a child object.
        if (relation != null && !(relation instanceof StorageAccount)) {
            return new StorageAccountExpression(undefined, this.root, path,
                new TeaQLNotLoadedError(path.markMissing(), 'storage_account'));
        }
        const target = relation instanceof StorageAccount ? relation : undefined;
        return new StorageAccountExpression(target, this.root, path);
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

}

export class RefundRequestExpression {
    constructor(
        private readonly value: RefundRequest | null | undefined,
        private readonly root = 'RefundRequest(null)',
        private readonly path = ExpressionPath.root('E.refundRequest(<root>)', 'camelCase'),
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    eval(): RefundRequest | null | undefined {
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

    requestKey(): ValueExpression<string> {
        const path = this.path.member('request_key', 'requestKey');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('requestKey')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'request_key'),
            );
        }
        return new ValueExpression<string>(this.value.requestKey);
    }

    receivedAt(): ValueExpression<string> {
        const path = this.path.member('received_at', 'receivedAt');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('receivedAt')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'received_at'),
            );
        }
        return new ValueExpression<string>(this.value.receivedAt);
    }

    amountMinor(): ValueExpression<number> {
        const path = this.path.member('amount_minor', 'amountMinor');
        if (this.notLoaded) return ValueExpression.notLoaded<number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<number>();
        if (!this.value.isLoaded('amountMinor')) {
            return ValueExpression.notLoaded<number>(
                new TeaQLNotLoadedError(path.markMissing(), 'amount_minor'),
            );
        }
        const error = integer32Error(this.value.amountMinor, 'RefundRequest', 'amount_minor');
        if (error) return ValueExpression.invalid<number>(error);
        return new ValueExpression<number>(this.value.amountMinor);
    }

    currencyCode(): ValueExpression<string> {
        const path = this.path.member('currency_code', 'currencyCode');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('currencyCode')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'currency_code'),
            );
        }
        return new ValueExpression<string>(this.value.currencyCode);
    }

    refundStatus(): ValueExpression<string> {
        const path = this.path.member('refund_status', 'refundStatus');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('refundStatus')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'refund_status'),
            );
        }
        return new ValueExpression<string>(this.value.refundStatus);
    }

    providerAdjustmentKey(): ValueExpression<string | null> {
        const path = this.path.member('provider_adjustment_key', 'providerAdjustmentKey');
        if (this.notLoaded) return ValueExpression.notLoaded<string | null>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | null>();
        if (!this.value.isLoaded('providerAdjustmentKey')) {
            return ValueExpression.notLoaded<string | null>(
                new TeaQLNotLoadedError(path.markMissing(), 'provider_adjustment_key'),
            );
        }
        return new ValueExpression<string | null>(this.value.providerAdjustmentKey);
    }

    lastTransitionAt(): ValueExpression<string> {
        const path = this.path.member('last_transition_at', 'lastTransitionAt');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('lastTransitionAt')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'last_transition_at'),
            );
        }
        return new ValueExpression<string>(this.value.lastTransitionAt);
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

}

export class PlanChangeCommandExpression {
    constructor(
        private readonly value: PlanChangeCommand | null | undefined,
        private readonly root = 'PlanChangeCommand(null)',
        private readonly path = ExpressionPath.root('E.planChangeCommand(<root>)', 'camelCase'),
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    eval(): PlanChangeCommand | null | undefined {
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

    fromPriceKey(): ValueExpression<string> {
        const path = this.path.member('from_price_key', 'fromPriceKey');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('fromPriceKey')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'from_price_key'),
            );
        }
        return new ValueExpression<string>(this.value.fromPriceKey);
    }

    targetPriceKey(): ValueExpression<string> {
        const path = this.path.member('target_price_key', 'targetPriceKey');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('targetPriceKey')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'target_price_key'),
            );
        }
        return new ValueExpression<string>(this.value.targetPriceKey);
    }

    effectiveAt(): ValueExpression<string> {
        const path = this.path.member('effective_at', 'effectiveAt');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('effectiveAt')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'effective_at'),
            );
        }
        return new ValueExpression<string>(this.value.effectiveAt);
    }

    changeStatus(): ValueExpression<string> {
        const path = this.path.member('change_status', 'changeStatus');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('changeStatus')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'change_status'),
            );
        }
        return new ValueExpression<string>(this.value.changeStatus);
    }

    providerTransactionKey(): ValueExpression<string | null> {
        const path = this.path.member('provider_transaction_key', 'providerTransactionKey');
        if (this.notLoaded) return ValueExpression.notLoaded<string | null>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string | null>();
        if (!this.value.isLoaded('providerTransactionKey')) {
            return ValueExpression.notLoaded<string | null>(
                new TeaQLNotLoadedError(path.markMissing(), 'provider_transaction_key'),
            );
        }
        return new ValueExpression<string | null>(this.value.providerTransactionKey);
    }

    paidUntil(): ValueExpression<string> {
        const path = this.path.member('paid_until', 'paidUntil');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('paidUntil')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'paid_until'),
            );
        }
        return new ValueExpression<string>(this.value.paidUntil);
    }

    expectedUntil(): ValueExpression<string> {
        const path = this.path.member('expected_until', 'expectedUntil');
        if (this.notLoaded) return ValueExpression.notLoaded<string>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<string>();
        if (!this.value.isLoaded('expectedUntil')) {
            return ValueExpression.notLoaded<string>(
                new TeaQLNotLoadedError(path.markMissing(), 'expected_until'),
            );
        }
        return new ValueExpression<string>(this.value.expectedUntil);
    }

    expectedAmountMinor(): ValueExpression<number> {
        const path = this.path.member('expected_amount_minor', 'expectedAmountMinor');
        if (this.notLoaded) return ValueExpression.notLoaded<number>(this.notLoaded.withPath(path));
        if (!this.value) return ValueExpression.missing<number>();
        if (!this.value.isLoaded('expectedAmountMinor')) {
            return ValueExpression.notLoaded<number>(
                new TeaQLNotLoadedError(path.markMissing(), 'expected_amount_minor'),
            );
        }
        const error = integer32Error(this.value.expectedAmountMinor, 'PlanChangeCommand', 'expected_amount_minor');
        if (error) return ValueExpression.invalid<number>(error);
        return new ValueExpression<number>(this.value.expectedAmountMinor);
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

export class UsageWindowListExpression {
    constructor(
        private readonly items: readonly UsageWindow[],
        private readonly root = 'UsageWindow(null)',
        private readonly path = ExpressionPath.root('E.entity(<root>)', 'camelCase'),
        private readonly present = true,
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    static missing(root?: string, path = ExpressionPath.root('E.entity(<root>)', 'camelCase')): UsageWindowListExpression {
        return new UsageWindowListExpression([], root, path, false);
    }

    size(): ValueExpression<number> {
        if (this.notLoaded) return ValueExpression.notLoaded<number>(this.notLoaded.withPath(this.path.operation('size()')));
        return this.present
            ? new ValueExpression<number>(this.items.length)
            : ValueExpression.missing<number>();
    }

    first(): UsageWindowExpression {
        return this.item(0, true);
    }

    get(index: number): UsageWindowExpression {
        return this.item(index, false);
    }

    private item(index: number, first: boolean): UsageWindowExpression {
        const itemPath = this.path.index(index, first);
        if (this.notLoaded) {
            return new UsageWindowExpression(undefined, this.root, itemPath, this.notLoaded.withPath(itemPath));
        }
        return !this.present || index < 0 || index >= this.items.length
            ? new UsageWindowExpression(undefined, this.root, itemPath)
            : new UsageWindowExpression(this.items[index], this.root, itemPath);
    }
}

export class UsageOperationListExpression {
    constructor(
        private readonly items: readonly UsageOperation[],
        private readonly root = 'UsageOperation(null)',
        private readonly path = ExpressionPath.root('E.entity(<root>)', 'camelCase'),
        private readonly present = true,
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    static missing(root?: string, path = ExpressionPath.root('E.entity(<root>)', 'camelCase')): UsageOperationListExpression {
        return new UsageOperationListExpression([], root, path, false);
    }

    size(): ValueExpression<number> {
        if (this.notLoaded) return ValueExpression.notLoaded<number>(this.notLoaded.withPath(this.path.operation('size()')));
        return this.present
            ? new ValueExpression<number>(this.items.length)
            : ValueExpression.missing<number>();
    }

    first(): UsageOperationExpression {
        return this.item(0, true);
    }

    get(index: number): UsageOperationExpression {
        return this.item(index, false);
    }

    private item(index: number, first: boolean): UsageOperationExpression {
        const itemPath = this.path.index(index, first);
        if (this.notLoaded) {
            return new UsageOperationExpression(undefined, this.root, itemPath, this.notLoaded.withPath(itemPath));
        }
        return !this.present || index < 0 || index >= this.items.length
            ? new UsageOperationExpression(undefined, this.root, itemPath)
            : new UsageOperationExpression(this.items[index], this.root, itemPath);
    }
}

export class StorageAccountListExpression {
    constructor(
        private readonly items: readonly StorageAccount[],
        private readonly root = 'StorageAccount(null)',
        private readonly path = ExpressionPath.root('E.entity(<root>)', 'camelCase'),
        private readonly present = true,
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    static missing(root?: string, path = ExpressionPath.root('E.entity(<root>)', 'camelCase')): StorageAccountListExpression {
        return new StorageAccountListExpression([], root, path, false);
    }

    size(): ValueExpression<number> {
        if (this.notLoaded) return ValueExpression.notLoaded<number>(this.notLoaded.withPath(this.path.operation('size()')));
        return this.present
            ? new ValueExpression<number>(this.items.length)
            : ValueExpression.missing<number>();
    }

    first(): StorageAccountExpression {
        return this.item(0, true);
    }

    get(index: number): StorageAccountExpression {
        return this.item(index, false);
    }

    private item(index: number, first: boolean): StorageAccountExpression {
        const itemPath = this.path.index(index, first);
        if (this.notLoaded) {
            return new StorageAccountExpression(undefined, this.root, itemPath, this.notLoaded.withPath(itemPath));
        }
        return !this.present || index < 0 || index >= this.items.length
            ? new StorageAccountExpression(undefined, this.root, itemPath)
            : new StorageAccountExpression(this.items[index], this.root, itemPath);
    }
}

export class StoredAssetListExpression {
    constructor(
        private readonly items: readonly StoredAsset[],
        private readonly root = 'StoredAsset(null)',
        private readonly path = ExpressionPath.root('E.entity(<root>)', 'camelCase'),
        private readonly present = true,
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    static missing(root?: string, path = ExpressionPath.root('E.entity(<root>)', 'camelCase')): StoredAssetListExpression {
        return new StoredAssetListExpression([], root, path, false);
    }

    size(): ValueExpression<number> {
        if (this.notLoaded) return ValueExpression.notLoaded<number>(this.notLoaded.withPath(this.path.operation('size()')));
        return this.present
            ? new ValueExpression<number>(this.items.length)
            : ValueExpression.missing<number>();
    }

    first(): StoredAssetExpression {
        return this.item(0, true);
    }

    get(index: number): StoredAssetExpression {
        return this.item(index, false);
    }

    private item(index: number, first: boolean): StoredAssetExpression {
        const itemPath = this.path.index(index, first);
        if (this.notLoaded) {
            return new StoredAssetExpression(undefined, this.root, itemPath, this.notLoaded.withPath(itemPath));
        }
        return !this.present || index < 0 || index >= this.items.length
            ? new StoredAssetExpression(undefined, this.root, itemPath)
            : new StoredAssetExpression(this.items[index], this.root, itemPath);
    }
}

export class RefundRequestListExpression {
    constructor(
        private readonly items: readonly RefundRequest[],
        private readonly root = 'RefundRequest(null)',
        private readonly path = ExpressionPath.root('E.entity(<root>)', 'camelCase'),
        private readonly present = true,
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    static missing(root?: string, path = ExpressionPath.root('E.entity(<root>)', 'camelCase')): RefundRequestListExpression {
        return new RefundRequestListExpression([], root, path, false);
    }

    size(): ValueExpression<number> {
        if (this.notLoaded) return ValueExpression.notLoaded<number>(this.notLoaded.withPath(this.path.operation('size()')));
        return this.present
            ? new ValueExpression<number>(this.items.length)
            : ValueExpression.missing<number>();
    }

    first(): RefundRequestExpression {
        return this.item(0, true);
    }

    get(index: number): RefundRequestExpression {
        return this.item(index, false);
    }

    private item(index: number, first: boolean): RefundRequestExpression {
        const itemPath = this.path.index(index, first);
        if (this.notLoaded) {
            return new RefundRequestExpression(undefined, this.root, itemPath, this.notLoaded.withPath(itemPath));
        }
        return !this.present || index < 0 || index >= this.items.length
            ? new RefundRequestExpression(undefined, this.root, itemPath)
            : new RefundRequestExpression(this.items[index], this.root, itemPath);
    }
}

export class PlanChangeCommandListExpression {
    constructor(
        private readonly items: readonly PlanChangeCommand[],
        private readonly root = 'PlanChangeCommand(null)',
        private readonly path = ExpressionPath.root('E.entity(<root>)', 'camelCase'),
        private readonly present = true,
        private readonly notLoaded?: TeaQLNotLoadedError,
    ) {}

    static missing(root?: string, path = ExpressionPath.root('E.entity(<root>)', 'camelCase')): PlanChangeCommandListExpression {
        return new PlanChangeCommandListExpression([], root, path, false);
    }

    size(): ValueExpression<number> {
        if (this.notLoaded) return ValueExpression.notLoaded<number>(this.notLoaded.withPath(this.path.operation('size()')));
        return this.present
            ? new ValueExpression<number>(this.items.length)
            : ValueExpression.missing<number>();
    }

    first(): PlanChangeCommandExpression {
        return this.item(0, true);
    }

    get(index: number): PlanChangeCommandExpression {
        return this.item(index, false);
    }

    private item(index: number, first: boolean): PlanChangeCommandExpression {
        const itemPath = this.path.index(index, first);
        if (this.notLoaded) {
            return new PlanChangeCommandExpression(undefined, this.root, itemPath, this.notLoaded.withPath(itemPath));
        }
        return !this.present || index < 0 || index >= this.items.length
            ? new PlanChangeCommandExpression(undefined, this.root, itemPath)
            : new PlanChangeCommandExpression(this.items[index], this.root, itemPath);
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

    static usageWindow(
        value: UsageWindow | null | undefined,
    ): UsageWindowExpression {
        return new UsageWindowExpression(
            value, 'UsageWindow', ExpressionPath.root('E.usageWindow(<root>)', 'camelCase'),
        );
    }

    static usageOperation(
        value: UsageOperation | null | undefined,
    ): UsageOperationExpression {
        return new UsageOperationExpression(
            value, 'UsageOperation', ExpressionPath.root('E.usageOperation(<root>)', 'camelCase'),
        );
    }

    static storageAccount(
        value: StorageAccount | null | undefined,
    ): StorageAccountExpression {
        return new StorageAccountExpression(
            value, 'StorageAccount', ExpressionPath.root('E.storageAccount(<root>)', 'camelCase'),
        );
    }

    static storedAsset(
        value: StoredAsset | null | undefined,
    ): StoredAssetExpression {
        return new StoredAssetExpression(
            value, 'StoredAsset', ExpressionPath.root('E.storedAsset(<root>)', 'camelCase'),
        );
    }

    static refundRequest(
        value: RefundRequest | null | undefined,
    ): RefundRequestExpression {
        return new RefundRequestExpression(
            value, 'RefundRequest', ExpressionPath.root('E.refundRequest(<root>)', 'camelCase'),
        );
    }

    static planChangeCommand(
        value: PlanChangeCommand | null | undefined,
    ): PlanChangeCommandExpression {
        return new PlanChangeCommandExpression(
            value, 'PlanChangeCommand', ExpressionPath.root('E.planChangeCommand(<root>)', 'camelCase'),
        );
    }
}