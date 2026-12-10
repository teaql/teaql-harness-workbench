# Day 1 technical walkthrough

This draft supplements the [local setup and domain inventory](./iam-walkthrough.md).
It documents the TypeScript IAM application against `@teaql/teaql@0.7.0`, using
actual queries compiled and executed with SQLite. It does not claim parity for
other runtimes. Source paths are local editorial references until public source
publication is confirmed.

## Domain language and DDD boundaries

The bounded context is IAM: identity, Organization membership, access grants and
ownership changes. Billing owns subscription/payment/entitlement behavior; the
Developer Console owns model-processing and content-review behavior. The three
processes are the intended deployment structure. Their business ownership and
contracts give those boundaries meaning.

`user_account` represents a person independently of any Organization. `tenant_team`
is the Organization in the UI. `team_membership` connects them. `membership_role`
records non-owner grants on that connection, and `role_permission` maps the shared
role vocabulary to permission definitions. State and role catalogs are shared
reference data within this IAM installation, rather than private customer content.

The Organization is the consistency boundary for owner and membership operations.
A creation operation saves the Organization, its active owner membership and a
change record together. Owner acceptance rechecks participants and changes the
owner, former-owner grant and offer state in one transaction. User identity has
its own lifecycle; referencing a user does not give an Organization ownership of
that account or its other memberships.

This is DDD applied through domain language, bounded contexts, invariants and
transactional application services. Generated entity classes represent the data
model; the application services currently implement the behavior. We have not
implemented an event bus, event sourcing, an outbox, or a fully encapsulated rich
aggregate class. `access_change_record` is a persisted business history record,
not proof that an integration event was delivered to another service.

## From KSML relationships to database design

The model is the input to generation, not a database dump. Object references such
as `user_account()` describe relationships; constant objects define explicit state
and role vocabularies. The generator/runtime provide entity metadata and the
provider schema. Stable account identity, owner transfer acceptance and role
restrictions remain application rules.

The current model distinguishes three types of data:

| Scope | Entities | Query consequence |
| --- | --- | --- |
| Installation-wide identity/reference data | User accounts, role/permission and state definitions | Authenticate accounts globally; do not infer Organization authorization from these records alone |
| Organization-owned relationships/history | Team, membership, member roles, owner transfer, access change record | Authorize membership and constrain the requested resource to that Organization |
| Authentication state | Login session and OAuth flow | Resolve trusted identity through the server adapter; never expose generic CRUD or accept browser-provided trusted context |

`iam_platform` is the installation root. All current server contexts use the same
`IamPlatform` root. A customer's Organization is not selected automatically by
that root. The runtime's `trustedTenant` resource is currently fixed, and the
provider request policy in this prototype is permissive. Organization separation
is enforced in the application service paths, with explicit predicates and tests.
A mandatory lower-level policy covering direct IDs, relations, aggregates, writes
and jobs is a separate production requirement. This prototype does not demonstrate
database row-level security or database-per-customer separation.

The SQLite schema is captured by the executable example's read-only schema
inspection. A reference field becoming a relation in the generated API does not
by itself prove a database-enforced foreign key, a uniqueness constraint, or safe
multi-writer concurrency. Business checks are currently verified for one SQLite
writer. Inspect the actual DDL and install/test deployment constraints explicitly.

## Query and expression example source

The following methods belong to application-owned `DayOneQueries extends
IamService`, in `iam-backend-service/typescript-web-hono/src/day-one-query-examples.ts`.
They use these imports:

```typescript
import { Q } from './generated/Q';
import { E } from './generated/E';
import { IamService, Principal } from './iam-service';
import { IamError } from './iam-policy';
```

The Principal is server-resolved identity, not a body field. `this.require` uses
current account, Organization and membership states, derives the effective Owner
from the Team owner relationship, and checks persisted permission mappings. Every
query's context comes from trusted server setup. These examples are an internal
application service API; there is no generic browser endpoint for arbitrary Q.

## List Organizations through the signed-in account membership

The membership filter establishes whose Organization list is being requested. The relation is selected before E reads it. Results are bounded to the first 25 memberships; the production directory has a cursor-based version.

```typescript
  async organizations(principal: Principal) {
    return this.runtime.context(principal.userId).transaction(async tx => {
      await this.activeUser(tx, principal.userId);
      const memberships = await Q.teamMemberships()
        .filterByUserAccount(principal.userId)
        .filterByMembershipState('1001')
        .selectTenantTeamWith(Q.tenantTeams())
        .orderByIdAscending().limit(25)
        .comment('Read the signed-in account organization memberships')
        .purpose('Render the organization switcher').executeForList(tx);
      return memberships.flatMap(membership => {
        const team = E.teamMembership(membership).tenantTeam().eval();
        if (!team || E.tenantTeam(team).teamStateId().eval() !== '1001') return [];
        return [{ id: E.tenantTeam(team).id().eval(),
          name: E.tenantTeam(team).teamName().eval(),
          ownerUserId: E.tenantTeam(team).ownerUserId().eval() }];
      });
    });
  }
```

## Load member names and roles without member emails

