{"entry": "/private/tmp/teaql-billing-completion-fcs201z0/workbench/billing-backend-service/models/billing.xml", "changed": false, "model_uuid": "3d328bf9-6c70-4b8e-9d25-41e92001b114", "actor": {"agent": "codex", "agent_version": "unknown", "llm_provider": "unknown", "llm_model": "unknown"}, "skill_version": "77093b5fb9113ef869a129ffc6e67c4765000864-dirty"}
model input: /private/tmp/teaql-billing-completion-fcs201z0/workbench/billing-backend-service/models/billing.xml
using https://api.teaql.io/latest/typescript-assist-expression/usage_operation
<!-- ephemeral -->

# TypeScript Assist — Expression `Usage Operation`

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
import { UsageOperation } from './models/UsageOperation';

export function extractId(entity: UsageOperation) {
    return E.usageOperation(entity).id().eval();
}

export function extractIdOrElse(
    entity: UsageOperation, fallback: NonNullable<UsageOperation['id']>,
) {
    return E.usageOperation(entity).id().orElse(fallback);
}

export function extractIamTeamKey(entity: UsageOperation) {
    return E.usageOperation(entity).iamTeamKey().eval();
}

export function extractIamTeamKeyOrElse(
    entity: UsageOperation, fallback: NonNullable<UsageOperation['iamTeamKey']>,
) {
    return E.usageOperation(entity).iamTeamKey().orElse(fallback);
}

export function extractOperationKey(entity: UsageOperation) {
    return E.usageOperation(entity).operationKey().eval();
}

export function extractOperationKeyOrElse(
    entity: UsageOperation, fallback: NonNullable<UsageOperation['operationKey']>,
) {
    return E.usageOperation(entity).operationKey().orElse(fallback);
}

export function extractRequestFingerprint(entity: UsageOperation) {
    return E.usageOperation(entity).requestFingerprint().eval();
}

export function extractRequestFingerprintOrElse(
    entity: UsageOperation, fallback: NonNullable<UsageOperation['requestFingerprint']>,
) {
    return E.usageOperation(entity).requestFingerprint().orElse(fallback);
}

export function extractOperationKind(entity: UsageOperation) {
    return E.usageOperation(entity).operationKind().eval();
}

export function extractOperationKindOrElse(
    entity: UsageOperation, fallback: NonNullable<UsageOperation['operationKind']>,
) {
    return E.usageOperation(entity).operationKind().orElse(fallback);
}

export function extractOperationStatus(entity: UsageOperation) {
    return E.usageOperation(entity).operationStatus().eval();
}

export function extractOperationStatusOrElse(
    entity: UsageOperation, fallback: NonNullable<UsageOperation['operationStatus']>,
) {
    return E.usageOperation(entity).operationStatus().orElse(fallback);
}

export function extractPolicyRevision(entity: UsageOperation) {
    return E.usageOperation(entity).policyRevision().eval();
}

export function extractPolicyRevisionOrElse(
    entity: UsageOperation, fallback: NonNullable<UsageOperation['policyRevision']>,
) {
    return E.usageOperation(entity).policyRevision().orElse(fallback);
}

export function extractInputWeight(entity: UsageOperation) {
    return E.usageOperation(entity).inputWeight().eval();
}

export function extractInputWeightOrElse(
    entity: UsageOperation, fallback: NonNullable<UsageOperation['inputWeight']>,
) {
    return E.usageOperation(entity).inputWeight().orElse(fallback);
}

export function extractOutputWeight(entity: UsageOperation) {
    return E.usageOperation(entity).outputWeight().eval();
}

export function extractOutputWeightOrElse(
    entity: UsageOperation, fallback: NonNullable<UsageOperation['outputWeight']>,
) {
    return E.usageOperation(entity).outputWeight().orElse(fallback);
}

export function extractReservedUnits(entity: UsageOperation) {
    return E.usageOperation(entity).reservedUnits().eval();
}

export function extractReservedUnitsOrElse(
    entity: UsageOperation, fallback: NonNullable<UsageOperation['reservedUnits']>,
) {
    return E.usageOperation(entity).reservedUnits().orElse(fallback);
}

export function extractChargedUnits(entity: UsageOperation) {
    return E.usageOperation(entity).chargedUnits().eval();
}

export function extractChargedUnitsOrElse(
    entity: UsageOperation, fallback: NonNullable<UsageOperation['chargedUnits']>,
) {
    return E.usageOperation(entity).chargedUnits().orElse(fallback);
}

export function extractInputUnits(entity: UsageOperation) {
    return E.usageOperation(entity).inputUnits().eval();
}

export function extractInputUnitsOrElse(
    entity: UsageOperation, fallback: NonNullable<UsageOperation['inputUnits']>,
) {
    return E.usageOperation(entity).inputUnits().orElse(fallback);
}

export function extractOutputUnits(entity: UsageOperation) {
    return E.usageOperation(entity).outputUnits().eval();
}

export function extractOutputUnitsOrElse(
    entity: UsageOperation, fallback: NonNullable<UsageOperation['outputUnits']>,
) {
    return E.usageOperation(entity).outputUnits().orElse(fallback);
}

export function extractResultCode(entity: UsageOperation) {
    return E.usageOperation(entity).resultCode().eval();
}

export function extractResultCodeOrElse(
    entity: UsageOperation, fallback: NonNullable<UsageOperation['resultCode']>,
) {
    return E.usageOperation(entity).resultCode().orElse(fallback);
}

export function extractCreateTime(entity: UsageOperation) {
    return E.usageOperation(entity).createTime().eval();
}

export function extractCreateTimeOrElse(
    entity: UsageOperation, fallback: NonNullable<UsageOperation['createTime']>,
) {
    return E.usageOperation(entity).createTime().orElse(fallback);
}

export function extractUpdateTime(entity: UsageOperation) {
    return E.usageOperation(entity).updateTime().eval();
}

export function extractUpdateTimeOrElse(
    entity: UsageOperation, fallback: NonNullable<UsageOperation['updateTime']>,
) {
    return E.usageOperation(entity).updateTime().orElse(fallback);
}

export function extractVersion(entity: UsageOperation) {
    return E.usageOperation(entity).version().eval();
}

export function extractVersionOrElse(
    entity: UsageOperation, fallback: NonNullable<UsageOperation['version']>,
) {
    return E.usageOperation(entity).version().orElse(fallback);
}

export function extractUsageWindowId(entity: UsageOperation) {
    return E.usageOperation(entity).usageWindowId().eval();
}

export function traverseUsageWindow(entity: UsageOperation) {
    return E.usageOperation(entity).usageWindow().eval();
}

export function extractBillingPlatformId(entity: UsageOperation) {
    return E.usageOperation(entity).billingPlatformId().eval();
}

export function traverseBillingPlatform(entity: UsageOperation) {
    return E.usageOperation(entity).billingPlatform().eval();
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
