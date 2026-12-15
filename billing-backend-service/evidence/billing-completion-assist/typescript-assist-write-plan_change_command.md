{"entry": "/private/tmp/teaql-billing-completion-fcs201z0/workbench/billing-backend-service/models/billing.xml", "changed": false, "model_uuid": "3d328bf9-6c70-4b8e-9d25-41e92001b114", "actor": {"agent": "codex", "agent_version": "unknown", "llm_provider": "unknown", "llm_model": "unknown"}, "skill_version": "77093b5fb9113ef869a129ffc6e67c4765000864-dirty"}
model input: /private/tmp/teaql-billing-completion-fcs201z0/workbench/billing-backend-service/models/billing.xml
using https://api.teaql.io/latest/typescript-assist-write/plan_change_command
# Write Assist for `plan_change_command`

<!-- ephemeral -->

Prepare the changes required by the business operation, then persist them through the generated audited save API. For one mutation graph, prepare all changes and save the audited root once with the same UserContext.

## Prepare a new entity

Use the exact generated `Q.planChangeCommands()` entry point. The
trusted `UserContext` supplies actor, tenant, policy, provider, and audit sink;
none of those values may be accepted from the writable input.

```typescript
import { Decimal, UserContext, decimal } from '../teaql-ts';
import { Q } from './Q';
import { PlanChangeCommand } from './models/PlanChangeCommand';

export interface CreatePlanChangeCommandInput {
    organizationAccount: string | number;
    subscriptionRecord: string | number;
    actorSubject: string;
    commandKey: string;
    fromPriceKey: string;
    targetPriceKey: string;
    effectiveAt: string;
    changeStatus: string;
    providerTransactionKey: string;
    paidUntil: string;
    expectedUntil: string;
    expectedAmountMinor: number;

}

export async function createPlanChangeCommand(
    input: CreatePlanChangeCommandInput,
    context: UserContext,
): Promise<PlanChangeCommand> {
    const entity = await Q.planChangeCommands()
        .comment('what: initialize Plan Change Command')
        .purpose('why: create Plan Change Command')
        .newEntity(context);

    entity.updateOrganizationAccount(input.organizationAccount);
    entity.updateSubscriptionRecord(input.subscriptionRecord);
    entity.updateActorSubject(input.actorSubject);
    entity.updateCommandKey(input.commandKey);
    entity.updateFromPriceKey(input.fromPriceKey);
    entity.updateTargetPriceKey(input.targetPriceKey);
    entity.updateEffectiveAt(input.effectiveAt);
    entity.updateChangeStatus(input.changeStatus);
    entity.updateProviderTransactionKey(input.providerTransactionKey);
    entity.updatePaidUntil(input.paidUntil);
    entity.updateExpectedUntil(input.expectedUntil);
    entity.updateExpectedAmountMinor(input.expectedAmountMinor);

    await entity
        .auditAs('Create Plan Change Command for the requested business operation')
        .save(context);
    return entity;
}
```

Only the generated updater methods above are writable. Constant relation
candidates, when present, are also generated and must be copied exactly:

For Decimal fields, construct exact values with `decimal('3.50')`. Do not pass a
JavaScript `number`, which can lose digits before the runtime sees it.

Compile the result unchanged. Test persistence and query-back, and prove that
blank/missing intent, blank/missing audit reason, unknown fields, and attempted
trusted-context overrides fail. Do not edit generated sources.

## Load and edit an existing entity

Load the current row and its original optimistic version. Never reconstruct an
entity from an ID/version supplied by a client. Trusted runtime and policy state
comes only from `UserContext`.

An entity update is not a partial DTO patch. Load every scalar field before
modification so checker rules can validate the complete business state. Never
use `WithMinimalFields()` or a reduced projection for an entity that will be saved.

