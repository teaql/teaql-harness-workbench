model input: models/billing.xml
using https://api.teaql.io/latest/evaluate
<!-- ephemeral -->
# KSML Evaluation Report
## 📊 Summary
- **Errors**: 0
- **Warnings**: 0
- **Suggestions**: 0
- **Solids**: 52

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
| `KSML-OBJECT-001` | `organization_account` | `billing.xml:15` | Object 'organization_account' defines display name, module, and module key metadata. |
| `KSML-OBJECT-001` | `checkout_intent` | `billing.xml:16` | Object 'checkout_intent' defines display name, module, and module key metadata. |
| `KSML-OBJECT-001` | `subscription_record` | `billing.xml:17` | Object 'subscription_record' defines display name, module, and module key metadata. |
| `KSML-OBJECT-001` | `organization_entitlement` | `billing.xml:18` | Object 'organization_entitlement' defines display name, module, and module key metadata. |
| `KSML-OBJECT-001` | `webhook_receipt` | `billing.xml:19` | Object 'webhook_receipt' defines display name, module, and module key metadata. |
| `KSML-OBJECT-001` | `command_state` | `billing.xml:20` | Object 'command_state' defines display name, module, and module key metadata. |
| `KSML-OBJECT-001` | `cancellation_command` | `billing.xml:27` | Object 'cancellation_command' defines display name, module, and module key metadata. |
| `KSML-CONSTANT-007` | `plan_tier.id` | `billing.xml:4` | Constant object 'plan_tier' correctly defines id="id()". |
| `KSML-CONSTANT-001` | `plan_tier` | `billing.xml:4` | Constant object 'plan_tier' has correctly defined constant properties. |
| `KSML-CONSTANT-002` | `plan_tier.billing_platform` | `billing.xml:4` | Constant object 'plan_tier' is correctly associated with the root object. |
| `KSML-CONSTANT-004` | `plan_tier` | `billing.xml:4` | Constant object 'plan_tier' has 4 constant value records. |
| `KSML-CONSTANT-008` | `plan_tier` | `billing.xml:4` | Every value in constant object 'plan_tier' explicitly provides every declared constant field. |
| `KSML-CONSTANT-007` | `checkout_state.id` | `billing.xml:10` | Constant object 'checkout_state' correctly defines id="id()". |
| `KSML-CONSTANT-001` | `checkout_state` | `billing.xml:10` | Constant object 'checkout_state' has correctly defined constant properties. |
| `KSML-CONSTANT-002` | `checkout_state.billing_platform` | `billing.xml:10` | Constant object 'checkout_state' is correctly associated with the root object. |
| `KSML-CONSTANT-004` | `checkout_state` | `billing.xml:10` | Constant object 'checkout_state' has 3 constant value records. |
| `KSML-CONSTANT-008` | `checkout_state` | `billing.xml:10` | Every value in constant object 'checkout_state' explicitly provides every declared constant field. |
| `KSML-CONSTANT-007` | `command_state.id` | `billing.xml:20` | Constant object 'command_state' correctly defines id="id()". |
| `KSML-CONSTANT-001` | `command_state` | `billing.xml:20` | Constant object 'command_state' has correctly defined constant properties. |
| `KSML-CONSTANT-002` | `command_state.billing_platform` | `billing.xml:20` | Constant object 'command_state' is correctly associated with the root object. |
| `KSML-CONSTANT-004` | `command_state` | `billing.xml:20` | Constant object 'command_state' has 5 constant value records. |
| `KSML-CONSTANT-008` | `command_state` | `billing.xml:20` | Every value in constant object 'command_state' explicitly provides every declared constant field. |
| `KSML-REFERENCE-003` | `plan_tier.billing_platform` | `billing.xml:4` | Reference 'billing_platform' in 'plan_tier' successfully resolves to target object 'billing_platform'. |
| `KSML-REFERENCE-003` | `checkout_state.billing_platform` | `billing.xml:10` | Reference 'billing_platform' in 'checkout_state' successfully resolves to target object 'billing_platform'. |
| `KSML-REFERENCE-003` | `organization_account.billing_platform` | `billing.xml:15` | Reference 'billing_platform' in 'organization_account' successfully resolves to target object 'billing_platform'. |
| `KSML-REFERENCE-003` | `checkout_intent.checkout_state` | `billing.xml:16` | Reference 'checkout_state' in 'checkout_intent' successfully resolves to target object 'checkout_state'. |
| `KSML-REFERENCE-003` | `checkout_intent.organization_account` | `billing.xml:16` | Reference 'organization_account' in 'checkout_intent' successfully resolves to target object 'organization_account'. |
| `KSML-REFERENCE-003` | `checkout_intent.plan_tier` | `billing.xml:16` | Reference 'plan_tier' in 'checkout_intent' successfully resolves to target object 'plan_tier'. |
| `KSML-REFERENCE-003` | `subscription_record.organization_account` | `billing.xml:17` | Reference 'organization_account' in 'subscription_record' successfully resolves to target object 'organization_account'. |
| `KSML-REFERENCE-003` | `subscription_record.plan_tier` | `billing.xml:17` | Reference 'plan_tier' in 'subscription_record' successfully resolves to target object 'plan_tier'. |
| `KSML-REFERENCE-003` | `organization_entitlement.organization_account` | `billing.xml:18` | Reference 'organization_account' in 'organization_entitlement' successfully resolves to target object 'organization_account'. |
| `KSML-REFERENCE-003` | `organization_entitlement.plan_tier` | `billing.xml:18` | Reference 'plan_tier' in 'organization_entitlement' successfully resolves to target object 'plan_tier'. |
| `KSML-REFERENCE-003` | `organization_entitlement.subscription_record` | `billing.xml:18` | Reference 'subscription_record' in 'organization_entitlement' successfully resolves to target object 'subscription_record'. |
| `KSML-REFERENCE-003` | `webhook_receipt.checkout_intent` | `billing.xml:19` | Reference 'checkout_intent' in 'webhook_receipt' successfully resolves to target object 'checkout_intent'. |
| `KSML-REFERENCE-003` | `webhook_receipt.organization_account` | `billing.xml:19` | Reference 'organization_account' in 'webhook_receipt' successfully resolves to target object 'organization_account'. |
| `KSML-REFERENCE-003` | `command_state.billing_platform` | `billing.xml:20` | Reference 'billing_platform' in 'command_state' successfully resolves to target object 'billing_platform'. |
| `KSML-REFERENCE-003` | `cancellation_command.command_state` | `billing.xml:27` | Reference 'command_state' in 'cancellation_command' successfully resolves to target object 'command_state'. |
| `KSML-REFERENCE-003` | `cancellation_command.organization_account` | `billing.xml:27` | Reference 'organization_account' in 'cancellation_command' successfully resolves to target object 'organization_account'. |
| `KSML-REFERENCE-003` | `cancellation_command.subscription_record` | `billing.xml:27` | Reference 'subscription_record' in 'cancellation_command' successfully resolves to target object 'subscription_record'. |
| `KSML-MODULE-004` | `checkout_state` | `billing.xml:10` | Constant object 'checkout_state' is local to business area 'checkout_intent' and correctly shares its _module_key 'billing'. |
| `KSML-MODULE-004` | `command_state` | `billing.xml:20` | Constant object 'command_state' is local to business area 'cancellation_command' and correctly shares its _module_key 'billing'. |
| `KSML-DOMAIN-ROOT-003` | `` | `billing.xml:2` | Exactly one domain root candidate 'billing_platform' was found. |
| `KSML-STATE-001` | `checkout_intent.checkout_state` | `billing.xml:16` | Object 'checkout_intent' is an Aggregate Root candidate with primary state field 'checkout_state'. |
| `KSML-STATE-001` | `cancellation_command.command_state` | `billing.xml:27` | Object 'cancellation_command' is an Aggregate Root candidate with primary state field 'command_state'. |
