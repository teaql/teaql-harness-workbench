# IAM TypeScript application acceptance

Date: 2026-11-26, Asia/Shanghai.

## Requirement and result

Generate TypeScript TeaQL library and backend, implement Team creation, member roles and
permission checks; verify Finance and cross-Team isolation. Delivered a Hono application
with SQLite persistence, audited transactional operations and 15 acceptance scenarios.
Node's report includes the containing test group: 16 passed, 0 failed/skipped.
GitHub/session authentication is an injectable boundary, not yet an implemented login.

## Model and generation

- Model: models/iam.xml; UUID ee3c31ea-8382-448f-9b04-015c3e26f321 preserved.
- 12 objects: eight business/root objects and four constant catalogs.
- Identity is global; Team owns membership; Owner derives solely from owner_user.
- Service inventory: typescript-targets.txt. Targets confirmed as typescript-lib-core
  and typescript-web-hono, not guessed.
- Final evaluation: evaluation-typescript-subject-final.md, 0/0/0, 64 solids.
- Field repair: github_user_id and a colon-containing subject were inferred as integers.
  Final github_subject example github-user-12345678 is confirmed string by field Assist,
  compiled updater and SQLite readback test. This supersedes earlier numeric Assist and
  earlier statements about github:12345678 preserving string inference.
- Each remote operation verified CLI 2.0.14 and ran model_provenance.py stamp. Generation
  endpoint https://api.teaql.io/latest/, same user-authorized synthetic model only.
- Final generation logs: final-generate-typescript-lib-core.log and
  final-generate-typescript-web-hono.log. Prior attempts retained as compact diagnostics.
- Generated application guide: ../typescript-web-hono/AGENTS.md.

## API and runtime evidence

Retained entity/action and field Assist responses are under assist/. Used exact Q entry
points for tenantTeams, userAccounts, teamMemberships, membershipRoles,
permissionDefinitions, rolePermissions and accessChangeRecords. New entities use
comment + purpose + newEntity(context), mutations update modeled fields and use
nonempty auditAs(...).save(context). Existing rows are loaded fully before edits.

Field Assist confirmed membership filters filterByTenantTeam/filterByUserAccount,
assignment filterByTeamMembership, grant filterByRoleDefinitionIn and scalar
withTeamSlugIs/withPermissionCodeIs/withGithubSubjectIs. All queries are bounded and
declare nonempty purpose/comment. No application-owned SQL or generic JSON query API
is present. No generated domain source was used to choose business method names.

Write Assist supplied context.transaction(async tx => ...), with tx passed to every
save/query. Schema Assist supplied install(GENERATED_RUNTIME_MODULE) and ensureSchema().
Public installed runtime declarations additionally confirmed close(), active-root context,
actor and transaction APIs. Startup is explicit, not per request or health check.

Identity/role/Team status is reread within transactions; no cached client roles are used.
IAM uses a trusted internal runtime context and application authorization, not database
RLS. Billing/Developer Console permission names are trusted optional module registration,
not imports of those services or implementations of their resource access.

## Verification commands and results

Node 22.22.1; published runtime teaql-ts alias npm:@teaql/teaql@0.7.0. Generated dependency
coordinates were not redirected to local source. No teaql-workspace.yaml was present.
Lockfiles retain actual dependencies. Initial npm install logs are retained; subsequent
setup should use npm ci. No dependency source overrides were introduced.

```bash
npm --prefix typescript-lib-core run build
npm --prefix typescript-web-hono run build
npm --prefix typescript-web-hono test
npm run check
```

Library and application tsc --noEmit passed. See library-build.log, app-build.log,
app-tests.log and local-check.log. The HTTP test includes a real ephemeral loopback
socket, health request and server close, as well as Hono request-level route checks.

Scenarios:

1. Team + owner membership + string subject readback and identity idempotency.
2. Finance billing permissions allowed; developer execution and role mutation denied.
3. Cross-Team read, permission and member-ID mutation denied.
4. Same user holds different roles across Teams without leakage.
5. Admin cannot grant protected roles or modify Owner/Finance; Developer-only update works.
6. Combined roles union; changes/removal apply immediately; rejoin retains logical member.
7. Duplicate slug/member rejection; concurrent additions persist one logical membership.
8. Injected failure after Team save leaves no Team or committed audit.
9. Injected failure after role save leaves no grant or committed audit.
10. HTTP authentication fail-closed, server-owned session resolver, governance-field rejection,
    and successful create/read/add/role-change/remove routes.
11. Missing query intent, unaudited save and optimistic stale mutation fail.
12. A caught failed save still marks the transaction rollback-only, restoring prior writes/audit.
13. Suspended account/removal denies access.
14. Real HTTP socket smoke check, closed in finally.
15. Restart persistence, repeat schema/registration idempotency and effective revocation.

First run had one failing subtest caused by a fixture assumption: outsider had already
been granted a Developer membership in the concurrent-add test, so a Team read correctly
returned 200. Changed that HTTP check to a genuinely foreign Team, without loosening the
policy. app-tests-first-run.log retains the diagnostic; the complete final run passed.

## Integrity and artifact lifecycle

74 unmodified generated archive entries were byte-hash verified. Manifest:
generated-integrity.json. App-owned main.ts/package.json/tsconfig.json were intentionally
adapted and excluded from generated comparison. Generated domain library files were not
edited. Both extracted domain.zip files (169371 and 173301 bytes) were then removed.

Tests own mkdtemp directories, close the SQLite client and loopback server in finally,
and remove their temporary databases. No persistent test server/database or emitted dist
build is retained. Stable node_modules are retained for development (library about 30 MB,
application about 70 MB including source/dependencies); no timestamped install/build copies.
Reports and Assist text were about 380 KB before this summary. Shared npm cache untouched.

## Remaining work

- Trusted GitHub OAuth/session adapter, verified email lifecycle and service authentication.
- Owner transfer/acceptance, invitations, Team closure and complete lifecycle workflows.
- Database uniqueness/migrations and production multi-process concurrency: current
  transaction checks are tested only with one IAM writer process per SQLite database.
- Resource content grants and end-to-end Billing/Developer Console integration.
- Module removal/reconciliation policy: trusted startup currently registers missing grants;
  it is not a dynamic revocation mechanism for previously registered module grants.
- Production key/secrets management, TLS deployment, authorization threat review and limits.

Mechanical model/build/test checks completed. Production readiness and business security
review are not claimed. No token/context savings measured; telemetry not reported.

Final artifact SHA-256:

- `models/iam.xml`: `ec59c37cd1a9e5296e55318e15df540e3117321db7bcfb1868e4798ef66d1343`
- `evidence/evaluation-typescript-subject-final.md`: `30008eb0307d99c1d3be0cc962e81939ed229e247bd2eda5fcc25a44884d1235`
- `typescript-web-hono/package-lock.json`: `9aa5e56c00499b9f9c411dff868ac4a3863a7018a2e97ac3c14870d7c1ac4788`
- `typescript-lib-core/package-lock.json`: `c03b617530f3baed0d34f794bbd312753d288878f36447285fdee83174339153`

Standalone npm start also passed a real loopback /health check and protected-route 401
check under Node 22; see startup-smoke.json. Its process group was stopped and reaped
before the temporary database/log directory was removed.

## Organization ownership transfer follow-up

The current model has 14 entities and the current full test suite passes 33 report
items. See owner-transfer-status.md for atomic acceptance, former-owner demotion,
multi-Organization isolation, current generated-file manifest and cleanup evidence.
This supersedes the earlier 12-entity generation hashes for the current application.
