# Day 4: unchanged-plan renewals

Requirement: prepare the next Monetizing TeaQL in Public entry from implemented behavior. Scope chosen after inspection: extend access for an already bound subscription when a verified transaction.completed has origin subscription_recurring. Cancellation, refund, plan changes and proration remain outside this slice.

The existing eight-object model is unchanged. Re-evaluation: Errors=0, Warnings=0, Suggestions=0. Current entity/field/action Assist is in evidence/day-four-assist. Forty-one generated source hashes match the Day 2 manifest.

Binding: subscription ID resolves the Organization; stored customer, configured price and plan must agree. Payload custom_data is not routing authority. A renewal before initial binding returns retryable 503. Missing renewal periods require reconciliation, not a current subscription snapshot.

Idempotency: exact event replay returns duplicate; changed body under the same event ID conflicts. Existing transaction receipts prevent a second grant, including reuse across Organizations. Within one transaction, update subscription last transaction, entitlement expiry, and receipt. Older/equal periods only receive a stale receipt. Failure injection after each write proves state and committed-audit rollback. An extending future period returns retryable 503; an expired extending period is rejected.

The monotonic expiry rule applies only to stable-price successful renewals. Do not reuse it for refunds, cancellation, revocation or downgrades. There is no new local retry queue. Real provider retry and reconciliation behavior must be verified separately.

Build/test: Node 22, `npm run build` and `npm test` in typescript-web-hono; 47 passed, 0 failed/skipped, including 14 renewal tests. The simulated-clock journey is evidence/day-four-journey.json. Tests exercise actual SQLite and signed local Hono requests, not real Sandbox. No browser, frontend or IAM rerun is claimed.

Privacy: no raw webhook payload storage was added. Minimal receipts and body digest are retained. Test-owned databases/log scratch directories are closed and removed by existing fixture and runner lifecycle. No new dependencies or retained build outputs were needed.
