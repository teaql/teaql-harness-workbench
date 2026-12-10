# GitHub login and session implementation — 2026-11-26

## Delivered

- TeaQL model expanded to 16 connected entities: `login_session` and `oauth_flow`.
- GitHub OAuth authorization-code login with S256 PKCE, expiring browser-bound state,
  transactional one-time consumption, verified email and stable GitHub subject mapping.
- Opaque cookie sessions backed by TeaQL/SQLite; digests only, rotation, absolute expiry,
  current account validation, authenticated session endpoint and server-side logout revocation.
- Exact-Origin and CSRF checks on browser mutations, secure production cookie configuration,
  response security headers and fail-closed standalone authentication.
- One independent TypeScript frontend in `../frontend` relative to the IAM service:
  sign-in, Organization creation/listing, scoped member role management and owner offers.
  The actual workbench-relative location is `frontend/`, beside `iam-backend-service/`.
- Cursor-bounded organization/member read APIs; member emails omitted; generated relation
  selectors used for team/user/role loading rather than handwritten child-query loops.
- Ignored local `.env` configuration, Node 22 startup, setup template and design guide.

## Model and generation

Input: `models/iam.xml`, preserved UUID `ee3c31ea-8382-448f-9b04-015c3e26f321`.
Endpoint: `https://api.teaql.io/latest/`, under the user's ongoing project authorization.
Before each operation: exact `cargo-teaql` version `teaql 2.0.14` and bundled provenance stamp.
`github-session-evaluate-1.md`: **0 errors, 0 warnings, 0 suggestions, 83 solids**.
Generated both `typescript-lib-core` and `typescript-web-hono` into an owned temporary
directory, preserved application files and existing dependency versions, then cleaned it.
`github-session-generated-integrity.json`: **89 generated files verified without mismatch**.
Entity/action Assist was followed by field/reverse-relation Assist; reports retained in
`github-session-assist/`. Generated domain sources were not edited for application fixes.

## Verification

Using Node 22.22.1:

- `npm run check`: 16-entity structural and boundary syntax checks passed.
- `npm run build`: shared frontend, standalone generated library and Hono backend passed.
- `npm test`: **40 passed, 0 failed, 0 skipped**, including previous 33 report items.
  Compact counts and raw-output hash in `github-session-test-summary.json`.
- Real SQLite integration: callback/token-exchange transport mocked at fixed GitHub URLs,
  PKCE parameters, verified email, no raw credential persistence, browser/session cookies,
  organization creation/member listing, Finance denial and logout revocation.
- Negative checks: wrong browser, expired/reused/concurrent state, duplicate callback state,
  missing/forged session, wrong/missing Origin/CSRF, unverified email, sanitized provider error,
  suspended account, same-email distinct subjects and stale/expired/rotated sessions.
- Restart persistence and paginated active-membership isolation across organizations passed.
- Actual `npm start` served `/health` and the frontend on an isolated loopback port with
  temporary database/logs and no configured OAuth credentials; its process group was reaped.
- Local Chrome 1,440px and 390px smoke: disabled sign-in without credentials, fixture-backed
  Organization browsing/creation, adding a member, creating/viewing an owner offer and logout.
  No browser page errors or mobile horizontal overflow. Screenshots visually inspected.
  Browser sign-in fixture existed only in disposable test code, never production source.

The CUA connector timed out; a disposable `playwright-core@1.56.1` harness used installed
Google Chrome instead. Initial port 3000 was already occupied, so subsequent probes used
OS-assigned ports. No pre-existing process was stopped or modified.

## Cleanup and retained artifacts

Temporary generation directories, UI harness/package install/browser profile, fixture
SQLite databases, runtime logs and startup probe outputs were removed after their child
processes exited. The consumed raw suite console log (125,191 bytes) was hashed then removed.
Retained three compact synthetic UI screenshots: 270,968 bytes total, plus model/Assist,
generated integrity and test-summary evidence. Existing stable node_modules were reused;
the shared frontend's pinned TypeScript dependency occupies approximately 23 MiB and is
retained for normal development. No shared cache eviction or unrelated cleanup occurred.

## Pending external configuration and production scope

User confirmed no GitHub OAuth App exists yet. No real-provider login is claimed.
Register its callback as `http://127.0.0.1:3000/auth/github/callback`, then set local
`GITHUB_CLIENT_ID` and `GITHUB_CLIENT_SECRET`; see `design/github-login-and-sessions.md`.
Secrets must remain outside chat, model and version control. The app does not need access
to repositories. OAuth/session physical retention maintenance, abuse limits, production
infrastructure and multi-writer database constraints remain deployment acceptance work.
This implementation includes no Paddle billing, invitations, account deletion flow or
Developer Console model permissions beyond the existing registered permission boundaries.
