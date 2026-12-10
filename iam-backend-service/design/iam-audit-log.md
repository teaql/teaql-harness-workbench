# IAM audit and authentication history

Two persisted model objects have distinct scopes. Existing `access_change_record`
is the business change log. New `authentication_event` is the identity lifecycle
log. Neither is the SQL diagnostic log or an external audit sink.

## Business changes

Team creation, member addition/removal, role changes and ownership offers,
acceptance, cancellation and decline already append access-change records in the
business transaction. Records carry Team, actor, optional subject, action/resource,
controlled before/after summaries, reason, request reference and managed timestamps.
A failed business transaction rolls back its change records as well as its writes.
Before/after fields currently contain known role/state/identity references; they
must not become arbitrary customer payloads. Masking metadata protects diagnostic
surfaces, not an authorized business audit response.

`GET /v1/teams/:teamId/audit-log` checks current active membership and
`iam.audit.read`. Initial grants: Owner and Admin. Finance-only and Developer-only
are denied. The query always filters by the authorized Team. It supports only
`cursor` (older ID) and `action` (exact action code), newest first, 25 records per
page. Unknown or duplicate query keys fail; a client cannot override scope.

## Authentication events

Fields: installation root, optional verified account, event code, outcome code,
fixed reason code, authentication method, generated request reference and timestamps.
There is no raw token, cookie, session digest, OAuth code/state/verifier, email,
request body, provider error body, IP address or user-agent field.

Events: LOGIN_STARTED, LOGIN_SUCCEEDED, LOGIN_FAILED, LOGIN_CANCELLED and LOGOUT.
Session issuance and its success record commit together; logout revocation and its
record commit together. The demo records method LOCAL_DEMO; actual OAuth success
uses GITHUB. HTTP session reads are not counted as new logins.

OAuth callback failures/cancellations append a separate sanitized event. No account
is attached before identity is established. Those anonymous records are not exposed
to members or Organization Owners; a trusted operator view is separate future work.
They remain queryable only by internal trusted service code. A failed event save
propagates failure; it is not silently represented as successful audit persistence.

`GET /v1/me/login-events` derives the account from the authenticated principal,
never a URL/body account ID. It supports the same cursor/action keys and bounds.
Organization Owners cannot use it to read another person's login history.

## User interface and boundaries

The Organization page has IAM audit log for Owner/Admin. The account header has
Login history for its own events. Both allow action filtering and older-page
loading. There are no public create/update/delete routes for these records.
This is append-only through current application APIs, not immutable storage or
cryptographic tamper evidence. Database operators retain their infrastructure powers.

Request references are server-generated identifiers for the recorded operations;
they are not yet propagated as one trace ID through every HTTP/provider operation.
No archive/expiry job or production retention duration is set in this increment.
Production access/retention, volume controls for anonymous failures, durable sinks
and mandatory lower-level tenant policy remain deployment work.
