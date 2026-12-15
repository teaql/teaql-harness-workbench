import { compareDecimals, decimal, compareLongs, long, localTime } from './teaql-ts';
import { ContextFix, ObjectLocation, RuntimeModule } from "teaql-ts";
import { CheckerPresentationModel } from "teaql-ts";
import { ENTITY_SCHEMAS } from "./teaql-node-sql";
import { ensureGeneratedBootstrap } from "./generated-bootstrap";

/** Generated canonical KSML to selected-wire mapping. Never infer this from TS members. */
export const GENERATED_WIRE_MODEL_METADATA = Object.freeze({
  profile: "camelCase" as const,
  entities: Object.freeze({
    "BillingPlatform": Object.freeze({
      entityType: "BillingPlatform",
      profile: "camelCase" as const,
      fields: Object.freeze({
        "id": Object.freeze({ canonicalName: "id", wireName: "id", aliases: Object.freeze([] as string[]) }),
        "platform_name": Object.freeze({ canonicalName: "platform_name", wireName: "platformName", aliases: Object.freeze([] as string[]) }),
        "create_time": Object.freeze({ canonicalName: "create_time", wireName: "createTime", aliases: Object.freeze([] as string[]) }),
        "update_time": Object.freeze({ canonicalName: "update_time", wireName: "updateTime", aliases: Object.freeze([] as string[]) }),
        "version": Object.freeze({ canonicalName: "version", wireName: "version", aliases: Object.freeze([] as string[]) })
      }),
    }),
    "PlanTier": Object.freeze({
      entityType: "PlanTier",
      profile: "camelCase" as const,
      fields: Object.freeze({
        "billing_platform": Object.freeze({ canonicalName: "billing_platform", wireName: "billingPlatform", aliases: Object.freeze([] as string[]) }),
        "id": Object.freeze({ canonicalName: "id", wireName: "id", aliases: Object.freeze([] as string[]) }),
        "name": Object.freeze({ canonicalName: "name", wireName: "name", aliases: Object.freeze([] as string[]) }),
        "code": Object.freeze({ canonicalName: "code", wireName: "code", aliases: Object.freeze([] as string[]) }),
        "display_order": Object.freeze({ canonicalName: "display_order", wireName: "displayOrder", aliases: Object.freeze([] as string[]) }),
        "color": Object.freeze({ canonicalName: "color", wireName: "color", aliases: Object.freeze([] as string[]) }),
        "progress": Object.freeze({ canonicalName: "progress", wireName: "progress", aliases: Object.freeze([] as string[]) }),
        "version": Object.freeze({ canonicalName: "version", wireName: "version", aliases: Object.freeze([] as string[]) })
      }),
    }),
    "CheckoutState": Object.freeze({
      entityType: "CheckoutState",
      profile: "camelCase" as const,
      fields: Object.freeze({
        "billing_platform": Object.freeze({ canonicalName: "billing_platform", wireName: "billingPlatform", aliases: Object.freeze([] as string[]) }),
        "id": Object.freeze({ canonicalName: "id", wireName: "id", aliases: Object.freeze([] as string[]) }),
        "name": Object.freeze({ canonicalName: "name", wireName: "name", aliases: Object.freeze([] as string[]) }),
        "code": Object.freeze({ canonicalName: "code", wireName: "code", aliases: Object.freeze([] as string[]) }),
        "display_order": Object.freeze({ canonicalName: "display_order", wireName: "displayOrder", aliases: Object.freeze([] as string[]) }),
        "color": Object.freeze({ canonicalName: "color", wireName: "color", aliases: Object.freeze([] as string[]) }),
        "progress": Object.freeze({ canonicalName: "progress", wireName: "progress", aliases: Object.freeze([] as string[]) }),
        "version": Object.freeze({ canonicalName: "version", wireName: "version", aliases: Object.freeze([] as string[]) })
      }),
    }),
    "OrganizationAccount": Object.freeze({
      entityType: "OrganizationAccount",
      profile: "camelCase" as const,
      fields: Object.freeze({
        "id": Object.freeze({ canonicalName: "id", wireName: "id", aliases: Object.freeze([] as string[]) }),
        "billing_platform": Object.freeze({ canonicalName: "billing_platform", wireName: "billingPlatform", aliases: Object.freeze([] as string[]) }),
        "iam_team_key": Object.freeze({ canonicalName: "iam_team_key", wireName: "iamTeamKey", aliases: Object.freeze([] as string[]) }),
        "create_time": Object.freeze({ canonicalName: "create_time", wireName: "createTime", aliases: Object.freeze([] as string[]) }),
        "update_time": Object.freeze({ canonicalName: "update_time", wireName: "updateTime", aliases: Object.freeze([] as string[]) }),
        "version": Object.freeze({ canonicalName: "version", wireName: "version", aliases: Object.freeze([] as string[]) })
      }),
    }),
    "CheckoutIntent": Object.freeze({
      entityType: "CheckoutIntent",
      profile: "camelCase" as const,
      fields: Object.freeze({
        "id": Object.freeze({ canonicalName: "id", wireName: "id", aliases: Object.freeze([] as string[]) }),
        "organization_account": Object.freeze({ canonicalName: "organization_account", wireName: "organizationAccount", aliases: Object.freeze([] as string[]) }),
        "requester_subject": Object.freeze({ canonicalName: "requester_subject", wireName: "requesterSubject", aliases: Object.freeze([] as string[]) }),
        "correlation_key": Object.freeze({ canonicalName: "correlation_key", wireName: "correlationKey", aliases: Object.freeze([] as string[]) }),
        "plan_tier": Object.freeze({ canonicalName: "plan_tier", wireName: "planTier", aliases: Object.freeze([] as string[]) }),
        "checkout_state": Object.freeze({ canonicalName: "checkout_state", wireName: "checkoutState", aliases: Object.freeze([] as string[]) }),
        "price_key": Object.freeze({ canonicalName: "price_key", wireName: "priceKey", aliases: Object.freeze([] as string[]) }),
        "provider_transaction_key": Object.freeze({ canonicalName: "provider_transaction_key", wireName: "providerTransactionKey", aliases: Object.freeze([] as string[]) }),
        "create_time": Object.freeze({ canonicalName: "create_time", wireName: "createTime", aliases: Object.freeze([] as string[]) }),
        "update_time": Object.freeze({ canonicalName: "update_time", wireName: "updateTime", aliases: Object.freeze([] as string[]) }),
        "version": Object.freeze({ canonicalName: "version", wireName: "version", aliases: Object.freeze([] as string[]) })
      }),
    }),
    "SubscriptionRecord": Object.freeze({
      entityType: "SubscriptionRecord",
      profile: "camelCase" as const,
      fields: Object.freeze({
        "id": Object.freeze({ canonicalName: "id", wireName: "id", aliases: Object.freeze([] as string[]) }),
        "organization_account": Object.freeze({ canonicalName: "organization_account", wireName: "organizationAccount", aliases: Object.freeze([] as string[]) }),
        "provider_subscription_key": Object.freeze({ canonicalName: "provider_subscription_key", wireName: "providerSubscriptionKey", aliases: Object.freeze([] as string[]) }),
        "provider_customer_key": Object.freeze({ canonicalName: "provider_customer_key", wireName: "providerCustomerKey", aliases: Object.freeze([] as string[]) }),
        "price_key": Object.freeze({ canonicalName: "price_key", wireName: "priceKey", aliases: Object.freeze([] as string[]) }),
        "plan_tier": Object.freeze({ canonicalName: "plan_tier", wireName: "planTier", aliases: Object.freeze([] as string[]) }),
        "last_transaction_key": Object.freeze({ canonicalName: "last_transaction_key", wireName: "lastTransactionKey", aliases: Object.freeze([] as string[]) }),
        "create_time": Object.freeze({ canonicalName: "create_time", wireName: "createTime", aliases: Object.freeze([] as string[]) }),
        "update_time": Object.freeze({ canonicalName: "update_time", wireName: "updateTime", aliases: Object.freeze([] as string[]) }),
        "provider_closed_flag": Object.freeze({ canonicalName: "provider_closed_flag", wireName: "providerClosedFlag", aliases: Object.freeze([] as string[]) }),
        "version": Object.freeze({ canonicalName: "version", wireName: "version", aliases: Object.freeze([] as string[]) })
      }),
    }),
    "OrganizationEntitlement": Object.freeze({
      entityType: "OrganizationEntitlement",
      profile: "camelCase" as const,
      fields: Object.freeze({
        "id": Object.freeze({ canonicalName: "id", wireName: "id", aliases: Object.freeze([] as string[]) }),
        "organization_account": Object.freeze({ canonicalName: "organization_account", wireName: "organizationAccount", aliases: Object.freeze([] as string[]) }),
        "subscription_record": Object.freeze({ canonicalName: "subscription_record", wireName: "subscriptionRecord", aliases: Object.freeze([] as string[]) }),
        "plan_tier": Object.freeze({ canonicalName: "plan_tier", wireName: "planTier", aliases: Object.freeze([] as string[]) }),
        "last_transaction_key": Object.freeze({ canonicalName: "last_transaction_key", wireName: "lastTransactionKey", aliases: Object.freeze([] as string[]) }),
        "create_time": Object.freeze({ canonicalName: "create_time", wireName: "createTime", aliases: Object.freeze([] as string[]) }),
        "update_time": Object.freeze({ canonicalName: "update_time", wireName: "updateTime", aliases: Object.freeze([] as string[]) }),
        "valid_until": Object.freeze({ canonicalName: "valid_until", wireName: "validUntil", aliases: Object.freeze([] as string[]) }),
        "allowance_anchor": Object.freeze({ canonicalName: "allowance_anchor", wireName: "allowanceAnchor", aliases: Object.freeze([] as string[]) }),
        "version": Object.freeze({ canonicalName: "version", wireName: "version", aliases: Object.freeze([] as string[]) })
      }),
    }),
    "WebhookReceipt": Object.freeze({
      entityType: "WebhookReceipt",
      profile: "camelCase" as const,
      fields: Object.freeze({
        "id": Object.freeze({ canonicalName: "id", wireName: "id", aliases: Object.freeze([] as string[]) }),
        "organization_account": Object.freeze({ canonicalName: "organization_account", wireName: "organizationAccount", aliases: Object.freeze([] as string[]) }),
        "checkout_intent": Object.freeze({ canonicalName: "checkout_intent", wireName: "checkoutIntent", aliases: Object.freeze([] as string[]) }),
        "event_key": Object.freeze({ canonicalName: "event_key", wireName: "eventKey", aliases: Object.freeze([] as string[]) }),
        "transaction_key": Object.freeze({ canonicalName: "transaction_key", wireName: "transactionKey", aliases: Object.freeze([] as string[]) }),
        "payload_digest": Object.freeze({ canonicalName: "payload_digest", wireName: "payloadDigest", aliases: Object.freeze([] as string[]) }),
        "event_kind": Object.freeze({ canonicalName: "event_kind", wireName: "eventKind", aliases: Object.freeze([] as string[]) }),
        "actor_subject": Object.freeze({ canonicalName: "actor_subject", wireName: "actorSubject", aliases: Object.freeze([] as string[]) }),
        "occurred_at": Object.freeze({ canonicalName: "occurred_at", wireName: "occurredAt", aliases: Object.freeze([] as string[]) }),
        "create_time": Object.freeze({ canonicalName: "create_time", wireName: "createTime", aliases: Object.freeze([] as string[]) }),
        "update_time": Object.freeze({ canonicalName: "update_time", wireName: "updateTime", aliases: Object.freeze([] as string[]) }),
        "version": Object.freeze({ canonicalName: "version", wireName: "version", aliases: Object.freeze([] as string[]) })
      }),
    }),
    "CommandState": Object.freeze({
      entityType: "CommandState",
      profile: "camelCase" as const,
      fields: Object.freeze({
        "billing_platform": Object.freeze({ canonicalName: "billing_platform", wireName: "billingPlatform", aliases: Object.freeze([] as string[]) }),
        "id": Object.freeze({ canonicalName: "id", wireName: "id", aliases: Object.freeze([] as string[]) }),
        "name": Object.freeze({ canonicalName: "name", wireName: "name", aliases: Object.freeze([] as string[]) }),
        "code": Object.freeze({ canonicalName: "code", wireName: "code", aliases: Object.freeze([] as string[]) }),
        "display_order": Object.freeze({ canonicalName: "display_order", wireName: "displayOrder", aliases: Object.freeze([] as string[]) }),
        "color": Object.freeze({ canonicalName: "color", wireName: "color", aliases: Object.freeze([] as string[]) }),
        "progress": Object.freeze({ canonicalName: "progress", wireName: "progress", aliases: Object.freeze([] as string[]) }),
        "version": Object.freeze({ canonicalName: "version", wireName: "version", aliases: Object.freeze([] as string[]) })
      }),
    }),
    "CancellationCommand": Object.freeze({
      entityType: "CancellationCommand",
      profile: "camelCase" as const,
      fields: Object.freeze({
        "id": Object.freeze({ canonicalName: "id", wireName: "id", aliases: Object.freeze([] as string[]) }),
        "organization_account": Object.freeze({ canonicalName: "organization_account", wireName: "organizationAccount", aliases: Object.freeze([] as string[]) }),
        "subscription_record": Object.freeze({ canonicalName: "subscription_record", wireName: "subscriptionRecord", aliases: Object.freeze([] as string[]) }),
        "command_state": Object.freeze({ canonicalName: "command_state", wireName: "commandState", aliases: Object.freeze([] as string[]) }),
        "command_key": Object.freeze({ canonicalName: "command_key", wireName: "commandKey", aliases: Object.freeze([] as string[]) }),
        "operation_key": Object.freeze({ canonicalName: "operation_key", wireName: "operationKey", aliases: Object.freeze([] as string[]) }),
        "actor_subject": Object.freeze({ canonicalName: "actor_subject", wireName: "actorSubject", aliases: Object.freeze([] as string[]) }),
        "expected_period_end": Object.freeze({ canonicalName: "expected_period_end", wireName: "expectedPeriodEnd", aliases: Object.freeze([] as string[]) }),
        "requested_at": Object.freeze({ canonicalName: "requested_at", wireName: "requestedAt", aliases: Object.freeze([] as string[]) }),
        "result_code": Object.freeze({ canonicalName: "result_code", wireName: "resultCode", aliases: Object.freeze([] as string[]) }),
        "create_time": Object.freeze({ canonicalName: "create_time", wireName: "createTime", aliases: Object.freeze([] as string[]) }),
        "update_time": Object.freeze({ canonicalName: "update_time", wireName: "updateTime", aliases: Object.freeze([] as string[]) }),
        "version": Object.freeze({ canonicalName: "version", wireName: "version", aliases: Object.freeze([] as string[]) })
      }),
    }),
    "UsageWindow": Object.freeze({
      entityType: "UsageWindow",
      profile: "camelCase" as const,
      fields: Object.freeze({
        "id": Object.freeze({ canonicalName: "id", wireName: "id", aliases: Object.freeze([] as string[]) }),
        "billing_platform": Object.freeze({ canonicalName: "billing_platform", wireName: "billingPlatform", aliases: Object.freeze([] as string[]) }),
        "iam_team_key": Object.freeze({ canonicalName: "iam_team_key", wireName: "iamTeamKey", aliases: Object.freeze([] as string[]) }),
        "window_key": Object.freeze({ canonicalName: "window_key", wireName: "windowKey", aliases: Object.freeze([] as string[]) }),
        "period_start": Object.freeze({ canonicalName: "period_start", wireName: "periodStart", aliases: Object.freeze([] as string[]) }),
        "period_end": Object.freeze({ canonicalName: "period_end", wireName: "periodEnd", aliases: Object.freeze([] as string[]) }),
        "charged_units": Object.freeze({ canonicalName: "charged_units", wireName: "chargedUnits", aliases: Object.freeze([] as string[]) }),
        "reserved_units": Object.freeze({ canonicalName: "reserved_units", wireName: "reservedUnits", aliases: Object.freeze([] as string[]) }),
        "create_time": Object.freeze({ canonicalName: "create_time", wireName: "createTime", aliases: Object.freeze([] as string[]) }),
        "update_time": Object.freeze({ canonicalName: "update_time", wireName: "updateTime", aliases: Object.freeze([] as string[]) }),
        "version": Object.freeze({ canonicalName: "version", wireName: "version", aliases: Object.freeze([] as string[]) })
      }),
    }),
    "UsageOperation": Object.freeze({
      entityType: "UsageOperation",
      profile: "camelCase" as const,
      fields: Object.freeze({
        "id": Object.freeze({ canonicalName: "id", wireName: "id", aliases: Object.freeze([] as string[]) }),
        "usage_window": Object.freeze({ canonicalName: "usage_window", wireName: "usageWindow", aliases: Object.freeze([] as string[]) }),
        "billing_platform": Object.freeze({ canonicalName: "billing_platform", wireName: "billingPlatform", aliases: Object.freeze([] as string[]) }),
        "iam_team_key": Object.freeze({ canonicalName: "iam_team_key", wireName: "iamTeamKey", aliases: Object.freeze([] as string[]) }),
        "operation_key": Object.freeze({ canonicalName: "operation_key", wireName: "operationKey", aliases: Object.freeze([] as string[]) }),
        "request_fingerprint": Object.freeze({ canonicalName: "request_fingerprint", wireName: "requestFingerprint", aliases: Object.freeze([] as string[]) }),
        "operation_kind": Object.freeze({ canonicalName: "operation_kind", wireName: "operationKind", aliases: Object.freeze([] as string[]) }),
        "operation_status": Object.freeze({ canonicalName: "operation_status", wireName: "operationStatus", aliases: Object.freeze([] as string[]) }),
        "policy_revision": Object.freeze({ canonicalName: "policy_revision", wireName: "policyRevision", aliases: Object.freeze([] as string[]) }),
        "input_weight": Object.freeze({ canonicalName: "input_weight", wireName: "inputWeight", aliases: Object.freeze([] as string[]) }),
        "output_weight": Object.freeze({ canonicalName: "output_weight", wireName: "outputWeight", aliases: Object.freeze([] as string[]) }),
        "reserved_units": Object.freeze({ canonicalName: "reserved_units", wireName: "reservedUnits", aliases: Object.freeze([] as string[]) }),
        "charged_units": Object.freeze({ canonicalName: "charged_units", wireName: "chargedUnits", aliases: Object.freeze([] as string[]) }),
        "input_units": Object.freeze({ canonicalName: "input_units", wireName: "inputUnits", aliases: Object.freeze([] as string[]) }),
        "output_units": Object.freeze({ canonicalName: "output_units", wireName: "outputUnits", aliases: Object.freeze([] as string[]) }),
        "result_code": Object.freeze({ canonicalName: "result_code", wireName: "resultCode", aliases: Object.freeze([] as string[]) }),
        "create_time": Object.freeze({ canonicalName: "create_time", wireName: "createTime", aliases: Object.freeze([] as string[]) }),
        "update_time": Object.freeze({ canonicalName: "update_time", wireName: "updateTime", aliases: Object.freeze([] as string[]) }),
        "version": Object.freeze({ canonicalName: "version", wireName: "version", aliases: Object.freeze([] as string[]) })
      }),
    }),
    "StorageAccount": Object.freeze({
      entityType: "StorageAccount",
      profile: "camelCase" as const,
      fields: Object.freeze({
        "id": Object.freeze({ canonicalName: "id", wireName: "id", aliases: Object.freeze([] as string[]) }),
        "billing_platform": Object.freeze({ canonicalName: "billing_platform", wireName: "billingPlatform", aliases: Object.freeze([] as string[]) }),
        "iam_team_key": Object.freeze({ canonicalName: "iam_team_key", wireName: "iamTeamKey", aliases: Object.freeze([] as string[]) }),
        "occupied_bytes": Object.freeze({ canonicalName: "occupied_bytes", wireName: "occupiedBytes", aliases: Object.freeze([] as string[]) }),
        "create_time": Object.freeze({ canonicalName: "create_time", wireName: "createTime", aliases: Object.freeze([] as string[]) }),
        "update_time": Object.freeze({ canonicalName: "update_time", wireName: "updateTime", aliases: Object.freeze([] as string[]) }),
        "version": Object.freeze({ canonicalName: "version", wireName: "version", aliases: Object.freeze([] as string[]) })
      }),
    }),
    "StoredAsset": Object.freeze({
      entityType: "StoredAsset",
      profile: "camelCase" as const,
      fields: Object.freeze({
        "id": Object.freeze({ canonicalName: "id", wireName: "id", aliases: Object.freeze([] as string[]) }),
        "storage_account": Object.freeze({ canonicalName: "storage_account", wireName: "storageAccount", aliases: Object.freeze([] as string[]) }),
        "billing_platform": Object.freeze({ canonicalName: "billing_platform", wireName: "billingPlatform", aliases: Object.freeze([] as string[]) }),
        "object_key": Object.freeze({ canonicalName: "object_key", wireName: "objectKey", aliases: Object.freeze([] as string[]) }),
        "content_kind": Object.freeze({ canonicalName: "content_kind", wireName: "contentKind", aliases: Object.freeze([] as string[]) }),
        "byte_count": Object.freeze({ canonicalName: "byte_count", wireName: "byteCount", aliases: Object.freeze([] as string[]) }),
        "retention_state": Object.freeze({ canonicalName: "retention_state", wireName: "retentionState", aliases: Object.freeze([] as string[]) }),
        "recover_until": Object.freeze({ canonicalName: "recover_until", wireName: "recoverUntil", aliases: Object.freeze([] as string[]) }),
        "create_time": Object.freeze({ canonicalName: "create_time", wireName: "createTime", aliases: Object.freeze([] as string[]) }),
        "update_time": Object.freeze({ canonicalName: "update_time", wireName: "updateTime", aliases: Object.freeze([] as string[]) }),
        "version": Object.freeze({ canonicalName: "version", wireName: "version", aliases: Object.freeze([] as string[]) })
      }),
    }),
    "RefundRequest": Object.freeze({
      entityType: "RefundRequest",
      profile: "camelCase" as const,
      fields: Object.freeze({
        "id": Object.freeze({ canonicalName: "id", wireName: "id", aliases: Object.freeze([] as string[]) }),
        "organization_account": Object.freeze({ canonicalName: "organization_account", wireName: "organizationAccount", aliases: Object.freeze([] as string[]) }),
        "subscription_record": Object.freeze({ canonicalName: "subscription_record", wireName: "subscriptionRecord", aliases: Object.freeze([] as string[]) }),
        "transaction_key": Object.freeze({ canonicalName: "transaction_key", wireName: "transactionKey", aliases: Object.freeze([] as string[]) }),
        "request_key": Object.freeze({ canonicalName: "request_key", wireName: "requestKey", aliases: Object.freeze([] as string[]) }),
        "received_at": Object.freeze({ canonicalName: "received_at", wireName: "receivedAt", aliases: Object.freeze([] as string[]) }),
        "amount_minor": Object.freeze({ canonicalName: "amount_minor", wireName: "amountMinor", aliases: Object.freeze([] as string[]) }),
        "currency_code": Object.freeze({ canonicalName: "currency_code", wireName: "currencyCode", aliases: Object.freeze([] as string[]) }),
        "refund_status": Object.freeze({ canonicalName: "refund_status", wireName: "refundStatus", aliases: Object.freeze([] as string[]) }),
        "provider_adjustment_key": Object.freeze({ canonicalName: "provider_adjustment_key", wireName: "providerAdjustmentKey", aliases: Object.freeze([] as string[]) }),
        "last_transition_at": Object.freeze({ canonicalName: "last_transition_at", wireName: "lastTransitionAt", aliases: Object.freeze([] as string[]) }),
        "create_time": Object.freeze({ canonicalName: "create_time", wireName: "createTime", aliases: Object.freeze([] as string[]) }),
        "update_time": Object.freeze({ canonicalName: "update_time", wireName: "updateTime", aliases: Object.freeze([] as string[]) }),
        "version": Object.freeze({ canonicalName: "version", wireName: "version", aliases: Object.freeze([] as string[]) })
      }),
    }),
    "PlanChangeCommand": Object.freeze({
      entityType: "PlanChangeCommand",
      profile: "camelCase" as const,
      fields: Object.freeze({
        "id": Object.freeze({ canonicalName: "id", wireName: "id", aliases: Object.freeze([] as string[]) }),
        "organization_account": Object.freeze({ canonicalName: "organization_account", wireName: "organizationAccount", aliases: Object.freeze([] as string[]) }),
        "subscription_record": Object.freeze({ canonicalName: "subscription_record", wireName: "subscriptionRecord", aliases: Object.freeze([] as string[]) }),
        "actor_subject": Object.freeze({ canonicalName: "actor_subject", wireName: "actorSubject", aliases: Object.freeze([] as string[]) }),
        "command_key": Object.freeze({ canonicalName: "command_key", wireName: "commandKey", aliases: Object.freeze([] as string[]) }),
        "from_price_key": Object.freeze({ canonicalName: "from_price_key", wireName: "fromPriceKey", aliases: Object.freeze([] as string[]) }),
        "target_price_key": Object.freeze({ canonicalName: "target_price_key", wireName: "targetPriceKey", aliases: Object.freeze([] as string[]) }),
        "effective_at": Object.freeze({ canonicalName: "effective_at", wireName: "effectiveAt", aliases: Object.freeze([] as string[]) }),
        "change_status": Object.freeze({ canonicalName: "change_status", wireName: "changeStatus", aliases: Object.freeze([] as string[]) }),
        "provider_transaction_key": Object.freeze({ canonicalName: "provider_transaction_key", wireName: "providerTransactionKey", aliases: Object.freeze([] as string[]) }),
        "paid_until": Object.freeze({ canonicalName: "paid_until", wireName: "paidUntil", aliases: Object.freeze([] as string[]) }),
        "expected_until": Object.freeze({ canonicalName: "expected_until", wireName: "expectedUntil", aliases: Object.freeze([] as string[]) }),
        "expected_amount_minor": Object.freeze({ canonicalName: "expected_amount_minor", wireName: "expectedAmountMinor", aliases: Object.freeze([] as string[]) }),
        "create_time": Object.freeze({ canonicalName: "create_time", wireName: "createTime", aliases: Object.freeze([] as string[]) }),
        "update_time": Object.freeze({ canonicalName: "update_time", wireName: "updateTime", aliases: Object.freeze([] as string[]) }),
        "version": Object.freeze({ canonicalName: "version", wireName: "version", aliases: Object.freeze([] as string[]) })
      }),
    })
  }),
});

