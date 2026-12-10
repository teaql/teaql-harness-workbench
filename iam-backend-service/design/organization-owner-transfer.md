# Organization ownership transfer

Status: implemented and tested. Current 14-entity model passed hosted evaluation 0/0/0;
both TypeScript targets compile and the complete suite passes 33 report items.
See evidence/owner-transfer-status.md for exact artifacts and implementation limits.
Organization is the product name; tenant_team remains the internal entity name.

## Model

- ownership_transfer: tenant_team, initiating_owner, recipient_user,
  recipient_membership, transfer_state, expires_at, create_time, update_time.
- ownership_transfer_state: PENDING, ACCEPTED, CANCELLED, DECLINED.
- No unique constraint on tenant_team.owner_user: one user may own many organizations.
- One Team row has exactly one authoritative owner_user; OWNER role rows never confer ownership.
- Store recipient membership identity so removal/rejoin or invalid lifecycle transitions can
  be checked deliberately; active membership and account must be rechecked on acceptance.
- The saved expires_at literal is a synthetic typing example, not a real pending request.
  Actual expiry is assigned by the server: seven days by default, configurable only
  through trusted service options. All stored expiry values use canonical UTC ISO strings.

## Initiate

Within a transaction, verify active initiating user, active Team and active membership,
then require initiating user equals current owner_user. Deny self-transfer. The recipient
must be an existing active user with active membership in exactly this Organization.
Do not create or invite the recipient as a side effect of transfer. Allow only one pending,
unexpired request per Organization; an expired request must not block a fresh one.
Persist request and sanitized audit event atomically. No ownership changes on initiation.

## Accept

Only the designated recipient can accept. Load the request scoped by both Organization
and request ID. Recheck PENDING, expiry, active Team, both user accounts and memberships,
and that the initiating owner still equals current owner_user. Recheck the recipient's
membership belongs to both the correct user and Organization.

In ONE transaction:

1. Update only the selected Organization's owner_user to the recipient.
2. Replace the former owner's explicit roles with ADMIN (not an additional OWNER row).
3. Retain the recipient's existing non-Owner roles; effective OWNER comes from owner_user.
4. Mark the request ACCEPTED and append an ownership-transfer audit event identifying
   the initiator, recipient, Organization, request and before/after owner IDs.

No moment with zero or two effective owners may commit. Save failure after any write
must roll back ownership, role changes, request state and audit. A repeated acceptance
must not repeat grants or events. A second concurrent acceptance must not produce two
successful ownership transitions. Every query/save uses the transaction-bound context.
No account-wide role edits and no changes to another Organization's memberships/grants.
No automatic payment-method, billing-email or contracting-party changes.

## Cancel or decline

The initiating owner can cancel a pending request while still the owner. Only the intended
recipient may decline. Both actions are scoped and audited. Closed/expired requests cannot
be accepted, nor may any ordinary member retarget the request or set its terminal status.
A target who is removed/suspended after initiation cannot complete acceptance.

## HTTP surface

- POST /v1/teams/:teamId/owner-transfers: recipientUserId only.
- GET /v1/teams/:teamId/owner-transfers/:transferId: current Owner/recipient view.
- POST /v1/teams/:teamId/owner-transfers/:transferId/accept: no business fields.
- POST /v1/teams/:teamId/owner-transfers/:transferId/cancel: no business fields.
- POST /v1/teams/:teamId/owner-transfers/:transferId/decline: no business fields.

Principal, actor, expiry, previous owner, state, runtime and audit fields are server-owned.
The existing injected authentication boundary remains fail-closed. Status/error mapping
must not disclose a foreign Organization's transfer details.

## Acceptance requirements

1. One user creates Organizations A and B and is the sole effective Owner of both.
2. Reject non-member, removed/suspended member, inactive account and self targets.
3. Reject Admin/Finance/Developer initiation and mismatched Organization/member IDs.
4. Initiation keeps old owner in place; only the named recipient can accept.
5. Successful acceptance leaves recipient Owner, former owner ADMIN only, and both active.
6. Former owner loses owner-only transfer authority immediately; new owner can initiate.
7. Organization B and all its members/permissions are unchanged when A transfers.
8. Duplicate/concurrent acceptance yields one transition and one accepted audit event.
9. Removal/suspension/account state change after initiation prevents acceptance.
10. Expired, cancelled or declined request cannot be accepted; stale initiating owner denies.
11. Failure after owner change rolls back owner, roles, request state and committed audit.
12. Ownership state and requests survive restart; verify routes using trusted test identities.

The baseline multi-organization test and transfer scenarios are executable. Four injected
write failures, duplicate/concurrent acceptance, expiry, revoked membership, HTTP field
allowlisting and restart persistence have passed. Test clocks and fault hooks are
server-owned fixtures, not HTTP fields. Notifications are not sent by this implementation;
existing audit is committed transactionally. Production authentication and multi-process
database concurrency remain outside this verified scope.
