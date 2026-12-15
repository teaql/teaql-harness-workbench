# Billing backend service

Day 2 implements a separate TypeScript/TeaQL/Hono process and SQLite database:
server-authorized checkout intent → Paddle transaction binding → signed
transaction.completed → atomic subscription, expiring Organization entitlement,
consumed checkout and minimal durable receipt.

## Current verification

Day 10 completed a real Paddle Sandbox Plus monthly purchase and signed webhook.
Day 11 scheduled its period-end cancellation. Day 12 and Day 13 validated
cancellation reconciliation and checkout resumption using local fixtures.

The staging candidate extends that work with expiring allowances, metered model
requests, storage accounting, re-subscription, checkout reconciliation, staged
same-interval plan changes, and an operator-managed refund workflow. The current
provider acceptance covers the original purchase and scheduled cancellation.
Run the remaining scenarios against the new staging deployment.
[Staging acceptance](design/billing-staging-acceptance.md)

## Run without credentials

Use Node 22 and the package lockfiles. From this directory:

```sh
npm --prefix typescript-lib-core ci
npm --prefix typescript-web-hono ci
npm --prefix typescript-lib-core run build
npm --prefix typescript-web-hono run build
npm --prefix typescript-web-hono test
npm --prefix typescript-web-hono run demo:day-two
```

The tests create isolated IAM/Billing SQLite files and remove them and runtime
logs on exit. The demo labels its result `local-signed-fixture` and
`realPaddleSandbox: false`. Final captured output is evidence/day-two-results.json.

## Later real Sandbox setup

1. Copy `typescript-web-hono/.env.example` to `.env` in that directory and set
   the Sandbox API key (transaction.read, transaction.write, subscription.read and subscription.write), destination webhook
   secret and Plus monthly price ID.
   Keep actual values local. Live Paddle mode is rejected.
2. Configure the Sandbox price as recurring USD with no trial, matching the
   selected month/year interval. Set the default payment link/domain in Paddle
   so transaction creation returns a usable HTTPS `checkout.url`.
3. Start IAM with its GitHub/session setup. Trusted startup now registers the
   Billing and Developer permission manifests. Billing never imports IAM domain
   entities or accesses its database in production; it calls IAM over HTTP.
4. Start Billing with `npm --prefix typescript-web-hono start`. It binds only
   127.0.0.1:3002 by default. Put browser-facing Billing routes behind the same
   origin as IAM. The Day 3 shared console uses the IAM-side allowlisted Billing
   proxy; configure BILLING_ORIGIN in IAM. Role-specific billing and entitlement
   panels are available. See design/day-three.md for the local fixture demo.
5. Send `POST /v1/organizations/:organization/checkout` with the verified browser
   session cookie, Origin matching IAM_ORIGIN, its X-CSRF-Token, and only
   `{"plan":"PLUS","interval":"month"}`. The server chooses the price.
6. Expose only `POST /webhooks/paddle` on an HTTPS destination/tunnel and subscribe
   to `transaction.completed`. Complete a Sandbox checkout using Paddle's test
   payment instructions. A browser return alone cannot change the plan.
7. Capture a redacted provider delivery ID/result and entitlement readback.
   Replay the delivery and recheck receipt/entitlement counts and Finance/isolation.
The original Sandbox evidence is linked from the staging acceptance guide.

## Routes and authorization

- `GET /health`: no payment or identity data, Sandbox mode only.
- `POST /v1/organizations/:organization/checkout`: IAM billing.subscription.manage
  (Owner/Finance). Uses a canonical Organization ID with one outstanding initial checkout.
- `POST /v1/organizations/:organization/checkout/resume`: same permission and an empty JSON
  object. Checks the outstanding unpaid transaction and returns its existing provider link.
- `GET /v1/organizations/:organization/subscription`: IAM billing.transactions.read
  (Owner/Finance), no customer email or card data.
- `GET /v1/organizations/:organization/entitlement`: IAM developer.requests.execute
  (Owner/Admin/Developer); returns current plan, expiry and not-configured allowance.
- `GET /v1/organizations/:organization/cancellation`: IAM billing.transactions.read;
  read provider cancellation state and period end for this saved subscription.
- `POST /v1/organizations/:organization/cancellation`: IAM billing.subscription.manage;
  requires `{"confirm":true,"expectedPeriodEnd":"<preview period end>"}`; only
  next_billing_period cancellation, no refund or entitlement mutation. A 503
  uncertain outcome requires GET readback, never an automatic POST retry.
- `POST /webhooks/paddle`: raw-body signature with a five-second timestamp window;
  no browser identity. Unknown/unrelated event types are acknowledged without grants.

The same membership may hold Developer and Finance explicitly; no role is inferred
from paying for a plan. There is no user-ID header fallback and revocation is not cached.

## Scope and failure behavior

