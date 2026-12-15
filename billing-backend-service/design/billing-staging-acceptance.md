# Billing staging acceptance

Choose one product and expose only the Plus monthly Sandbox price for the initial acceptance. Freeze the release commit and record the configured policy revision, provider environment and verified steps. [Deployment and rollback](../../deployment/README.md)

## Product allowances

Set `BILLING_USAGE_POLICY_JSON` with the reviewed Free and paid limits. Each configured plan has `units`, `inputWeight`, `outputWeight` and `storageBytes`. The Workbench meter uses UTF-8 input bytes and measured output bytes. Free uses UTC calendar months. Paid access uses UTC monthly anniversaries of the original paid anchor, including for annual subscriptions. Short months clamp to their last day and the next month returns to the original day where possible. A legacy annual subscription needs its authoritative anchor before enabling metering.

With a usage policy, configure `BILLING_MODEL_PROCESSOR_URL`, `BILLING_MODEL_PROCESSOR_REVISION` and a base64url proof key from secret storage to enable the authenticated `/billing/v1/organizations/{id}/models/assess` and `/models/generate` endpoints. The processor serves single XML or KSML input and TypeScript library generation. Update the revision when the engine or generation configuration changes. A valid, short-lived assessment proof for the same Organization, model and revision reuses the verified result. A diagnostic report consumes assessment allowance. A request rejected before processing, an internal failure, or a response exceeding the reservation releases reserved units. A repeated operation key returns its original accounting receipt without regenerating or storing model contents.

Generation reserves a bounded maximum and deducts the measured result. Set the Sandbox allowance high enough for the configured maximum response. The initial technical caps are 128 KiB for input or an assessment report and 512 KiB for a generated archive. Treat the old public generation API and the metered Workbench API as separate entry points when rolling out access. Storage accounting exposes server-side methods for saved content, recoverable content and confirmed permanent purge. Connect those methods to the deployed content store before offering storage entitlements to customers.

## Billing lifecycle

- Complete a Sandbox payment and replay the signed event. Verify one receipt and the correct Organization entitlement. Check a paid renewal, a failed payment, and subsequent recovery.
- Resume an open checkout. For an uncertain create, look up the original Checkout Intent and verified provider transaction in finance support. Billing checks both the saved price and correlation before adopting the transaction. A confirmed canceled checkout can close, and a paid transaction waits for the signed payment event.
- Cancel the next renewal and observe the paid-through date. After expiry, verify Paddle shows canceled, then buy again. The historical purchase remains associated with its original receipts.
- With `BILLING_SANDBOX_PLAN_CHANGES=enabled`, preview and explicitly confirm a same-interval Sandbox upgrade or downgrade. A prorated upgrade waits for its matching signed paid transaction. A downgrade retains the original plan until the matching new-price renewal. Review discrepancies between the quote and actual charge with Finance. An unresolved command blocks automatic duplicate attempts. For an interval change, cancel the current renewal and start the desired cycle from Free after the current paid period terminates. Confirm the provider's amount guarantees before offering self-service changes with real payments.

## Early termination and refunds

The customer requests termination and a refund through `hello@teaql.io`. Finance support verifies the requester and Organization and records the mailbox receipt timestamp under a unique opaque case reference. Do not copy the message, card data or credentials into the case.

The Billing operator API is available only on the loopback listener and requires the configured support key. The reverse proxy excludes it.

1. Register the case with `POST /internal/refunds/{organization}/register` and fields `requestKey`, `receivedAt`. Verify the provider-backed original transaction and quote. Verified intake holds new paid processing and storage while keeping existing content accessible. Monthly refunds cover the current fee. Annual refunds subtract complete service months at one-twelfth of the amount paid. Amounts use USD minor units before applicable tax. The system rounds once to the nearest cent. If the original transaction has changed, an upgrade complicates allocation, or the receipt is outside the identified period, verify and process it manually.
2. In the Paddle dashboard, confirm immediate cancellation for the requested subscription. Call `/terminate` with `requestKey`. Workbench reads back provider cancellation before ending paid access. Existing content stays in place.
3. Submit the matching adjustment through Paddle and call `/link` with `requestKey` and `adjustmentId`. The app verifies the original transaction and quoted amount and records the pending, approved or rejected result. A signed `adjustment.updated` updates the linked case without repeating the refund. A rejected or ambiguous adjustment requires support follow-up.

Add `adjustment.created` and `adjustment.updated` to the Sandbox notification destination when testing refunds. Capture the four timestamps for receipt, provider termination, adjustment submission and approval. This release uses an operator-confirmed workflow. Hosted provider validation, approved prices and terms, live merchant setup, and deployment acceptance are separate gates. [Paddle adjustments](https://developer.paddle.com/build/transactions/create-transaction-adjustments/)
