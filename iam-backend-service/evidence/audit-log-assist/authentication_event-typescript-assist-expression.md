model input: models/iam.xml
using https://api.teaql.io/latest/typescript-assist-expression/authentication_event
<!-- ephemeral -->

# TypeScript Assist — Expression `Authentication Event`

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
import { AuthenticationEvent } from './models/AuthenticationEvent';

export function extractId(entity: AuthenticationEvent) {
    return E.authenticationEvent(entity).id().eval();
}

export function extractIdOrElse(
    entity: AuthenticationEvent, fallback: NonNullable<AuthenticationEvent['id']>,
) {
    return E.authenticationEvent(entity).id().orElse(fallback);
}

export function extractEventCode(entity: AuthenticationEvent) {
    return E.authenticationEvent(entity).eventCode().eval();
}

export function extractEventCodeOrElse(
    entity: AuthenticationEvent, fallback: NonNullable<AuthenticationEvent['eventCode']>,
) {
    return E.authenticationEvent(entity).eventCode().orElse(fallback);
}

export function extractOutcomeCode(entity: AuthenticationEvent) {
    return E.authenticationEvent(entity).outcomeCode().eval();
}

export function extractOutcomeCodeOrElse(
    entity: AuthenticationEvent, fallback: NonNullable<AuthenticationEvent['outcomeCode']>,
) {
    return E.authenticationEvent(entity).outcomeCode().orElse(fallback);
}

export function extractReasonCode(entity: AuthenticationEvent) {
    return E.authenticationEvent(entity).reasonCode().eval();
}

export function extractReasonCodeOrElse(
    entity: AuthenticationEvent, fallback: NonNullable<AuthenticationEvent['reasonCode']>,
) {
    return E.authenticationEvent(entity).reasonCode().orElse(fallback);
}

export function extractAuthenticationMethod(entity: AuthenticationEvent) {
    return E.authenticationEvent(entity).authenticationMethod().eval();
}

export function extractAuthenticationMethodOrElse(
    entity: AuthenticationEvent, fallback: NonNullable<AuthenticationEvent['authenticationMethod']>,
) {
    return E.authenticationEvent(entity).authenticationMethod().orElse(fallback);
}

export function extractRequestReference(entity: AuthenticationEvent) {
    return E.authenticationEvent(entity).requestReference().eval();
}

export function extractRequestReferenceOrElse(
    entity: AuthenticationEvent, fallback: NonNullable<AuthenticationEvent['requestReference']>,
) {
    return E.authenticationEvent(entity).requestReference().orElse(fallback);
}

export function extractCreateTime(entity: AuthenticationEvent) {
    return E.authenticationEvent(entity).createTime().eval();
}

export function extractCreateTimeOrElse(
    entity: AuthenticationEvent, fallback: NonNullable<AuthenticationEvent['createTime']>,
) {
    return E.authenticationEvent(entity).createTime().orElse(fallback);
}

export function extractUpdateTime(entity: AuthenticationEvent) {
    return E.authenticationEvent(entity).updateTime().eval();
}

export function extractUpdateTimeOrElse(
    entity: AuthenticationEvent, fallback: NonNullable<AuthenticationEvent['updateTime']>,
) {
    return E.authenticationEvent(entity).updateTime().orElse(fallback);
}

export function extractVersion(entity: AuthenticationEvent) {
    return E.authenticationEvent(entity).version().eval();
}

export function extractVersionOrElse(
    entity: AuthenticationEvent, fallback: NonNullable<AuthenticationEvent['version']>,
) {
    return E.authenticationEvent(entity).version().orElse(fallback);
}

export function extractIamPlatformId(entity: AuthenticationEvent) {
    return E.authenticationEvent(entity).iamPlatformId().eval();
}

export function traverseIamPlatform(entity: AuthenticationEvent) {
    return E.authenticationEvent(entity).iamPlatform().eval();
}

export function extractUserAccountId(entity: AuthenticationEvent) {
    return E.authenticationEvent(entity).userAccountId().eval();
}

export function traverseUserAccount(entity: AuthenticationEvent) {
    return E.authenticationEvent(entity).userAccount().eval();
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
