# IAM audit log acceptance — 2026-11-26

## Model and scope

Existing `access_change_record` remains the Organization business-change history.
New `authentication_event` stores minimal server-controlled login lifecycle events,
with optional verified account attribution. Model UUID preserved; 17 connected
entities. `audit-log-evaluate-1.md` reported one module-key naming warning; the
localized correction to `identity-audit` produced **0 errors, 0 warnings,
0 suggestions, 86 solids** in `audit-log-evaluate-2.md`.

Hosted operations used authorized `https://api.teaql.io/latest/`, exact CLI
`teaql 2.0.14` and the required fresh provenance stamp. Both TypeScript targets
were generated into a task-owned temporary directory; app-owned sources and
published runtime dependency were preserved. Generated domain sources were not
edited. `audit-log-generated-integrity.json`: **93 files, zero mismatches**.
Current entity/action, query-field and full E Assist reports are in `audit-log-assist/`.

## Implementation

- Audited session issuance and login success commit atomically. Logout revocation
  and its event commit atomically. Anonymous callback failures/cancellations are
  persisted with allowlisted reason codes, never raw exception/provider payloads.
- Demo identity issuance is labelled LOCAL_DEMO. Real callback uses GITHUB.
- GET /v1/teams/:teamId/audit-log requires current active membership and iam.audit.read,
  granted to Owner/Admin. Finance-only and Developer-only are denied.
- GET /v1/me/login-events reads only current principal's records. No user override.
- Both paths support exact action filters and newest-first ID cursor pages of 25.
  Unknown, duplicate and invalid query keys fail. There is no public mutation route.
- UI Organization audit and own-login history use explicit DTOs and safe DOM text.
  Event payloads contain no email, credential, raw session ID/digest, OAuth code,
  state, verifier, IP address or user-agent. Business summaries use controlled IAM
  state/role/reference values, not arbitrary customer content.

## Verification

Node 22.22.1, published `@teaql/teaql@0.7.0`:

- `npm run check` passed (17-entity structure and contract syntax).
- `npm run build` passed (shared frontend, generated library and Hono application).
- Final `npm test`: **45 passed, 0 failed, 0 skipped**, including prior 41 report items.
- New real-SQLite tests cover Owner/Admin access, Finance denial, cross-Team denial,
  removed-member denial, strict query validation, read-only routes, action filtering,
  descending pagination without duplicates, own-account isolation and reopen persistence.
- Invalid audit append rolls back a newly saved session; failed member mutation leaves
  no business success log. Repeated logout does not duplicate its event.
- Invalid OAuth flow/provider failure/cancellation produce fixed reasons with no
  unverified account attribution or raw synthetic secret payloads.
- Real Chrome on the running loopback demo verified Organization history, exact action
  filtering and private LOCAL_DEMO login history, with no page script errors.
  Screenshots in audit-log-ui; login-history screenshot visually inspected.

## Retention and cleanup

Generated staging directories, per-test SQLite databases, runtime/console logs and
one-off Playwright package/browser-profile directories were removed after their child
processes exited. Two compact synthetic screenshots are retained: 260,132 bytes total.
The updated user-requested Day 1 demo remains running on 127.0.0.1:3101 with its
owned temporary database/logs; its shutdown handler cleans them. Only this chat's
verified previous demo process was stopped; existing port 3000/other services were
left alone. Stable development dependencies were retained without shared cache cleanup.

## Limits

Append-only through current public application APIs does not imply immutable storage
or tamper-evidence against database operators. No retention/archiving job or fixed
production retention period is set here. Anonymous event volume controls and a trusted
operator view are not implemented. The permissive prototype provider policy still
requires application-scoped authorization; no new RLS or storage encryption claim.
Server-generated request references are not yet a fully propagated request trace.
Live GitHub setup, Paddle and production operations remain outside this increment.
