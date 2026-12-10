# Day 5: preview and confirm period-end cancellation

Original request: prepare Day 5 content. Chosen executable slice: GET/POST /v1/organizations/:organization/cancellation, plus the allowlisted same-origin IAM proxy. No new frontend screen. Model unchanged and semantically re-evaluated at 0/0/0; current Assist retained in evidence/day-five-assist. All 41 generated hashes match the retained manifest.

GET uses billing.transactions.read; POST uses billing.subscription.manage. Saved subscription/customer/price bindings identify the provider resource; browser resource IDs and immediate-cancel mode are rejected. POST requires confirm=true and expectedPeriodEnd matching a fresh provider read. Existing scheduled/canceled state returns without a second provider command. Provider acceptance is verified before success; uncertain outcomes return 503 and require readback, not an automatic POST retry.

Permission and binding are rechecked after provider I/O. Provider calls stay outside database transactions. An in-process per-Organization lock prevents overlapping commands; this is neither durable command tracking nor multi-process locking. Provider GET plus POST is not atomic; changed/unconfirmed response schedules are reported as uncertain.

Adapter: fixed Sandbox subscription endpoints; POST effective_from=next_billing_period; redirect:error; 2.5-second deadline; 64 KB response bound; minimal typed projection. Active/canceled automatic USD single-item non-trial month/year subscriptions only. Past-due/paused/manual and other scheduled actions are unsupported rather than mapped to immediate cancellation.

Paid access is unchanged by this command; no refund or local receipt is created. At paid-through expiry the existing resolver returns Free. Cancellation state is read from provider on demand, not cached in a local column. Durable local command/audit history, cancellation webhooks, refund handling, resubscribe, and a confirmation UI remain pending. Real Sandbox API permissions/readback/cancellation remain unverified.

Validation: Node22; Billing npm run build plus npm test: 70 passed (23 new), 0 failed/skipped. IAM npm run build plus npm test: 45 passed, 0 failed/skipped. Signed prior payment fixtures, real SQLite and actual IAM session/proxy Hono adapters; injected provider HTTP transport. No new browser/frontend run. See evidence/day-five-journey.json and day-five-verification.json. Exact scratch teardown belongs to existing fixture/run-test lifecycles; no new dependencies or retained build trees.

Proxy response loss during a cancellation POST is also CANCELLATION_OUTCOME_UNCERTAIN. The added end-to-end test accepts the command, loses its proxy response, then confirms state through GET and sends no second command. Final suite is 70 passes.