/** Passive generated metadata manifest. It never modifies the database schema. */
export const GENERATED_RUNTIME_MODULE = new RuntimeModule(ENTITY_SCHEMAS, {
  "BillingPlatform": {
    checkAndFix(context, mutation, results) {
      if (mutation.action === "Create") {
        ContextFix.apply(context, mutation, "create_time", "now", []);
      }

      if (mutation.action === "Create") {
        ContextFix.apply(context, mutation, "update_time", "now", []);
      }
      if (mutation.action === "Update") {
        ContextFix.apply(context, mutation, "update_time", "now", []);
      }


      if ((mutation.action === "Create" && mutation.payload["platform_name"] === undefined) || mutation.payload["platform_name"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("platform_name") });
      if (mutation.payload["platform_name"] != null && [...String(mutation.payload["platform_name"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("platform_name"), inputValue: mutation.payload["platform_name"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["create_time"] === undefined) || mutation.payload["create_time"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("create_time") });

      if ((mutation.action === "Create" && mutation.payload["update_time"] === undefined) || mutation.payload["update_time"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("update_time") });


    },
  },
  "PlanTier": {
    checkAndFix(context, mutation, results) {
      if ((mutation.action === "Create" && mutation.payload["billing_platform"] === undefined) || mutation.payload["billing_platform"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("billing_platform") });


      if ((mutation.action === "Create" && mutation.payload["name"] === undefined) || mutation.payload["name"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("name") });
      if (mutation.payload["name"] != null && [...String(mutation.payload["name"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("name"), inputValue: mutation.payload["name"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["code"] === undefined) || mutation.payload["code"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("code") });
      if (mutation.payload["code"] != null && [...String(mutation.payload["code"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("code"), inputValue: mutation.payload["code"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["display_order"] === undefined) || mutation.payload["display_order"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("display_order") });

      if ((mutation.action === "Create" && mutation.payload["color"] === undefined) || mutation.payload["color"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("color") });
      if (mutation.payload["color"] != null && [...String(mutation.payload["color"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("color"), inputValue: mutation.payload["color"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["progress"] === undefined) || mutation.payload["progress"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("progress") });


    },
  },
  "CheckoutState": {
    checkAndFix(context, mutation, results) {
      if ((mutation.action === "Create" && mutation.payload["billing_platform"] === undefined) || mutation.payload["billing_platform"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("billing_platform") });


      if ((mutation.action === "Create" && mutation.payload["name"] === undefined) || mutation.payload["name"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("name") });
      if (mutation.payload["name"] != null && [...String(mutation.payload["name"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("name"), inputValue: mutation.payload["name"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["code"] === undefined) || mutation.payload["code"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("code") });
      if (mutation.payload["code"] != null && [...String(mutation.payload["code"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("code"), inputValue: mutation.payload["code"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["display_order"] === undefined) || mutation.payload["display_order"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("display_order") });

      if ((mutation.action === "Create" && mutation.payload["color"] === undefined) || mutation.payload["color"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("color") });
      if (mutation.payload["color"] != null && [...String(mutation.payload["color"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("color"), inputValue: mutation.payload["color"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["progress"] === undefined) || mutation.payload["progress"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("progress") });


    },
  },
  "OrganizationAccount": {
    checkAndFix(context, mutation, results) {
      if (mutation.action === "Create") {
        ContextFix.apply(context, mutation, "create_time", "now", []);
      }

      if (mutation.action === "Create") {
        ContextFix.apply(context, mutation, "update_time", "now", []);
      }
      if (mutation.action === "Update") {
        ContextFix.apply(context, mutation, "update_time", "now", []);
      }


      if ((mutation.action === "Create" && mutation.payload["billing_platform"] === undefined) || mutation.payload["billing_platform"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("billing_platform") });

      if ((mutation.action === "Create" && mutation.payload["iam_team_key"] === undefined) || mutation.payload["iam_team_key"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("iam_team_key") });
      if (mutation.payload["iam_team_key"] != null && [...String(mutation.payload["iam_team_key"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("iam_team_key"), inputValue: mutation.payload["iam_team_key"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["create_time"] === undefined) || mutation.payload["create_time"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("create_time") });

      if ((mutation.action === "Create" && mutation.payload["update_time"] === undefined) || mutation.payload["update_time"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("update_time") });


    },
  },
  "CheckoutIntent": {
    checkAndFix(context, mutation, results) {
      if (mutation.action === "Create") {
        ContextFix.apply(context, mutation, "create_time", "now", []);
      }

      if (mutation.action === "Create") {
        ContextFix.apply(context, mutation, "update_time", "now", []);
      }
      if (mutation.action === "Update") {
        ContextFix.apply(context, mutation, "update_time", "now", []);
      }


      if ((mutation.action === "Create" && mutation.payload["organization_account"] === undefined) || mutation.payload["organization_account"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("organization_account") });

      if ((mutation.action === "Create" && mutation.payload["requester_subject"] === undefined) || mutation.payload["requester_subject"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("requester_subject") });
      if (mutation.payload["requester_subject"] != null && [...String(mutation.payload["requester_subject"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("requester_subject"), inputValue: mutation.payload["requester_subject"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["correlation_key"] === undefined) || mutation.payload["correlation_key"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("correlation_key") });
      if (mutation.payload["correlation_key"] != null && [...String(mutation.payload["correlation_key"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("correlation_key"), inputValue: mutation.payload["correlation_key"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["plan_tier"] === undefined) || mutation.payload["plan_tier"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("plan_tier") });

      if ((mutation.action === "Create" && mutation.payload["checkout_state"] === undefined) || mutation.payload["checkout_state"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("checkout_state") });

      if ((mutation.action === "Create" && mutation.payload["price_key"] === undefined) || mutation.payload["price_key"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("price_key") });
      if (mutation.payload["price_key"] != null && [...String(mutation.payload["price_key"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("price_key"), inputValue: mutation.payload["price_key"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["provider_transaction_key"] === undefined) || mutation.payload["provider_transaction_key"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("provider_transaction_key") });
      if (mutation.payload["provider_transaction_key"] != null && [...String(mutation.payload["provider_transaction_key"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("provider_transaction_key"), inputValue: mutation.payload["provider_transaction_key"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["create_time"] === undefined) || mutation.payload["create_time"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("create_time") });

      if ((mutation.action === "Create" && mutation.payload["update_time"] === undefined) || mutation.payload["update_time"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("update_time") });


    },
  },
  "SubscriptionRecord": {
    checkAndFix(context, mutation, results) {
      if (mutation.action === "Create") {
        ContextFix.apply(context, mutation, "create_time", "now", []);
      }

      if (mutation.action === "Create") {
        ContextFix.apply(context, mutation, "update_time", "now", []);
      }
      if (mutation.action === "Update") {
        ContextFix.apply(context, mutation, "update_time", "now", []);
      }



      if ((mutation.action === "Create" && mutation.payload["organization_account"] === undefined) || mutation.payload["organization_account"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("organization_account") });

      if ((mutation.action === "Create" && mutation.payload["provider_subscription_key"] === undefined) || mutation.payload["provider_subscription_key"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("provider_subscription_key") });
      if (mutation.payload["provider_subscription_key"] != null && [...String(mutation.payload["provider_subscription_key"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("provider_subscription_key"), inputValue: mutation.payload["provider_subscription_key"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["provider_customer_key"] === undefined) || mutation.payload["provider_customer_key"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("provider_customer_key") });
      if (mutation.payload["provider_customer_key"] != null && [...String(mutation.payload["provider_customer_key"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("provider_customer_key"), inputValue: mutation.payload["provider_customer_key"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["price_key"] === undefined) || mutation.payload["price_key"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("price_key") });
      if (mutation.payload["price_key"] != null && [...String(mutation.payload["price_key"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("price_key"), inputValue: mutation.payload["price_key"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["plan_tier"] === undefined) || mutation.payload["plan_tier"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("plan_tier") });

      if ((mutation.action === "Create" && mutation.payload["last_transaction_key"] === undefined) || mutation.payload["last_transaction_key"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("last_transaction_key") });
      if (mutation.payload["last_transaction_key"] != null && [...String(mutation.payload["last_transaction_key"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("last_transaction_key"), inputValue: mutation.payload["last_transaction_key"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["create_time"] === undefined) || mutation.payload["create_time"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("create_time") });

      if ((mutation.action === "Create" && mutation.payload["update_time"] === undefined) || mutation.payload["update_time"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("update_time") });



    },
  },
  "OrganizationEntitlement": {
    checkAndFix(context, mutation, results) {
      if (mutation.action === "Create") {
        ContextFix.apply(context, mutation, "create_time", "now", []);
      }

      if (mutation.action === "Create") {
        ContextFix.apply(context, mutation, "update_time", "now", []);
      }
      if (mutation.action === "Update") {
        ContextFix.apply(context, mutation, "update_time", "now", []);
      }




      if ((mutation.action === "Create" && mutation.payload["organization_account"] === undefined) || mutation.payload["organization_account"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("organization_account") });

      if ((mutation.action === "Create" && mutation.payload["subscription_record"] === undefined) || mutation.payload["subscription_record"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("subscription_record") });

      if ((mutation.action === "Create" && mutation.payload["plan_tier"] === undefined) || mutation.payload["plan_tier"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("plan_tier") });

      if ((mutation.action === "Create" && mutation.payload["last_transaction_key"] === undefined) || mutation.payload["last_transaction_key"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("last_transaction_key") });
      if (mutation.payload["last_transaction_key"] != null && [...String(mutation.payload["last_transaction_key"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("last_transaction_key"), inputValue: mutation.payload["last_transaction_key"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["create_time"] === undefined) || mutation.payload["create_time"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("create_time") });

      if ((mutation.action === "Create" && mutation.payload["update_time"] === undefined) || mutation.payload["update_time"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("update_time") });

      if ((mutation.action === "Create" && mutation.payload["valid_until"] === undefined) || mutation.payload["valid_until"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("valid_until") });
      if (mutation.payload["valid_until"] != null && [...String(mutation.payload["valid_until"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("valid_until"), inputValue: mutation.payload["valid_until"], systemValue: 100 });

      if (mutation.payload["allowance_anchor"] != null && [...String(mutation.payload["allowance_anchor"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("allowance_anchor"), inputValue: mutation.payload["allowance_anchor"], systemValue: 100 });


    },
  },
  "WebhookReceipt": {
    checkAndFix(context, mutation, results) {
      if (mutation.action === "Create") {
        ContextFix.apply(context, mutation, "create_time", "now", []);
      }

      if (mutation.action === "Create") {
        ContextFix.apply(context, mutation, "update_time", "now", []);
      }
      if (mutation.action === "Update") {
        ContextFix.apply(context, mutation, "update_time", "now", []);
      }


      if ((mutation.action === "Create" && mutation.payload["organization_account"] === undefined) || mutation.payload["organization_account"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("organization_account") });

      if ((mutation.action === "Create" && mutation.payload["checkout_intent"] === undefined) || mutation.payload["checkout_intent"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("checkout_intent") });

      if ((mutation.action === "Create" && mutation.payload["event_key"] === undefined) || mutation.payload["event_key"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("event_key") });
      if (mutation.payload["event_key"] != null && [...String(mutation.payload["event_key"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("event_key"), inputValue: mutation.payload["event_key"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["transaction_key"] === undefined) || mutation.payload["transaction_key"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("transaction_key") });
      if (mutation.payload["transaction_key"] != null && [...String(mutation.payload["transaction_key"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("transaction_key"), inputValue: mutation.payload["transaction_key"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["payload_digest"] === undefined) || mutation.payload["payload_digest"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("payload_digest") });
      if (mutation.payload["payload_digest"] != null && [...String(mutation.payload["payload_digest"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("payload_digest"), inputValue: mutation.payload["payload_digest"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["event_kind"] === undefined) || mutation.payload["event_kind"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("event_kind") });
      if (mutation.payload["event_kind"] != null && [...String(mutation.payload["event_kind"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("event_kind"), inputValue: mutation.payload["event_kind"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["actor_subject"] === undefined) || mutation.payload["actor_subject"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("actor_subject") });
      if (mutation.payload["actor_subject"] != null && [...String(mutation.payload["actor_subject"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("actor_subject"), inputValue: mutation.payload["actor_subject"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["occurred_at"] === undefined) || mutation.payload["occurred_at"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("occurred_at") });
      if (mutation.payload["occurred_at"] != null && [...String(mutation.payload["occurred_at"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("occurred_at"), inputValue: mutation.payload["occurred_at"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["create_time"] === undefined) || mutation.payload["create_time"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("create_time") });

      if ((mutation.action === "Create" && mutation.payload["update_time"] === undefined) || mutation.payload["update_time"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("update_time") });


    },
  },
  "CommandState": {
    checkAndFix(context, mutation, results) {
      if ((mutation.action === "Create" && mutation.payload["billing_platform"] === undefined) || mutation.payload["billing_platform"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("billing_platform") });


      if ((mutation.action === "Create" && mutation.payload["name"] === undefined) || mutation.payload["name"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("name") });
      if (mutation.payload["name"] != null && [...String(mutation.payload["name"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("name"), inputValue: mutation.payload["name"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["code"] === undefined) || mutation.payload["code"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("code") });
      if (mutation.payload["code"] != null && [...String(mutation.payload["code"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("code"), inputValue: mutation.payload["code"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["display_order"] === undefined) || mutation.payload["display_order"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("display_order") });

      if ((mutation.action === "Create" && mutation.payload["color"] === undefined) || mutation.payload["color"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("color") });
      if (mutation.payload["color"] != null && [...String(mutation.payload["color"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("color"), inputValue: mutation.payload["color"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["progress"] === undefined) || mutation.payload["progress"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("progress") });


    },
  },
  "CancellationCommand": {
    checkAndFix(context, mutation, results) {
      if (mutation.action === "Create") {
        ContextFix.apply(context, mutation, "create_time", "now", []);
      }

      if (mutation.action === "Create") {
        ContextFix.apply(context, mutation, "update_time", "now", []);
      }
      if (mutation.action === "Update") {
        ContextFix.apply(context, mutation, "update_time", "now", []);
      }


      if ((mutation.action === "Create" && mutation.payload["organization_account"] === undefined) || mutation.payload["organization_account"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("organization_account") });

      if ((mutation.action === "Create" && mutation.payload["subscription_record"] === undefined) || mutation.payload["subscription_record"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("subscription_record") });

      if ((mutation.action === "Create" && mutation.payload["command_state"] === undefined) || mutation.payload["command_state"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("command_state") });

      if ((mutation.action === "Create" && mutation.payload["command_key"] === undefined) || mutation.payload["command_key"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("command_key") });
      if (mutation.payload["command_key"] != null && [...String(mutation.payload["command_key"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("command_key"), inputValue: mutation.payload["command_key"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["operation_key"] === undefined) || mutation.payload["operation_key"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("operation_key") });
      if (mutation.payload["operation_key"] != null && [...String(mutation.payload["operation_key"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("operation_key"), inputValue: mutation.payload["operation_key"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["actor_subject"] === undefined) || mutation.payload["actor_subject"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("actor_subject") });
      if (mutation.payload["actor_subject"] != null && [...String(mutation.payload["actor_subject"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("actor_subject"), inputValue: mutation.payload["actor_subject"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["expected_period_end"] === undefined) || mutation.payload["expected_period_end"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("expected_period_end") });
      if (mutation.payload["expected_period_end"] != null && [...String(mutation.payload["expected_period_end"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("expected_period_end"), inputValue: mutation.payload["expected_period_end"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["requested_at"] === undefined) || mutation.payload["requested_at"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("requested_at") });
      if (mutation.payload["requested_at"] != null && [...String(mutation.payload["requested_at"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("requested_at"), inputValue: mutation.payload["requested_at"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["result_code"] === undefined) || mutation.payload["result_code"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("result_code") });
      if (mutation.payload["result_code"] != null && [...String(mutation.payload["result_code"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("result_code"), inputValue: mutation.payload["result_code"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["create_time"] === undefined) || mutation.payload["create_time"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("create_time") });

      if ((mutation.action === "Create" && mutation.payload["update_time"] === undefined) || mutation.payload["update_time"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("update_time") });


    },
  },
  "UsageWindow": {
    checkAndFix(context, mutation, results) {
      if (mutation.action === "Create") {
        ContextFix.apply(context, mutation, "create_time", "now", []);
      }

      if (mutation.action === "Create") {
        ContextFix.apply(context, mutation, "update_time", "now", []);
      }
      if (mutation.action === "Update") {
        ContextFix.apply(context, mutation, "update_time", "now", []);
      }


      if ((mutation.action === "Create" && mutation.payload["billing_platform"] === undefined) || mutation.payload["billing_platform"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("billing_platform") });

      if ((mutation.action === "Create" && mutation.payload["iam_team_key"] === undefined) || mutation.payload["iam_team_key"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("iam_team_key") });
      if (mutation.payload["iam_team_key"] != null && [...String(mutation.payload["iam_team_key"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("iam_team_key"), inputValue: mutation.payload["iam_team_key"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["window_key"] === undefined) || mutation.payload["window_key"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("window_key") });
      if (mutation.payload["window_key"] != null && [...String(mutation.payload["window_key"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("window_key"), inputValue: mutation.payload["window_key"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["period_start"] === undefined) || mutation.payload["period_start"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("period_start") });
      if (mutation.payload["period_start"] != null && [...String(mutation.payload["period_start"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("period_start"), inputValue: mutation.payload["period_start"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["period_end"] === undefined) || mutation.payload["period_end"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("period_end") });
      if (mutation.payload["period_end"] != null && [...String(mutation.payload["period_end"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("period_end"), inputValue: mutation.payload["period_end"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["charged_units"] === undefined) || mutation.payload["charged_units"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("charged_units") });

      if ((mutation.action === "Create" && mutation.payload["reserved_units"] === undefined) || mutation.payload["reserved_units"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("reserved_units") });

      if ((mutation.action === "Create" && mutation.payload["create_time"] === undefined) || mutation.payload["create_time"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("create_time") });

      if ((mutation.action === "Create" && mutation.payload["update_time"] === undefined) || mutation.payload["update_time"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("update_time") });


    },
  },
  "UsageOperation": {
    checkAndFix(context, mutation, results) {
      if (mutation.action === "Create") {
        ContextFix.apply(context, mutation, "create_time", "now", []);
      }

      if (mutation.action === "Create") {
        ContextFix.apply(context, mutation, "update_time", "now", []);
      }
      if (mutation.action === "Update") {
        ContextFix.apply(context, mutation, "update_time", "now", []);
      }


      if ((mutation.action === "Create" && mutation.payload["usage_window"] === undefined) || mutation.payload["usage_window"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("usage_window") });

      if ((mutation.action === "Create" && mutation.payload["billing_platform"] === undefined) || mutation.payload["billing_platform"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("billing_platform") });

      if ((mutation.action === "Create" && mutation.payload["iam_team_key"] === undefined) || mutation.payload["iam_team_key"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("iam_team_key") });
      if (mutation.payload["iam_team_key"] != null && [...String(mutation.payload["iam_team_key"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("iam_team_key"), inputValue: mutation.payload["iam_team_key"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["operation_key"] === undefined) || mutation.payload["operation_key"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("operation_key") });
      if (mutation.payload["operation_key"] != null && [...String(mutation.payload["operation_key"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("operation_key"), inputValue: mutation.payload["operation_key"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["request_fingerprint"] === undefined) || mutation.payload["request_fingerprint"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("request_fingerprint") });
      if (mutation.payload["request_fingerprint"] != null && [...String(mutation.payload["request_fingerprint"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("request_fingerprint"), inputValue: mutation.payload["request_fingerprint"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["operation_kind"] === undefined) || mutation.payload["operation_kind"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("operation_kind") });
      if (mutation.payload["operation_kind"] != null && [...String(mutation.payload["operation_kind"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("operation_kind"), inputValue: mutation.payload["operation_kind"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["operation_status"] === undefined) || mutation.payload["operation_status"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("operation_status") });
      if (mutation.payload["operation_status"] != null && [...String(mutation.payload["operation_status"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("operation_status"), inputValue: mutation.payload["operation_status"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["policy_revision"] === undefined) || mutation.payload["policy_revision"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("policy_revision") });
      if (mutation.payload["policy_revision"] != null && [...String(mutation.payload["policy_revision"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("policy_revision"), inputValue: mutation.payload["policy_revision"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["input_weight"] === undefined) || mutation.payload["input_weight"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("input_weight") });

      if ((mutation.action === "Create" && mutation.payload["output_weight"] === undefined) || mutation.payload["output_weight"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("output_weight") });

      if ((mutation.action === "Create" && mutation.payload["reserved_units"] === undefined) || mutation.payload["reserved_units"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("reserved_units") });

      if ((mutation.action === "Create" && mutation.payload["charged_units"] === undefined) || mutation.payload["charged_units"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("charged_units") });

      if ((mutation.action === "Create" && mutation.payload["input_units"] === undefined) || mutation.payload["input_units"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("input_units") });

      if ((mutation.action === "Create" && mutation.payload["output_units"] === undefined) || mutation.payload["output_units"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("output_units") });

      if ((mutation.action === "Create" && mutation.payload["result_code"] === undefined) || mutation.payload["result_code"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("result_code") });
      if (mutation.payload["result_code"] != null && [...String(mutation.payload["result_code"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("result_code"), inputValue: mutation.payload["result_code"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["create_time"] === undefined) || mutation.payload["create_time"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("create_time") });

      if ((mutation.action === "Create" && mutation.payload["update_time"] === undefined) || mutation.payload["update_time"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("update_time") });


    },
  },
  "StorageAccount": {
    checkAndFix(context, mutation, results) {
      if (mutation.action === "Create") {
        ContextFix.apply(context, mutation, "create_time", "now", []);
      }

      if (mutation.action === "Create") {
        ContextFix.apply(context, mutation, "update_time", "now", []);
      }
      if (mutation.action === "Update") {
        ContextFix.apply(context, mutation, "update_time", "now", []);
      }


      if ((mutation.action === "Create" && mutation.payload["billing_platform"] === undefined) || mutation.payload["billing_platform"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("billing_platform") });

      if ((mutation.action === "Create" && mutation.payload["iam_team_key"] === undefined) || mutation.payload["iam_team_key"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("iam_team_key") });
      if (mutation.payload["iam_team_key"] != null && [...String(mutation.payload["iam_team_key"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("iam_team_key"), inputValue: mutation.payload["iam_team_key"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["occupied_bytes"] === undefined) || mutation.payload["occupied_bytes"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("occupied_bytes") });

      if ((mutation.action === "Create" && mutation.payload["create_time"] === undefined) || mutation.payload["create_time"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("create_time") });

      if ((mutation.action === "Create" && mutation.payload["update_time"] === undefined) || mutation.payload["update_time"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("update_time") });


    },
  },
  "StoredAsset": {
    checkAndFix(context, mutation, results) {
      if (mutation.action === "Create") {
        ContextFix.apply(context, mutation, "create_time", "now", []);
      }

      if (mutation.action === "Create") {
        ContextFix.apply(context, mutation, "update_time", "now", []);
      }
      if (mutation.action === "Update") {
        ContextFix.apply(context, mutation, "update_time", "now", []);
      }


      if ((mutation.action === "Create" && mutation.payload["storage_account"] === undefined) || mutation.payload["storage_account"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("storage_account") });

      if ((mutation.action === "Create" && mutation.payload["billing_platform"] === undefined) || mutation.payload["billing_platform"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("billing_platform") });

      if ((mutation.action === "Create" && mutation.payload["object_key"] === undefined) || mutation.payload["object_key"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("object_key") });
      if (mutation.payload["object_key"] != null && [...String(mutation.payload["object_key"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("object_key"), inputValue: mutation.payload["object_key"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["content_kind"] === undefined) || mutation.payload["content_kind"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("content_kind") });
      if (mutation.payload["content_kind"] != null && [...String(mutation.payload["content_kind"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("content_kind"), inputValue: mutation.payload["content_kind"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["byte_count"] === undefined) || mutation.payload["byte_count"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("byte_count") });

      if ((mutation.action === "Create" && mutation.payload["retention_state"] === undefined) || mutation.payload["retention_state"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("retention_state") });
      if (mutation.payload["retention_state"] != null && [...String(mutation.payload["retention_state"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("retention_state"), inputValue: mutation.payload["retention_state"], systemValue: 100 });

      if (mutation.payload["recover_until"] != null && [...String(mutation.payload["recover_until"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("recover_until"), inputValue: mutation.payload["recover_until"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["create_time"] === undefined) || mutation.payload["create_time"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("create_time") });

      if ((mutation.action === "Create" && mutation.payload["update_time"] === undefined) || mutation.payload["update_time"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("update_time") });


    },
  },
  "RefundRequest": {
    checkAndFix(context, mutation, results) {
      if (mutation.action === "Create") {
        ContextFix.apply(context, mutation, "create_time", "now", []);
      }

      if (mutation.action === "Create") {
        ContextFix.apply(context, mutation, "update_time", "now", []);
      }
      if (mutation.action === "Update") {
        ContextFix.apply(context, mutation, "update_time", "now", []);
      }


      if ((mutation.action === "Create" && mutation.payload["organization_account"] === undefined) || mutation.payload["organization_account"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("organization_account") });

      if ((mutation.action === "Create" && mutation.payload["subscription_record"] === undefined) || mutation.payload["subscription_record"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("subscription_record") });

      if ((mutation.action === "Create" && mutation.payload["transaction_key"] === undefined) || mutation.payload["transaction_key"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("transaction_key") });
      if (mutation.payload["transaction_key"] != null && [...String(mutation.payload["transaction_key"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("transaction_key"), inputValue: mutation.payload["transaction_key"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["request_key"] === undefined) || mutation.payload["request_key"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("request_key") });
      if (mutation.payload["request_key"] != null && [...String(mutation.payload["request_key"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("request_key"), inputValue: mutation.payload["request_key"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["received_at"] === undefined) || mutation.payload["received_at"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("received_at") });
      if (mutation.payload["received_at"] != null && [...String(mutation.payload["received_at"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("received_at"), inputValue: mutation.payload["received_at"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["amount_minor"] === undefined) || mutation.payload["amount_minor"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("amount_minor") });

      if ((mutation.action === "Create" && mutation.payload["currency_code"] === undefined) || mutation.payload["currency_code"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("currency_code") });
      if (mutation.payload["currency_code"] != null && [...String(mutation.payload["currency_code"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("currency_code"), inputValue: mutation.payload["currency_code"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["refund_status"] === undefined) || mutation.payload["refund_status"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("refund_status") });
      if (mutation.payload["refund_status"] != null && [...String(mutation.payload["refund_status"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("refund_status"), inputValue: mutation.payload["refund_status"], systemValue: 100 });

      if (mutation.payload["provider_adjustment_key"] != null && [...String(mutation.payload["provider_adjustment_key"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("provider_adjustment_key"), inputValue: mutation.payload["provider_adjustment_key"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["last_transition_at"] === undefined) || mutation.payload["last_transition_at"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("last_transition_at") });
      if (mutation.payload["last_transition_at"] != null && [...String(mutation.payload["last_transition_at"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("last_transition_at"), inputValue: mutation.payload["last_transition_at"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["create_time"] === undefined) || mutation.payload["create_time"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("create_time") });

      if ((mutation.action === "Create" && mutation.payload["update_time"] === undefined) || mutation.payload["update_time"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("update_time") });


    },
  },
  "PlanChangeCommand": {
    checkAndFix(context, mutation, results) {
      if (mutation.action === "Create") {
        ContextFix.apply(context, mutation, "create_time", "now", []);
      }

      if (mutation.action === "Create") {
        ContextFix.apply(context, mutation, "update_time", "now", []);
      }
      if (mutation.action === "Update") {
        ContextFix.apply(context, mutation, "update_time", "now", []);
      }


      if ((mutation.action === "Create" && mutation.payload["organization_account"] === undefined) || mutation.payload["organization_account"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("organization_account") });

      if ((mutation.action === "Create" && mutation.payload["subscription_record"] === undefined) || mutation.payload["subscription_record"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("subscription_record") });

      if ((mutation.action === "Create" && mutation.payload["actor_subject"] === undefined) || mutation.payload["actor_subject"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("actor_subject") });
      if (mutation.payload["actor_subject"] != null && [...String(mutation.payload["actor_subject"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("actor_subject"), inputValue: mutation.payload["actor_subject"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["command_key"] === undefined) || mutation.payload["command_key"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("command_key") });
      if (mutation.payload["command_key"] != null && [...String(mutation.payload["command_key"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("command_key"), inputValue: mutation.payload["command_key"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["from_price_key"] === undefined) || mutation.payload["from_price_key"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("from_price_key") });
      if (mutation.payload["from_price_key"] != null && [...String(mutation.payload["from_price_key"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("from_price_key"), inputValue: mutation.payload["from_price_key"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["target_price_key"] === undefined) || mutation.payload["target_price_key"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("target_price_key") });
      if (mutation.payload["target_price_key"] != null && [...String(mutation.payload["target_price_key"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("target_price_key"), inputValue: mutation.payload["target_price_key"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["effective_at"] === undefined) || mutation.payload["effective_at"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("effective_at") });
      if (mutation.payload["effective_at"] != null && [...String(mutation.payload["effective_at"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("effective_at"), inputValue: mutation.payload["effective_at"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["change_status"] === undefined) || mutation.payload["change_status"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("change_status") });
      if (mutation.payload["change_status"] != null && [...String(mutation.payload["change_status"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("change_status"), inputValue: mutation.payload["change_status"], systemValue: 100 });

      if (mutation.payload["provider_transaction_key"] != null && [...String(mutation.payload["provider_transaction_key"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("provider_transaction_key"), inputValue: mutation.payload["provider_transaction_key"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["paid_until"] === undefined) || mutation.payload["paid_until"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("paid_until") });
      if (mutation.payload["paid_until"] != null && [...String(mutation.payload["paid_until"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("paid_until"), inputValue: mutation.payload["paid_until"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["expected_until"] === undefined) || mutation.payload["expected_until"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("expected_until") });
      if (mutation.payload["expected_until"] != null && [...String(mutation.payload["expected_until"])].length > 100) results.push({ ruleId: "max_length", location: ObjectLocation.property("expected_until"), inputValue: mutation.payload["expected_until"], systemValue: 100 });

      if ((mutation.action === "Create" && mutation.payload["expected_amount_minor"] === undefined) || mutation.payload["expected_amount_minor"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("expected_amount_minor") });

      if ((mutation.action === "Create" && mutation.payload["create_time"] === undefined) || mutation.payload["create_time"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("create_time") });

      if ((mutation.action === "Create" && mutation.payload["update_time"] === undefined) || mutation.payload["update_time"] === null) results.push({ ruleId: "required", location: ObjectLocation.property("update_time") });


    },
  }
}, { ...{
  defaultDomainRoot: { entity: "BillingPlatform", id: "1", values: { "platformName": "TeaQL Billing", "createTime": "createTime()", "updateTime": "updateTime()" } },
  constants: [
    { entity: "PlanTier", id: "1001", values: { "billingPlatform": "1", "name": "Free", "code": "FREE", "displayOrder": decimal("1"), "color": "#2563EB", "progress": decimal("0") } },
    { entity: "PlanTier", id: "1002", values: { "billingPlatform": "1", "name": "Plus", "code": "PLUS", "displayOrder": decimal("2"), "color": "#2563EB", "progress": decimal("0") } },
    { entity: "PlanTier", id: "1003", values: { "billingPlatform": "1", "name": "Pro", "code": "PRO", "displayOrder": decimal("3"), "color": "#2563EB", "progress": decimal("0") } },
    { entity: "PlanTier", id: "1004", values: { "billingPlatform": "1", "name": "Max", "code": "MAX", "displayOrder": decimal("4"), "color": "#2563EB", "progress": decimal("0") } },
    { entity: "CheckoutState", id: "1001", values: { "billingPlatform": "1", "name": "Pending", "code": "PENDING", "displayOrder": decimal("1"), "color": "#2563EB", "progress": decimal("0") } },
    { entity: "CheckoutState", id: "1002", values: { "billingPlatform": "1", "name": "Ready", "code": "READY", "displayOrder": decimal("2"), "color": "#2563EB", "progress": decimal("0") } },
    { entity: "CheckoutState", id: "1003", values: { "billingPlatform": "1", "name": "Completed", "code": "COMPLETED", "displayOrder": decimal("3"), "color": "#2563EB", "progress": decimal("0") } },
    { entity: "CheckoutState", id: "1004", values: { "billingPlatform": "1", "name": "Closed", "code": "CLOSED", "displayOrder": decimal("4"), "color": "#6B7280", "progress": decimal("0") } },
    { entity: "CommandState", id: "1001", values: { "billingPlatform": "1", "name": "Prepared", "code": "PREPARED", "displayOrder": decimal("1"), "color": "#2563EB", "progress": decimal("0") } },
    { entity: "CommandState", id: "1002", values: { "billingPlatform": "1", "name": "Confirmed", "code": "CONFIRMED", "displayOrder": decimal("2"), "color": "#2563EB", "progress": decimal("0") } },
    { entity: "CommandState", id: "1003", values: { "billingPlatform": "1", "name": "Uncertain", "code": "UNCERTAIN", "displayOrder": decimal("3"), "color": "#2563EB", "progress": decimal("0") } },
    { entity: "CommandState", id: "1004", values: { "billingPlatform": "1", "name": "Rejected", "code": "REJECTED", "displayOrder": decimal("4"), "color": "#2563EB", "progress": decimal("0") } },
    { entity: "CommandState", id: "1005", values: { "billingPlatform": "1", "name": "Observed", "code": "OBSERVED", "displayOrder": decimal("5"), "color": "#2563EB", "progress": decimal("0") } }
  ]
}, ensure: ensureGeneratedBootstrap }).withCheckerPresentation(CheckerPresentationModel.fromJson("{\"schema\":\"teaql.checker-model/v1\",\"revision\":\"sha256:ff38844fa489699d37d087ebdd5fd7f8880ed7cac96091b10cced70b7968bf87\",\"entities\":{\"BillingPlatform\":{\"labels\":{\"en\":\"Billing Platform\"},\"fields\":[{\"name\":\"checkout_state_list\",\"targetType\":\"CheckoutState\",\"labels\":{\"en\":\"Checkout State\"},\"aliases\":[\"CheckoutStateList\",\"checkoutStateList\"]},{\"name\":\"command_state_list\",\"targetType\":\"CommandState\",\"labels\":{\"en\":\"Command State\"},\"aliases\":[\"CommandStateList\",\"commandStateList\"]},{\"name\":\"create_time\",\"labels\":{\"en\":\"create time\"},\"aliases\":[\"CreateTime\",\"createTime\"]},{\"name\":\"id\",\"labels\":{\"en\":\"id\"},\"aliases\":[\"Id\"]},{\"name\":\"organization_account_list\",\"targetType\":\"OrganizationAccount\",\"labels\":{\"en\":\"Organization Account\"},\"aliases\":[\"OrganizationAccountList\",\"organizationAccountList\"]},{\"name\":\"plan_tier_list\",\"targetType\":\"PlanTier\",\"labels\":{\"en\":\"Plan Tier\"},\"aliases\":[\"PlanTierList\",\"planTierList\"]},{\"name\":\"platform_name\",\"labels\":{\"en\":\"platform name\"},\"aliases\":[\"PlatformName\",\"platformName\"]},{\"name\":\"storage_account_list\",\"targetType\":\"StorageAccount\",\"labels\":{\"en\":\"Storage Account\"},\"aliases\":[\"StorageAccountList\",\"storageAccountList\"]},{\"name\":\"stored_asset_list\",\"targetType\":\"StoredAsset\",\"labels\":{\"en\":\"Stored Asset\"},\"aliases\":[\"StoredAssetList\",\"storedAssetList\"]},{\"name\":\"update_time\",\"labels\":{\"en\":\"update time\"},\"aliases\":[\"UpdateTime\",\"updateTime\"]},{\"name\":\"usage_operation_list\",\"targetType\":\"UsageOperation\",\"labels\":{\"en\":\"Usage Operation\"},\"aliases\":[\"UsageOperationList\",\"usageOperationList\"]},{\"name\":\"usage_window_list\",\"targetType\":\"UsageWindow\",\"labels\":{\"en\":\"Usage Window\"},\"aliases\":[\"UsageWindowList\",\"usageWindowList\"]},{\"name\":\"version\",\"labels\":{\"en\":\"version\"},\"aliases\":[\"Version\"]}]},\"CancellationCommand\":{\"labels\":{\"en\":\"Cancellation Command\"},\"fields\":[{\"name\":\"actor_subject\",\"labels\":{\"en\":\"actor subject\"},\"aliases\":[\"ActorSubject\",\"actorSubject\"]},{\"name\":\"command_key\",\"labels\":{\"en\":\"command key\"},\"aliases\":[\"CommandKey\",\"commandKey\"]},{\"name\":\"command_state\",\"targetType\":\"CommandState\",\"labels\":{\"en\":\"Command State\"},\"aliases\":[\"CommandState\",\"commandState\"]},{\"name\":\"create_time\",\"labels\":{\"en\":\"create time\"},\"aliases\":[\"CreateTime\",\"createTime\"]},{\"name\":\"expected_period_end\",\"labels\":{\"en\":\"expected period end\",\"zh-CN\":\"2026-12-28T10\"},\"aliases\":[\"ExpectedPeriodEnd\",\"expectedPeriodEnd\"]},{\"name\":\"id\",\"labels\":{\"en\":\"id\"},\"aliases\":[\"Id\"]},{\"name\":\"operation_key\",\"labels\":{\"en\":\"operation key\"},\"aliases\":[\"OperationKey\",\"operationKey\"]},{\"name\":\"organization_account\",\"targetType\":\"OrganizationAccount\",\"labels\":{\"en\":\"Organization Account\"},\"aliases\":[\"OrganizationAccount\",\"organizationAccount\"]},{\"name\":\"requested_at\",\"labels\":{\"en\":\"requested at\",\"zh-CN\":\"2026-12-04T00\"},\"aliases\":[\"RequestedAt\",\"requestedAt\"]},{\"name\":\"result_code\",\"labels\":{\"en\":\"result code\"},\"aliases\":[\"ResultCode\",\"resultCode\"]},{\"name\":\"subscription_record\",\"targetType\":\"SubscriptionRecord\",\"labels\":{\"en\":\"Subscription Record\"},\"aliases\":[\"SubscriptionRecord\",\"subscriptionRecord\"]},{\"name\":\"update_time\",\"labels\":{\"en\":\"update time\"},\"aliases\":[\"UpdateTime\",\"updateTime\"]},{\"name\":\"version\",\"labels\":{\"en\":\"version\"},\"aliases\":[\"Version\"]}]},\"CheckoutIntent\":{\"labels\":{\"en\":\"Checkout Intent\"},\"fields\":[{\"name\":\"checkout_state\",\"targetType\":\"CheckoutState\",\"labels\":{\"en\":\"Checkout State\"},\"aliases\":[\"CheckoutState\",\"checkoutState\"]},{\"name\":\"correlation_key\",\"labels\":{\"en\":\"correlation key\"},\"aliases\":[\"CorrelationKey\",\"correlationKey\"]},{\"name\":\"create_time\",\"labels\":{\"en\":\"create time\"},\"aliases\":[\"CreateTime\",\"createTime\"]},{\"name\":\"id\",\"labels\":{\"en\":\"id\"},\"aliases\":[\"Id\"]},{\"name\":\"organization_account\",\"targetType\":\"OrganizationAccount\",\"labels\":{\"en\":\"Organization Account\"},\"aliases\":[\"OrganizationAccount\",\"organizationAccount\"]},{\"name\":\"plan_tier\",\"targetType\":\"PlanTier\",\"labels\":{\"en\":\"Plan Tier\"},\"aliases\":[\"PlanTier\",\"planTier\"]},{\"name\":\"price_key\",\"labels\":{\"en\":\"price key\"},\"aliases\":[\"PriceKey\",\"priceKey\"]},{\"name\":\"provider_transaction_key\",\"labels\":{\"en\":\"provider transaction key\"},\"aliases\":[\"ProviderTransactionKey\",\"providerTransactionKey\"]},{\"name\":\"requester_subject\",\"labels\":{\"en\":\"requester subject\"},\"aliases\":[\"RequesterSubject\",\"requesterSubject\"]},{\"name\":\"update_time\",\"labels\":{\"en\":\"update time\"},\"aliases\":[\"UpdateTime\",\"updateTime\"]},{\"name\":\"version\",\"labels\":{\"en\":\"version\"},\"aliases\":[\"Version\"]},{\"name\":\"webhook_receipt_list\",\"targetType\":\"WebhookReceipt\",\"labels\":{\"en\":\"Webhook Receipt\"},\"aliases\":[\"WebhookReceiptList\",\"webhookReceiptList\"]}]},\"CheckoutState\":{\"labels\":{\"en\":\"Checkout State\"},\"fields\":[{\"name\":\"billing_platform\",\"targetType\":\"BillingPlatform\",\"labels\":{\"en\":\"Billing Platform\"},\"aliases\":[\"BillingPlatform\",\"billingPlatform\"]},{\"name\":\"checkout_intent_list\",\"targetType\":\"CheckoutIntent\",\"labels\":{\"en\":\"Checkout Intent\"},\"aliases\":[\"CheckoutIntentList\",\"checkoutIntentList\"]},{\"name\":\"code\",\"labels\":{\"en\":\"code\"},\"aliases\":[\"Code\"]},{\"name\":\"color\",\"labels\":{\"en\":\"color\"},\"aliases\":[\"Color\"]},{\"name\":\"display_order\",\"labels\":{\"en\":\"display order\"},\"aliases\":[\"DisplayOrder\",\"displayOrder\"]},{\"name\":\"id\",\"labels\":{\"en\":\"id\"},\"aliases\":[\"Id\"]},{\"name\":\"name\",\"labels\":{\"en\":\"name\"},\"aliases\":[\"Name\"]},{\"name\":\"progress\",\"labels\":{\"en\":\"progress\"},\"aliases\":[\"Progress\"]},{\"name\":\"version\",\"labels\":{\"en\":\"version\"},\"aliases\":[\"Version\"]}]},\"CommandState\":{\"labels\":{\"en\":\"Command State\"},\"fields\":[{\"name\":\"billing_platform\",\"targetType\":\"BillingPlatform\",\"labels\":{\"en\":\"Billing Platform\"},\"aliases\":[\"BillingPlatform\",\"billingPlatform\"]},{\"name\":\"cancellation_command_list\",\"targetType\":\"CancellationCommand\",\"labels\":{\"en\":\"Cancellation Command\"},\"aliases\":[\"CancellationCommandList\",\"cancellationCommandList\"]},{\"name\":\"code\",\"labels\":{\"en\":\"code\"},\"aliases\":[\"Code\"]},{\"name\":\"color\",\"labels\":{\"en\":\"color\"},\"aliases\":[\"Color\"]},{\"name\":\"display_order\",\"labels\":{\"en\":\"display order\"},\"aliases\":[\"DisplayOrder\",\"displayOrder\"]},{\"name\":\"id\",\"labels\":{\"en\":\"id\"},\"aliases\":[\"Id\"]},{\"name\":\"name\",\"labels\":{\"en\":\"name\"},\"aliases\":[\"Name\"]},{\"name\":\"progress\",\"labels\":{\"en\":\"progress\"},\"aliases\":[\"Progress\"]},{\"name\":\"version\",\"labels\":{\"en\":\"version\"},\"aliases\":[\"Version\"]}]},\"OrganizationAccount\":{\"labels\":{\"en\":\"Organization Account\"},\"fields\":[{\"name\":\"billing_platform\",\"targetType\":\"BillingPlatform\",\"labels\":{\"en\":\"Billing Platform\"},\"aliases\":[\"BillingPlatform\",\"billingPlatform\"]},{\"name\":\"cancellation_command_list\",\"targetType\":\"CancellationCommand\",\"labels\":{\"en\":\"Cancellation Command\"},\"aliases\":[\"CancellationCommandList\",\"cancellationCommandList\"]},{\"name\":\"checkout_intent_list\",\"targetType\":\"CheckoutIntent\",\"labels\":{\"en\":\"Checkout Intent\"},\"aliases\":[\"CheckoutIntentList\",\"checkoutIntentList\"]},{\"name\":\"create_time\",\"labels\":{\"en\":\"create time\"},\"aliases\":[\"CreateTime\",\"createTime\"]},{\"name\":\"iam_team_key\",\"labels\":{\"en\":\"iam team key\"},\"aliases\":[\"IamTeamKey\",\"iamTeamKey\"]},{\"name\":\"id\",\"labels\":{\"en\":\"id\"},\"aliases\":[\"Id\"]},{\"name\":\"organization_entitlement_list\",\"targetType\":\"OrganizationEntitlement\",\"labels\":{\"en\":\"Organization Entitlement\"},\"aliases\":[\"OrganizationEntitlementList\",\"organizationEntitlementList\"]},{\"name\":\"plan_change_command_list\",\"targetType\":\"PlanChangeCommand\",\"labels\":{\"en\":\"Plan Change Command\"},\"aliases\":[\"PlanChangeCommandList\",\"planChangeCommandList\"]},{\"name\":\"refund_request_list\",\"targetType\":\"RefundRequest\",\"labels\":{\"en\":\"Refund Request\"},\"aliases\":[\"RefundRequestList\",\"refundRequestList\"]},{\"name\":\"subscription_record_list\",\"targetType\":\"SubscriptionRecord\",\"labels\":{\"en\":\"Subscription Record\"},\"aliases\":[\"SubscriptionRecordList\",\"subscriptionRecordList\"]},{\"name\":\"update_time\",\"labels\":{\"en\":\"update time\"},\"aliases\":[\"UpdateTime\",\"updateTime\"]},{\"name\":\"version\",\"labels\":{\"en\":\"version\"},\"aliases\":[\"Version\"]},{\"name\":\"webhook_receipt_list\",\"targetType\":\"WebhookReceipt\",\"labels\":{\"en\":\"Webhook Receipt\"},\"aliases\":[\"WebhookReceiptList\",\"webhookReceiptList\"]}]},\"OrganizationEntitlement\":{\"labels\":{\"en\":\"Organization Entitlement\"},\"fields\":[{\"name\":\"allowance_anchor\",\"labels\":{\"en\":\"allowance anchor\",\"zh-CN\":\"2030-01-10T00\"},\"aliases\":[\"AllowanceAnchor\",\"allowanceAnchor\"]},{\"name\":\"create_time\",\"labels\":{\"en\":\"create time\"},\"aliases\":[\"CreateTime\",\"createTime\"]},{\"name\":\"id\",\"labels\":{\"en\":\"id\"},\"aliases\":[\"Id\"]},{\"name\":\"last_transaction_key\",\"labels\":{\"en\":\"last transaction key\"},\"aliases\":[\"LastTransactionKey\",\"lastTransactionKey\"]},{\"name\":\"organization_account\",\"targetType\":\"OrganizationAccount\",\"labels\":{\"en\":\"Organization Account\"},\"aliases\":[\"OrganizationAccount\",\"organizationAccount\"]},{\"name\":\"plan_tier\",\"targetType\":\"PlanTier\",\"labels\":{\"en\":\"Plan Tier\"},\"aliases\":[\"PlanTier\",\"planTier\"]},{\"name\":\"subscription_record\",\"targetType\":\"SubscriptionRecord\",\"labels\":{\"en\":\"Subscription Record\"},\"aliases\":[\"SubscriptionRecord\",\"subscriptionRecord\"]},{\"name\":\"update_time\",\"labels\":{\"en\":\"update time\"},\"aliases\":[\"UpdateTime\",\"updateTime\"]},{\"name\":\"valid_until\",\"labels\":{\"en\":\"valid until\",\"zh-CN\":\"2026-12-28T10\"},\"aliases\":[\"ValidUntil\",\"validUntil\"]},{\"name\":\"version\",\"labels\":{\"en\":\"version\"},\"aliases\":[\"Version\"]}]},\"PlanChangeCommand\":{\"labels\":{\"en\":\"Plan Change Command\"},\"fields\":[{\"name\":\"actor_subject\",\"labels\":{\"en\":\"actor subject\"},\"aliases\":[\"ActorSubject\",\"actorSubject\"]},{\"name\":\"change_status\",\"labels\":{\"en\":\"change status\"},\"aliases\":[\"ChangeStatus\",\"changeStatus\"]},{\"name\":\"command_key\",\"labels\":{\"en\":\"command key\"},\"aliases\":[\"CommandKey\",\"commandKey\"]},{\"name\":\"create_time\",\"labels\":{\"en\":\"create time\"},\"aliases\":[\"CreateTime\",\"createTime\"]},{\"name\":\"effective_at\",\"labels\":{\"en\":\"effective at\",\"zh-CN\":\"2030-01-10T00\"},\"aliases\":[\"EffectiveAt\",\"effectiveAt\"]},{\"name\":\"expected_amount_minor\",\"labels\":{\"en\":\"expected amount minor\"},\"aliases\":[\"ExpectedAmountMinor\",\"expectedAmountMinor\"]},{\"name\":\"expected_until\",\"labels\":{\"en\":\"expected until\",\"zh-CN\":\"2030-01-31T00\"},\"aliases\":[\"ExpectedUntil\",\"expectedUntil\"]},{\"name\":\"from_price_key\",\"labels\":{\"en\":\"from price key\"},\"aliases\":[\"FromPriceKey\",\"fromPriceKey\"]},{\"name\":\"id\",\"labels\":{\"en\":\"id\"},\"aliases\":[\"Id\"]},{\"name\":\"organization_account\",\"targetType\":\"OrganizationAccount\",\"labels\":{\"en\":\"Organization Account\"},\"aliases\":[\"OrganizationAccount\",\"organizationAccount\"]},{\"name\":\"paid_until\",\"labels\":{\"en\":\"paid until\",\"zh-CN\":\"2030-01-31T00\"},\"aliases\":[\"PaidUntil\",\"paidUntil\"]},{\"name\":\"provider_transaction_key\",\"labels\":{\"en\":\"provider transaction key\"},\"aliases\":[\"ProviderTransactionKey\",\"providerTransactionKey\"]},{\"name\":\"subscription_record\",\"targetType\":\"SubscriptionRecord\",\"labels\":{\"en\":\"Subscription Record\"},\"aliases\":[\"SubscriptionRecord\",\"subscriptionRecord\"]},{\"name\":\"target_price_key\",\"labels\":{\"en\":\"target price key\"},\"aliases\":[\"TargetPriceKey\",\"targetPriceKey\"]},{\"name\":\"update_time\",\"labels\":{\"en\":\"update time\"},\"aliases\":[\"UpdateTime\",\"updateTime\"]},{\"name\":\"version\",\"labels\":{\"en\":\"version\"},\"aliases\":[\"Version\"]}]},\"PlanTier\":{\"labels\":{\"en\":\"Plan Tier\"},\"fields\":[{\"name\":\"billing_platform\",\"targetType\":\"BillingPlatform\",\"labels\":{\"en\":\"Billing Platform\"},\"aliases\":[\"BillingPlatform\",\"billingPlatform\"]},{\"name\":\"checkout_intent_list\",\"targetType\":\"CheckoutIntent\",\"labels\":{\"en\":\"Checkout Intent\"},\"aliases\":[\"CheckoutIntentList\",\"checkoutIntentList\"]},{\"name\":\"code\",\"labels\":{\"en\":\"code\"},\"aliases\":[\"Code\"]},{\"name\":\"color\",\"labels\":{\"en\":\"color\"},\"aliases\":[\"Color\"]},{\"name\":\"display_order\",\"labels\":{\"en\":\"display order\"},\"aliases\":[\"DisplayOrder\",\"displayOrder\"]},{\"name\":\"id\",\"labels\":{\"en\":\"id\"},\"aliases\":[\"Id\"]},{\"name\":\"name\",\"labels\":{\"en\":\"name\"},\"aliases\":[\"Name\"]},{\"name\":\"organization_entitlement_list\",\"targetType\":\"OrganizationEntitlement\",\"labels\":{\"en\":\"Organization Entitlement\"},\"aliases\":[\"OrganizationEntitlementList\",\"organizationEntitlementList\"]},{\"name\":\"progress\",\"labels\":{\"en\":\"progress\"},\"aliases\":[\"Progress\"]},{\"name\":\"subscription_record_list\",\"targetType\":\"SubscriptionRecord\",\"labels\":{\"en\":\"Subscription Record\"},\"aliases\":[\"SubscriptionRecordList\",\"subscriptionRecordList\"]},{\"name\":\"version\",\"labels\":{\"en\":\"version\"},\"aliases\":[\"Version\"]}]},\"RefundRequest\":{\"labels\":{\"en\":\"Refund Request\"},\"fields\":[{\"name\":\"amount_minor\",\"labels\":{\"en\":\"amount minor\"},\"aliases\":[\"AmountMinor\",\"amountMinor\"]},{\"name\":\"create_time\",\"labels\":{\"en\":\"create time\"},\"aliases\":[\"CreateTime\",\"createTime\"]},{\"name\":\"currency_code\",\"labels\":{\"en\":\"currency code\"},\"aliases\":[\"CurrencyCode\",\"currencyCode\"]},{\"name\":\"id\",\"labels\":{\"en\":\"id\"},\"aliases\":[\"Id\"]},{\"name\":\"last_transition_at\",\"labels\":{\"en\":\"last transition at\",\"zh-CN\":\"2030-01-02T00\"},\"aliases\":[\"LastTransitionAt\",\"lastTransitionAt\"]},{\"name\":\"organization_account\",\"targetType\":\"OrganizationAccount\",\"labels\":{\"en\":\"Organization Account\"},\"aliases\":[\"OrganizationAccount\",\"organizationAccount\"]},{\"name\":\"provider_adjustment_key\",\"labels\":{\"en\":\"provider adjustment key\"},\"aliases\":[\"ProviderAdjustmentKey\",\"providerAdjustmentKey\"]},{\"name\":\"received_at\",\"labels\":{\"en\":\"received at\",\"zh-CN\":\"2030-01-02T00\"},\"aliases\":[\"ReceivedAt\",\"receivedAt\"]},{\"name\":\"refund_status\",\"labels\":{\"en\":\"refund status\"},\"aliases\":[\"RefundStatus\",\"refundStatus\"]},{\"name\":\"request_key\",\"labels\":{\"en\":\"request key\"},\"aliases\":[\"RequestKey\",\"requestKey\"]},{\"name\":\"subscription_record\",\"targetType\":\"SubscriptionRecord\",\"labels\":{\"en\":\"Subscription Record\"},\"aliases\":[\"SubscriptionRecord\",\"subscriptionRecord\"]},{\"name\":\"transaction_key\",\"labels\":{\"en\":\"transaction key\"},\"aliases\":[\"TransactionKey\",\"transactionKey\"]},{\"name\":\"update_time\",\"labels\":{\"en\":\"update time\"},\"aliases\":[\"UpdateTime\",\"updateTime\"]},{\"name\":\"version\",\"labels\":{\"en\":\"version\"},\"aliases\":[\"Version\"]}]},\"StorageAccount\":{\"labels\":{\"en\":\"Storage Account\"},\"fields\":[{\"name\":\"billing_platform\",\"targetType\":\"BillingPlatform\",\"labels\":{\"en\":\"Billing Platform\"},\"aliases\":[\"BillingPlatform\",\"billingPlatform\"]},{\"name\":\"create_time\",\"labels\":{\"en\":\"create time\"},\"aliases\":[\"CreateTime\",\"createTime\"]},{\"name\":\"iam_team_key\",\"labels\":{\"en\":\"iam team key\"},\"aliases\":[\"IamTeamKey\",\"iamTeamKey\"]},{\"name\":\"id\",\"labels\":{\"en\":\"id\"},\"aliases\":[\"Id\"]},{\"name\":\"occupied_bytes\",\"labels\":{\"en\":\"occupied bytes\"},\"aliases\":[\"OccupiedBytes\",\"occupiedBytes\"]},{\"name\":\"stored_asset_list\",\"targetType\":\"StoredAsset\",\"labels\":{\"en\":\"Stored Asset\"},\"aliases\":[\"StoredAssetList\",\"storedAssetList\"]},{\"name\":\"update_time\",\"labels\":{\"en\":\"update time\"},\"aliases\":[\"UpdateTime\",\"updateTime\"]},{\"name\":\"version\",\"labels\":{\"en\":\"version\"},\"aliases\":[\"Version\"]}]},\"StoredAsset\":{\"labels\":{\"en\":\"Stored Asset\"},\"fields\":[{\"name\":\"billing_platform\",\"targetType\":\"BillingPlatform\",\"labels\":{\"en\":\"Billing Platform\"},\"aliases\":[\"BillingPlatform\",\"billingPlatform\"]},{\"name\":\"byte_count\",\"labels\":{\"en\":\"byte count\"},\"aliases\":[\"ByteCount\",\"byteCount\"]},{\"name\":\"content_kind\",\"labels\":{\"en\":\"content kind\"},\"aliases\":[\"ContentKind\",\"contentKind\"]},{\"name\":\"create_time\",\"labels\":{\"en\":\"create time\"},\"aliases\":[\"CreateTime\",\"createTime\"]},{\"name\":\"id\",\"labels\":{\"en\":\"id\"},\"aliases\":[\"Id\"]},{\"name\":\"object_key\",\"labels\":{\"en\":\"object key\"},\"aliases\":[\"ObjectKey\",\"objectKey\"]},{\"name\":\"recover_until\",\"labels\":{\"en\":\"recover until\",\"zh-CN\":\"2030-02-10T00\"},\"aliases\":[\"RecoverUntil\",\"recoverUntil\"]},{\"name\":\"retention_state\",\"labels\":{\"en\":\"retention state\"},\"aliases\":[\"RetentionState\",\"retentionState\"]},{\"name\":\"storage_account\",\"targetType\":\"StorageAccount\",\"labels\":{\"en\":\"Storage Account\"},\"aliases\":[\"StorageAccount\",\"storageAccount\"]},{\"name\":\"update_time\",\"labels\":{\"en\":\"update time\"},\"aliases\":[\"UpdateTime\",\"updateTime\"]},{\"name\":\"version\",\"labels\":{\"en\":\"version\"},\"aliases\":[\"Version\"]}]},\"SubscriptionRecord\":{\"labels\":{\"en\":\"Subscription Record\"},\"fields\":[{\"name\":\"cancellation_command_list\",\"targetType\":\"CancellationCommand\",\"labels\":{\"en\":\"Cancellation Command\"},\"aliases\":[\"CancellationCommandList\",\"cancellationCommandList\"]},{\"name\":\"create_time\",\"labels\":{\"en\":\"create time\"},\"aliases\":[\"CreateTime\",\"createTime\"]},{\"name\":\"id\",\"labels\":{\"en\":\"id\"},\"aliases\":[\"Id\"]},{\"name\":\"last_transaction_key\",\"labels\":{\"en\":\"last transaction key\"},\"aliases\":[\"LastTransactionKey\",\"lastTransactionKey\"]},{\"name\":\"organization_account\",\"targetType\":\"OrganizationAccount\",\"labels\":{\"en\":\"Organization Account\"},\"aliases\":[\"OrganizationAccount\",\"organizationAccount\"]},{\"name\":\"organization_entitlement_list\",\"targetType\":\"OrganizationEntitlement\",\"labels\":{\"en\":\"Organization Entitlement\"},\"aliases\":[\"OrganizationEntitlementList\",\"organizationEntitlementList\"]},{\"name\":\"plan_change_command_list\",\"targetType\":\"PlanChangeCommand\",\"labels\":{\"en\":\"Plan Change Command\"},\"aliases\":[\"PlanChangeCommandList\",\"planChangeCommandList\"]},{\"name\":\"plan_tier\",\"targetType\":\"PlanTier\",\"labels\":{\"en\":\"Plan Tier\"},\"aliases\":[\"PlanTier\",\"planTier\"]},{\"name\":\"price_key\",\"labels\":{\"en\":\"price key\"},\"aliases\":[\"PriceKey\",\"priceKey\"]},{\"name\":\"provider_closed_flag\",\"labels\":{\"en\":\"provider closed flag\"},\"aliases\":[\"ProviderClosedFlag\",\"providerClosedFlag\"]},{\"name\":\"provider_customer_key\",\"labels\":{\"en\":\"provider customer key\"},\"aliases\":[\"ProviderCustomerKey\",\"providerCustomerKey\"]},{\"name\":\"provider_subscription_key\",\"labels\":{\"en\":\"provider subscription key\"},\"aliases\":[\"ProviderSubscriptionKey\",\"providerSubscriptionKey\"]},{\"name\":\"refund_request_list\",\"targetType\":\"RefundRequest\",\"labels\":{\"en\":\"Refund Request\"},\"aliases\":[\"RefundRequestList\",\"refundRequestList\"]},{\"name\":\"update_time\",\"labels\":{\"en\":\"update time\"},\"aliases\":[\"UpdateTime\",\"updateTime\"]},{\"name\":\"version\",\"labels\":{\"en\":\"version\"},\"aliases\":[\"Version\"]}]},\"UsageOperation\":{\"labels\":{\"en\":\"Usage Operation\"},\"fields\":[{\"name\":\"billing_platform\",\"targetType\":\"BillingPlatform\",\"labels\":{\"en\":\"Billing Platform\"},\"aliases\":[\"BillingPlatform\",\"billingPlatform\"]},{\"name\":\"charged_units\",\"labels\":{\"en\":\"charged units\"},\"aliases\":[\"ChargedUnits\",\"chargedUnits\"]},{\"name\":\"create_time\",\"labels\":{\"en\":\"create time\"},\"aliases\":[\"CreateTime\",\"createTime\"]},{\"name\":\"iam_team_key\",\"labels\":{\"en\":\"iam team key\"},\"aliases\":[\"IamTeamKey\",\"iamTeamKey\"]},{\"name\":\"id\",\"labels\":{\"en\":\"id\"},\"aliases\":[\"Id\"]},{\"name\":\"input_units\",\"labels\":{\"en\":\"input units\"},\"aliases\":[\"InputUnits\",\"inputUnits\"]},{\"name\":\"input_weight\",\"labels\":{\"en\":\"input weight\"},\"aliases\":[\"InputWeight\",\"inputWeight\"]},{\"name\":\"operation_key\",\"labels\":{\"en\":\"operation key\"},\"aliases\":[\"OperationKey\",\"operationKey\"]},{\"name\":\"operation_kind\",\"labels\":{\"en\":\"operation kind\"},\"aliases\":[\"OperationKind\",\"operationKind\"]},{\"name\":\"operation_status\",\"labels\":{\"en\":\"operation status\"},\"aliases\":[\"OperationStatus\",\"operationStatus\"]},{\"name\":\"output_units\",\"labels\":{\"en\":\"output units\"},\"aliases\":[\"OutputUnits\",\"outputUnits\"]},{\"name\":\"output_weight\",\"labels\":{\"en\":\"output weight\"},\"aliases\":[\"OutputWeight\",\"outputWeight\"]},{\"name\":\"policy_revision\",\"labels\":{\"en\":\"policy revision\"},\"aliases\":[\"PolicyRevision\",\"policyRevision\"]},{\"name\":\"request_fingerprint\",\"labels\":{\"en\":\"request fingerprint\"},\"aliases\":[\"RequestFingerprint\",\"requestFingerprint\"]},{\"name\":\"reserved_units\",\"labels\":{\"en\":\"reserved units\"},\"aliases\":[\"ReservedUnits\",\"reservedUnits\"]},{\"name\":\"result_code\",\"labels\":{\"en\":\"result code\"},\"aliases\":[\"ResultCode\",\"resultCode\"]},{\"name\":\"update_time\",\"labels\":{\"en\":\"update time\"},\"aliases\":[\"UpdateTime\",\"updateTime\"]},{\"name\":\"usage_window\",\"targetType\":\"UsageWindow\",\"labels\":{\"en\":\"Usage Window\"},\"aliases\":[\"UsageWindow\",\"usageWindow\"]},{\"name\":\"version\",\"labels\":{\"en\":\"version\"},\"aliases\":[\"Version\"]}]},\"UsageWindow\":{\"labels\":{\"en\":\"Usage Window\"},\"fields\":[{\"name\":\"billing_platform\",\"targetType\":\"BillingPlatform\",\"labels\":{\"en\":\"Billing Platform\"},\"aliases\":[\"BillingPlatform\",\"billingPlatform\"]},{\"name\":\"charged_units\",\"labels\":{\"en\":\"charged units\"},\"aliases\":[\"ChargedUnits\",\"chargedUnits\"]},{\"name\":\"create_time\",\"labels\":{\"en\":\"create time\"},\"aliases\":[\"CreateTime\",\"createTime\"]},{\"name\":\"iam_team_key\",\"labels\":{\"en\":\"iam team key\"},\"aliases\":[\"IamTeamKey\",\"iamTeamKey\"]},{\"name\":\"id\",\"labels\":{\"en\":\"id\"},\"aliases\":[\"Id\"]},{\"name\":\"period_end\",\"labels\":{\"en\":\"period end\",\"zh-CN\":\"2030-02-01T00\"},\"aliases\":[\"PeriodEnd\",\"periodEnd\"]},{\"name\":\"period_start\",\"labels\":{\"en\":\"period start\",\"zh-CN\":\"2030-01-01T00\"},\"aliases\":[\"PeriodStart\",\"periodStart\"]},{\"name\":\"reserved_units\",\"labels\":{\"en\":\"reserved units\"},\"aliases\":[\"ReservedUnits\",\"reservedUnits\"]},{\"name\":\"update_time\",\"labels\":{\"en\":\"update time\"},\"aliases\":[\"UpdateTime\",\"updateTime\"]},{\"name\":\"usage_operation_list\",\"targetType\":\"UsageOperation\",\"labels\":{\"en\":\"Usage Operation\"},\"aliases\":[\"UsageOperationList\",\"usageOperationList\"]},{\"name\":\"version\",\"labels\":{\"en\":\"version\"},\"aliases\":[\"Version\"]},{\"name\":\"window_key\",\"labels\":{\"en\":\"window key\"},\"aliases\":[\"WindowKey\",\"windowKey\"]}]},\"WebhookReceipt\":{\"labels\":{\"en\":\"Webhook Receipt\"},\"fields\":[{\"name\":\"actor_subject\",\"labels\":{\"en\":\"actor subject\"},\"aliases\":[\"ActorSubject\",\"actorSubject\"]},{\"name\":\"checkout_intent\",\"targetType\":\"CheckoutIntent\",\"labels\":{\"en\":\"Checkout Intent\"},\"aliases\":[\"CheckoutIntent\",\"checkoutIntent\"]},{\"name\":\"create_time\",\"labels\":{\"en\":\"create time\"},\"aliases\":[\"CreateTime\",\"createTime\"]},{\"name\":\"event_key\",\"labels\":{\"en\":\"event key\"},\"aliases\":[\"EventKey\",\"eventKey\"]},{\"name\":\"event_kind\",\"labels\":{\"en\":\"event kind\"},\"aliases\":[\"EventKind\",\"eventKind\"]},{\"name\":\"id\",\"labels\":{\"en\":\"id\"},\"aliases\":[\"Id\"]},{\"name\":\"occurred_at\",\"labels\":{\"en\":\"occurred at\",\"zh-CN\":\"2026-11-28T00\"},\"aliases\":[\"OccurredAt\",\"occurredAt\"]},{\"name\":\"organization_account\",\"targetType\":\"OrganizationAccount\",\"labels\":{\"en\":\"Organization Account\"},\"aliases\":[\"OrganizationAccount\",\"organizationAccount\"]},{\"name\":\"payload_digest\",\"labels\":{\"en\":\"payload digest\"},\"aliases\":[\"PayloadDigest\",\"payloadDigest\"]},{\"name\":\"transaction_key\",\"labels\":{\"en\":\"transaction key\"},\"aliases\":[\"TransactionKey\",\"transactionKey\"]},{\"name\":\"update_time\",\"labels\":{\"en\":\"update time\"},\"aliases\":[\"UpdateTime\",\"updateTime\"]},{\"name\":\"version\",\"labels\":{\"en\":\"version\"},\"aliases\":[\"Version\"]}]}}}"));