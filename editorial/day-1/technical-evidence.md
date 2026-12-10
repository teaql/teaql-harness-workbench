# Day 1 technical evidence

Draft editorial support, observed on 2026-11-26 Asia/Shanghai. This is a TypeScript
application result for `@teaql/teaql@0.7.0` with Node 22.22.1 and SQLite, not a
seven-runtime compatibility or production-security claim.

## Executed source

- [Query/E example service](../../iam-backend-service/typescript-web-hono/src/day-one-query-examples.ts)
- [SQLite scenario and privacy assertions](../../iam-backend-service/typescript-web-hono/tests/day-one-query.test.ts)
- [Full captured JSON output](./assets/day-one-query-results.json)
- [Version and source hash manifest](./technical-verification.json)

`npm --prefix typescript-web-hono run build` passed. The final complete IAM suite
passed **41 test report items, 0 failed, 0 skipped**. The new test is one complete
scenario containing multiple query, expression, privacy and tenant-isolation
assertions, in addition to the existing 40 report items. Generated integrity:
**89 files, zero mismatches**. Current Assist reports for the IAM E APIs are
retained in the source repository's `evidence/github-session-assist/`.

## Captured Organization and member responses

The query source snippets in the blog and technical walkthrough match the actual
compiled method blocks in `DayOneQueries`. The captured Organization result:

```json
[
  {
    "id": "1",
    "name": "Acme Developer Studio",
    "ownerUserId": "1"
  },
  {
    "id": "2",
    "name": "Side Project Lab",
    "ownerUserId": "1"
  }
]
```

The captured member result:

```json
[
  {
    "id": "1",
    "userId": "1",
    "username": "alex-builder",
    "explicitRoleCount": 0,
    "isOwner": true
  },
  {
    "id": "4",
    "userId": "2",
    "username": "sam-finance",
    "explicitRoleCount": 1,
    "isOwner": false
  },
  {
    "id": "5",
    "userId": "3",
    "username": "morgan-dev",
    "explicitRoleCount": 1,
    "isOwner": false
  }
]
```

The fixture also creates another Organization owned by a different account. It
is absent from Alex's list. Supplying a membership ID from that Organization to
the Acme-scoped query returns MEMBER_NOT_FOUND. Listing its members is denied.
Finance-only cannot administer Acme membership. Accepted ownership transfer
leaves Alex's other Organization unchanged.

## Projection and NotLoaded

Selected empty role list: size 0. Omitted role list: TeaQLNotLoadedError from
both eval and orElse. Username-only user relation: reading omitted verifiedEmail
throws TeaQLNotLoadedError. No email address is in the returned member DTO.

## Observed diagnostics and storage

The account row preserves the known synthetic verified email for an authorized
read. The captured default audit callback omits email values, with changed field
names in metadata. Its exact sample is in the JSON output. The SQL diagnostic
callback marks the email binding masked and exposes the partially obscured value
`al********************om`, not the original synthetic email. Its debugSQL is
marked MASKED; NOT REPLAYABLE. Partial masking is not anonymization.

Audit reasons/comments remain free-form operator text and require content
hygiene. The default audit callback is not a durable external archive; business
access records are persisted separately in the operation's transaction.

A read-only SQLite metadata query captured actual CREATE TABLE definitions. The
membership table has integer relation columns, id/version and managed timestamps;
its captured definition has no FOREIGN KEY or UNIQUE clause. Model relationships
must not be described as those database constraints having been deployed.

## Current isolation boundary

Services validate authenticated identity, current account, Organization state,
active membership and permission, and constrain resource queries by Organization.
The prototype's active root/trustedTenant are fixed to the shared IAM installation
and its provider requestPolicy is permissive. These tests establish the named
service paths; they do not establish a mandatory lower-level policy protecting
every possible query or mutation. No database RLS or encrypted SQLite file is
claimed. Deployment policies, keys, audit durability and backup controls remain
separate acceptance work.

## Lifecycle

Each new test database is closed and deleted by its fixture. The suite runner
removes its runtime-log directory after children exit. One-off console logs were
removed by command traps. The running user-requested Day 1 synthetic demo remains
separate and can be stopped with Ctrl+C, which removes its own temporary data.
No pre-existing service, database, build cache or unrelated files were cleaned.

The first added scenario passed before SQL-diagnostic/schema assertions were
added. A subsequent compile caught the diagnostic member name (`parameterizedSQL`);
it was corrected locally, followed by the successful 41-item run above. No
runtime/generated domain sources were modified to make the example pass.
