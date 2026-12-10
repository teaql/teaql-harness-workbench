# Day 2 social drafts

Status: drafts only. Do not publish social posts without separate authorization.
Series: Monetizing TeaQL in Public.
Blog: https://teaql.io/blog/monetizing-teaql-in-public-day-2/

## X

Monetizing TeaQL in Public — Day 2

Reusable SaaS patterns: checkout binding, webhook deduplication, expiring org access, and Finance isolation.

26 local tests pass. Real Paddle Sandbox checkout is still pending.

https://teaql.io/blog/monetizing-teaql-in-public-day-2/

#MonetizingTeaQL

## LinkedIn

Monetizing TeaQL in Public — Day 2: From Subscriptions to Organization Access

A successful payment should update the right Organization's access exactly once. It should also leave the payer's permissions alone: Finance access should not become developer access.

We built a separate Billing service with TypeScript, TeaQL, Hono, and SQLite, building on Day 1's IAM foundation.

Other SaaS builders can take away:

• A domain model that separates checkout intent, provider subscription, Organization entitlement, and IAM permissions.
• Server-created checkout bindings, so webhook custom data cannot choose an Organization or plan on its own.
• Event-level and transaction-level deduplication, committed atomically with the entitlement update.
• Explicit entitlement expiry and a subscription-query fallback when the initial transaction omits its billing period.
• Tests for concurrent webhook delivery, partial-write rollback, Finance permissions, and cross-Organization isolation.

The article includes concrete Q queries, full E expressions, and observed local results: Free → Plus, duplicate delivery acknowledged, Finance allowed to read billing but denied developer access, and the other Organization remaining on Free.

Verification: 26 Billing integration tests and 45 existing IAM regression tests passed.

The boundary matters: Paddle transaction creation and subscription responses were supplied by local test adapters, with locally signed webhook fixtures. Real Paddle Sandbox checkout and HTTPS webhook delivery are still pending. This is an API implementation report, not a payment launch.

Read Day 2:
https://teaql.io/blog/monetizing-teaql-in-public-day-2/

#MonetizingTeaQL #BuildInPublic #SaaS #TypeScript
