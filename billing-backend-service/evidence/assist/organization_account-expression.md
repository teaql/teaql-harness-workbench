model input: models/billing.xml
using https://api.teaql.io/latest/typescript-assist-expression/organization_account
<!-- ephemeral -->

# TypeScript Assist — Expression `Organization Account`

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
import { OrganizationAccount } from './models/OrganizationAccount';

export function extractId(entity: OrganizationAccount) {
    return E.organizationAccount(entity).id().eval();
}

export function extractIdOrElse(
    entity: OrganizationAccount, fallback: NonNullable<OrganizationAccount['id']>,
) {
    return E.organizationAccount(entity).id().orElse(fallback);
}

export function extractIamTeamKey(entity: OrganizationAccount) {
    return E.organizationAccount(entity).iamTeamKey().eval();
}

export function extractIamTeamKeyOrElse(
    entity: OrganizationAccount, fallback: NonNullable<OrganizationAccount['iamTeamKey']>,
) {
    return E.organizationAccount(entity).iamTeamKey().orElse(fallback);
}

export function extractCreateTime(entity: OrganizationAccount) {
    return E.organizationAccount(entity).createTime().eval();
}

export function extractCreateTimeOrElse(
    entity: OrganizationAccount, fallback: NonNullable<OrganizationAccount['createTime']>,
) {
    return E.organizationAccount(entity).createTime().orElse(fallback);
}

export function extractUpdateTime(entity: OrganizationAccount) {
    return E.organizationAccount(entity).updateTime().eval();
}

export function extractUpdateTimeOrElse(
    entity: OrganizationAccount, fallback: NonNullable<OrganizationAccount['updateTime']>,
) {
    return E.organizationAccount(entity).updateTime().orElse(fallback);
}

export function extractVersion(entity: OrganizationAccount) {
    return E.organizationAccount(entity).version().eval();
}

export function extractVersionOrElse(
    entity: OrganizationAccount, fallback: NonNullable<OrganizationAccount['version']>,
) {
    return E.organizationAccount(entity).version().orElse(fallback);
}

export function extractBillingPlatformId(entity: OrganizationAccount) {
    return E.organizationAccount(entity).billingPlatformId().eval();
}

export function traverseBillingPlatform(entity: OrganizationAccount) {
    return E.organizationAccount(entity).billingPlatform().eval();
}

export function aggregateCheckoutIntentListSize(entity: OrganizationAccount) {
    return E.organizationAccount(entity).checkoutIntentList().size().eval();
}

export function firstCheckoutIntentListId(entity: OrganizationAccount) {
    return E.organizationAccount(entity).checkoutIntentList().first().id().eval();
}

export function getCheckoutIntentListId(entity: OrganizationAccount, index: number) {
    return E.organizationAccount(entity).checkoutIntentList().get(index).id().eval();
}

export function aggregateSubscriptionRecordListSize(entity: OrganizationAccount) {
    return E.organizationAccount(entity).subscriptionRecordList().size().eval();
}

export function firstSubscriptionRecordListId(entity: OrganizationAccount) {
    return E.organizationAccount(entity).subscriptionRecordList().first().id().eval();
}

export function getSubscriptionRecordListId(entity: OrganizationAccount, index: number) {
    return E.organizationAccount(entity).subscriptionRecordList().get(index).id().eval();
}

export function aggregateOrganizationEntitlementListSize(entity: OrganizationAccount) {
    return E.organizationAccount(entity).organizationEntitlementList().size().eval();
}

export function firstOrganizationEntitlementListId(entity: OrganizationAccount) {
    return E.organizationAccount(entity).organizationEntitlementList().first().id().eval();
}

export function getOrganizationEntitlementListId(entity: OrganizationAccount, index: number) {
    return E.organizationAccount(entity).organizationEntitlementList().get(index).id().eval();
}

export function aggregateWebhookReceiptListSize(entity: OrganizationAccount) {
    return E.organizationAccount(entity).webhookReceiptList().size().eval();
}

export function firstWebhookReceiptListId(entity: OrganizationAccount) {
    return E.organizationAccount(entity).webhookReceiptList().first().id().eval();
}

export function getWebhookReceiptListId(entity: OrganizationAccount, index: number) {
    return E.organizationAccount(entity).webhookReceiptList().get(index).id().eval();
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
