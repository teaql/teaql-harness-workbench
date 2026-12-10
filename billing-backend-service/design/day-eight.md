# Day 8: give Finance a trustworthy cancellation history

## Run the verified example

Use Node 22.22.1. From frontend run `npm test` (includes compilation). From billing-backend-service/typescript-web-hono run `npm run build`, `npm test`, then `npm run demo:day-eight`. The explicit fixture launcher serves IAM and its console at http://127.0.0.1:3180 and Billing at port 3181, using separate temporary SQLite databases and two listeners in the local orchestrator. This is not production process deployment.

Open `/demo/sign-in?role=owner`, prepare Plus checkout, and use the local signed payment fixture control. Sign in as Finance with `/demo/sign-in?role=finance`. Click Show cancellation requests: the successfully loaded empty list is distinct from idle or failed loading. Review cancellation and explicitly confirm. The fixture accepts it but loses its response; its first readback is deliberately unavailable. The list shows one UNCERTAIN request. Wait two seconds and click Check cancellation status. That same record becomes OBSERVED; Plus remains in effect. Refresh request history does not call the provider or POST again.

For the automated real-browser journey on a fresh fixture database, run `node scripts/day-eight-browser-smoke.cjs` from the Billing application. Its owned headless Chrome profile is removed after the browser exits. By default it writes synthetic screenshots and the browser report to `../evidence/day-eight-browser/`. An optional first argument overrides that path. Stop only this demo with SIGINT/SIGTERM to close its listeners and remove its temporary database directory.

## Application setup versus this feature

Reuse the Day 7 cancellation_command model, generated library, journal, permissions and IAM proxy. No schema, Assist, evaluation or generation is added by Day 8. The API remains GET /billing/v1/organizations/{id}/cancellation-commands, guarded by billing.transactions.read. The new two compiled JavaScript modules must be present in the IAM static asset allowlist. frontend/dist remains the stable compiled asset directory.

The read-only financial permission is sufficient for history. billing.manage is still required for cancellation. Developer receives no history panel or automatic history fetch. Authorization is repeated server-side; hiding a panel is not the isolation boundary.

## Render only what the server knows

The response projects commandKey, actorSubject, state, expectedPeriodEnd, requestedAt and resultCode. The requester is an account reference, not a resolved display name. The frontend verifies organizationId, limit=20, array bounds, finite states/dates and bounded strings; it projects away extra fields. Rendering uses textContent. Provider identifiers, raw provider bodies and secrets are not requested for this screen.

PREPARED means recorded intent with unknown dispatch. CONFIRMED means the cancellation response matched. UNCERTAIN means no conclusive saved outcome. REJECTED means a definitive provider rejection. OBSERVED means a later read saw the matching schedule, without establishing which request caused it. Each row shows its current saved state. Latest twenty is a bounded view, not pagination or a full transition timeline.

The lazy controller clears old data on load/error, ignores double-clicks, aborts replaced loads, and uses a generation guard even if transport ignores abort. Parent rerenders and Organization switches dispose the child. An already-open history refreshes after cancellation settles; it remains a GET. A→B→A navigation cannot accept the original A response into the new view.

If the server returns CANCELLATION_RECONCILIATION_REQUIRED, keep the same paid-period operation blocked. A negative readback or read outage must not re-arm confirmation. Offer explicit status checks only. A different paid period requires a fresh review; it does not trigger a POST automatically. Operator resolution remains future work.

## Fixture controls and evidence

`demo:day-eight` sets DEMO_CANCELLATION=1, default DEMO_PORT=3180, BILLING_DEMO_PORT=3181, DEMO_LOSE_CANCEL_RESPONSE=1 and DEMO_CANCEL_READBACK_DELAY_MS=1500. Port and loss overrides use the existing fixture launcher. Delay is milliseconds, integer 0–10000, default zero in the shared bootstrap; invalid values fail startup. These are local fixture settings, not production provider settings.

See ../evidence/day-eight-verification.json and day-eight-browser-verification.json. Frontend 63, Billing 86 and IAM 45 tests pass; browser confirms one cancellation POST, same-record UNCERTAIN→OBSERVED, Finance cross-Organization 403 and Developer Plus without history traffic. The 55-file generated baseline is unchanged. Mutation-policy warnings are recorded in the report and logs; passing tests do not certify production policy configuration. Real GitHub OAuth, Paddle Sandbox credentials, HTTPS callbacks and real provider cancellation remain unverified.
