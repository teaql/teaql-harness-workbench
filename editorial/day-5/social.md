# Day 5 social drafts

Social drafts only. Blog URL: https://teaql.io/blog/monetizing-teaql-in-public-day-5/
No social publication has been requested.

## X

Monetizing TeaQL in Public — Day 5

Stop renewal without erasing paid access. Reusable SaaS patterns: org-scoped cancellation, date confirmation, and readback after timeouts.

Local fixtures; real Paddle Sandbox testing pending.

https://teaql.io/blog/monetizing-teaql-in-public-day-5/

## LinkedIn

Monetizing TeaQL in Public — Day 5: Cancel Renewal, Keep Paid Access

Canceling the next renewal and removing paid access are separate business operations.

We added an Organization-scoped cancellation preview and confirmation API to our TypeScript Billing service. It reuses the existing TeaQL model and keeps the local paid-through date unchanged.

Other SaaS builders can reuse four decisions:

• Derive provider resources from the authorized Organization, never browser-supplied subscription or customer IDs.
• Confirm the billing-period end the user actually saw. A changed date requires a fresh confirmation.
• Treat a lost response as an uncertain outcome. Query provider state before considering another command.
• Keep permission checks in Billing even when requests arrive through the same-origin IAM proxy.

Our local tests include a provider accepting cancellation and then losing the response. Readback finds the schedule; a later confirmation sends no second cancellation command.

Validation: 70 Billing/integration tests and 45 IAM regressions passed. The post includes concrete TeaQL Q queries and complete E expressions.

This is backend API work with local fixtures. Real Paddle Sandbox cancellation remains unverified. The console confirmation screen, durable local command history, refunds, and cancellation webhooks remain pending.

https://teaql.io/blog/monetizing-teaql-in-public-day-5/

#MonetizingTeaQL #BuildInPublic #SaaS #TypeScript
