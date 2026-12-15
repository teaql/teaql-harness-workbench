# Usage and storage accounting

This is the first-product accounting service. It serves the Organization's effective Billing plan and proves allowance deduction, reset, and retained storage against a local TeaQL/SQLite database. The Workbench can connect its metered model endpoints to a configured TeaQL processor. Its storage service accounts for metadata. A product object-store adapter and validated deployment are still needed before offering stored content.

## Configure an explicit policy

Set `BILLING_USAGE_POLICY_JSON` for the service to a JSON object with a revision and allowances for the plans being offered. Each listed plan has integer `units`, `storageBytes`, `inputWeight` and `outputWeight`. Free is required whenever the policy is active. Weights must be positive and capacities may be zero. Choose actual allowances and input/output units before offering a plan. No numeric values in the KSML or tests set a production limit. A paid plan with no policy or an existing subscription without a verified allowance anchor needs configuration or reconciliation before metered use.

The first-product accounting rule uses UTC calendar months for Free. Paid plans use each monthly anniversary of the original verified service-period start, including annual plans. A short month clamps the day to the last day while keeping the original day and time for later months. Paid expiry and the accounting window are distinct, so a new month does not extend paid access. A plan change that preserves a subscription's anchor reuses that window and its charged/reserved units. On genuine resubscription use the newly verified anchor. Storage is continuous across all months and plans.

## Integrate the trusted processor

Use `new UsageService(billing, policy)` and call `execute(request, organization, command, processor)` from the server that authorized the product resource and measured the immutable input. Provide a stable operation key, a SHA-256 fingerprint of the selected model and processor configuration, the measured input units, the operation type, and the upper bound on output. Keep all those values server-controlled. The processor receives the bound and must enforce it. Return a completed assessment even if it contains findings. A request that failed input validation returns `REJECTED_INPUT`. A failed provider call or invalid measurement releases the hold without charge. Include internal validation and retries inside the same logical job.

The service holds the maximum weighted amount and saves one operation row in a transaction before it calls the processor. A second execution with the same key returns the existing receipt without calling the processor again. A changed bound or input under the same key is a conflict. A completed job settles measured weighted input and output against the original window. Outcomes and quantities are recorded, but model inputs, outputs, and processor error details are not stored by Billing. An interrupted job with an ambiguous result stays reserved in that window and needs a trusted reconciliation process before redispatch. The metered HTTP adapter measures UTF-8 model input and the report or raw generated archive before any wire encoding. A successful zero-diagnostic assessment issues a short-lived proof scoped to that Organization, model, and processor revision. Generation can reuse that proof for its validation step without a second assessment charge. An invalid proof makes generation perform an internal assessment as part of the original logical job. Durable result caching and replay of the model/result bytes are outside the receipt contract.

`view(request, organization)` is the authorized status read. It reports used/reserved/remaining units, reset time, and occupied storage and limit in bytes. Scope and current plan come from IAM and the verified Billing entitlement.

A refund case verified by support pauses new paid work and new storage admission for the affected current subscription. Its status and paid-through date remain visible while Paddle cancellation is checked. Reading, deletion, restoration and reading an existing usage receipt remain available. This hold starts at verified support intake. It does not automatically act on a new mailbox delivery.

## Integrate payload storage

Use `UsageService.storage.register` to admit a verified byte count for a new immutable model, derived object, or version. Exact same-object registration is idempotent. Physical backup objects are outside this registry. A storage adapter must coordinate payload staging and accounting before it exposes the asset. It must also handle cleanup when a payload or accounting write fails.

Keep existing active content available for normal reading, export and deletion after a downgrade. `inspect` remains available above the limit. Additional space is denied while the account is over limit. `delete` holds charged bytes through recovery (0–90 days, default 30) and repeated deletion does not move the original cutoff. `restore` works before that cutoff with no new allocation. Call `confirmCleared` after physical removal to release the bytes once. The Workbench does not implement payload storage, export, storage-adapter permissions or an expiry worker.

## Verify from the application workspace

Use Node 22.22.1. Set `TEAQL_LOG_ENDPOINT` to an owned temporary path, then run `node -r ts-node/register --test tests/usage.test.ts` from `billing-backend-service/typescript-web-hono`. Cases include synthetic signed annual activation with monthly reset and settlement across a boundary, concurrent reservation and replay, rollback after each first write, invalid input and provider outcome release, IAM isolation, and quota-safe retained storage after downgrade. It did not make a real Paddle call.
