model input: models/iam.xml
using https://api.teaql.io/latest/typescript-assist-expression/user_account
<!-- ephemeral -->

# TypeScript Assist — Expression `User Account`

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
import { UserAccount } from './models/UserAccount';

export function extractId(entity: UserAccount) {
    return E.userAccount(entity).id().eval();
}

export function extractIdOrElse(
    entity: UserAccount, fallback: NonNullable<UserAccount['id']>,
) {
    return E.userAccount(entity).id().orElse(fallback);
}

export function extractGithubUsername(entity: UserAccount) {
    return E.userAccount(entity).githubUsername().eval();
}

export function extractGithubUsernameOrElse(
    entity: UserAccount, fallback: NonNullable<UserAccount['githubUsername']>,
) {
    return E.userAccount(entity).githubUsername().orElse(fallback);
}

export function extractVerifiedEmail(entity: UserAccount) {
    return E.userAccount(entity).verifiedEmail().eval();
}

export function extractVerifiedEmailOrElse(
    entity: UserAccount, fallback: NonNullable<UserAccount['verifiedEmail']>,
) {
    return E.userAccount(entity).verifiedEmail().orElse(fallback);
}

export function extractCreateTime(entity: UserAccount) {
    return E.userAccount(entity).createTime().eval();
}

export function extractCreateTimeOrElse(
    entity: UserAccount, fallback: NonNullable<UserAccount['createTime']>,
) {
    return E.userAccount(entity).createTime().orElse(fallback);
}

export function extractUpdateTime(entity: UserAccount) {
    return E.userAccount(entity).updateTime().eval();
}

export function extractUpdateTimeOrElse(
    entity: UserAccount, fallback: NonNullable<UserAccount['updateTime']>,
) {
    return E.userAccount(entity).updateTime().orElse(fallback);
}

export function extractGithubSubject(entity: UserAccount) {
    return E.userAccount(entity).githubSubject().eval();
}

export function extractGithubSubjectOrElse(
    entity: UserAccount, fallback: NonNullable<UserAccount['githubSubject']>,
) {
    return E.userAccount(entity).githubSubject().orElse(fallback);
}

export function extractVersion(entity: UserAccount) {
    return E.userAccount(entity).version().eval();
}

export function extractVersionOrElse(
    entity: UserAccount, fallback: NonNullable<UserAccount['version']>,
) {
    return E.userAccount(entity).version().orElse(fallback);
}

export function extractIamPlatformId(entity: UserAccount) {
    return E.userAccount(entity).iamPlatformId().eval();
}

export function traverseIamPlatform(entity: UserAccount) {
    return E.userAccount(entity).iamPlatform().eval();
}

export function extractAccountStateId(entity: UserAccount) {
    return E.userAccount(entity).accountStateId().eval();
}

export function traverseAccountState(entity: UserAccount) {
    return E.userAccount(entity).accountState().eval();
}

export function aggregateTenantTeamListSize(entity: UserAccount) {
    return E.userAccount(entity).tenantTeamList().size().eval();
}

export function firstTenantTeamListId(entity: UserAccount) {
    return E.userAccount(entity).tenantTeamList().first().id().eval();
}

export function getTenantTeamListId(entity: UserAccount, index: number) {
    return E.userAccount(entity).tenantTeamList().get(index).id().eval();
}

export function aggregateTeamMembershipListSize(entity: UserAccount) {
    return E.userAccount(entity).teamMembershipList().size().eval();
}

export function firstTeamMembershipListId(entity: UserAccount) {
    return E.userAccount(entity).teamMembershipList().first().id().eval();
}

export function getTeamMembershipListId(entity: UserAccount, index: number) {
    return E.userAccount(entity).teamMembershipList().get(index).id().eval();
}

export function aggregateAccessChangeRecordListAsSubjectUserSize(entity: UserAccount) {
    return E.userAccount(entity).accessChangeRecordListAsSubjectUser().size().eval();
}

export function firstAccessChangeRecordListAsSubjectUserId(entity: UserAccount) {
    return E.userAccount(entity).accessChangeRecordListAsSubjectUser().first().id().eval();
}

export function getAccessChangeRecordListAsSubjectUserId(entity: UserAccount, index: number) {
    return E.userAccount(entity).accessChangeRecordListAsSubjectUser().get(index).id().eval();
}

export function aggregateAccessChangeRecordListAsActionOperatorSize(entity: UserAccount) {
    return E.userAccount(entity).accessChangeRecordListAsActionOperator().size().eval();
}

export function firstAccessChangeRecordListAsActionOperatorId(entity: UserAccount) {
    return E.userAccount(entity).accessChangeRecordListAsActionOperator().first().id().eval();
}

export function getAccessChangeRecordListAsActionOperatorId(entity: UserAccount, index: number) {
    return E.userAccount(entity).accessChangeRecordListAsActionOperator().get(index).id().eval();
}

export function aggregateOwnershipTransferListAsInitiatingOwnerSize(entity: UserAccount) {
    return E.userAccount(entity).ownershipTransferListAsInitiatingOwner().size().eval();
}

export function firstOwnershipTransferListAsInitiatingOwnerId(entity: UserAccount) {
    return E.userAccount(entity).ownershipTransferListAsInitiatingOwner().first().id().eval();
}

export function getOwnershipTransferListAsInitiatingOwnerId(entity: UserAccount, index: number) {
    return E.userAccount(entity).ownershipTransferListAsInitiatingOwner().get(index).id().eval();
}

export function aggregateOwnershipTransferListAsRecipientUserSize(entity: UserAccount) {
    return E.userAccount(entity).ownershipTransferListAsRecipientUser().size().eval();
}

export function firstOwnershipTransferListAsRecipientUserId(entity: UserAccount) {
    return E.userAccount(entity).ownershipTransferListAsRecipientUser().first().id().eval();
}

export function getOwnershipTransferListAsRecipientUserId(entity: UserAccount, index: number) {
    return E.userAccount(entity).ownershipTransferListAsRecipientUser().get(index).id().eval();
}

export function aggregateLoginSessionListSize(entity: UserAccount) {
    return E.userAccount(entity).loginSessionList().size().eval();
}

export function firstLoginSessionListId(entity: UserAccount) {
    return E.userAccount(entity).loginSessionList().first().id().eval();
}

export function getLoginSessionListId(entity: UserAccount, index: number) {
    return E.userAccount(entity).loginSessionList().get(index).id().eval();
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
