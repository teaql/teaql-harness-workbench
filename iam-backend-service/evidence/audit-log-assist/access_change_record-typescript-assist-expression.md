model input: models/iam.xml
using https://api.teaql.io/latest/typescript-assist-expression/access_change_record
<!-- ephemeral -->

# TypeScript Assist — Expression `Access Change Record`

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
import { AccessChangeRecord } from './models/AccessChangeRecord';

export function extractId(entity: AccessChangeRecord) {
    return E.accessChangeRecord(entity).id().eval();
}

export function extractIdOrElse(
    entity: AccessChangeRecord, fallback: NonNullable<AccessChangeRecord['id']>,
) {
    return E.accessChangeRecord(entity).id().orElse(fallback);
}

export function extractActionCode(entity: AccessChangeRecord) {
    return E.accessChangeRecord(entity).actionCode().eval();
}

export function extractActionCodeOrElse(
    entity: AccessChangeRecord, fallback: NonNullable<AccessChangeRecord['actionCode']>,
) {
    return E.accessChangeRecord(entity).actionCode().orElse(fallback);
}

export function extractResourceKind(entity: AccessChangeRecord) {
    return E.accessChangeRecord(entity).resourceKind().eval();
}

export function extractResourceKindOrElse(
    entity: AccessChangeRecord, fallback: NonNullable<AccessChangeRecord['resourceKind']>,
) {
    return E.accessChangeRecord(entity).resourceKind().orElse(fallback);
}

export function extractResourceReference(entity: AccessChangeRecord) {
    return E.accessChangeRecord(entity).resourceReference().eval();
}

export function extractResourceReferenceOrElse(
    entity: AccessChangeRecord, fallback: NonNullable<AccessChangeRecord['resourceReference']>,
) {
    return E.accessChangeRecord(entity).resourceReference().orElse(fallback);
}

export function extractPreviousSummary(entity: AccessChangeRecord) {
    return E.accessChangeRecord(entity).previousSummary().eval();
}

export function extractPreviousSummaryOrElse(
    entity: AccessChangeRecord, fallback: NonNullable<AccessChangeRecord['previousSummary']>,
) {
    return E.accessChangeRecord(entity).previousSummary().orElse(fallback);
}

export function extractNextSummary(entity: AccessChangeRecord) {
    return E.accessChangeRecord(entity).nextSummary().eval();
}

export function extractNextSummaryOrElse(
    entity: AccessChangeRecord, fallback: NonNullable<AccessChangeRecord['nextSummary']>,
) {
    return E.accessChangeRecord(entity).nextSummary().orElse(fallback);
}

export function extractReasonText(entity: AccessChangeRecord) {
    return E.accessChangeRecord(entity).reasonText().eval();
}

export function extractReasonTextOrElse(
    entity: AccessChangeRecord, fallback: NonNullable<AccessChangeRecord['reasonText']>,
) {
    return E.accessChangeRecord(entity).reasonText().orElse(fallback);
}

export function extractRequestReference(entity: AccessChangeRecord) {
    return E.accessChangeRecord(entity).requestReference().eval();
}

export function extractRequestReferenceOrElse(
    entity: AccessChangeRecord, fallback: NonNullable<AccessChangeRecord['requestReference']>,
) {
    return E.accessChangeRecord(entity).requestReference().orElse(fallback);
}

export function extractCreateTime(entity: AccessChangeRecord) {
    return E.accessChangeRecord(entity).createTime().eval();
}

export function extractCreateTimeOrElse(
    entity: AccessChangeRecord, fallback: NonNullable<AccessChangeRecord['createTime']>,
) {
    return E.accessChangeRecord(entity).createTime().orElse(fallback);
}

export function extractUpdateTime(entity: AccessChangeRecord) {
    return E.accessChangeRecord(entity).updateTime().eval();
}

export function extractUpdateTimeOrElse(
    entity: AccessChangeRecord, fallback: NonNullable<AccessChangeRecord['updateTime']>,
) {
    return E.accessChangeRecord(entity).updateTime().orElse(fallback);
}

export function extractVersion(entity: AccessChangeRecord) {
    return E.accessChangeRecord(entity).version().eval();
}

export function extractVersionOrElse(
    entity: AccessChangeRecord, fallback: NonNullable<AccessChangeRecord['version']>,
) {
    return E.accessChangeRecord(entity).version().orElse(fallback);
}

export function extractTenantTeamId(entity: AccessChangeRecord) {
    return E.accessChangeRecord(entity).tenantTeamId().eval();
}

export function traverseTenantTeam(entity: AccessChangeRecord) {
    return E.accessChangeRecord(entity).tenantTeam().eval();
}

export function extractSubjectUserId(entity: AccessChangeRecord) {
    return E.accessChangeRecord(entity).subjectUserId().eval();
}

export function traverseSubjectUser(entity: AccessChangeRecord) {
    return E.accessChangeRecord(entity).subjectUser().eval();
}

export function extractActionOperatorId(entity: AccessChangeRecord) {
    return E.accessChangeRecord(entity).actionOperatorId().eval();
}

export function traverseActionOperator(entity: AccessChangeRecord) {
    return E.accessChangeRecord(entity).actionOperator().eval();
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
