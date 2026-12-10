# Day 7: inspect a durable cancellation command

## Reader task and verified example

Find out what happened when a period-end cancellation response was lost. This is an application-owned TypeScript/SQLite feature in the local TeaQL workbench, not a new generic SDK billing API. The verified setup is Node 22.22.1, cargo-teaql 2.0.14 and the published @teaql/teaql runtime 0.7.0. Real Paddle Sandbox credentials/HTTPS are still absent.

From billing-backend-service/typescript-web-hono, run npm run build and npm test. The complete suite has 86 passes. Start a fresh local fixture server with DEMO_LOSE_CANCEL_RESPONSE=1 npm run demo:day-seven, using ports3170/3171. The explicit launcher creates synthetic accounts, real IAM sessions, two HTTP listeners and separate temporary SQLite files; it never imports into production startup.

Run python3 scripts/day-seven-http-smoke.py ../evidence/day-seven-http-journey.json against that fresh server. Cookies and CSRF stay only in memory. The script creates a Plus checkout, delivers a locally signed payment fixture, confirms cancellation and receives503 for its intentionally lost provider response. GET history shows UNCERTAIN; provider status readback changes the record to OBSERVED. One record remains; paid access stays Plus. It also verifies Finance/content and cross-Organization denials. Stop the owned demo with SIGINT/SIGTERM; its temporary databases/logs are removed.

## Per-feature usage after application setup

An Owner/Finance session reads GET /billing/v1/organizations/{id}/cancellation-commands through the same-origin IAM proxy. The underlying Billing route is /v1/organizations/{id}/cancellation-commands and requires billing.transactions.read. It returns organizationId, the newest twenty commands, and limit=20. No provider call is needed. Developer and cross-Organization requests are denied; POST is not an exposed history operation.

Each command reports commandKey, actorSubject, state, expectedPeriodEnd, requestedAt and an allowlisted resultCode. actorSubject is the original requesting IAM subject, not the later Finance reader. Customer IDs, price IDs, raw exceptions, cookies, API keys and raw provider bodies are not part of this DTO.

## Model and state meanings

Ten model objects including three constants: the prior eight plus cancellation_command and command_state. Each command belongs to an organization_account and subscription_record and references a finite command_state. The original model_uuid is preserved. Evaluation passed with0errors/0warnings/0suggestions. New TypeScript library and Hono generated files came from the official service; their saved hashes are the new baseline, not the old41file Day6 manifest.

PREPARED: our intent committed before external I/O; dispatch is not established. CONFIRMED: the cancel API returned a matching schedule. UNCERTAIN: outcome remains unknown, including a negative readback. REJECTED: a definitive provider rejection; a later explicit confirmation may create a separate attempt. OBSERVED: later provider readback matches the requested end date; this is not proof of which request caused the current provider state.

The operation key hashes the saved provider subscription and canonical expected end date. A partial unique index admits one PREPARED/CONFIRMED/UNCERTAIN/OBSERVED operation, plus a unique command key. This survives new service instances. It is not a distributed transaction or multi-writer certification. SQLite writes commit before/after provider I/O, never around that network call.

## Recovery and evidence

Fault tests interrupt preparation, dispatch and finalization; transactional failures roll back state and committed audit together. A fresh runtime opens an independent SQLite backup. A separate Node process also reads the persisted command without shared JavaScript state. These are deliberate fault injection and snapshot/reopen tests, not a claim of production crash/load certification. The legacy schema fixture migrates without losing Plus, its expiry or old source bytes.

Negative provider readback is recorded, but does not free an unresolved intent for another command. A canceled state lacking a matching date cannot fabricate original-command confirmation. There is no automatic POST retry, retry worker or operator resolution flow in this slice. History and reconciliation are bounded to twenty records; pagination and reconciliation of older records remain future work.

Current field/action Assist lives under evidence/day-seven-assist. Every new query is bounded, scoped where applicable and has comment/purpose; every write has auditAs and a trusted context. Generated update loads use the full scalar row rather than a minimal projection. Business writes use Q/E and audited saves; raw SQL is restricted to schema indexes and test inspection/backup.

Evidence: day-seven-tests-complete.log, day-seven-http-journey.json, day-seven-generated-hashes.json, day-seven-verification.json. Frontend44 and IAM45 regressions also passed. No new browser screen was added; the real loopback HTTP journey supplements the native tests.

## Review limits and cleanup

Real Paddle Sandbox/HTTPS, refund/re-subscribe, cancellation webhooks, a worker and operator/manual resolution remain pending. No cross-system exactly-once claim is made. This request prepares drafts only; do not publish or post social media.

Generation checkouts and ZIPs use TemporaryDirectory; test fixtures/runners remove owned scratch and child logs. The legacy SQLite test fixture is retained as source, not cache. Library-only npm dependencies are disposable after its build. Day7's owned server was stopped after the HTTP proof; the prior Day6 server is not touched.

History is latest state per command, not an append-only transition stream. Runtime auditAs saves emit audit events; a durable exporter/sink for those events is not configured here. Persisted actor/intent/current result do not establish a complete immutable event history.
