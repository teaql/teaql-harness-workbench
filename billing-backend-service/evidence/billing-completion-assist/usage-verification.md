# Usage and storage implementation evidence

Node 22.22.1; TypeScript application typecheck passed. The focused `tests/usage.test.ts` suite passed all 10 tests in the SQLite runtime using controlled fixture clocks, IAM roles and one signed synthetic annual payment. The meter did not use a production processor, object store or Paddle API. Test logs and SQLite databases were temporary and removed after the process.

## Model and generated artifacts

The saved `models/billing.xml` retains the existing billing model UUID. It adds Organization-scoped service windows and processing operation records, plus a storage account and immutable stored assets. It also adds the entitlement's verified allowance anchor, terminal checkout/subscription fields and the refund/plan command models coordinated with the lifecycle work.

The original saved model was evaluated by `cargo-teaql 2.0.14` at `https://api.teaql.io/latest/`. Round 1 returned 0 errors, 4 warnings, and 0 suggestions on generic nullable literals. Round 2, after preserving nullability and using representative values, returned 0/0/0. Both exact advertised TypeScript targets returned success. The current generated app guide was read, and only explicit generated paths from each output were copied into the Billing workspace. Installed generated-file hashes are in `generated-hashes.json`. No manual patch to a generated API was used.

For model-aware verification, the reports in this directory record the endpoint and entity/action. We used entity query, expression and write Assist, then field query Assist for the actual scope and operation keys. For example, `usage_operation.iam_team_key` and `usage_operation.operation_key` confirm scoped predicates, and the write report confirms the generated setters and audited save. The accounting call sites use bounded Q operations with comments/purposes, E expressions, and audited saves in one TeaQL transaction. Temporary generated ZIPs and logs outside these retained reports were removed.

No token savings measurement is available. Customer quota values, the processor integration, the object store implementation, and production operating decisions still require review.

An isolated follow-up verified the paid-use hold, scope, deferred downgrade, cancellation, re-subscription, and existing lifecycle paths together. All 9 tests passed in a focused run of `tests/cancellation-plan-change.test.ts`, `tests/subscription-lifecycle.test.ts` and `tests/refund-usage-hold.test.ts`. The isolated source copy was removed after checks and transfer of the six changed source/test files.
