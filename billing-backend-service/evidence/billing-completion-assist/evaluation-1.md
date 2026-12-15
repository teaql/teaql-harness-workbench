model input: billing-backend-service/models/billing.xml
using https://api.teaql.io/latest/evaluate
<!-- ephemeral -->
# KSML Evaluation Report
## 📊 Summary
- **Errors**: 0
- **Warnings**: 4
- **Suggestions**: 0
- **Solids**: 68

## ⚠️ Warnings

| Rule ID | Target | Source | Warning Message |
|---------|--------|--------|-----------------|
| `KSML-BUSINESS-002` | `organization_entitlement.allowance_anchor` | `billing.xml:19` | Field 'allowance_anchor' in business object 'organization_entitlement' should preferably use a rich concrete typical value instead of generic string(). |
| `KSML-BUSINESS-002` | `stored_asset.recover_until` | `billing.xml:32` | Field 'recover_until' in business object 'stored_asset' should preferably use a rich concrete typical value instead of generic string(). |
| `KSML-BUSINESS-002` | `refund_request.provider_adjustment_key` | `billing.xml:33` | Field 'provider_adjustment_key' in business object 'refund_request' should preferably use a rich concrete typical value instead of generic string(). |
| `KSML-BUSINESS-002` | `plan_change_command.provider_transaction_key` | `billing.xml:34` | Field 'provider_transaction_key' in business object 'plan_change_command' should preferably use a rich concrete typical value instead of generic string(). |


## ✅ Solids

