# Day 1 implementation walkthrough

Draft supporting guide for the Day 1 article. This walkthrough uses the local
`teaql-harness-workbench` checkout. Public source and download URLs must be checked
before this becomes a public tutorial; no public starter download is promised here.

## Run the synthetic Organization scenario

Prerequisites: Node 22 (verified with 22.22.1), npm, and the existing workbench source.
The generated library/application use `teaql-ts`, aliased to `@teaql/teaql@0.7.0`.
The application is Hono with SQLite; the shared frontend is TypeScript compiled with
TypeScript 5.9.3. This guide covers this TypeScript application only.

From `teaql-harness-workbench`:

```sh
nvm use 22
npm --prefix frontend ci
npm --prefix iam-backend-service/typescript-lib-core ci
npm --prefix iam-backend-service/typescript-web-hono ci
npm --prefix iam-backend-service run check
npm --prefix iam-backend-service run build
npm --prefix iam-backend-service test
npm --prefix iam-backend-service/typescript-web-hono run demo:day-one
```

Open `http://127.0.0.1:3101/demo/sign-in`. The separate demo entry point creates a
temporary SQLite database and signs you in as the fictional `alex-builder`. It
seeds two Organizations, `Acme Developer Studio` and `Side Project Lab`, and adds
`sam-finance` and `morgan-dev` to Acme with Finance and Developer roles respectively.
This route is confined to the local demo entry point. Production startup has no
synthetic sign-in route. All names and emails in screenshots are fixtures.

The demo binds only to loopback. `DEMO_PORT` defaults to 3101; if occupied, set it
to another integer between 1024 and 65535 and use that port in the browser.
Do not replace an existing service on port 3000. Ctrl+C stops the demo and removes
its temporary database and logs. Data is intentionally not retained between runs.

## Complete the scenario in the browser

1. Open Acme Developer Studio. The owner is an active member; the other members
   have Finance and Developer assignments. Account IDs appear in the UI.
2. Return to Organizations. Create a third Organization with a unique slug.
   It starts with the signed-in account as its Owner and active member.
3. In Acme, change Morgan's roles and save. Adding Finance to Developer creates
   two independent grants; Finance alone does not grant member administration.
4. In Ownership transfer, enter Morgan's Account ID and choose Offer ownership.
   Copy the generated scoped link, then View transfer. It is pending until that
   member accepts. The owner can cancel it here.
5. Sign out. The current TeaQL session is revoked server-side. Protected API
   requests using the old cookie are denied.

Acceptance, recipient identity, transfer expiry and cross-Organization failures
are covered by the integration suite, rather than a hidden user switch in the
production interface. The demo illustrates the owner side of the workflow.

Captured material is in `assets/organizations.png` and
`assets/members-and-ownership.png`. It shows real frontend/backend interaction
against the demo's SQLite database, with no real GitHub authorization.

## Connect actual GitHub login separately

Register a GitHub OAuth App with Homepage URL `http://127.0.0.1:3000` and callback
`http://127.0.0.1:3000/auth/github/callback`. Copy
`iam-backend-service/typescript-web-hono/.env.example` to `.env` in that directory
and fill `GITHUB_CLIENT_ID` and `GITHUB_CLIENT_SECRET` locally. Keep secrets out of
chat, version control, screenshots and models. Use `npm --prefix iam-backend-service start`.
If port 3000 is occupied, update `PORT`, `IAM_ORIGIN` and the registered callback
consistently. Production requires a public HTTPS origin and the configured credentials.

The OAuth App is not configured at the time of this draft. The callback exchange
has been tested with a mocked GitHub transport, not a live GitHub account. The
local screenshot scenario deliberately does not depend on that external setup.

## Read the model before the application

The domain is identity and access management (IAM) for a SaaS with multiple
Organizations. The UI calls the tenant boundary an Organization; the current KSML
entity is `tenant_team`. Here, model means entities, relationships and states that
represent business concepts. It does not mean an LLM or a customer's uploaded model.

