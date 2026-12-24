# IAM identity and access model

## Boundary

IAM is a separate TypeScript/TeaQL process. It owns global identities, Team membership,
role assignments and the permission registry. Billing and Developer Console refer to
stable IAM IDs through service interfaces; they do not write IAM tables.
GitHub is the initial identity provider; no OAuth token, password, billing record,
model body, generated code, developer API key or session secret is stored in this first
model. See the later milestones below for login sessions and invitations.

## Entities

| Entity | Responsibility |
| --- | --- |
| iam_platform | Root installation, not a customer tenant or a permission grant |
| user_account | Global user, stable GitHub ID as string, username and verified notification email |
| account_state | ACTIVE, SUSPENDED, CLOSED |
| tenant_team | Tenant resource boundary, name/slug and one authoritative owner_user |
| team_state | ACTIVE, SUSPENDED, CLOSED |
| team_membership | One logical relationship between a user and Team |
| team_invitation | A pending offer to a verified email, one role, one issuer, an expiry and a digest |
| invitation_state | PENDING, ACCEPTED, DECLINED, REVOKED, EXPIRED |
| membership_state | ACTIVE, SUSPENDED, REMOVED; removed rows retained as lifecycle history |
| role_definition | Fixed initial OWNER, ADMIN, DEVELOPER, FINANCE vocabulary |
| membership_role | Non-owner role assignments to members, allowing combinations |
| permission_definition | Namespaced permission registry; modules register their own action codes |
| role_permission | Global role-to-permission mappings, not per-Team custom roles in v1 |
| access_change_record | Tenant-scoped security changes, action_operator/subject, request, reason, sanitized before/after |

Role and state constants use the evaluator-required name/code/_identifier=code structure.
IDs start at 1001 with explicit display_order. Account/Team color and progress are
UI metadata only: CLOSED is terminal (100), ACTIVE/SUSPENDED are nonterminal (0);
these fields never grant access or measure authorization strength. Example attribute values
infer shapes, not user fixtures or automatically initialized production business data.
Constant rows are explicit; role_permission mappings still require a bootstrap operation.
Github usernames and emails are not stable identity keys. GitHub identities are normalized to an opaque string such as github-user-12345678;
the raw provider ID must be validated server-side and prefix normalization must be
consistent across sign-in and account lookup. Global GitHub subjects should be unique; uniqueness and transaction constraints must be installed and tested, not inferred
from a representative value. _identifier is reserved for constant objects and is
not used to declare business-object uniqueness in this model.

## Authorization

Server resolves authentication, active account, active Team and active membership before
considering roles. Unknown permissions deny. Team IDs supplied in URLs are selectors,
not evidence of membership. Combining roles unions explicit grants, never tenant scope.
A service must separately verify that the resource belongs to the selected Team.
Content grants are not replaced by being Owner or Admin; Finance-only gets no content.

Owner authority derives solely from tenant_team.owner_user, never an OWNER membership_role
row. The OWNER constant is for policy vocabulary/effective role reporting. Ordinary role
assignment rejects OWNER. Each Team must have exactly one owner who is an active member
with an active user account. Creation inserts Team + owner membership atomically. Ownership
transfer requires acceptance by the new owner and an atomic update; a current owner cannot
be removed, suspended or closed until a valid transfer or Team closure is completed.
Ownership transfer uses a separate flow. An invitation grants no access until acceptance.
See [current invitation rules](../evidence/invitation-status.md).

## Proposed initial grants

| Permission | Owner | Admin | Developer | Finance |
| --- | --- | --- | --- | --- |
| iam.team.read | yes | yes | yes | yes |
| iam.team.settings.manage | yes | yes | no | no |
| iam.members.read | yes | yes | no | no |
| iam.members.manage | yes | yes, restricted | no | no |
| iam.roles.assign | yes | Developer only | no | no |
| iam.owner.transfer | yes | no | no | no |
| iam.team.close | yes | no | no | no |
| billing.subscription.manage | yes | no | no | yes |
| billing.transactions.read | yes | no | no | yes |
| developer.requests.execute | yes | yes | yes | no |

