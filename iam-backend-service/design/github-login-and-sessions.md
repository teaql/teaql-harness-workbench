# GitHub login and server-managed sessions

One shared TypeScript frontend lives in `../frontend`, beside the IAM service.
It is compiled independently and served by IAM from an explicit three-file allowlist.
The browser uses same-origin HTTP APIs. Billing and Developer Console remain separate
processes; no billing behavior is implemented by these IAM routes.

## Local setup

Use Node 22.22.1. From the workbench directory:

```sh
npm --prefix frontend ci
npm --prefix iam-backend-service/typescript-lib-core ci
npm --prefix iam-backend-service/typescript-web-hono ci
npm --prefix iam-backend-service run build
cp iam-backend-service/typescript-web-hono/.env.example iam-backend-service/typescript-web-hono/.env
```

Register a GitHub **OAuth App** with Homepage URL `http://127.0.0.1:3000` and
Authorization callback URL `http://127.0.0.1:3000/auth/github/callback`.
Put its Client ID and Client Secret only in the local ignored `.env`, then run
`npm --prefix iam-backend-service start` and open `http://127.0.0.1:3000`.
Use `127.0.0.1` consistently rather than switching to `localhost` during login.
The user has not registered the OAuth App yet; real-provider acceptance is pending.
Without both credentials, development serves the sign-in screen with its button disabled.
If port 3000 is occupied, choose another `PORT`, update `IAM_ORIGIN` and register the
matching GitHub callback. Never stop an unrelated process to claim the port.

## Identity and login

POST `/auth/github` requires the exact configured Origin and explicit age-18
confirmation. This is self-confirmation, not independent age verification.
No anonymous provisioning route or user-ID header is trusted. Login requests only
`user:email`; there is no repository/org scope or persisted GitHub token.

A ten-minute persistent OAuth flow stores state/browser hashes and a SHA-256 PKCE
challenge. Its HttpOnly SameSite=Lax browser cookie contains the verifier and random
browser binding. Callback validates state, browser binding, expiry, and PKCE, and
consumes the flow transactionally before exchanging the code. A failed exchange
requires starting login again; concurrent replay cannot trigger a second exchange.
Callbacks always redirect to `/`, with no caller-controlled redirect destination.

The adapter requests `/user` and `/user/emails`, selects a GitHub-verified email
(prefer primary), and maps the numeric GitHub ID to opaque `github-user-<id>`.
GitHub username/email changes update the same active account at login. Equal email
addresses never merge different GitHub subjects. Closed/suspended accounts cannot
be reactivated by login. The token is local to the adapter call and never persisted,
returned to the browser, or included in provider error messages.

## TeaQL sessions and browser security

A random 256-bit session credential is stored only in an HttpOnly SameSite=Lax cookie.
The database stores a domain-separated SHA-256 digest, user relation, expiry, and
revoked flag. Successful login rotates the browser's previous credential. Defaults:
7 days absolute expiry, configurable from 60 seconds to 30 days; no sliding refresh.
Sessions survive restarts and are checked against current account status.
POST `/auth/logout` revokes the database session and clears the browser cookie.
`/auth/session` returns current account details, expiry, and a separate CSRF token;
the raw session credential remains HttpOnly. No roles are cached in the cookie.

Every state-changing authenticated API, including logout, requires the exact Origin
and `X-CSRF-Token` derived with a different hash domain from the stored session digest.
No permissive CORS is installed. All responses use no-store, no-referrer, nosniff and
a self-only CSP with frame embedding disabled. HTTPS uses Secure `__Host-` cookies;
plain HTTP is accepted only on loopback for development. Production requires OAuth
credentials and an HTTPS public origin. The Node HTTP listener binds to loopback
behind an HTTPS reverse proxy; `PORT` is independent of the public callback origin.

## Organization UI

Authenticated accounts can list their active memberships (25 per cursor page), create
multiple Organizations, inspect their own organization, and manage members if permitted.
Member lists use generated relation loading and omit email addresses. Adding members
currently uses the Account ID they share after first signing in; invitations are separate
future work. Role controls preserve Owner/Admin/Developer/Finance policy. Owner offers
are shared as scoped links; recipients explicitly view and accept or decline. Existing
transactional owner transfer invariants remain unchanged.

## Scope and remaining acceptance

This is a local single-writer SQLite application, not a production deployment.
OAuth/session model rows use TeaQL persistence and audited updates. Expired flows and
revoked/expired sessions become unusable immediately; physical retention/maintenance,
rate limiting, infrastructure MFA/HTTPS, account deletion orchestration and production
multi-writer constraints still need deployment-specific implementation. Logout revokes
this browser session, not every device. Billing and model services must enforce their
own resource authorization. Formal published policy/terms acknowledgement will be
connected when those documents become effective at launch.

Provider protocol references:
- https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/authorizing-oauth-apps
- https://docs.github.com/en/rest/users/emails#list-email-addresses-for-the-authenticated-user
