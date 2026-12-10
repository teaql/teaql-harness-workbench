# billing-backend-service Hono workspace

Run `npm install`, `npm run build`, and `npm start`. Verify `/health` on port 3000
or the port selected by `PORT`.

The Hono boundary accepts business input only. Trusted TeaQL resources and governance policy
are initialized by server middleware and are never remote JSON fields.

## Optional standard telemetry

See [STANDARD_TELEMETRY.md](STANDARD_TELEMETRY.md) for the selected runtime's optional module, trusted activation variables and safe startup diagnostics.
