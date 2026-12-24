# Workbench billing staging

The first staging product is **Plus monthly in Paddle Sandbox**. This runbook starts IAM, Billing, and the Sandbox checkout page on a dedicated Linux host. IAM and Billing use separate SQLite state directories and service users. Nginx is the public HTTPS entry point. Each database has one application writer.

Day 10 verified a Sandbox checkout and signed payment delivery. Day 11 scheduled cancellation at the paid period end. Day 13 exercised checkout resume with a local fixture. Keep a new staging acceptance record for this deployment. [Day 10](https://teaql.io/blog/monetizing-teaql-in-public-day-10/) · [Day 11](https://teaql.io/blog/monetizing-teaql-in-public-day-11/) · [Day 13](https://teaql.io/blog/monetizing-teaql-in-public-day-13/)

## Invitation mail

Set `IAM_SMTP_HOST`, `IAM_SMTP_PORT`, `IAM_SMTP_USER`, `IAM_SMTP_PASSWORD` and `IAM_INVITATION_FROM` in the protected IAM environment.
For OCI Email Delivery use the regional SMTP endpoint, approved sender and SMTP credentials.
The adapter uses STARTTLS on 587 (default) or 25, and implicit TLS on 465.
When unconfigured, sending returns 503 and creates no pending record. A partial configuration fails startup.
Use an HTTPS `IAM_ORIGIN` and deploy the matching Nginx allowlist and frontend assets.
Test with an authorized mailbox before enabling external delivery. Review provider limits and invitation abuse controls before a public rollout.

## Build the release

1. Choose a Workbench commit and check it out under `/opt/teaql-workbench/releases/<commit>`. Install the official Node 22.22.1 distribution for the host architecture under `/opt/teaql-node`. Build on the target OS and architecture because SQLite has a native dependency.
2. From the release checkout, run `PATH=/opt/teaql-node/bin:$PATH deployment/verify.sh --install` as an unprivileged build user. This installs from the project lockfiles, checks the IAM model, compiles the applications and frontend and runs the test suites. Rerun without `--install` to reuse the dependencies. Use a dedicated release checkout for installation.
3. Run `PATH=/opt/teaql-node/bin:$PATH deployment/smoke-ingress.sh` on a build host with Nginx, OpenSSL, curl and Python 3. It runs the staging ingress on an ephemeral HTTPS port, uses isolated databases and synthetic event data, and cleans its processes and files. Loopback port 3443 must be available for the checkout launcher. GitHub Actions runs the same checks. Keep the completed release tree readable by the service accounts and writable only by release operators.

## Prepare the host

1. Create system users and matching groups `teaql-iam`, `teaql-billing` and `teaql-checkout`. Copy [the service units](systemd/) into `/etc/systemd/system`, and use a staging-only `/etc/teaql-workbench` directory owned by root with mode `0750` and group `teaql-checkout`. systemd creates the two state directories when the services start.
2. Copy the [IAM](iam.env.example), [Billing](billing.env.example) and [checkout](checkout.env.example) templates to `/etc/teaql-workbench/iam.env`, `billing.env` and `checkout.env` with root-only mode `0600`. Fill in the staging GitHub OAuth App and Paddle Sandbox values using the host's authorized secret storage. Use the Plus monthly Sandbox price ID, Sandbox API key, destination signing secret and Sandbox client-side token in their designated fields. Keep the three files out of the checkout and journals. The first-product template keeps paid plan changes disabled. Set `BILLING_USAGE_POLICY_JSON` only once a staging limit is approved for Free and every offered plan. It accepts a JSON object with a revision and per-plan `units`, `storageBytes`, `inputWeight` and `outputWeight`. The optional support operator key is for the loopback Billing API. The edge does not expose the operator routes.
3. Choose a stable public DNS hostname and obtain a trusted certificate for it. Set the same `https://<hostname>` in both `IAM_ORIGIN` values and replace the example name in [the Nginx site config](nginx.conf). Install the public certificate chain and root-only private key at the paths in that config. Add the staging hostname to `/etc/hosts` on this VM with address `127.0.0.1`. Billing uses the public origin for IAM authorization and makes that HTTPS request through local Nginx with normal certificate verification. Keep the public DNS address pointed to this host.
4. Issue a separate, locally trusted TLS certificate with SAN `DNS:localhost` for the checkout listener. Install it as `checkout-localhost.pem` and put its key in `checkout-localhost.key` with owner `root`, group `teaql-checkout` and mode `0640`. Nginx verifies the checkout server using that certificate as trust anchor. A self-signed localhost certificate is sufficient for this loopback hop. The public certificate serves browser trust.
5. Install the Nginx config in an enabled site include and run `sudo nginx -t` before reloading. Publish TCP 443 and keep application ports 3000, 3002 and 3443 on loopback. Nginx sends authenticated browser routes to IAM, GET checkout to the Sandbox checkout listener and only POST `/webhooks/paddle` directly to Billing. It preserves the webhook body and signature header. Use an accurate host clock for signature validation. [Nginx proxy configuration reference](https://nginx.org/en/docs/http/ngx_http_proxy_module.html)

Use the existing certificate renewal mechanism for the public hostname and reload Nginx after renewal. Keep staging secrets, databases and backups separate from the corresponding production assets.

## Start and verify

Point `/opt/teaql-workbench/current` at the verified release directory. Reload systemd and start the three units. Run the smoke checks before enabling a Sandbox webhook destination.

```sh
sudo systemctl daemon-reload
sudo systemctl enable --now nginx teaql-iam teaql-billing teaql-checkout
curl -fsS http://127.0.0.1:3000/health
curl -fsS http://127.0.0.1:3002/health
curl -fsS https://billing-staging.example.com/auth/config
curl -fsS -o /dev/null https://billing-staging.example.com/sandbox-checkout
```

Replace the example hostname in the commands. Expect that public `/health`, `/console-config` and `/demo/sign-in` return `404`, anonymous `/billing/config` returns `401`, and unsigned POST `/webhooks/paddle` returns `401`. Check the provider and service status without printing raw OAuth responses, signed payloads, or checkout URLs.

Register the GitHub callback at `https://<hostname>/auth/github/callback` and set the Sandbox default payment link to `https://<hostname>/sandbox-checkout`. Configure the Sandbox destination at `https://<hostname>/webhooks/paddle` for `transaction.completed`. Use a test GitHub account and synthetic payment details. Verify the complete journey in this deployment.

- Sign in and create a staging Organization. Use its Owner or Finance account to start Plus monthly. Confirm that the Organization stays Free while payment is pending.
- Close checkout and resume it. Compare the transaction in the Sandbox dashboard and confirm that resume reopens the original before paying.
- Complete the Sandbox payment. Confirm signed delivery and read back the paid entitlement. Verify that the Developer view sees Plus while a separate control Organization remains Free. Redeliver the same event through Sandbox and verify unchanged expiry and a single applied payment record.
- Turn off renewal as Finance. Verify the scheduled date and retained Plus access. Record whether each check used real Sandbox or a local fixture and retain redacted evidence with the release commit.

## Replaying older Sandbox notifications

Verify Paddle signatures against the original bytes. For new receipts the application compares the event content, excluding only the top-level delivery ID. When replaying a receipt written before this change, an operator can set `PADDLE_SANDBOX_LEGACY_NOTIFICATIONS` to a comma-separated list of `evt_...:ntf_...` pairs from the original Paddle deliveries. A replay must still reproduce the original stored body digest after restoring the original notification ID. No receipt is rewritten. Leave the setting unset on new installations.

## Release change, backup and rollback

Take a paired IAM and Billing snapshot before switching releases. Pause staging traffic and stop both writers. Store the two SQLite backups together with the release commit, UTC timestamp and SHA-256 digests on encrypted backup storage. Run `PRAGMA integrity_check;` against each backup and require `ok`. The SQLite CLI `.backup` command creates a complete database copy. On the host, set `snapshot` to a new private directory on the encrypted backup volume.

```sh
sudo systemctl stop teaql-billing teaql-iam
sudo install -d -m 0700 "$snapshot"
sudo sqlite3 /var/lib/teaql-iam/iam.sqlite ".backup '$snapshot/iam.sqlite'"
sudo sqlite3 /var/lib/teaql-billing/billing.sqlite ".backup '$snapshot/billing.sqlite'"
sudo sqlite3 "$snapshot/iam.sqlite" 'PRAGMA integrity_check;'
sudo sqlite3 "$snapshot/billing.sqlite" 'PRAGMA integrity_check;'
sudo sha256sum "$snapshot/iam.sqlite" "$snapshot/billing.sqlite"
```

Back up the environment and certificates through the authorized secret store. [SQLite backup documentation](https://www.sqlite.org/backup.html)

Change the `current` symlink to the new release, restart the three units and repeat the local health and public ingress checks. Keep the previous verified release and pre-change backup until acceptance completes.

If rollback is needed, pause ingress and stop the three units. Preserve both current state directories before making changes. Repoint the symlink to the prior verified release. If the schema changed or its compatibility is uncertain, restore **both** databases from the same pre-change snapshot to their respective empty state directories. Restore IAM ownership to `teaql-iam` and Billing ownership to `teaql-billing`, verify both copies, and restart. Reconcile Sandbox transactions and re-deliver any missed events before reopening staging traffic. Restoring local data does not reverse changes already accepted by Paddle.

The ingress check enables no external provider and sends a signed synthetic event that the app ignores. A successful CI run establishes the build, local service startup, HTTPS routing and signature forwarding. Staging provider delivery and production charging each require separate evidence.