| Rule ID | Target | Source | Message |
|---------|--------|--------|---------|
| `KSML-UPLOAD-001` | `` | — | The upload contains 1 files. |
| `KSML-UPLOAD-005` | `` | `billing.xml:2` | Resolved entrypoint: billing.xml |
| `KSML-XML-002` | `` | `billing.xml:2` | The XML document billing.xml was parsed successfully. |
| `KSML-ROOT-003` | `` | `billing.xml:2` | Root name 'billing-backend-service' is well-formed. |
| `KSML-ROOT-008` | `` | `billing.xml:2` | External JSON business fields use the default camelCase profile. |
| `KSML-OBJECT-001` | `billing_platform` | `billing.xml:3` | Object 'billing_platform' defines display name, module, and module key metadata. |
| `KSML-OBJECT-001` | `plan_tier` | `billing.xml:4` | Object 'plan_tier' defines display name, module, and module key metadata. |
| `KSML-OBJECT-001` | `checkout_state` | `billing.xml:10` | Object 'checkout_state' defines display name, module, and module key metadata. |
| `KSML-OBJECT-001` | `organization_account` | `billing.xml:16` | Object 'organization_account' defines display name, module, and module key metadata. |
| `KSML-OBJECT-001` | `checkout_intent` | `billing.xml:17` | Object 'checkout_intent' defines display name, module, and module key metadata. |
| `KSML-OBJECT-001` | `subscription_record` | `billing.xml:18` | Object 'subscription_record' defines display name, module, and module key metadata. |
| `KSML-OBJECT-001` | `organization_entitlement` | `billing.xml:19` | Object 'organization_entitlement' defines display name, module, and module key metadata. |
| `KSML-OBJECT-001` | `webhook_receipt` | `billing.xml:20` | Object 'webhook_receipt' defines display name, module, and module key metadata. |
| `KSML-OBJECT-001` | `command_state` | `billing.xml:21` | Object 'command_state' defines display name, module, and module key metadata. |
| `KSML-OBJECT-001` | `cancellation_command` | `billing.xml:28` | Object 'cancellation_command' defines display name, module, and module key metadata. |
| `KSML-OBJECT-001` | `usage_window` | `billing.xml:29` | Object 'usage_window' defines display name, module, and module key metadata. |
| `KSML-OBJECT-001` | `usage_operation` | `billing.xml:30` | Object 'usage_operation' defines display name, module, and module key metadata. |
| `KSML-OBJECT-001` | `storage_account` | `billing.xml:31` | Object 'storage_account' defines display name, module, and module key metadata. |
| `KSML-OBJECT-001` | `stored_asset` | `billing.xml:32` | Object 'stored_asset' defines display name, module, and module key metadata. |
| `KSML-OBJECT-001` | `refund_request` | `billing.xml:33` | Object 'refund_request' defines display name, module, and module key metadata. |
| `KSML-OBJECT-001` | `plan_change_command` | `billing.xml:34` | Object 'plan_change_command' defines display name, module, and module key metadata. |
| `KSML-CONSTANT-007` | `plan_tier.id` | `billing.xml:4` | Constant object 'plan_tier' correctly defines id="id()". |
| `KSML-CONSTANT-001` | `plan_tier` | `billing.xml:4` | Constant object 'plan_tier' has correctly defined constant properties. |
| `KSML-CONSTANT-002` | `plan_tier.billing_platform` | `billing.xml:4` | Constant object 'plan_tier' is correctly associated with the root object. |
| `KSML-CONSTANT-004` | `plan_tier` | `billing.xml:4` | Constant object 'plan_tier' has 4 constant value records. |
| `KSML-CONSTANT-008` | `plan_tier` | `billing.xml:4` | Every value in constant object 'plan_tier' explicitly provides every declared constant field. |
| `KSML-CONSTANT-007` | `checkout_state.id` | `billing.xml:10` | Constant object 'checkout_state' correctly defines id="id()". |
| `KSML-CONSTANT-001` | `checkout_state` | `billing.xml:10` | Constant object 'checkout_state' has correctly defined constant properties. |
| `KSML-CONSTANT-002` | `checkout_state.billing_platform` | `billing.xml:10` | Constant object 'checkout_state' is correctly associated with the root object. |
| `KSML-CONSTANT-004` | `checkout_state` | `billing.xml:10` | Constant object 'checkout_state' has 4 constant value records. |
| `KSML-CONSTANT-008` | `checkout_state` | `billing.xml:10` | Every value in constant object 'checkout_state' explicitly provides every declared constant field. |
| `KSML-CONSTANT-007` | `command_state.id` | `billing.xml:21` | Constant object 'command_state' correctly defines id="id()". |
| `KSML-CONSTANT-001` | `command_state` | `billing.xml:21` | Constant object 'command_state' has correctly defined constant properties. |
| `KSML-CONSTANT-002` | `command_state.billing_platform` | `billing.xml:21` | Constant object 'command_state' is correctly associated with the root object. |
| `KSML-CONSTANT-004` | `command_state` | `billing.xml:21` | Constant object 'command_state' has 5 constant value records. |
| `KSML-CONSTANT-008` | `command_state` | `billing.xml:21` | Every value in constant object 'command_state' explicitly provides every declared constant field. |
| `KSML-REFERENCE-003` | `plan_tier.billing_platform` | `billing.xml:4` | Reference 'billing_platform' in 'plan_tier' successfully resolves to target object 'billing_platform'. |
| `KSML-REFERENCE-003` | `checkout_state.billing_platform` | `billing.xml:10` | Reference 'billing_platform' in 'checkout_state' successfully resolves to target object 'billing_platform'. |
| `KSML-REFERENCE-003` | `organization_account.billing_platform` | `billing.xml:16` | Reference 'billing_platform' in 'organization_account' successfully resolves to target object 'billing_platform'. |
| `KSML-REFERENCE-003` | `checkout_intent.checkout_state` | `billing.xml:17` | Reference 'checkout_state' in 'checkout_intent' successfully resolves to target object 'checkout_state'. |
| `KSML-REFERENCE-003` | `checkout_intent.organization_account` | `billing.xml:17` | Reference 'organization_account' in 'checkout_intent' successfully resolves to target object 'organization_account'. |
| `KSML-REFERENCE-003` | `checkout_intent.plan_tier` | `billing.xml:17` | Reference 'plan_tier' in 'checkout_intent' successfully resolves to target object 'plan_tier'. |
| `KSML-REFERENCE-003` | `subscription_record.organization_account` | `billing.xml:18` | Reference 'organization_account' in 'subscription_record' successfully resolves to target object 'organization_account'. |
| `KSML-REFERENCE-003` | `subscription_record.plan_tier` | `billing.xml:18` | Reference 'plan_tier' in 'subscription_record' successfully resolves to target object 'plan_tier'. |
| `KSML-REFERENCE-003` | `organization_entitlement.organization_account` | `billing.xml:19` | Reference 'organization_account' in 'organization_entitlement' successfully resolves to target object 'organization_account'. |
| `KSML-REFERENCE-003` | `organization_entitlement.plan_tier` | `billing.xml:19` | Reference 'plan_tier' in 'organization_entitlement' successfully resolves to target object 'plan_tier'. |
| `KSML-REFERENCE-003` | `organization_entitlement.subscription_record` | `billing.xml:19` | Reference 'subscription_record' in 'organization_entitlement' successfully resolves to target object 'subscription_record'. |
| `KSML-REFERENCE-003` | `webhook_receipt.checkout_intent` | `billing.xml:20` | Reference 'checkout_intent' in 'webhook_receipt' successfully resolves to target object 'checkout_intent'. |
| `KSML-REFERENCE-003` | `webhook_receipt.organization_account` | `billing.xml:20` | Reference 'organization_account' in 'webhook_receipt' successfully resolves to target object 'organization_account'. |
| `KSML-REFERENCE-003` | `command_state.billing_platform` | `billing.xml:21` | Reference 'billing_platform' in 'command_state' successfully resolves to target object 'billing_platform'. |
| `KSML-REFERENCE-003` | `cancellation_command.command_state` | `billing.xml:28` | Reference 'command_state' in 'cancellation_command' successfully resolves to target object 'command_state'. |
| `KSML-REFERENCE-003` | `cancellation_command.organization_account` | `billing.xml:28` | Reference 'organization_account' in 'cancellation_command' successfully resolves to target object 'organization_account'. |
| `KSML-REFERENCE-003` | `cancellation_command.subscription_record` | `billing.xml:28` | Reference 'subscription_record' in 'cancellation_command' successfully resolves to target object 'subscription_record'. |
| `KSML-REFERENCE-003` | `usage_window.billing_platform` | `billing.xml:29` | Reference 'billing_platform' in 'usage_window' successfully resolves to target object 'billing_platform'. |
| `KSML-REFERENCE-003` | `usage_operation.billing_platform` | `billing.xml:30` | Reference 'billing_platform' in 'usage_operation' successfully resolves to target object 'billing_platform'. |
| `KSML-REFERENCE-003` | `usage_operation.usage_window` | `billing.xml:30` | Reference 'usage_window' in 'usage_operation' successfully resolves to target object 'usage_window'. |
| `KSML-REFERENCE-003` | `storage_account.billing_platform` | `billing.xml:31` | Reference 'billing_platform' in 'storage_account' successfully resolves to target object 'billing_platform'. |
| `KSML-REFERENCE-003` | `stored_asset.billing_platform` | `billing.xml:32` | Reference 'billing_platform' in 'stored_asset' successfully resolves to target object 'billing_platform'. |
| `KSML-REFERENCE-003` | `stored_asset.storage_account` | `billing.xml:32` | Reference 'storage_account' in 'stored_asset' successfully resolves to target object 'storage_account'. |
| `KSML-REFERENCE-003` | `refund_request.organization_account` | `billing.xml:33` | Reference 'organization_account' in 'refund_request' successfully resolves to target object 'organization_account'. |
| `KSML-REFERENCE-003` | `refund_request.subscription_record` | `billing.xml:33` | Reference 'subscription_record' in 'refund_request' successfully resolves to target object 'subscription_record'. |
| `KSML-REFERENCE-003` | `plan_change_command.organization_account` | `billing.xml:34` | Reference 'organization_account' in 'plan_change_command' successfully resolves to target object 'organization_account'. |
| `KSML-REFERENCE-003` | `plan_change_command.subscription_record` | `billing.xml:34` | Reference 'subscription_record' in 'plan_change_command' successfully resolves to target object 'subscription_record'. |
| `KSML-MODULE-004` | `checkout_state` | `billing.xml:10` | Constant object 'checkout_state' is local to business area 'checkout_intent' and correctly shares its _module_key 'billing'. |
| `KSML-MODULE-004` | `command_state` | `billing.xml:21` | Constant object 'command_state' is local to business area 'cancellation_command' and correctly shares its _module_key 'billing'. |
| `KSML-DOMAIN-ROOT-003` | `` | `billing.xml:2` | Exactly one domain root candidate 'billing_platform' was found. |
| `KSML-STATE-001` | `checkout_intent.checkout_state` | `billing.xml:17` | Object 'checkout_intent' is an Aggregate Root candidate with primary state field 'checkout_state'. |
| `KSML-STATE-001` | `cancellation_command.command_state` | `billing.xml:28` | Object 'cancellation_command' is an Aggregate Root candidate with primary state field 'command_state'. |
