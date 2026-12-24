# TeaQL IAM Backend Service

TypeScript + TeaQL IAM backend with Team creation, member role management and permission
checks, GitHub OAuth login and revocable sessions. A shared TypeScript browser frontend
supports Organization creation and member/owner management. It runs as a Hono process with SQLite persistence. Billing and Developer Console
remain independent services; this service registers only their permission contracts.

## Organization invitations

In Members, an Owner can invite a Developer, Admin or Finance member. An Admin can only invite and manage Developers.
An invitation offers one role. Later changes can combine roles. Ownership transfer remains separate.
See [invitation behavior and local verification](evidence/invitation-status.md) and the
[SMTP settings](../deployment/iam.env.example). The default configuration disables sending.

## Organization owner transfer

Owner transfer is implemented. A user may own multiple Organizations; each Organization
has one owner. Only the current Owner may offer transfer to an existing active member.
The recipient explicitly accepts; the transaction revalidates both accounts/memberships,
changes only that Organization's owner, replaces the former Owner's explicit roles with
ADMIN, marks the request accepted and writes audit. Existing recipient roles remain.
No billing payment-method, billing-email or contract-party changes occur.

Offers default to seven days, configurable through trusted `OwnerTransferService` options,
never HTTP input. One live pending offer per Organization; cancelled, declined or expired
offers cannot be accepted. Removing the recipient cancels the offer even if they rejoin.
Cancellation requires the initiating current Owner; decline requires the recipient.
Current Owner or recipient may query an offer while an active member. Other Admins cannot.

See [transfer design](design/organization-owner-transfer.md) and
[acceptance evidence](evidence/owner-transfer-status.md). The 14-entity model passed
0 errors, 0 warnings and 0 suggestions; both TypeScript targets compiled and the full
suite passed 33 report items. Four explicit acceptance rollback boundaries were tested.

## Run and verify

Use **Node 22** (verified with 22.22.1), Python 3, and the existing npm lockfiles:

```bash
nvm use 22
npm --prefix ../frontend ci
npm --prefix typescript-lib-core ci
npm --prefix typescript-web-hono ci
npm run check
npm run build
npm test
cp typescript-web-hono/.env.example typescript-web-hono/.env
# Fill GitHub credentials in that ignored local file.
npm start
```

`npm start` binds to 127.0.0.1:3000 by default. `PORT` changes the port and
`IAM_DATABASE` selects the persistent database (default `./iam.sqlite` relative to the
Hono workspace). `/health` responds after startup schema reconciliation succeeds.

Protected HTTP routes now use TeaQL-managed server sessions. Without configured OAuth
credentials, development shows a disabled sign-in screen and APIs fail closed. Register
a GitHub OAuth App using callback `http://127.0.0.1:3000/auth/github/callback`, then fill
`GITHUB_CLIENT_ID` and `GITHUB_CLIENT_SECRET` in the ignored local `.env`.
See [local setup and security design](design/github-login-and-sessions.md) and
[current verification](evidence/github-session-status.md). Real GitHub login remains
unverified until the OAuth App is configured. `createIamApp` still accepts a trusted
identity adapter for other integration hosts; standalone startup uses `createBrowserApp`.

## Deliverables

- `models/iam.xml` contains 19 entity definitions including catalogs. Semantic evaluation passed 0/0/0.
- `typescript-lib-core/`: separately generated, independently compiled library.
- `typescript-web-hono/`: generated application plus app-owned IAM/login implementation/tests.
- `../frontend/`: shared TypeScript browser frontend, independently built.
- `design/identity-and-access.md`: model, grants, business invariants and explicit limits.
- `evidence/implementation.md`: verification, API usage, generated integrity and remaining work.

GitHub subjects use `github-user-<provider ID>` as an opaque string. This avoids the
numeric inference that occurred for the initial github_user_id / colon example. Model
UUID remains ee3c31ea-8382-448f-9b04-015c3e26f321. IDs are not chosen by HTTP clients.

## HTTP operations

All `/v1` operations require a verified identity; browser startup resolves its session cookie.
Browser mutations also require exact Origin and X-CSRF-Token. Team IDs select a resource;
they do not grant membership. JSON accepts only listed fields.