Authorization happens before the query. The Team predicate scopes the rows; the user projection selects only ID/version and GitHub username. The role relation has a per-parent bound. Four rows are loaded to detect an invalid fourth explicit assignment rather than silently accepting it.

```typescript
  async members(principal: Principal, teamId: string) {
    return this.runtime.context(principal.userId).transaction(async tx => {
      const access = await this.require(tx, principal, teamId, 'iam.members.read');
      const members = await Q.teamMemberships()
        .filterByTenantTeam(teamId).filterByMembershipState('1001')
        .selectUserAccountWith(Q.userAccountsWithMinimalFields().selectGithubUsername())
        .selectMembershipRoleListWith(Q.membershipRoles().orderByIdAscending().limit(4))
        .orderByIdAscending().limit(25)
        .comment('Read members in the authorized organization')
        .purpose('Review membership without disclosing email addresses').executeForList(tx);
      return members.map(member => {
        const account = E.teamMembership(member).userAccount().eval();
        const explicitRoleCount = E.teamMembership(member).membershipRoleList().size().eval();
        if (typeof explicitRoleCount !== 'number' || explicitRoleCount > 3) throw new IamError(403, 'INVALID_ROLE_ASSIGNMENTS');
        return { id: E.teamMembership(member).id().eval(), userId: E.teamMembership(member).userAccountId().eval(),
          username: account ? E.userAccount(account).githubUsername().eval() : undefined,
          explicitRoleCount, isOwner: E.teamMembership(member).userAccountId().eval() ===
            E.tenantTeam(access.team).ownerUserId().eval() };
      });
    });
  }
```

## Keep a direct ID inside the authorized Organization

Checking access to Team A is insufficient if a later lookup accepts an unrestricted membership ID. This query requires both the requested ID and the authorized Team. A member ID from Team B is not found within Team A.

```typescript
  async memberById(principal: Principal, teamId: string, memberId: string) {
    return this.runtime.context(principal.userId).transaction(async tx => {
      await this.require(tx, principal, teamId, 'iam.members.read');
      const member = await Q.teamMemberships().withIdIs(memberId)
        .filterByTenantTeam(teamId).filterByMembershipState('1001').limit(1)
        .comment('Load one member inside the authorized organization')
        .purpose('Prevent a direct member ID escaping organization scope').executeForOne(tx);
      if (!member) throw new IamError(404, 'MEMBER_NOT_FOUND');
      return { id: E.teamMembership(member).id().eval(),
        userId: E.teamMembership(member).userAccountId().eval() };
    });
  }
```

## E preserves the difference between missing and not loaded

`Q` specifies the requested records and selected graph. `E` evaluates typed
expressions over that loaded graph. E does not run a hidden query or authorize
access to another record. The examples use `E.teamMembership(member)` and then
read identity, a selected relation, or a selected list's size.

In the executed fixture, the Owner has no ordinary role rows because Owner is
derived from the Organization. Loading that role list makes its size zero. If we
omit the role relation selection, evaluating the list size throws
`TeaQLNotLoadedError`. Even `E.teamMembership(member).membershipRoleList().size().orElse(0)` throws for NotLoaded; it only supplies a
fallback for a loaded nullish value. The member-username projection also makes
`E.userAccount(account).verifiedEmail().eval()` throw because email was not selected.

These distinct outcomes prevent a missing preload from quietly becoming “no roles”
or “no email.” They are a data-loading contract, not a replacement for authorization.
For diagnostics, use the structured error and current Assist to choose the missing
selector; do not catch every error and return an empty list.

## Execute ownership acceptance as one business operation

This is the existing `OwnerTransferService.accept` method, used by the HTTP route
and exercised by the transfer/rollback tests. Preconditions are checked inside
the transaction before updating the authoritative owner. The `fault` calls are
test injection points used to prove that a later failure rolls back earlier writes.
They are not separate business actions.

```typescript
  async accept(principal: Principal, teamId: string, transferId: string) {
    return this.runtime.context(principal.userId).transaction(async tx => {
      const { team, transfer } = await this.load(tx, principal, teamId, transferId);
      this.pending(transfer);
      if (referenceId(transfer.recipientUser) !== principal.userId) throw new IamError(403, 'RECIPIENT_REQUIRED');
      const previousOwnerId = referenceId(transfer.initiatingOwner);
      if (previousOwnerId !== referenceId(team.ownerUser)) throw new IamError(409, 'OWNER_CHANGED');
      if (previousOwnerId === principal.userId) throw new IamError(409, 'SELF_TRANSFER');
      const previousOwner = await this.activeMembership(tx, teamId, previousOwnerId);
      const recipient = await this.activeMembership(tx, teamId, principal.userId);
      if (String(recipient.id) !== referenceId(transfer.recipientMembership)) {
        throw new IamError(409, 'RECIPIENT_MEMBERSHIP_CHANGED');
      }
      team.updateOwnerUser(principal.userId);
      await team.auditAs('Accept Organization ownership as designated active member').save(tx);
      this.fault?.('owner-changed');
      await this.replaceRoles(tx, String(previousOwner.id), ['ADMIN']);
      this.fault?.('owner-demoted');
      transfer.updateTransferStateToAccepted();
      await transfer.auditAs('Complete accepted Organization ownership transfer').save(tx);
      this.fault?.('transfer-accepted');
      await this.audit(tx, principal, teamId, previousOwnerId, 'OWNERSHIP_TRANSFER_ACCEPTED', transferId,
        previousOwnerId, principal.userId);
      return { ...this.view(transfer), previousOwnerId, ownerUserId: principal.userId };
    });
  }
```

