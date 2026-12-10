# Day 1 social drafts

Status: draft only. Do not post before the blog is reviewed and published.
Blog URL: `https://teaql.io/blog/monetizing-teaql-in-public-day-1/`; verify it is live before posting. Suggested image:
`assets/members-and-ownership.png`, captioned as a local demo with synthetic accounts.
Series prefix: Monetizing TeaQL in Public — Day 1. Hashtag: #MonetizingTeaQL.

## LinkedIn

Monetizing TeaQL in Public — Day 1: Models, Queries, and SaaS Isolation

Our first local IAM console is running. This longer technical post follows one scenario from the domain model to the database, queries, and data protection.

Today's collaboration session spanned roughly three and a half hours, including discussion, implementation, testing, and writing.

This implementation uses TypeScript + TeaQL and SQLite. TeaQL also supports PostgreSQL and six other language families: Java, Rust, Go, Python, C#/.NET and Swift.

Other SaaS builders can take away:

• A membership model that lets one account have different roles across Organizations.
• Concrete Q queries that authorize the actor and keep direct record IDs inside the requested Organization.
• E expressions that distinguish a loaded empty relation from data the query never selected.
• A DDD workflow for ownership transfer: recipient acceptance and related changes in one transaction.
• Data minimization and diagnostic masking: member names without email, and sensitive SQL bindings obscured in logs.

We also show the boundaries: the prototype currently enforces Organization checks in application services; database row-level security and storage encryption are separate deployment work. Masking a log value does not encrypt the stored record.

The screenshots use synthetic accounts, and the code examples were compiled and run against SQLite.

Model, executable examples, observed output, and failure cases: https://teaql.io/blog/monetizing-teaql-in-public-day-1/

#MonetizingTeaQL #BuildInPublic #SaaS

## X single post

Monetizing TeaQL in Public — Day 1

Today's IAM session spanned ~3.5 hours, including discussion, implementation, testing, and writing.

Reusable models, Q/E examples, and isolation checks: https://teaql.io/blog/monetizing-teaql-in-public-day-1/

#MonetizingTeaQL

## X thread

### 1

Monetizing TeaQL in Public — Day 1

Today's IAM session spanned ~3.5 hours, including discussion, implementation, testing, and writing.

We documented the model, Q/E queries, isolation checks, and data protection: https://teaql.io/blog/monetizing-teaql-in-public-day-1/

#MonetizingTeaQL

### 2

Put roles on the membership between an account and an Organization.

Our queries check the actor's access and keep a direct member ID inside the requested Team. E distinguishes an empty loaded role list from a relation that was never loaded.

### 3

DDD gives ownership transfer a business workflow: an active member accepts an offer, then related changes commit together.

Privacy has layers too: omit member email from the query, shape the response, and mask sensitive SQL diagnostics.

### 4

The post includes executed queries, observed outputs, and denied operations.

We show the limits: service-level tenant checks today; mandatory lower-level policies and storage encryption still need deployment work.

https://teaql.io/blog/monetizing-teaql-in-public-day-1/
