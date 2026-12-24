# Day 15 · Organization invitation acceptance

Local run, 2026-12-25 Asia/Shanghai. Source base `fa0071be9bcd000e882d1e5dbddf22e9cd9f99ea` plus the Day 15 working-tree changes.
No deployment, external email, real GitHub sign-in or Paddle activity.

## Modeling and verification

- [IAM XML](../models/iam.xml) keeps UUID `ee3c31ea-8382-448f-9b04-015c3e26f321`. Two new definitions bring the total to 19.
- Used cargo-teaql 2.0.14 against https://api.teaql.io/latest/ with the single synthetic model. Checked the client and stamped actor provenance before each operation. [Evaluation](invitation-evaluation.md) returned 0 errors, 0 warnings, 0 suggestions and 101 solids.
- Discovered `typescript-lib-core` and `typescript-web-hono` via services, generated in isolation and preserved app-owned files. [100 generated files](invitation-generated-integrity.json) verified by SHA-256. [Hono guide](../typescript-web-hono/AGENTS.md). No generated source edits or runtime overrides.
- [Assist](invitation-assist/) covers invitation query and write, tenant, ID, role, email, expiry, state, digest, account lookup, membership and audit. The service uses bounded Q queries with comment and purpose, audited saves with server-owned contexts, and one transaction for acceptance.
- Ran `deployment/verify.sh` at the project root using Node 22.22.1 and the published TeaQL runtime. Model and contract checks, frontend, IAM, Billing and both libraries compiled. 105 frontend, 56 IAM, 131 Billing test report items passed. No failures, cancellations or skips. The audit pagination fixture now exercises valid roles and separately asserts rejection of empty roles.
- Ran `deployment/smoke-ingress.sh` with temporary Nginx 1.31.8, certificates and local databases. Checked HTTPS routing, JS delivery, 401 for signed-out manager and recipient requests, 404 for an unlisted action and the existing webhook fixture. Temporary Nginx build removed.
- Isolated headless Chrome contexts against local Hono and SQLite exercised the Owner form and acceptance, with intercepted OAuth and an in-memory email capture. Reviewed [desktop](invitation-ui/members.png) and [mobile](invitation-ui/review.png). Checked widths 1280, 375 and 390. No horizontal overflow or page errors. The Finance recipient saw Billing without the Developer menu.
- A separate Nodemailer smoke check used a local TLS-only SMTP sink with a temporary certificate, fake credentials and a test-only remap of 465 to an ephemeral port. It verified the recipient, role and invitation link. External deliverability remains untested.

## Domain decisions and limits

The browser sends a single role and email. It cannot add by account ID, declare its own actor or change a role at acceptance. The IAM service still supports trusted in-process fixture provisioning. An Admin can list and manage only Developer offers. An Owner can manage all three. A resend reauthorizes the sender, attributes the new link to that sender, rotates the digest and restarts seven days.

Tokens are random, sent in URL fragments and stripped from the address bar. The current tab temporarily retains the token in session storage for OAuth. IAM persists only a digest of the token. The recipient must sign in and explicitly accept. The account email is checked against the invitation. During invitation login, verified secondary GitHub addresses can also match through session-bound digests held in memory for up to ten minutes. Restart or expiry requires signing in again. Only the selected verified account email is persisted on the account. Pending invites contain the normalized destination address. Application audit summaries omit addresses and secrets.

Expired offers are unusable at the deadline and disappear from pending lists. Expiry is materialized and audited on replacement. SMTP runs after commit. A delivery failure leaves a retriable pending invitation. The service stores no reusable link for automatic delivery retries. There is no background cleanup job for historical addresses. Review retention, rate limits and sender reputation before public delivery.

[Service tests](../typescript-web-hono/tests/invitation.test.ts) cover concurrent issuance and acceptance on one SQLite writer, stale links, declined and withdrawn offers, suspended and removed membership, issuer removal, isolation, audit and rollback after three save boundaries. [OAuth tests](../typescript-web-hono/tests/github-session.test.ts) exercise simulated GitHub responses, origin and CSRF checks. [Console tests](../../frontend/tests/console-navigation.test.cjs) exercise both user journeys. [Billing integration](../../billing-backend-service/typescript-web-hono/tests/console-integration.test.ts) uses one recipient session against two separate Organizations. It made zero Paddle creates.

| Recipient state | A subscription | A entitlement | B subscription | B entitlement |
| --- | --- | --- | --- | --- |
| Both pending | 403 | 403 | 403 | 403 |
| Accepted Developer in B | 403 | 403 | 403 | 200 |
| Also accepted Finance in A | 200 | 403 | 403 | 200 |
| Removed from A | 403 | 403 | 403 | 200 |

The integration uses the real local IAM and Billing applications with in-memory HTTP transports and independent SQLite databases. It checks the subscription and developer entitlement reads, without processing models or testing multi-writer concurrency. The runtime emitted its generated-default mutation-policy warnings during the smoke test. The model evaluation and runtime diagnostics are separate.

## Reproduction notes

Request — Implement the accepted email invitation design, verify permissions and Organization isolation, then prepare Day 15 from observed results.

Contract — `iam_platform` is the domain root. Platform, Identity, Identity Audit, Teams, Access and Audit contain 13 business/root objects and six catalogs. The invitation relates `tenant_team="tenant_team()"`, `invited_by="user_account()"`, `intended_role="role_definition()"` and optional `accepted_by="user_account()?"`. The client evaluated this once with no repairs. One grammar example, no full local rule catalog loads. Token usage not reported. Context savings not measured.

For each remote operation use `cargo-teaql --version`, then the installed build-teaql-app `scripts/model_provenance.py stamp --input "$MODEL"` and `cargo teaql --endpoint-prefix https://api.teaql.io/latest/ --timeout-seconds 45 --input "$MODEL" <action>`. MODEL denotes the absolute IAM XML path. Actions in sequence were evaluate, services, typescript-lib-core and typescript-web-hono (isolated output), then the following Assist targets.

- `typescript-assist-query/` for team_invitation, user_account and team_membership.
- `typescript-assist-write/` for team_invitation, team_membership and access_change_record.
- `typescript-assist-query/` for team_invitation.tenant_team, .id, .invitation_state, .invitation_digest, .invited_email, .expires_at, .intended_role, user_account.verified_email, team_membership.user_account and .tenant_team.

Reviewed the [invitation service](../typescript-web-hono/src/invitation-service.ts) call sites. All six direct reads and the newEntity call include comment and purpose. All five direct saves use auditAs. Example calls include `Q.teamInvitations().filterByTenantTeam(teamId)`, `row.updateInvitationStateToAccepted()` and `row.updateAcceptedBy(actor.userId)`. Shared [membership and audit operations](../typescript-web-hono/src/iam-service.ts) receive the acceptance transaction. These counts describe source sites, not runtime event totals.

To repeat the local suite, use Node 22.22.1 from the Workbench project root and run `bash deployment/verify.sh` with the locked dependencies installed. Review the test named “one recipient session gets Finance in A and Developer in B only after each separate acceptance”.