The staged purchase flow covers automatic, non-trial subscriptions and paid
renewals. One product is supported per Organization. When a usage policy is
configured, entitlements expose a monthly processing allowance and separate
storage limit. An explicitly configured TeaQL processor can execute paid or
Free metered assessment and TypeScript library generation through the IAM
proxy. Commercial refunds require support verification and a matching Paddle
adjustment. Same-interval proration and deferred downgrades are an opt-in
Sandbox test surface. Production payments and overdraft remain out of scope.

A signed initial event needs an authoritative billing period. If the transaction's
`billing_period` is null, Billing first verifies the existing checkout binding, then
queries the Sandbox subscription endpoint with a two-second timeout. It requires
an active automatic USD subscription, quantity one, and the same subscription,
customer and configured price. It uses that subscription's current billing period.
Unavailable, inactive or mismatched subscriptions grant nothing and can be retried.
A committed exact replay is acknowledged from its receipt without another query.
A period must have started and still be active to grant initial access. A replay
cannot extend it. Local HTTP-adapter tests cover this path. Actual Sandbox provider
behavior remains unverified.

API transaction creation occurs outside the DB transaction. If its result is
uncertain or binding fails, retain the pending intent and refuse a second automatic
checkout. Operators must reconcile the original provider transaction before reopening
checkout. A provider-confirmed request validation rejection releases the unbound intent.
An already created transaction can be resumed from the console. Provider results showing the
transaction is paid or no longer open require reconciliation; continuing cannot create a new transaction.

Day 4 recurring transactions use origin subscription_recurring and the existing
subscription/customer/price binding; custom_data cannot choose an Organization.
The renewal must contain its own billing period. Newer paid periods atomically
extend the subscription/entitlement and receipt; older/equal periods only record
a stale receipt. Future-starting extensions and missing initial bindings return
retryable failures. There is no new local retry queue. See design/day-four.md,
evidence/day-four-verification.json and evidence/day-four-journey.json. Final
Billing regression: 47 passed, including 14 renewal tests. Real Sandbox remains
unverified; do not generalize the monotonic-expiry rule to refunds or revocations.

Cancellation state is read on demand from Sandbox. Day 7 adds an application-owned
durable latest-state command journal; it does not use that journal as a provider-state cache.
It stores the current state of each command. Before sending the cancellation, Billing
rechecks the provider period and applies a 31-minute guard around renewal. Paddle's endpoint
uses a relative period, so this guard and the final read reduce timing risk. Billing records
mismatched or ambiguous write results for reconciliation. After recording a successful write,
it rechecks IAM permission before returning billing details. The single-process in-flight
guard complements the SQLite journal. Paused,
past-due, manual and other scheduled-change states require separate handling;
this slice never falls back to immediate cancellation. See design/day-five.md and
evidence/day-five-verification.json: 70 Billing tests and 45 IAM regressions pass.
Day 6 connects the cancellation preview/confirmation screen in the shared console.
It makes one readback for uncertain outcomes and disposes stale Organization views.
See design/day-six.md and evidence/day-six-verification.json: 44 frontend tests,
70 Billing tests and 45 IAM regressions pass; a headless Chrome local fixture run
confirms exactly one cancellation POST after a simulated lost response.
Day 7 records authorized intent before I/O, distinguishes direct CONFIRMED from
later OBSERVED results, and retains uncertainty across instances. GET
/v1/organizations/:organization/cancellation-commands returns the newest twenty
records to billing.transactions.read; its same-origin IAM route is GET-only.
A negative read does not authorize a repeat POST. See design/day-seven.md and
evidence/day-seven-verification.json: 86 Billing,45 IAM and44 frontend passes,
legacy-schema migration and independent Node process readback verified.
Day 11 later confirmed the cancellation schedule in real Sandbox. The staging
candidate adds operator reconciliation and re-subscription once the old provider
subscription is terminal. Refund status uses linked adjustment events.
Do not log raw provider responses or URLs. The local Day 6 demo uses npm run demo:day-six in typescript-web-hono and
http://127.0.0.1:3160/demo/sign-in?role=owner. SIGINT/SIGTERM cleans its owned scratch.

One Billing writer process per SQLite database is the supported runtime boundary.
DB unique indexes backstop event, transaction, subscription, account, entitlement
and open-checkout identity; multi-process concurrency has not been certified.
Isolation is enforced by service authorization and scoped Q queries, not DB RLS.
Only allowlisted metadata and a payload digest are stored, never raw webhook bodies.

See design/day-two.md and evidence/work-complete.md for the model and actual results.

Day 8 adds the Finance cancellation-history screen (latest twenty current command states), safe lazy reads and unresolved-operation blocking. See design/day-eight.md for the verified local fixture journey and remaining real Paddle work.

Day 9 adds a minimal single-request support snapshot, freshly authorized before preparation and copied only explicitly. See design/day-nine.md for setup, limits and browser verification.