```typescript
import { Decimal, UserContext, decimal } from '../teaql-ts';
import { Q } from './Q';
import { PlanChangeCommand } from './models/PlanChangeCommand';

export interface UpdatePlanChangeCommandInput {
    actorSubject: string;
    commandKey: string;
    fromPriceKey: string;
    targetPriceKey: string;
    effectiveAt: string;
    changeStatus: string;
    providerTransactionKey: string;
    paidUntil: string;
    expectedUntil: string;
    expectedAmountMinor: number;

}

export async function updatePlanChangeCommand(
    id: string,
    input: UpdatePlanChangeCommandInput,
    context: UserContext,
    throwIfMissing = false,
): Promise<PlanChangeCommand | undefined> {
    const entity = await Q.planChangeCommands()
        .withIdIs(id)

        .comment('what: load current Plan Change Command for update')
        .purpose('why: preserve original version for optimistic locking')
        .executeForOne(context);
    if (!entity) {
        if (throwIfMissing) throw new Error('Plan Change Command not found: ' + id);
        return undefined;
    }

    entity.updateActorSubject(input.actorSubject);
    entity.updateCommandKey(input.commandKey);
    entity.updateFromPriceKey(input.fromPriceKey);
    entity.updateTargetPriceKey(input.targetPriceKey);
    entity.updateEffectiveAt(input.effectiveAt);
    entity.updateChangeStatus(input.changeStatus);
    entity.updateProviderTransactionKey(input.providerTransactionKey);
    entity.updatePaidUntil(input.paidUntil);
    entity.updateExpectedUntil(input.expectedUntil);
    entity.updateExpectedAmountMinor(input.expectedAmountMinor);

    await entity
        .auditAs('Update Plan Change Command for the requested business operation')
        .save(context);
    return entity;
}
```

Compile the source unchanged. Prove persistence and query-back, a conflict from
an independently loaded stale copy, undefined and throwing not-found behavior,
missing/blank audit rejection, and compilation failure for unknown or trusted
fields. Constant and relation updates require an explicitly selected generated
method; do not invent a generic setter.

For Decimal fields, construct exact values with `decimal('3.50')`; JavaScript
`number` is not an exact Decimal input.

## Mark an entity for soft deletion

Load the current row and its original optimistic version. Never reconstruct an
entity from client-supplied ID/version. Delete is audited, version-aware soft
deletion; do not invent physical-delete APIs.

```typescript
import { Q } from './Q';
import { UserContext } from '../teaql-ts';

export async function deletePlanChangeCommand(
    id: string,
    context: UserContext,
): Promise<boolean> {
    const entity = await Q.planChangeCommands()
        .withIdIs(id)

        .comment('what: load current Plan Change Command for deletion')
        .purpose('why: preserve original version for optimistic locking')
        .executeForOne(context);
    if (!entity) return false;

    await entity.markForDeletion()
        .auditAs('Delete Plan Change Command for the requested business operation')
        .save(context);
    return true;
}
```

Compile the source unchanged. Prove retained negative-version persistence,
normal-query hiding, `deletedRowsOnly()` visibility, stale-copy rejection,
not-found false, audit enforcement, and physical-delete compilation failure.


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

Capability: `write`.

- Allow-list writable modeled fields. Create new entities through the generated
  API. For edits and deletions, load the policy-scoped current entity and retain
  its original version for optimistic locking.
- Mark an entity for soft deletion, then use audited save with the same UserContext.
  Do not invent a physical-delete API. Every write requires a non-empty audit reason.
  For a composed graph use one audited root save through the supported graph API.
  Return the native save result.
- Test missing audit and stale versions as explicit failures. Confirm that a
  failed graph save leaves the entire graph unchanged.

### Multiple audited saves in one transaction

- For a business operation spanning several saves, use `await context.transaction(async tx => { … })` with a runtime and
  provider that expose this API. Keep each business method’s UserContext argument and
  pass the callback’s transaction-bound Context to every query and save.
- Each save retains its audit reason. The runtime commits once at the end and rolls
  back the whole transaction when a save fails, even if the callback catches the failure.
- Test a failure after the first write. Read both entities through an independent
  Context to confirm the original rows and versions, and verify no committed audit.