| Model area | KSML entities | Responsibility |
| --- | --- | --- |
| Platform | `iam_platform` | Root of this IAM installation |
| Identity | `user_account`, `account_state` | Stable GitHub identity and current account status |
| Organization | `tenant_team`, `team_state`, `team_membership`, `membership_state` | Owner and active membership boundary |
| Grants | `role_definition`, `membership_role`, `permission_definition`, `role_permission` | Assign roles to memberships and map roles to actions |
| Ownership workflow | `ownership_transfer`, `ownership_transfer_state` | Recipient, initiating Owner, pending/terminal states and expiry |
| Browser authentication | `login_session`, `oauth_flow` | Session digest, revocation, expiring one-time login state and browser binding |
| Business audit | `access_change_record` | Team, actor, subject, action, previous/next summaries and request reference |

The current model adds authentication_event for a total of 17 entities including state catalogs. Owner authority comes from
`tenant_team.owner_user`; an OWNER role assignment cannot create a second owner.
Other roles belong to a `team_membership`, never a global role on `user_account`.
One user can own several Organizations or hold different roles in each.

The entities preserve the facts needed to apply the rules. Authorization,
recipient acceptance and atomic updates are implemented by application services.
The XML alone is not the entire permission system.

## Locate the implementation

All paths below are relative to `teaql-harness-workbench`:

| Path | Purpose |
| --- | --- |
| `iam-backend-service/models/iam.xml` | Complete KSML domain contract |
| `iam-backend-service/typescript-lib-core/` | Generated TypeScript domain library |
| `iam-backend-service/typescript-web-hono/src/iam-service.ts` | Team creation, scoped membership and role operations |
| `iam-backend-service/typescript-web-hono/src/iam-policy.ts` | Permission vocabulary and initial role grants |
| `iam-backend-service/typescript-web-hono/src/owner-transfer-service.ts` | Transactional owner workflow |
| `iam-backend-service/typescript-web-hono/src/organization-directory.ts` | Bounded, scoped Organization/member views |
| `iam-backend-service/typescript-web-hono/src/session-service.ts` | Opaque sessions and one-time login state |
| `iam-backend-service/typescript-web-hono/src/github-oauth.ts` | Fixed GitHub endpoints and verified identity adapter |
| `iam-backend-service/typescript-web-hono/scripts/day-one-demo.cjs` | Isolated synthetic demonstration entry point |
| `frontend/src/console.ts` | Shared browser UI and same-origin API calls |

Generated library sources stay unchanged. Application-owned services use generated
queries with bounded limits, purpose and comment; mutations use an audit reason.
Multi-step operations execute inside one TeaQL transaction. The original semantic
evaluation/generation used `cargo-teaql` 2.0.14 with current model-aware Assist.

## Reuse the business rules

| Scenario | Expected result |
| --- | --- |
| One account creates Organizations A and B | It owns both, through two independent memberships |
| Admin grants Finance or Admin | Denied; Admin only manages Developer-only memberships |
| Finance-only member manages Organization members | Denied |
| Any member supplies another Organization's member ID | Denied; IDs do not establish membership |
| Owner offers transfer to a non-member or inactive member | Denied |
| Active recipient accepts a valid pending offer | Owner changes, former Owner becomes Admin; other Organizations are unchanged |
| Recipient is removed, then rejoins | Old pending offer remains unusable |
| Old cookie is replayed after logout | Denied |

Implement these behaviors with your own schema and transaction mechanism if you
use another framework. Developer/model access and actual billing endpoints are
separate service responsibilities. The Finance grant tests do not demonstrate a
working Paddle screen or an implemented model-content endpoint.

## Evidence and publication handoff

Local source evidence:
[login and session verification](../../iam-backend-service/evidence/github-session-status.md),
[owner transfer verification](../../iam-backend-service/evidence/owner-transfer-status.md).
The login milestone records 40 passing test report items, the model's 0/0/0 semantic
evaluation, generation integrity and actual Chrome checks. These counts describe
that retained milestone, not a new benchmark or a claim of production readiness.

A root Apache-2.0 LICENSE exists in the local workbench. Public repository visibility,
source revision and dependency/license notices must be checked before promising a
downloadable starter. Runtime dependency terms remain distinct from application code.
Do not publish machine-local source links as public references.


## Additional technical walkthrough

The expanded Day 1 article now includes executable Q/E methods, observed SQLite
DDL, DDD boundaries and privacy controls. See the [technical walkthrough](./technical-walkthrough.md)
and [current executed evidence](./technical-evidence.md). The new complete suite
passes 41 report items; the earlier 40-item reference above remains the retained
login milestone rather than the latest query/privacy scenario.


Current audit increment: [business and login history](./audit-log.md), with 45 passing tests.
