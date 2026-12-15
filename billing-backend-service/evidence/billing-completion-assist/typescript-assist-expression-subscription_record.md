{"entry": "/private/tmp/teaql-billing-completion-fcs201z0/workbench/billing-backend-service/models/billing.xml", "changed": false, "model_uuid": "3d328bf9-6c70-4b8e-9d25-41e92001b114", "actor": {"agent": "codex", "agent_version": "unknown", "llm_provider": "unknown", "llm_model": "unknown"}, "skill_version": "77093b5fb9113ef869a129ffc6e67c4765000864-dirty"}
model input: /private/tmp/teaql-billing-completion-fcs201z0/workbench/billing-backend-service/models/billing.xml
using https://api.teaql.io/latest/typescript-assist-expression/subscription_record
<!-- ephemeral -->

# TypeScript Assist — Expression `Subscription Record`

The generated E facade preserves Value, loaded null/undefined, and NotLoaded.
`eval()` returns a native value for the first two and throws
`TeaQLNotLoadedError` for the third. `orElse` is nullish-only and never hides
NotLoaded.

Use the error's `toWire()` for structured diagnostics: `location` is the first
missing canonical path; `attemptedLocation` retains the full suffix and real
list indices. `expressionWithBrokenPoint` marks one `<broken>` in the complete
native chain. Use `suggestedFix.location` with Q Assist; never parse the message
or guess a preload method.

```typescript
import { E } from './E';
import { SubscriptionRecord } from './models/SubscriptionRecord';

export function extractId(entity: SubscriptionRecord) {
    return E.subscriptionRecord(entity).id().eval();
}

export function extractIdOrElse(
    entity: SubscriptionRecord, fallback: NonNullable<SubscriptionRecord['id']>,
) {
    return E.subscriptionRecord(entity).id().orElse(fallback);
}

export function extractProviderSubscriptionKey(entity: SubscriptionRecord) {
    return E.subscriptionRecord(entity).providerSubscriptionKey().eval();
}

export function extractProviderSubscriptionKeyOrElse(
    entity: SubscriptionRecord, fallback: NonNullable<SubscriptionRecord['providerSubscriptionKey']>,
) {
    return E.subscriptionRecord(entity).providerSubscriptionKey().orElse(fallback);
}

export function extractProviderCustomerKey(entity: SubscriptionRecord) {
    return E.subscriptionRecord(entity).providerCustomerKey().eval();
}

export function extractProviderCustomerKeyOrElse(
    entity: SubscriptionRecord, fallback: NonNullable<SubscriptionRecord['providerCustomerKey']>,
) {
    return E.subscriptionRecord(entity).providerCustomerKey().orElse(fallback);
}

export function extractPriceKey(entity: SubscriptionRecord) {
    return E.subscriptionRecord(entity).priceKey().eval();
}

export function extractPriceKeyOrElse(
    entity: SubscriptionRecord, fallback: NonNullable<SubscriptionRecord['priceKey']>,
) {
    return E.subscriptionRecord(entity).priceKey().orElse(fallback);
}

export function extractLastTransactionKey(entity: SubscriptionRecord) {
    return E.subscriptionRecord(entity).lastTransactionKey().eval();
}

export function extractLastTransactionKeyOrElse(
    entity: SubscriptionRecord, fallback: NonNullable<SubscriptionRecord['lastTransactionKey']>,
) {
    return E.subscriptionRecord(entity).lastTransactionKey().orElse(fallback);
}

export function extractCreateTime(entity: SubscriptionRecord) {
    return E.subscriptionRecord(entity).createTime().eval();
}

export function extractCreateTimeOrElse(
    entity: SubscriptionRecord, fallback: NonNullable<SubscriptionRecord['createTime']>,
) {
    return E.subscriptionRecord(entity).createTime().orElse(fallback);
}

export function extractUpdateTime(entity: SubscriptionRecord) {
    return E.subscriptionRecord(entity).updateTime().eval();
}

export function extractUpdateTimeOrElse(
    entity: SubscriptionRecord, fallback: NonNullable<SubscriptionRecord['updateTime']>,
) {
    return E.subscriptionRecord(entity).updateTime().orElse(fallback);
}

export function extractProviderClosedFlag(entity: SubscriptionRecord) {
    return E.subscriptionRecord(entity).providerClosedFlag().eval();
}

export function extractProviderClosedFlagOrElse(
    entity: SubscriptionRecord, fallback: NonNullable<SubscriptionRecord['providerClosedFlag']>,
) {
    return E.subscriptionRecord(entity).providerClosedFlag().orElse(fallback);
}

export function extractVersion(entity: SubscriptionRecord) {
    return E.subscriptionRecord(entity).version().eval();
}

export function extractVersionOrElse(
    entity: SubscriptionRecord, fallback: NonNullable<SubscriptionRecord['version']>,
) {
    return E.subscriptionRecord(entity).version().orElse(fallback);
}

export function extractOrganizationAccountId(entity: SubscriptionRecord) {
    return E.subscriptionRecord(entity).organizationAccountId().eval();
}

export function traverseOrganizationAccount(entity: SubscriptionRecord) {
    return E.subscriptionRecord(entity).organizationAccount().eval();
}

export function extractPlanTierId(entity: SubscriptionRecord) {
    return E.subscriptionRecord(entity).planTierId().eval();
}

export function traversePlanTier(entity: SubscriptionRecord) {
    return E.subscriptionRecord(entity).planTier().eval();
}

export function aggregateOrganizationEntitlementListSize(entity: SubscriptionRecord) {
    return E.subscriptionRecord(entity).organizationEntitlementList().size().eval();
}

export function firstOrganizationEntitlementListId(entity: SubscriptionRecord) {
    return E.subscriptionRecord(entity).organizationEntitlementList().first().id().eval();
}

export function getOrganizationEntitlementListId(entity: SubscriptionRecord, index: number) {
    return E.subscriptionRecord(entity).organizationEntitlementList().get(index).id().eval();
}

export function aggregateCancellationCommandListSize(entity: SubscriptionRecord) {
    return E.subscriptionRecord(entity).cancellationCommandList().size().eval();
}

export function firstCancellationCommandListId(entity: SubscriptionRecord) {
    return E.subscriptionRecord(entity).cancellationCommandList().first().id().eval();
}

export function getCancellationCommandListId(entity: SubscriptionRecord, index: number) {
    return E.subscriptionRecord(entity).cancellationCommandList().get(index).id().eval();
}

export function aggregateRefundRequestListSize(entity: SubscriptionRecord) {
    return E.subscriptionRecord(entity).refundRequestList().size().eval();
}

export function firstRefundRequestListId(entity: SubscriptionRecord) {
    return E.subscriptionRecord(entity).refundRequestList().first().id().eval();
}

export function getRefundRequestListId(entity: SubscriptionRecord, index: number) {
    return E.subscriptionRecord(entity).refundRequestList().get(index).id().eval();
}

export function aggregatePlanChangeCommandListSize(entity: SubscriptionRecord) {
    return E.subscriptionRecord(entity).planChangeCommandList().size().eval();
}

export function firstPlanChangeCommandListId(entity: SubscriptionRecord) {
    return E.subscriptionRecord(entity).planChangeCommandList().first().id().eval();
}

export function getPlanChangeCommandListId(entity: SubscriptionRecord, index: number) {
    return E.subscriptionRecord(entity).planChangeCommandList().get(index).id().eval();
}


```

