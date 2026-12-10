# Day 1 audit log increment

The current IAM model has 17 entities. `access_change_record` is reused for
Organization business changes; `authentication_event` is new for identity events.
See the source [audit design](../../iam-backend-service/design/iam-audit-log.md)
and [acceptance evidence](../../iam-backend-service/evidence/audit-log-status.md).

## Query endpoints

- GET `/v1/teams/:teamId/audit-log`: current active Owner/Admin with iam.audit.read.
- GET `/v1/me/login-events`: only the authenticated account's verified history.

Both use `cursor` and `action` only, 25 rows per page, descending IDs. Unknown,
duplicate or invalid query input is rejected. Unknown-identity failures are stored
without user attribution and are not exposed by these member-facing endpoints.

## Current result

17-entity semantic evaluation: 0 errors, 0 warnings, 0 suggestions. Generated
integrity: 93 files preserved. Backend/frontend compilation passed. Final suite:
45 passed, 0 failed, including permission/account isolation, paging, fixed failure
reasons, persistence and atomic rollback. Chrome checks cover the two UI views.
Earlier 40/41-item evidence remains dated to its original login/query milestone.

No secrets or provider error bodies are included in event data. Append-only means
no public mutation route, not immutable storage. Retention, operator review of
anonymous events and external audit sink durability are separate deployment work.
