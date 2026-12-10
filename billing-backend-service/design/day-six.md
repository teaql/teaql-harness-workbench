# Day 6: cancellation confirmation screen

Original request: prepare Day 6 content. Reuse the Day 5 API in the shared TypeScript console. Only subscription-managing users with a recorded subscription receive controls. Review uses GET, explicit confirmation POSTs only confirm=true and expectedPeriodEnd. Paid access remains in its existing independent card.

The cancellation state machine has idle/loading/confirm/submitting/scheduled/canceled/uncertain/error phases. A changed period requires fresh review. An uncertain POST triggers one GET; failed readback permits manual GET only. Unscheduled readback clears the old confirmation and requires a new review. No automatic POST retry or unbounded polling.

Every async continuation checks a generation and the controller's immutable Organization. Disposal increments generation and aborts work; the parent disposes the cancellation controller before changing its DOM. This protects A→B→A and late responses after a command. Abort is not a rollback of a provider operation. Busy commands disable main refresh; backend permissions are still authoritative.

No new KSML, generated APIs, evaluation, or generation. Reused Day 5 Q/E contract; all 41 generated hashes unchanged. New static JS modules are explicitly allowlisted in IAM. Demo-only provider injection is enabled only by the explicit Day 6 launcher; production startup is unchanged.

Validation: frontend npm test, 44 pass (21 new); Billing build/test,70 pass; IAM build/test,45 pass. Browser-control tool initialization timed out twice. An owned headless Chrome profile then verified real local UI: Owner preview/dismiss, Finance confirmed cancellation after simulated accepted-but-lost response, exactly one POST, Developer Plus without finance controls, other Organization Free. Zero JS exceptions. Screenshots inspected. Script scripts/day-six-browser-smoke.cjs waits for owned Chrome to exit and removes its profile, including interruption handling.

Run frontend npm run build, then DEMO_LOSE_CANCEL_RESPONSE=1 npm run demo:day-six in typescript-web-hono. Open http://127.0.0.1:3160/demo/sign-in?role=owner. Prepare local checkout, use Signed event controls to deliver a fixture, then review/confirm cancellation. A fresh demo is needed to rerun the browser helper from its initial Free state. The owned server closes and removes temporary SQLite/log scratch on SIGINT/SIGTERM. Do not stop another session's services.

No real Sandbox run is claimed. Durable local command audit, cancellation webhooks, retry worker, refund and re-subscribe remain pending. See the [editorial materials](../../editorial/day-6/) and the [published Day 6 archive](https://teaql.io/blog/monetizing-teaql-in-public-day-6/).
