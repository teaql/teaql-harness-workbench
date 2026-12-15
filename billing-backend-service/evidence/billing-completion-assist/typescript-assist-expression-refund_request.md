{"entry": "/private/tmp/teaql-billing-completion-fcs201z0/workbench/billing-backend-service/models/billing.xml", "changed": false, "model_uuid": "3d328bf9-6c70-4b8e-9d25-41e92001b114", "actor": {"agent": "codex", "agent_version": "unknown", "llm_provider": "unknown", "llm_model": "unknown"}, "skill_version": "77093b5fb9113ef869a129ffc6e67c4765000864-dirty"}
model input: /private/tmp/teaql-billing-completion-fcs201z0/workbench/billing-backend-service/models/billing.xml
using https://api.teaql.io/latest/typescript-assist-expression/refund_request
<!-- ephemeral -->

# TypeScript Assist — Expression `Refund Request`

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
import { RefundRequest } from './models/RefundRequest';

export function extractId(entity: RefundRequest) {
    return E.refundRequest(entity).id().eval();
}

export function extractIdOrElse(
    entity: RefundRequest, fallback: NonNullable<RefundRequest['id']>,
) {
    return E.refundRequest(entity).id().orElse(fallback);
}

export function extractTransactionKey(entity: RefundRequest) {
    return E.refundRequest(entity).transactionKey().eval();
}

export function extractTransactionKeyOrElse(
    entity: RefundRequest, fallback: NonNullable<RefundRequest['transactionKey']>,
) {
    return E.refundRequest(entity).transactionKey().orElse(fallback);
}

export function extractRequestKey(entity: RefundRequest) {
    return E.refundRequest(entity).requestKey().eval();
}

export function extractRequestKeyOrElse(
    entity: RefundRequest, fallback: NonNullable<RefundRequest['requestKey']>,
) {
    return E.refundRequest(entity).requestKey().orElse(fallback);
}

export function extractReceivedAt(entity: RefundRequest) {
    return E.refundRequest(entity).receivedAt().eval();
}

export function extractReceivedAtOrElse(
    entity: RefundRequest, fallback: NonNullable<RefundRequest['receivedAt']>,
) {
    return E.refundRequest(entity).receivedAt().orElse(fallback);
}

export function extractAmountMinor(entity: RefundRequest) {
    return E.refundRequest(entity).amountMinor().eval();
}

export function extractAmountMinorOrElse(
    entity: RefundRequest, fallback: NonNullable<RefundRequest['amountMinor']>,
) {
    return E.refundRequest(entity).amountMinor().orElse(fallback);
}

export function extractCurrencyCode(entity: RefundRequest) {
    return E.refundRequest(entity).currencyCode().eval();
}

export function extractCurrencyCodeOrElse(
    entity: RefundRequest, fallback: NonNullable<RefundRequest['currencyCode']>,
) {
    return E.refundRequest(entity).currencyCode().orElse(fallback);
}

export function extractRefundStatus(entity: RefundRequest) {
    return E.refundRequest(entity).refundStatus().eval();
}

export function extractRefundStatusOrElse(
    entity: RefundRequest, fallback: NonNullable<RefundRequest['refundStatus']>,
) {
    return E.refundRequest(entity).refundStatus().orElse(fallback);
}

export function extractProviderAdjustmentKey(entity: RefundRequest) {
    return E.refundRequest(entity).providerAdjustmentKey().eval();
}

export function extractProviderAdjustmentKeyOrElse(
    entity: RefundRequest, fallback: NonNullable<RefundRequest['providerAdjustmentKey']>,
) {
    return E.refundRequest(entity).providerAdjustmentKey().orElse(fallback);
}

export function extractLastTransitionAt(entity: RefundRequest) {
    return E.refundRequest(entity).lastTransitionAt().eval();
}

export function extractLastTransitionAtOrElse(
    entity: RefundRequest, fallback: NonNullable<RefundRequest['lastTransitionAt']>,
) {
    return E.refundRequest(entity).lastTransitionAt().orElse(fallback);
}

export function extractCreateTime(entity: RefundRequest) {
    return E.refundRequest(entity).createTime().eval();
}

export function extractCreateTimeOrElse(
    entity: RefundRequest, fallback: NonNullable<RefundRequest['createTime']>,
) {
    return E.refundRequest(entity).createTime().orElse(fallback);
}

export function extractUpdateTime(entity: RefundRequest) {
    return E.refundRequest(entity).updateTime().eval();
}

export function extractUpdateTimeOrElse(
    entity: RefundRequest, fallback: NonNullable<RefundRequest['updateTime']>,
) {
    return E.refundRequest(entity).updateTime().orElse(fallback);
}

export function extractVersion(entity: RefundRequest) {
    return E.refundRequest(entity).version().eval();
}

export function extractVersionOrElse(
    entity: RefundRequest, fallback: NonNullable<RefundRequest['version']>,
) {
    return E.refundRequest(entity).version().orElse(fallback);
}

export function extractOrganizationAccountId(entity: RefundRequest) {
    return E.refundRequest(entity).organizationAccountId().eval();
}

export function traverseOrganizationAccount(entity: RefundRequest) {
    return E.refundRequest(entity).organizationAccount().eval();
}

export function extractSubscriptionRecordId(entity: RefundRequest) {
    return E.refundRequest(entity).subscriptionRecordId().eval();
}

export function traverseSubscriptionRecord(entity: RefundRequest) {
    return E.refundRequest(entity).subscriptionRecord().eval();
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
