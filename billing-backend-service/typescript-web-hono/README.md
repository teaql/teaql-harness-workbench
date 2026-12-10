# billing-backend-service Hono workspace

Use Node 22, `npm ci`, `npm run build`, and `npm test`. Configure `.env` locally
before `npm start`. Verify `/health` on 127.0.0.1:3002 or `BILLING_PORT`.
See [the service guide](../README.md) for the local demo and pending real Sandbox setup.

The Hono boundary accepts business input only. Trusted TeaQL resources and governance policy
are initialized by server middleware and are never remote JSON fields.

## Optional standard telemetry

See [STANDARD_TELEMETRY.md](STANDARD_TELEMETRY.md) for the selected runtime's optional module, trusted activation variables and safe startup diagnostics.
