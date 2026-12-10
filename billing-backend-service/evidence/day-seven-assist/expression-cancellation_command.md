model input: models/billing.xml
using https://api.teaql.io/latest/typescript-assist-expression/cancellation_command
<!-- ephemeral -->

# TypeScript Assist — Expression `Cancellation Command`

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
import { CancellationCommand } from './models/CancellationCommand';

export function extractId(entity: CancellationCommand) {
    return E.cancellationCommand(entity).id().eval();
}

export function extractIdOrElse(
    entity: CancellationCommand, fallback: NonNullable<CancellationCommand['id']>,
) {
    return E.cancellationCommand(entity).id().orElse(fallback);
}

export function extractCommandKey(entity: CancellationCommand) {
    return E.cancellationCommand(entity).commandKey().eval();
}

export function extractCommandKeyOrElse(
    entity: CancellationCommand, fallback: NonNullable<CancellationCommand['commandKey']>,
) {
    return E.cancellationCommand(entity).commandKey().orElse(fallback);
}

export function extractOperationKey(entity: CancellationCommand) {
    return E.cancellationCommand(entity).operationKey().eval();
}

export function extractOperationKeyOrElse(
    entity: CancellationCommand, fallback: NonNullable<CancellationCommand['operationKey']>,
) {
    return E.cancellationCommand(entity).operationKey().orElse(fallback);
}

export function extractActorSubject(entity: CancellationCommand) {
    return E.cancellationCommand(entity).actorSubject().eval();
}

export function extractActorSubjectOrElse(
    entity: CancellationCommand, fallback: NonNullable<CancellationCommand['actorSubject']>,
) {
    return E.cancellationCommand(entity).actorSubject().orElse(fallback);
}

export function extractExpectedPeriodEnd(entity: CancellationCommand) {
    return E.cancellationCommand(entity).expectedPeriodEnd().eval();
}

export function extractExpectedPeriodEndOrElse(
    entity: CancellationCommand, fallback: NonNullable<CancellationCommand['expectedPeriodEnd']>,
) {
    return E.cancellationCommand(entity).expectedPeriodEnd().orElse(fallback);
}

export function extractRequestedAt(entity: CancellationCommand) {
    return E.cancellationCommand(entity).requestedAt().eval();
}

export function extractRequestedAtOrElse(
    entity: CancellationCommand, fallback: NonNullable<CancellationCommand['requestedAt']>,
) {
    return E.cancellationCommand(entity).requestedAt().orElse(fallback);
}

export function extractResultCode(entity: CancellationCommand) {
    return E.cancellationCommand(entity).resultCode().eval();
}

export function extractResultCodeOrElse(
    entity: CancellationCommand, fallback: NonNullable<CancellationCommand['resultCode']>,
) {
    return E.cancellationCommand(entity).resultCode().orElse(fallback);
}

export function extractCreateTime(entity: CancellationCommand) {
    return E.cancellationCommand(entity).createTime().eval();
}

export function extractCreateTimeOrElse(
    entity: CancellationCommand, fallback: NonNullable<CancellationCommand['createTime']>,
) {
    return E.cancellationCommand(entity).createTime().orElse(fallback);
}

export function extractUpdateTime(entity: CancellationCommand) {
    return E.cancellationCommand(entity).updateTime().eval();
}

export function extractUpdateTimeOrElse(
    entity: CancellationCommand, fallback: NonNullable<CancellationCommand['updateTime']>,
) {
    return E.cancellationCommand(entity).updateTime().orElse(fallback);
}

export function extractVersion(entity: CancellationCommand) {
    return E.cancellationCommand(entity).version().eval();
}

export function extractVersionOrElse(
    entity: CancellationCommand, fallback: NonNullable<CancellationCommand['version']>,
) {
    return E.cancellationCommand(entity).version().orElse(fallback);
}

export function extractOrganizationAccountId(entity: CancellationCommand) {
    return E.cancellationCommand(entity).organizationAccountId().eval();
}

export function traverseOrganizationAccount(entity: CancellationCommand) {
    return E.cancellationCommand(entity).organizationAccount().eval();
}

export function extractSubscriptionRecordId(entity: CancellationCommand) {
    return E.cancellationCommand(entity).subscriptionRecordId().eval();
}

export function traverseSubscriptionRecord(entity: CancellationCommand) {
    return E.cancellationCommand(entity).subscriptionRecord().eval();
}

export function extractCommandStateId(entity: CancellationCommand) {
    return E.cancellationCommand(entity).commandStateId().eval();
}

export function traverseCommandState(entity: CancellationCommand) {
    return E.cancellationCommand(entity).commandState().eval();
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