Each save carries its own audit reason, but the context commits the business
operation once. Other services do not receive an integration event automatically
from this method. Persistence, transaction atomicity and event delivery are
separate responsibilities.

## Privacy has several different mechanisms

| Mechanism | Current concrete behavior | What it does not establish |
| --- | --- | --- |
| Minimize selected data | Member queries select username without verified email | A privileged process cannot read the stored account email |
| Minimize response data | Directory and example methods construct explicit response objects | Returning an entire entity would automatically be safe |
| Audit intent and metadata | Audited saves carry reasons; observed default sink lists changed field names without email values | An independently durable external audit archive exists |
| Sensitive-field declaration | KSML marks email, credential digests and change summaries with `_audit_mask_fields` | Database values are encrypted or anonymized |
| SQL diagnostic projection | The observed diagnostic event marks sensitive parameters and substitutes redacted values | Every third-party logger or arbitrary `console.log` is automatically sanitized |
| Session hashing | Database stores a digest of an opaque random credential | Reversible encryption or password hashing has been implemented |
| Browser controls | HttpOnly/SameSite cookies, HTTPS Secure host cookies, exact-Origin and CSRF checks | The local loopback HTTP demo is a deployed HTTPS service |

`verified_email` remains readable by authorized account services for necessary
account operations. It is omitted from the Organization member list. Hashing an
opaque session credential and redacting a log value are different operations.
Neither action encrypts the database file. Infrastructure disk/backup encryption,
key management and operator permissions require deployment configuration.

The observed default audit event contains entity, action, reason, version and
`changedFields`. It does not contain old/new email values. The test checks that
the known synthetic email is absent from the captured audit sink while the
correct email still exists in the account row. Separately, the SQL diagnostic
sink proves sensitive parameter redaction. We do not invent a masked before/after
audit payload to illustrate a format this application does not emit.

The current runtime audit callback defaults to a no-op unless a sink is supplied.
Business access changes are saved as `access_change_record` rows within their
transaction, but production audit sink durability and retention remain operational
work. Avoid placing sensitive values in free-form audit reasons, query comments,
purposes or exception text: these are not a general-purpose secret scrubber.

## Reproduce the assertions

From the workbench, use the local setup guide to install dependencies, then:

```sh
npm --prefix iam-backend-service/typescript-web-hono run build
npm --prefix iam-backend-service test
```

`tests/day-one-query.test.ts` creates a fresh SQLite database with synthetic
accounts, executes the three methods above, proves E loading behavior, checks
cross-Organization and Finance denials, accepts an owner transfer and confirms
another Organization is unaffected. It captures the audit callback and runtime
SQL diagnostic sink, and reads SQLite schema metadata only for verification.

Set `DAY_ONE_REPORT` to a caller-owned report file when running the suite if you
want its compact JSON output. The test and runner remove their database and raw
runtime logs after completion. Do not enable sensitive plaintext logging for the
redaction check. The captured example run explicitly left that permission disabled.

See the [technical evidence](./technical-evidence.md) for the captured output,
exact source links and current boundaries. The existing GitHub/session/owner tests
remain part of the same suite. Live GitHub and Paddle integration status is unchanged.


## Database and language portability

The installed TypeScript runtime is `@teaql/teaql@0.7.0`. Its package exports
both `sql/sqlite` and `sql/postgres`; the published declarations expose
`SQLiteTeaQLClient` and `PostgreSQLTeaQLClient` through the shared SQL client layer.
The IAM composition root currently constructs the SQLite provider. Moving it to
PostgreSQL means selecting the PostgreSQL provider and connection configuration,
installing the generated runtime module, and keeping domain operations at the
same Q/E application layer. Existing `IAM_DATABASE` is a SQLite filename setting,
not an implemented PostgreSQL connection-string switch.

This makes the provider change relatively small compared with rewriting the
application's queries. Schema/data migration, IDs, deployment constraints and
concurrency still require PostgreSQL-specific validation. This IAM increment was
executed on SQLite; no PostgreSQL migration or IAM acceptance run is claimed.

The live Generation Service catalog checked on 2026-11-26 advertises seven
language families: TypeScript, Java, Rust, Go, Python, C#/.NET and Swift. The six
alternatives can generate native domain libraries from the same KSML model.
Application services, authentication adapters and tests must be implemented and
verified in the chosen language; generation does not translate this entire Hono
application automatically. Provider and host capabilities vary by language.
See [language support](https://teaql.io/docs/languages/overview) and
[database compatibility](https://teaql.io/docs/reference/provider-compatibility) before choosing.
The checked target table is retained in `assets/generation-targets.md`.
