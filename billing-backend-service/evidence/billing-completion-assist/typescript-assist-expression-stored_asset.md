{"entry": "/private/tmp/teaql-billing-completion-fcs201z0/workbench/billing-backend-service/models/billing.xml", "changed": false, "model_uuid": "3d328bf9-6c70-4b8e-9d25-41e92001b114", "actor": {"agent": "codex", "agent_version": "unknown", "llm_provider": "unknown", "llm_model": "unknown"}, "skill_version": "77093b5fb9113ef869a129ffc6e67c4765000864-dirty"}
model input: /private/tmp/teaql-billing-completion-fcs201z0/workbench/billing-backend-service/models/billing.xml
using https://api.teaql.io/latest/typescript-assist-expression/stored_asset
<!-- ephemeral -->

# TypeScript Assist — Expression `Stored Asset`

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
import { StoredAsset } from './models/StoredAsset';

export function extractId(entity: StoredAsset) {
    return E.storedAsset(entity).id().eval();
}

export function extractIdOrElse(
    entity: StoredAsset, fallback: NonNullable<StoredAsset['id']>,
) {
    return E.storedAsset(entity).id().orElse(fallback);
}

export function extractObjectKey(entity: StoredAsset) {
    return E.storedAsset(entity).objectKey().eval();
}

export function extractObjectKeyOrElse(
    entity: StoredAsset, fallback: NonNullable<StoredAsset['objectKey']>,
) {
    return E.storedAsset(entity).objectKey().orElse(fallback);
}

export function extractContentKind(entity: StoredAsset) {
    return E.storedAsset(entity).contentKind().eval();
}

export function extractContentKindOrElse(
    entity: StoredAsset, fallback: NonNullable<StoredAsset['contentKind']>,
) {
    return E.storedAsset(entity).contentKind().orElse(fallback);
}

export function extractByteCount(entity: StoredAsset) {
    return E.storedAsset(entity).byteCount().eval();
}

export function extractByteCountOrElse(
    entity: StoredAsset, fallback: NonNullable<StoredAsset['byteCount']>,
) {
    return E.storedAsset(entity).byteCount().orElse(fallback);
}

export function extractRetentionState(entity: StoredAsset) {
    return E.storedAsset(entity).retentionState().eval();
}

export function extractRetentionStateOrElse(
    entity: StoredAsset, fallback: NonNullable<StoredAsset['retentionState']>,
) {
    return E.storedAsset(entity).retentionState().orElse(fallback);
}

export function extractRecoverUntil(entity: StoredAsset) {
    return E.storedAsset(entity).recoverUntil().eval();
}

export function extractRecoverUntilOrElse(
    entity: StoredAsset, fallback: NonNullable<StoredAsset['recoverUntil']>,
) {
    return E.storedAsset(entity).recoverUntil().orElse(fallback);
}

export function extractCreateTime(entity: StoredAsset) {
    return E.storedAsset(entity).createTime().eval();
}

export function extractCreateTimeOrElse(
    entity: StoredAsset, fallback: NonNullable<StoredAsset['createTime']>,
) {
    return E.storedAsset(entity).createTime().orElse(fallback);
}

export function extractUpdateTime(entity: StoredAsset) {
    return E.storedAsset(entity).updateTime().eval();
}

export function extractUpdateTimeOrElse(
    entity: StoredAsset, fallback: NonNullable<StoredAsset['updateTime']>,
) {
    return E.storedAsset(entity).updateTime().orElse(fallback);
}

export function extractVersion(entity: StoredAsset) {
    return E.storedAsset(entity).version().eval();
}

export function extractVersionOrElse(
    entity: StoredAsset, fallback: NonNullable<StoredAsset['version']>,
) {
    return E.storedAsset(entity).version().orElse(fallback);
}

export function extractStorageAccountId(entity: StoredAsset) {
    return E.storedAsset(entity).storageAccountId().eval();
}

export function traverseStorageAccount(entity: StoredAsset) {
    return E.storedAsset(entity).storageAccount().eval();
}

export function extractBillingPlatformId(entity: StoredAsset) {
    return E.storedAsset(entity).billingPlatformId().eval();
}

export function traverseBillingPlatform(entity: StoredAsset) {
    return E.storedAsset(entity).billingPlatform().eval();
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
