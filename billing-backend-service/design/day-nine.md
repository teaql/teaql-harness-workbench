# Day 9: prepare a minimal support snapshot

## Reader task

Finance needs to ask about an uncertain cancellation without sending a screenshot of the whole account or a provider payload. Prepare a single-request snapshot, review it, then choose whether to copy it. No support message, cancellation or retry is sent by this feature.

## One-time application setup

Use the existing Day 7 generated billing model and Day 8 history route, permission and IAM proxy. No generated domain source is changed or read for API discovery, and no evaluation, generation, migration or new API is needed. The TypeScript runtime is the existing 0.7.0 baseline. Existing command-history modules carry this feature; IAM needs no new static allowlist entries.

Use Node 22.22.1. From frontend run `npm test` (compiles into stable dist). From billing-backend-service/typescript-web-hono run `npm run demo:day-nine`. Its TypeScript bootstrap is `node -r ts-node/register scripts/day-nine-demo.cjs`. It serves loopback ports 3190/3191 with separate temporary IAM and Billing SQLite databases. This explicit fixture bootstrap uses two HTTP listeners in one local orchestrator, not the production multi-process deployment.

## Reproduce the journey

Open http://127.0.0.1:3190/demo/sign-in?role=owner, prepare Plus checkout and use `/demo/control?organization=1` to deliver the local signed payment fixture. Sign in with `/demo/sign-in?role=finance`; open cancellation history, review and confirm cancellation. The fixture accepts but loses the response and initially makes status readback unavailable.

On its UNCERTAIN row click Prepare support summary. This performs another GET /billing/v1/organizations/1/cancellation-commands through IAM. Billing repeats billing.transactions.read and Organization authorization. The selected command must still be in the newest twenty records. The new response, not the previously displayed row, is projected to a versioned plain-text support snapshot.

Review the visible read-only textarea. Only Copy support summary invokes clipboard.writeText. On missing/rejected clipboard permission the textarea is focused/selected and a manual-copy message appears. It does not claim success. No mail, ticket, download or external share request is created.

Wait two seconds and click Check cancellation status. The existing reconciliation read can update the command to OBSERVED. The history replacement removes the prior snapshot. Prepare a new summary to see the new saved state and the explicit causality caveat. Refresh also clears a snapshot while loading or after failure.

For the automated fresh-database journey run `node scripts/day-nine-browser-smoke.cjs` from Billing's application directory. The default output is `../evidence/day-nine-browser/`. An optional first argument overrides that path. It creates and removes its own headless Chrome profile. It deliberately denies native clipboard-write permission, verifies the selectable fallback, counts one cancellation POST and tests Finance cross-Organization denial and Developer visibility. Restart only the owned demo before repeating; it starts with a fresh synthetic database. SIGINT/SIGTERM closes its listeners and removes its database directory.

## Per-feature implementation

CommandHistoryController.prepareSupport accepts only a key currently shown in ready history, then reuses the generation-guarded read path. The loading state clears rows and any old support text. The response must match Organization and limit. If the chosen key disappeared, do not substitute a different request. Expiry/denial follows the existing 401/403 parent flow and clears old data. Disposing also clears controller state so old copy handlers fail the current-state check. Replaced reads reject stale completions even when abort is ignored.

buildSupportSummary explicitly projects Organization reference, command reference, finite state plus meaning, requested time, expected period end and browser-clock preparation timestamp. It excludes requester identity, result code, provider identifiers, raw response, unrelated records and session material. The existing history transport still contains the requester's account reference for the history view; this feature does not claim to remove it from that API. References remain potentially sensitive and should be shared only through a trusted support channel.

The textarea uses .value and explanatory labels use textContent. Copy is a separate explicit click; asynchronous success/failure messages cannot update a replaced view. Copies already placed on a clipboard or manually shared cannot be revoked by a later permission change. The fresh GET is authorization at preparation time, not continuous monitoring or a server-signed export.

## Evidence and limits

../evidence/day-nine-verification.json records 74 frontend tests (11 new), the actual browser journey and the unchanged 55-file generated baseline. Billing and IAM full suites were not rerun because their business code is unchanged; previous 86/45 results remain dated Day 8 evidence. Unit/DOM adapters cover expired/revoked preparation, lost selected rows, explicit copy success, denial, stale completions and disposal. Native Chrome covers denied clipboard fallback; it does not claim native clipboard success or a live membership-revocation experiment.

The fixture launcher defaults DEMO_PORT=3190, BILLING_DEMO_PORT=3191, DEMO_CANCELLATION=1, DEMO_LOSE_CANCEL_RESPONSE=1 and DEMO_CANCEL_READBACK_DELAY_MS=1500. Shared bootstrap validates delay as integer milliseconds 0–10000, default zero outside these launchers. Port/loss controls reuse existing demo semantics. These are fixture-only variables, not production Paddle configuration. Real Paddle credentials, HTTPS callbacks and GitHub OAuth remain unverified. Mutation-policy warnings remain present in the demo; this feature does not qualify production policy configuration.
