# Day 4 social drafts

Social drafts only. Blog URL: https://teaql.io/blog/monetizing-teaql-in-public-day-4/
No social publication has been requested.

## X

Monetizing TeaQL in Public — Day 4

Reusable SaaS renewal patterns: bind the subscription to the org, deduplicate charges, and keep late events from shortening access.

Local fixtures; real Paddle Sandbox testing is pending.

https://teaql.io/blog/monetizing-teaql-in-public-day-4/

## LinkedIn

Monetizing TeaQL in Public — Day 4: Renewals, Retries, and Out-of-Order Webhooks

The first checkout is only the start. What happens when a renewal arrives twice—or an older paid period arrives after a newer one?

We added a recurring-payment path to our TypeScript Billing service using the existing TeaQL model.

Three things other SaaS builders can reuse:

• Resolve the Organization through the stored subscription binding, not an Organization ID in custom_data.
• Deduplicate event IDs and transaction IDs independently, and commit the receipt with the access update.
• For unchanged-plan renewals, advance the paid-through date without letting an older event move it backward. Refunds and cancellations need separate rules.

Our simulated-clock journey showed Plus → Free at expiry → Plus after confirmed renewal. A delayed older period left the renewed expiry intact.

The TypeScript build and 47 Billing/integration tests passed, including rollback after each renewal write, durable replay protection, and Organization isolation.

This is local fixture verification. Real Paddle Sandbox checkout and HTTPS webhook delivery remain pending. No real payment was collected.

https://teaql.io/blog/monetizing-teaql-in-public-day-4/

#MonetizingTeaQL #BuildInPublic #SaaS #TypeScript
