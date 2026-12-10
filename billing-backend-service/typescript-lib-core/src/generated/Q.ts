import { TeaQLClient } from '../teaql-ts';
import { BillingPlatformRequest } from './requests/BillingPlatformRequest';
import { PlanTierRequest } from './requests/PlanTierRequest';
import { CheckoutStateRequest } from './requests/CheckoutStateRequest';
import { OrganizationAccountRequest } from './requests/OrganizationAccountRequest';
import { CheckoutIntentRequest } from './requests/CheckoutIntentRequest';
import { SubscriptionRecordRequest } from './requests/SubscriptionRecordRequest';
import { OrganizationEntitlementRequest } from './requests/OrganizationEntitlementRequest';
import { WebhookReceiptRequest } from './requests/WebhookReceiptRequest';
import { CommandStateRequest } from './requests/CommandStateRequest';
import { CancellationCommandRequest } from './requests/CancellationCommandRequest';

export class Q {
    static billingPlatforms(): BillingPlatformRequest {
        return new BillingPlatformRequest(false);
    }

    static billingPlatformsWithMinimalFields(): BillingPlatformRequest {
        return new BillingPlatformRequest(true);
    }
    static planTiers(): PlanTierRequest {
        return new PlanTierRequest(false);
    }

    static planTiersWithMinimalFields(): PlanTierRequest {
        return new PlanTierRequest(true);
    }
    static checkoutStates(): CheckoutStateRequest {
        return new CheckoutStateRequest(false);
    }

    static checkoutStatesWithMinimalFields(): CheckoutStateRequest {
        return new CheckoutStateRequest(true);
    }
    static organizationAccounts(): OrganizationAccountRequest {
        return new OrganizationAccountRequest(false);
    }

    static organizationAccountsWithMinimalFields(): OrganizationAccountRequest {
        return new OrganizationAccountRequest(true);
    }
    static checkoutIntents(): CheckoutIntentRequest {
        return new CheckoutIntentRequest(false);
    }

    static checkoutIntentsWithMinimalFields(): CheckoutIntentRequest {
        return new CheckoutIntentRequest(true);
    }
    static subscriptionRecords(): SubscriptionRecordRequest {
        return new SubscriptionRecordRequest(false);
    }

    static subscriptionRecordsWithMinimalFields(): SubscriptionRecordRequest {
        return new SubscriptionRecordRequest(true);
    }
    static organizationEntitlements(): OrganizationEntitlementRequest {
        return new OrganizationEntitlementRequest(false);
    }

    static organizationEntitlementsWithMinimalFields(): OrganizationEntitlementRequest {
        return new OrganizationEntitlementRequest(true);
    }
    static webhookReceipts(): WebhookReceiptRequest {
        return new WebhookReceiptRequest(false);
    }

    static webhookReceiptsWithMinimalFields(): WebhookReceiptRequest {
        return new WebhookReceiptRequest(true);
    }
    static commandStates(): CommandStateRequest {
        return new CommandStateRequest(false);
    }

    static commandStatesWithMinimalFields(): CommandStateRequest {
        return new CommandStateRequest(true);
    }
    static cancellationCommands(): CancellationCommandRequest {
        return new CancellationCommandRequest(false);
    }

    static cancellationCommandsWithMinimalFields(): CancellationCommandRequest {
        return new CancellationCommandRequest(true);
    }
}