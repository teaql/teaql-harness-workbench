# Day 3: shared billing console

The existing Billing model and generated domain library are unchanged. A scoped read projection separates purchased plan, current access and validity end. The frontend shows panels according to IAM permission decisions; Billing independently authorizes each request.

The IAM same-origin proxy permits only fixed subscription, entitlement, checkout and console-config routes. Checkout requires the existing Origin and CSRF checks. Billing is optional; an unavailable service is shown as unavailable rather than Free.

Async reads and checkout continuations check both Organization ID and view generation. Navigation aborts old work and clears data immediately. Polling is bounded; a browser return never grants access or retries checkout creation.

## Verification

Commands: frontend `npm test`; Billing `npm test`; IAM `npm run build` and `npm test` in their respective TypeScript app directories. Results: 23 frontend, 33 Billing/integration, 45 IAM tests passed. See the compact logs and day-three-verification.json in evidence/.

Manual Chrome checks used synthetic Owner, Finance and Developer sessions, actual TeaQL/SQLite persistence, two local HTTP listeners and a locally signed payment fixture. Screenshots are retained in the Day 3 website draft. Real Paddle Sandbox checkout, HTTPS webhook delivery and real GitHub OAuth were not exercised.

## Local review

Run `npm run demo:day-three` in typescript-web-hono. Open http://127.0.0.1:3130/demo/sign-in?role=owner (also finance/developer). The explicit demo orchestrator owns both listeners and temporary databases; SIGINT/SIGTERM closes them and removes its scratch directory. Demo-only role sign-in and fixture delivery are not imported by production entry points. No real charge occurs.
