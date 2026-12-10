# Day 2 boundary

Subscription success becomes an Organization entitlement only after a verified
Paddle transaction.completed webhook matches a server-created checkout intent,
its exact Paddle transaction, configured sandbox price, quantity, subscription,
and customer. Browser return URLs cannot grant access. Unknown events do nothing.

IAM owns users, membership, roles and permissions. Billing owns checkout intents,
subscription mirrors, entitlement snapshots and minimal webhook receipts.
Developer checks need both an IAM developer grant and the Organization entitlement.
Finance can manage billing but cannot execute developer operations.

Provider event IDs and transaction IDs are independently idempotent. Receipt,
subscription, entitlement and consumed intent commit in one SQLite transaction;
unique constraints backstop retries. No raw payloads or payment details are stored.
The first slice supports initial non-trial subscriptions only. Renewals, refunds,
proration, cancellations, metering and production/live Paddle are excluded.

No real Paddle Sandbox credentials or HTTPS destination are configured yet.
Retain local test evidence separately from later provider-run evidence.

## Expiry boundary

Entitlements expire at the authoritative billing period end. When Paddle's signed
transaction has null billing_period, verify checkout binding before querying the
Sandbox subscription. Require matching customer/price and active subscription;
query outside the write transaction with a two-second timeout, then recheck the
binding inside it. Unavailable or mismatched reconciliation grants nothing.
Expired periods cannot grant. Real provider verification is still required. Numerical allowances are not configured, and
model processing is not wired to this API-only slice.