Select every traversed field and relation. Never catch
`TeaQLNotLoadedError` merely to supply a default, and never replace generated E
accessors with optional chaining.


---

## TeaQL seven-language assist contract

Apply the verified Rust semantic ceiling while using only the exact TYPESCRIPT generated and
runtime APIs. Discover APIs through the generated application AGENTS.md and progressive
model-aware Assist. Do not inspect generated domain-library source.

- Do not create plurals by appending `s` or `es`; use the centralized generated plural.
- Human and non-human entities use different generated predicate vocabularies. Preserve
  forms such as “who are active” and “whose email is”; never infer them from English.
- Configure filters, projection, paging, and other query options before `purpose(...)`.
  Comment may appear anywhere in the chain. Purpose enters the executable stage; execution
  requires both values, but comment does not have to immediately precede purpose.
- Every execute/list/stream and every save accepts exactly one context argument:
  `UserContext`. Name that argument `context`, never `runtime`; data services and global
  policy are injected when the context is built. Reserve `runtime` for process-level
  runtime ownership, provider/pool setup, and module assembly.
- Tenant, merchant, identity, permissions, request policy, purpose policy, hard limit,
  and continuous-page cursor policy come only from trusted context, never dynamic JSON or TFP.
- If the required operation is absent after current entity/action and required field
  Assist, stop that path and report MISSING_ASSIST. Do not guess an API or search the
  generated library as a fallback.
- Create each application-owned source file once. After its first compile attempt,
  repair only the smallest block identified by the exact compiler or test diagnostic.
  Preserve unrelated code; do not rewrite the complete file as an error-recovery loop.
- Before a repair that would replace more than 25% of an existing application file,
  stop and report LARGE_REWRITE_REQUEST with the file, exact diagnostic, reason, and
  estimated scope. Initial creation and model-driven regeneration are not repairs.

Capability: `expression`.

- Distinguish a loaded null from a field or relation that was not projected. A
  NotLoaded/coding error must remain visible; do not turn it into an ordinary null.
- Select every traversed relation first and use the generated E/expression API for
  scalar, object, and list traversal. Do not translate Java accessor names by guess.
