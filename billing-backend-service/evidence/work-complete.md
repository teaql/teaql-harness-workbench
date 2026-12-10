# Day 2 implementation evidence

Date: 2026-11-28, Asia/Shanghai.

## Requirement and result

Implement the first Billing slice for a future Paddle Sandbox flow: initial
subscription success to Organization entitlement, duplicate webhook handling,
Finance authorization and cross-Organization isolation. The user explicitly
deferred Sandbox credentials and HTTPS setup, requesting implementation/tests first.

Delivered an independent TypeScript/TeaQL/Hono Billing process with a SQLite
DB and an IAM HTTP authorization adapter. Current result is **LOCAL INTEGRATION
PASS**, not a provider Sandbox checkout pass. Real provider verification is pending.

## Model and generated contract

- Model: ../models/billing.xml, UUID 3d328bf9-6c70-4b8e-9d25-41e92001b114.
- Eight objects: six root/business objects and two constant catalogs.
- Independent billing root; Organization Account references an external IAM key.
- Checkout State: Pending → Ready → Completed. Plan Tier: Free/Plus/Pro/Max.
- Final official report: evaluation-expiry.md, Errors=0/Warnings=0/Suggestions=0.
- Initial report exposed one representative-value warning; repaired. The CLI's
  inherited local endpoint was noticed in that initial diagnostic; subsequent
  official evaluation, generation and Assist used explicit https://api.teaql.io/latest/.
- Current provenance was stamped with model_provenance.py before remote operations;
  CLI was checked as exactly 2.0.14. Reports retain caller-declared identity only.
- Service targets confirmed in service-targets.md. Generation logs retained.
- The expiry contract was regenerated through temporary outputs without replacing
  application-owned business logic. All 41 frozen generated source files match
  generated-source-hashes.json; no hand edits to generated domain source.
- Generated application instructions: ../typescript-web-hono/AGENTS.md.
- Progressive Assist: assist/ includes entity query/write/expression and used fields.
  Examples: Q.checkoutIntents().withCorrelationKeyIs(...),
  filterByOrganizationAccount(...), withEventKeyIs(...), withTransactionKeyIs(...),
  E.checkoutIntent(...).organizationAccountId().eval(),
  E.organizationEntitlement(...).planTierId().eval()/validUntil().eval().

## Business and security boundaries

- IAM owns sessions, membership and permission decisions. Browser identity headers
  and body roles/context cannot become trusted identity. Production Billing never
  imports IAM domain classes; only tests use the real IAM service in-process.
- Trusted IAM startup registers Billing and Developer permission manifests.
- Browser checkout needs Owner/Finance grant plus session, Origin and CSRF checks.
- Provider price/plan mapping is server configuration; custom_data is correlation
  only. Event transaction must exactly match the server-bound intent transaction.
- Raw-body HMAC-SHA256 signature and five-second timestamp validation precede JSON.
- Event IDs and transaction IDs are separately idempotent. DB unique constraints
  protect accounts, checkout correlation/transaction/open state, subscriptions,
  entitlements and receipts. Their migration inspects no customer data.
- Subscription, expiring entitlement, consumed intent and receipt commit together.
  Failures after subscription save and receipt save prove full rollback, including
  no committed audit emissions.
- Every implemented business query is bounded and carries comment/purpose; every
  save declares auditAs. Tests reject missing intent, missing audit and duplicates.
- Metadata-only receipt; no raw provider payload, email/card values or API secrets
  stored. Unknown/unrelated events do not grant. No browser-return grant endpoint.
- Application-level isolation with a privileged Billing DB context, not DB RLS.
  A single writer per Billing SQLite DB is the supported boundary. Parallel retries
  on that runtime are tested; cross-process writer safety is not certified.
- Entitlement must have a valid, unexpired authoritative billing period. A null
  transaction period triggers the implemented Sandbox subscription query after
  checkout-binding validation. Active state, customer, price, quantity and currency
  are checked; a two-second timeout/failure grants nothing. The query is outside
  the write transaction and binding is checked again inside it. Committed exact
  replay uses its receipt without another provider query. Four additional tests
  cover reconciliation success, conflicts, unknown/inactive and outage/retry.
- An uncertain provider create remains pending for manual reconciliation; a second
  automatic checkout is refused. There is no automatic create retry or complete
  operational reconciliation UI in this slice.

## Actual verification

- Generated library: npm --prefix typescript-lib-core run build — PASS.
- Billing application: npm --prefix typescript-web-hono run build — PASS.
- Billing tests: 26 PASS, 0 FAIL, 0 skipped; tests-reconciliation.log.
- Existing IAM application build — PASS; IAM regression 45 PASS, 0 FAIL/skipped.
- Actual loopback HTTP /health returns 200; protected subscription without identity
  returns 401. The test-owned listener is closed before temporary files are removed.
- demo:day-two captured day-two-results.json: Free → Plus, first applied, repeated
  duplicate; Finance billing 200, Finance developer 403, Developer billing 403,
  cross-Organization 403, other Organization remains Free.
- HTTP IAM transport tests use a local response adapter, not a real GitHub login.
  Paddle API transport is tested with an injected fetch response, not Paddle servers.
- Native runtime package: generated npm alias teaql-ts → @teaql/teaql@0.7.0.
- No runtime modifications, native builds, customer account or real money involved.
- No token usage reported; no token/context saving claim or synthetic telemetry.

## Reproduce and remaining work

Run `npm --prefix typescript-web-hono test`, then
`npm --prefix typescript-web-hono run demo:day-two` from the service directory.
See ../README.md for exact credential, price, default payment-link and callback
setup before a real Sandbox run. Capture actual provider delivery results before
claiming Sandbox success. No production rollout is authorized or performed here.

Renewal, refund, cancellation, proration, quota/metering, live Paddle and billing
UI remain out of scope. The entitlement response explicitly marks numerical
allowance not-configured; no model-processing API consumes it yet.

The final reconciled-replay.log separately verifies the no-second-provider-call
assertion after the full 26-test suite. No real Paddle API calls were made.

Task-owned test DBs/logs and temporary regeneration output were cleaned. Generated
source is retained as the deliverable. App dependencies remain for running tests
and the service; duplicate library-only dependency output is disposable after build.