| Method and path | Input | Required behavior |
| --- | --- | --- |
| GET /v1/teams | optional cursor | Current account active organizations, 25 per page |
| GET /v1/teams/:teamId/members | optional cursor | iam.members.read; no member emails |
| POST /v1/teams | name, slug | Atomic Team + active owner membership + audit |
| GET /v1/teams/:teamId | none | Current active membership and iam.team.read |
| POST /v1/teams/:teamId/members | retired | 410 INVITATION_REQUIRED |
| GET /v1/teams/:teamId/invitations | optional cursor | Pending, unexpired invitations this manager can administer |
| POST /v1/teams/:teamId/invitations | email, role | Issue one seven-day invitation |
| POST /v1/teams/:teamId/invitations/:id/resend | {} | Replace the link and renew its expiry |
| POST /v1/teams/:teamId/invitations/:id/revoke | {} | Invalidate the link |
| POST /v1/me/invitations/review | token | Return the offer to the verified recipient |
| POST /v1/me/invitations/accept | token | Recheck issuer, activate membership, assign role and audit |
| POST /v1/me/invitations/decline | token | Decline without activating membership |
| PUT /v1/teams/:teamId/members/:memberId/roles | roles | Scoped replacement; protected-role checks |
| DELETE /v1/teams/:teamId/members/:memberId | none | Revocation; owner/protected-member checks |
| POST /v1/teams/:teamId/permissions/check | permission | Current persisted grant, unknown permission denies |
| POST /v1/teams/:teamId/owner-transfers | recipientUserId | Current Owner offers to existing active member |
| GET /v1/teams/:teamId/owner-transfers/:transferId | none | Scoped current Owner/recipient view |
| POST /v1/teams/:teamId/owner-transfers/:transferId/accept | empty or {} | Designated recipient accepts atomically |
| POST /v1/teams/:teamId/owner-transfers/:transferId/cancel | empty or {} | Initiating current Owner cancels |
| POST /v1/teams/:teamId/owner-transfers/:transferId/decline | empty or {} | Designated recipient declines |

Roles are ADMIN, DEVELOPER and FINANCE; multiple roles can be assigned. OWNER is derived
from Team.ownerUser and cannot be granted by ordinary role assignment. Admin may manage
Developer-only memberships; it cannot grant Admin/Finance, alter protected members, or
change Owner. Owner/Admin do not automatically gain private model-content grants.

Trusted `IamRuntime.initialize(optionalPermissionManifest)` registers modules. Standalone
startup includes Billing and Developer manifests alongside IAM. The deployment owns these grants.

## Current limitations

Team deletion and production deployment remain outside this service. SQLite transaction
checks were verified on one writer process; database unique indexes and multi-process
writers remain production acceptance work. No automatic role cache is used. Content
access must also be enforced by the resource-owning service. See the local invitation
integration test for Finance and Developer read isolation through Billing.

## Regeneration

Use cargo-teaql exactly 2.0.14 and the build-teaql-app skill. Evaluate and stamp provenance
before generation/Assist. Current targets are typescript-lib-core and typescript-web-hono.
Generated entity/request/runtime files must not be manually changed. App-owned source is
`iam-policy.ts`, `iam-runtime.ts`, `iam-service.ts`, `owner-transfer-service.ts`,
`owner-transfer-routes.ts`, `organization-directory.ts`, `auth-config.ts`,
`github-oauth.ts`, `session-service.ts`, `browser-app.ts`, `app.ts`, `main.ts` and tests. Do not
regenerate the editable application over these files without preserving local changes.

Test runtime logs now run inside a test-owned temporary directory via
`typescript-web-hono/scripts/run-tests.cjs`; the runner waits for the test child to
close, preserves its status, then deletes that directory. Signals are forwarded only
to that runner's child process group. A reviewed 16,885,550-byte synthetic test log
from this chat was removed after recording event counts/hash in
`evidence/owner-transfer-log-cleanup.json`. The final full suite was rerun with this
lifecycle wrapper: 33 passed, 0 failed/skipped; no workspace runtime log was recreated.

Current login/session milestone: 16-entity semantic model at 0/0/0, 40 passing test
report items, independently compiled library/backend/frontend and real Chrome desktop/mobile
smoke verification. See `evidence/github-session-status.md` for current evidence and limits.


## IAM audit log

The model now has a dedicated authentication event object alongside business access
change records. Owner/Admin can query their Organization audit log; each account
can query its own login history. Read [audit design](design/iam-audit-log.md) for
scope, privacy and API details. The shared frontend includes both views.
Current audit milestone: 17 entities, semantic evaluation 0/0/0, 45 passing tests.
Earlier login/query milestone reports retain their original model/test counts.
