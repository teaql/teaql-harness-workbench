# Day 7 social drafts

Social drafts only. Blog URL: https://teaql.io/blog/monetizing-teaql-in-public-day-7/
No social publication has been requested.

## X

Monetizing TeaQL in Public — Day 7

Remember cancellation intent across restarts. Reuse: durable commands, org-scoped history, and a distinction between confirmed and later observed outcomes.

Local fixtures; real Paddle pending.

https://teaql.io/blog/monetizing-teaql-in-public-day-7/

## LinkedIn

Monetizing TeaQL in Public — Day 7: Remembering a Cancellation After the Process Is Gone

Yesterday’s UI could show an uncertain cancellation. Today the backend can remember it.

We added an application-owned Cancellation Command model to TeaQL, generated its TypeScript library, and recorded the intent before contacting the provider.

Other SaaS builders can reuse three decisions:

• Keep the command separate from the subscription and paid access.
• Distinguish a direct API confirmation from a later observation. A matching readback does not prove which request caused the state.
• Keep uncertainty durable. A negative read is not permission to resend an unresolved command.

In the local HTTP journey, the simulated provider accepted cancellation and lost the response. Finance first saw UNCERTAIN in local history, then OBSERVED after readback. It remained one command, and Plus access stayed unchanged.

The verification also covers a prior-schema database upgrade, rollback at write boundaries, a fresh runtime opening a database snapshot, and a separate Node process reading the saved command.

This remains local fixture verification. Real Paddle Sandbox/HTTPS, operator resolution, cancellation webhooks, refunds, and re-subscribe remain pending. The post includes the model, concrete Q queries, complete E expressions, and a verification excerpt.

https://teaql.io/blog/monetizing-teaql-in-public-day-7/

#MonetizingTeaQL #BuildInPublic #SaaS #TypeScript
