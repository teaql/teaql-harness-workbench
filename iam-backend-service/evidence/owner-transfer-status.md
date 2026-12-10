# Organization owner transfer acceptance

Date: 2026-11-26, Asia/Shanghai. Status: implemented and tested locally, not deployed.

## Authorization and model

The user granted ongoing authorization for this project and subsequent model changes to
https://api.teaql.io/latest/ for evaluation, generation and necessary Assist. This supersedes
the prior upload block, not unrelated data/destination restrictions. Recorded in AGENTS.md.

Model: models/iam.xml, UUID ee3c31ea-8382-448f-9b04-015c3e26f321 preserved.
14 entities; owner-transfer-evaluate-1.md: Errors=0, Warnings=0, Suggestions=0, 79 solids.
CLI 2.0.14 and fresh model_provenance.py stamping before each hosted operation. Synthetic
schema/example values only. No unrelated files, customer data or credentials uploaded.

Generation used a task-owned TemporaryDirectory, refreshed both typescript-lib-core and
typescript-web-hono, and preserved hashes of existing hand-written files. All subprocesses
were awaited before staging cleanup. Dependencies did not change; existing lockfiles and
stable node_modules were reused, with no dependency source overrides or installs.

## Implementation

- src/owner-transfer-service.ts in the Hono workspace: active membership, current-owner,
  explicit acceptance, expiry, cancellation, decline, duplicate/race prevention.
- src/owner-transfer-routes.ts: scoped HTTP endpoints; only recipientUserId is writable
  on creation, action bodies empty/{}; no actor, owner, state or expiry overrides.
- iam-service.ts: protected reuse of existing authorization helpers; owner ID returned
  in Team read/create; pending recipient offers cancelled on member removal.
- iam-policy.ts: iam.owner.transfer belongs only to derived Owner.
- Acceptance writes owner, former-owner ADMIN-only roles, request state and audit with
  one transaction-bound context. Recipient's existing non-Owner roles remain untouched.
- No owner/account-wide uniqueness; one user can own many Organizations. Every Team has
  exactly one owner_user. Transferring A changes no B/C owner, membership or role state.
- Canonical UTC expiry string, default seven days; trusted constructor overrides only.
  Expired pending offers are closed before a replacement is created.
- Billing data is not modified. This implementation sends no external notification;
  transactional access-change records are available for later notification integration.

## API discovery

Current Assist retained in owner-transfer-assist/: ownership_transfer query/write,
tenant_team query field, transfer_state field, expires_at field and tenant_team write.
Exact APIs used: Q.ownershipTransfers(), filterByTenantTeam, filterByTransferState,
withIdIs, bounded limit, updateInitiatingOwner/updateRecipientUser/updateRecipientMembership,
updateExpiresAt(string), updateTransferStateToPending/Accepted/Cancelled/Declined,
updateOwnerUser and audited save(context). Reused existing Assist-confirmed membership
queries and role updates; no generated domain source used for method-name discovery.

All new queries declare nonempty purpose/comment and bounded limits; all writes have
nonempty audit reasons. Explicit access-change audit uses ownership_transfer resource
kind, scoped Organization and sanitized actor/subject/request references.

## Verification

Node 22.22.1, published runtime @teaql/teaql@0.7.0, existing npm lockfiles.

```bash
npm run check
npm run build
npm test
```

Both TypeScript targets pass tsc --noEmit. Full suite: 33 passed, 0 failed, 0 skipped.
See owner-transfer-build.log and owner-transfer-tests.log. The original 17 report items
remain passing. New tests include:

- Existing active member requirement; non-member/self/suspended target rejection.
- Only current Owner initiates; only intended active recipient accepts.
- Same user owns A and B; recipient already owns C. Transferring A preserves B and C.
- Former Owner has exactly ADMIN, loses owner-only/billing authority in A while retaining
  Owner authority in B; recipient retains Finance and gains derived Owner only in A.
- Cross-Organization transfer-ID mismatch and unrelated Admin/developer access rejected.
- Concurrent initiations leave one pending; concurrent/repeated accept yields one transition
  and one accepted audit record.
- Recipient removal automatically cancels request, which remains unusable after rejoin.
- Account/membership status rechecked on acceptance; stale initiating ownership rejected.
- Expiry boundary enforced; expired offer can be replaced; cancel/decline prevent acceptance.
- Injected failures after owner change, Admin grant, completed demotion and accepted-state
  save each roll back owner, role grants, request state and committed audit. Retrying succeeds.
- HTTP creation/read/accept plus forged owner field and unauthenticated request rejection.
- Pending requests and accepted ownership survive database reopen.

Initial compile found Hono dynamic path params typed string|undefined. A small pathId
validator repaired the four route call sites; no source file rewrite used. Tests passed
on the first full transfer run. Existing member-removal regression tests also pass.

## Integrity and lifecycle

owner-transfer-generated-integrity.json records 81 freshly generated files. Recheck
hashes before completion. Generated domain files were not hand-edited; application-owned
files were patched or new files created in bounded steps. Temporary generation trees,
ZIPs and per-test SQLite databases are removed via context managers/finally. No new
persistent database, background server, full disposable build tree or duplicate dependency
store retained. Existing stable dependencies remain for development. Reports/Assist text
are compact durable evidence. Shared caches were not cleaned.

## Remaining limitations

Authentication is still injected/fail-closed until GitHub/session integration. IAM tests
cover one writer process and the SQLite provider's transaction serialization, not database
uniqueness indexes, distributed race safety or production deployment. Sending email
notifications and actual Billing/Developer Console resources remain separate work. No
Paddle data changes or public service publication performed. Token savings not measured.

Final SHA-256:

- `models/iam.xml`: `cb15364cb055ff64d8d1ab2cc0ec656e30e858956890ef58ef47a1d20805fb8f`
- `evidence/owner-transfer-evaluate-1.md`: `b22440893ef4023c78e890bcf54faed5c36e4287530719d1fe1db06c5009b5b7`
- `typescript-web-hono/src/owner-transfer-service.ts`: `a358c542952772bfcf27e183cca7b83223cb637f26a25338b5532498cbd35290`
- `typescript-web-hono/tests/owner-transfer.test.ts`: `5607ed6976b3c57fb1abbf4dabcd3e90abcd20e3a5641ec1175fa232ba278d62`

Test runtime logs now run inside a test-owned temporary directory via
`typescript-web-hono/scripts/run-tests.cjs`; the runner waits for the test child to
close, preserves its status, then deletes that directory. Signals are forwarded only
to that runner's child process group. A reviewed 16,885,550-byte synthetic test log
from this chat was removed after recording event counts/hash in
`evidence/owner-transfer-log-cleanup.json`. The final full suite was rerun with this
lifecycle wrapper: 33 passed, 0 failed/skipped; no workspace runtime log was recreated.