This matrix is a proposed bootstrap specification, not implemented enforcement.
Billing/developer permissions are examples registered only when those modules are enabled.
IAM has no import of their model entities. Admin cannot grant/revoke Admin or Finance,
modify the Owner, or remove members with protected roles; Owner controls these changes.
This restriction prevents permission escalation through the membership-management action.
User-supplied role/permission codes and role_permission mutation are never public writes.
Module registration is a trusted deployment operation, not a Team-member capability.

## Required transaction and uniqueness rules

- One membership per (Team, user), including historical REMOVED rows; rejoin reactivates it.
- One assignment per (membership, role), one mapping per (role, permission).
- Unique GitHub ID, Team slug and permission code. Preserve canonicalization rules.
- Role changes check actor scope and protected roles in the same transaction as mutation.
- Owner transfer, membership creation and role changes commit their audit record atomically.
- Concurrent last-owner changes and membership revocation must not violate ownership invariants.
- Revocation/role changes invalidate authorization caches. Until a bounded cache design is
  implemented, do not assume stale role snapshots or long-lived tokens are authoritative.
- Audit records include allowlisted summaries only, never raw emails, tokens or arbitrary
  model content. _audit_mask_fields is not complete redaction or access control.
- A revoked membership denies every module even if assignments remain in history.

These are application/database acceptance requirements. KSML XML well-formedness does not
prove uniqueness, transactions, tenant isolation, revocation or authorization enforcement.

## First implementation acceptance scenarios

1. Create two users and two Teams; solo creator becomes the active owner/member.
2. One user belongs to both Teams with different roles; no cross-Team access.
3. Finance may view billing, but cannot read models or grant roles.
4. Admin may manage Developer membership but cannot self-grant Finance/Admin or alter Owner.
5. Developer + Finance receives both explicit grants, subject to separate content authorization.
6. Duplicate membership/role insertion is rejected or idempotent under concurrency.
7. Revocation takes effect for subsequent requests, including cached/session access.
8. Ownership transfer requires new-owner acceptance; cannot leave zero/two effective owners.
9. Failure after first write rolls back membership/assignment and audit change together.
10. Permission registration requires trusted service authorization; unknown permission denies.

Current generated TypeScript APIs were discovered through retained Assist after the
hosted semantic gate passed. See evidence/implementation.md for the implemented subset,
15 acceptance scenarios and remaining production constraints.

## Implemented scope and limits

Team creation, member addition/reactivation, role replacement, membership removal and
permission checks are implemented in typescript-web-hono/src/iam-service.ts. Permission
mappings are persisted through trusted startup manifests; Owner is always derived.
There is no public permission-registration or arbitrary entity CRUD route.

The service uses an internal, trusted IAM database context and explicit scoped queries;
this is application-level isolation, not a claim of database row-level security. All
authorization state is reloaded in transaction, with no role cache. The tested SQLite
provider serializes transactions on its connection. Uniqueness is checked transactionally
through service operations; independent database unique constraints and cross-process
writers are NOT validated. Operate one IAM writer process per SQLite database until
production migrations and multi-process concurrency gates are added.

Team closure, production account lifecycle jobs and persistent content grants remain future work.
Standalone HTTP startup uses GitHub and server-managed sessions. Identity never comes from user-ID headers.
Billing and Developer Console resources do not exist in IAM; tests verify their registered
permission decisions, not payment processing or model-file access in those services.

## Owner transfer implementation

See organization-owner-transfer.md and evidence/owner-transfer-status.md. The 14-entity
model includes ownership_transfer and ownership_transfer_state and passed 0/0/0 evaluation.
Current Owner initiates; active recipient explicitly accepts. Owner, Admin demotion,
request state and audit commit atomically. One user may own many Organizations and
transferring one leaves others unchanged. Member removal cancels recipient offers.
All 33 report items passed, with production authentication and multi-process SQLite
concurrency still excluded from the acceptance scope.
