{"entry": "/private/tmp/teaql-billing-completion-fcs201z0/workbench/billing-backend-service/models/billing.xml", "changed": false, "model_uuid": "3d328bf9-6c70-4b8e-9d25-41e92001b114", "actor": {"agent": "codex", "agent_version": "unknown", "llm_provider": "unknown", "llm_model": "unknown"}, "skill_version": "77093b5fb9113ef869a129ffc6e67c4765000864-dirty"}
model input: /private/tmp/teaql-billing-completion-fcs201z0/workbench/billing-backend-service/models/billing.xml
using https://api.teaql.io/latest/typescript-assist-expression/plan_change_command
<!-- ephemeral -->

# TypeScript Assist — Expression `Plan Change Command`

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
import { PlanChangeCommand } from './models/PlanChangeCommand';

export function extractId(entity: PlanChangeCommand) {
    return E.planChangeCommand(entity).id().eval();
}

export function extractIdOrElse(
    entity: PlanChangeCommand, fallback: NonNullable<PlanChangeCommand['id']>,
) {
    return E.planChangeCommand(entity).id().orElse(fallback);
}

export function extractActorSubject(entity: PlanChangeCommand) {
    return E.planChangeCommand(entity).actorSubject().eval();
}

export function extractActorSubjectOrElse(
    entity: PlanChangeCommand, fallback: NonNullable<PlanChangeCommand['actorSubject']>,
) {
    return E.planChangeCommand(entity).actorSubject().orElse(fallback);
}

export function extractCommandKey(entity: PlanChangeCommand) {
    return E.planChangeCommand(entity).commandKey().eval();
}

export function extractCommandKeyOrElse(
    entity: PlanChangeCommand, fallback: NonNullable<PlanChangeCommand['commandKey']>,
) {
    return E.planChangeCommand(entity).commandKey().orElse(fallback);
}

export function extractFromPriceKey(entity: PlanChangeCommand) {
    return E.planChangeCommand(entity).fromPriceKey().eval();
}

export function extractFromPriceKeyOrElse(
    entity: PlanChangeCommand, fallback: NonNullable<PlanChangeCommand['fromPriceKey']>,
) {
    return E.planChangeCommand(entity).fromPriceKey().orElse(fallback);
}

export function extractTargetPriceKey(entity: PlanChangeCommand) {
    return E.planChangeCommand(entity).targetPriceKey().eval();
}

export function extractTargetPriceKeyOrElse(
    entity: PlanChangeCommand, fallback: NonNullable<PlanChangeCommand['targetPriceKey']>,
) {
    return E.planChangeCommand(entity).targetPriceKey().orElse(fallback);
}

export function extractEffectiveAt(entity: PlanChangeCommand) {
    return E.planChangeCommand(entity).effectiveAt().eval();
}

export function extractEffectiveAtOrElse(
    entity: PlanChangeCommand, fallback: NonNullable<PlanChangeCommand['effectiveAt']>,
) {
    return E.planChangeCommand(entity).effectiveAt().orElse(fallback);
}

export function extractChangeStatus(entity: PlanChangeCommand) {
    return E.planChangeCommand(entity).changeStatus().eval();
}

export function extractChangeStatusOrElse(
    entity: PlanChangeCommand, fallback: NonNullable<PlanChangeCommand['changeStatus']>,
) {
    return E.planChangeCommand(entity).changeStatus().orElse(fallback);
}

export function extractProviderTransactionKey(entity: PlanChangeCommand) {
    return E.planChangeCommand(entity).providerTransactionKey().eval();
}

export function extractProviderTransactionKeyOrElse(
    entity: PlanChangeCommand, fallback: NonNullable<PlanChangeCommand['providerTransactionKey']>,
) {
    return E.planChangeCommand(entity).providerTransactionKey().orElse(fallback);
}

export function extractPaidUntil(entity: PlanChangeCommand) {
    return E.planChangeCommand(entity).paidUntil().eval();
}

export function extractPaidUntilOrElse(
    entity: PlanChangeCommand, fallback: NonNullable<PlanChangeCommand['paidUntil']>,
) {
    return E.planChangeCommand(entity).paidUntil().orElse(fallback);
}

export function extractExpectedUntil(entity: PlanChangeCommand) {
    return E.planChangeCommand(entity).expectedUntil().eval();
}

export function extractExpectedUntilOrElse(
    entity: PlanChangeCommand, fallback: NonNullable<PlanChangeCommand['expectedUntil']>,
) {
    return E.planChangeCommand(entity).expectedUntil().orElse(fallback);
}

export function extractExpectedAmountMinor(entity: PlanChangeCommand) {
    return E.planChangeCommand(entity).expectedAmountMinor().eval();
}

export function extractExpectedAmountMinorOrElse(
    entity: PlanChangeCommand, fallback: NonNullable<PlanChangeCommand['expectedAmountMinor']>,
) {
    return E.planChangeCommand(entity).expectedAmountMinor().orElse(fallback);
}

export function extractCreateTime(entity: PlanChangeCommand) {
    return E.planChangeCommand(entity).createTime().eval();
}

export function extractCreateTimeOrElse(
    entity: PlanChangeCommand, fallback: NonNullable<PlanChangeCommand['createTime']>,
) {
    return E.planChangeCommand(entity).createTime().orElse(fallback);
}

export function extractUpdateTime(entity: PlanChangeCommand) {
    return E.planChangeCommand(entity).updateTime().eval();
}

export function extractUpdateTimeOrElse(
    entity: PlanChangeCommand, fallback: NonNullable<PlanChangeCommand['updateTime']>,
) {
    return E.planChangeCommand(entity).updateTime().orElse(fallback);
}

export function extractVersion(entity: PlanChangeCommand) {
    return E.planChangeCommand(entity).version().eval();
}

export function extractVersionOrElse(
    entity: PlanChangeCommand, fallback: NonNullable<PlanChangeCommand['version']>,
) {
    return E.planChangeCommand(entity).version().orElse(fallback);
}

export function extractOrganizationAccountId(entity: PlanChangeCommand) {
    return E.planChangeCommand(entity).organizationAccountId().eval();
}

export function traverseOrganizationAccount(entity: PlanChangeCommand) {
    return E.planChangeCommand(entity).organizationAccount().eval();
}

export function extractSubscriptionRecordId(entity: PlanChangeCommand) {
    return E.planChangeCommand(entity).subscriptionRecordId().eval();
}

export function traverseSubscriptionRecord(entity: PlanChangeCommand) {
    return E.planChangeCommand(entity).subscriptionRecord().eval();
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
