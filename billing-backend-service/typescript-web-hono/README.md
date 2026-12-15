# billing-backend-service Hono workspace

Use Node 22, `npm ci`, `npm run build`, and `npm test`. Configure `.env` locally
before `npm start`. Verify `/health` on 127.0.0.1:3002 or `BILLING_PORT`.
See [the service guide](../README.md) for the local demo and pending real Sandbox setup.

The Hono boundary accepts business input only. Trusted TeaQL resources and governance policy
are initialized by server middleware and are never remote JSON fields.

## Local Paddle Sandbox checkout

Set the Sandbox default payment link to
`https://localhost:3443/sandbox-checkout`. Put a Paddle Sandbox client-side
token in `PADDLE_SANDBOX_CHECKOUT_CLIENT_TOKEN` and set
`PADDLE_SANDBOX_CHECKOUT_CERT` and `PADDLE_SANDBOX_CHECKOUT_KEY` to the paths of
local PEM files for localhost. Store these settings in the ignored `.env`.
Run this from the Hono workspace and use a certificate trusted by the browser.

```sh
node --env-file-if-exists=.env -r ts-node/register src/sandbox-checkout.ts
```

Open the checkout link returned by Workbench Billing. Paddle.js uses the
`_ptxn` in that link to open an overlay. Organization entitlements update
when Billing verifies the payment webhook. The HTTPS webhook destination
forwards to the separate Billing service.

## Optional standard telemetry

See [STANDARD_TELEMETRY.md](STANDARD_TELEMETRY.md) for the selected runtime's optional module, trusted activation variables and safe startup diagnostics.
