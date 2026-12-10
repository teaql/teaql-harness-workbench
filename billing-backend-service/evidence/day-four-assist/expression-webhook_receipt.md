model input: models/billing.xml
using https://api.teaql.io/latest/typescript-assist-expression/webhook_receipt
<!-- ephemeral -->

# TypeScript Assist — Expression `Webhook Receipt`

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
import { WebhookReceipt } from './models/WebhookReceipt';

export function extractId(entity: WebhookReceipt) {
    return E.webhookReceipt(entity).id().eval();
}

export function extractIdOrElse(
    entity: WebhookReceipt, fallback: NonNullable<WebhookReceipt['id']>,
) {
    return E.webhookReceipt(entity).id().orElse(fallback);
}

export function extractEventKey(entity: WebhookReceipt) {
    return E.webhookReceipt(entity).eventKey().eval();
}

export function extractEventKeyOrElse(
    entity: WebhookReceipt, fallback: NonNullable<WebhookReceipt['eventKey']>,
) {
    return E.webhookReceipt(entity).eventKey().orElse(fallback);
}

export function extractTransactionKey(entity: WebhookReceipt) {
    return E.webhookReceipt(entity).transactionKey().eval();
}

export function extractTransactionKeyOrElse(
    entity: WebhookReceipt, fallback: NonNullable<WebhookReceipt['transactionKey']>,
) {
    return E.webhookReceipt(entity).transactionKey().orElse(fallback);
}

export function extractPayloadDigest(entity: WebhookReceipt) {
    return E.webhookReceipt(entity).payloadDigest().eval();
}

export function extractPayloadDigestOrElse(
    entity: WebhookReceipt, fallback: NonNullable<WebhookReceipt['payloadDigest']>,
) {
    return E.webhookReceipt(entity).payloadDigest().orElse(fallback);
}

export function extractEventKind(entity: WebhookReceipt) {
    return E.webhookReceipt(entity).eventKind().eval();
}

export function extractEventKindOrElse(
    entity: WebhookReceipt, fallback: NonNullable<WebhookReceipt['eventKind']>,
) {
    return E.webhookReceipt(entity).eventKind().orElse(fallback);
}

export function extractActorSubject(entity: WebhookReceipt) {
    return E.webhookReceipt(entity).actorSubject().eval();
}

export function extractActorSubjectOrElse(
    entity: WebhookReceipt, fallback: NonNullable<WebhookReceipt['actorSubject']>,
) {
    return E.webhookReceipt(entity).actorSubject().orElse(fallback);
}

export function extractOccurredAt(entity: WebhookReceipt) {
    return E.webhookReceipt(entity).occurredAt().eval();
}

export function extractOccurredAtOrElse(
    entity: WebhookReceipt, fallback: NonNullable<WebhookReceipt['occurredAt']>,
) {
    return E.webhookReceipt(entity).occurredAt().orElse(fallback);
}

export function extractCreateTime(entity: WebhookReceipt) {
    return E.webhookReceipt(entity).createTime().eval();
}

export function extractCreateTimeOrElse(
    entity: WebhookReceipt, fallback: NonNullable<WebhookReceipt['createTime']>,
) {
    return E.webhookReceipt(entity).createTime().orElse(fallback);
}

export function extractUpdateTime(entity: WebhookReceipt) {
    return E.webhookReceipt(entity).updateTime().eval();
}

export function extractUpdateTimeOrElse(
    entity: WebhookReceipt, fallback: NonNullable<WebhookReceipt['updateTime']>,
) {
    return E.webhookReceipt(entity).updateTime().orElse(fallback);
}

export function extractVersion(entity: WebhookReceipt) {
    return E.webhookReceipt(entity).version().eval();
}

export function extractVersionOrElse(
    entity: WebhookReceipt, fallback: NonNullable<WebhookReceipt['version']>,
) {
    return E.webhookReceipt(entity).version().orElse(fallback);
}

export function extractOrganizationAccountId(entity: WebhookReceipt) {
    return E.webhookReceipt(entity).organizationAccountId().eval();
}

export function traverseOrganizationAccount(entity: WebhookReceipt) {
    return E.webhookReceipt(entity).organizationAccount().eval();
}

export function extractCheckoutIntentId(entity: WebhookReceipt) {
    return E.webhookReceipt(entity).checkoutIntentId().eval();
}

export function traverseCheckoutIntent(entity: WebhookReceipt) {
    return E.webhookReceipt(entity).checkoutIntent().eval();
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
