#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
workspace="$PWD"
nginx="${NGINX_BIN:-nginx}"
for program in "$nginx" node openssl curl python3; do
  command -v "$program" >/dev/null || { echo "Missing ingress check tool: $program" >&2; exit 2; }
done
[[ -f frontend/dist/index.html ]] || { echo "Run deployment/verify.sh first." >&2; exit 2; }

scratch=$(mktemp -d "${TMPDIR:-/tmp}/teaql-ingress.XXXXXX")
pids=()
cleanup() {
  for pid in "${pids[@]:-}"; do
    [[ -z "$pid" ]] || kill "$pid" 2>/dev/null || true
  done
  for pid in "${pids[@]:-}"; do
    [[ -z "$pid" ]] || wait "$pid" 2>/dev/null || true
  done
  rm -rf -- "$scratch"
}
trap 'smoke_status=$?; cleanup; exit "$smoke_status"' EXIT
trap 'exit 130' INT
trap 'exit 143' TERM
umask 077
mkdir -p "$scratch/logs"

read -r edge_port iam_port billing_port < <(python3 - <<'PY'
import contextlib
import socket

with contextlib.ExitStack() as sockets:
    def bind(port):
        listener = sockets.enter_context(socket.socket())
        listener.bind(('127.0.0.1', port))
        return listener.getsockname()[1]

    bind(3443)
    print(bind(0), bind(0), bind(0))
PY
)

openssl req -x509 -newkey rsa:2048 -sha256 -nodes -days 1 -subj '/CN=localhost' \
  -addext 'subjectAltName=DNS:localhost' -keyout "$scratch/localhost.key" -out "$scratch/localhost.pem" \
  >"$scratch/cert.log" 2>&1

# Use the staging routing configuration itself with temporary ports and certificates.
{
  printf 'pid %s/nginx.pid;\nerror_log %s/nginx.log;\nevents { worker_connections 64; }\nhttp {\n' "$scratch" "$scratch"
  for proxy_module in client_body proxy fastcgi uwsgi scgi; do
    printf '%s_temp_path %s/%s;\n' "$proxy_module" "$scratch" "$proxy_module"
  done
  sed -e "s/listen 443 ssl;/listen 127.0.0.1:$edge_port ssl;/" \
    -e 's/billing-staging.example.com/localhost/' \
    -e "s|/etc/teaql-workbench/public-fullchain.pem|$scratch/localhost.pem|" \
    -e "s|/etc/teaql-workbench/public-privkey.pem|$scratch/localhost.key|" \
    -e "s|/etc/teaql-workbench/checkout-localhost.pem|$scratch/localhost.pem|" \
    -e "s|/var/log/nginx/teaql-staging-error.log|$scratch/edge.log|" \
    -e "s/127.0.0.1:3000;/127.0.0.1:$iam_port;/" \
    -e "s/127.0.0.1:3002;/127.0.0.1:$billing_port;/" deployment/nginx.conf
  printf '}\n'
} > "$scratch/nginx.conf"
"$nginx" -t -p "$scratch" -c "$scratch/nginx.conf"

origin="https://localhost:$edge_port"
provider_fixture_secret='teaql-local-ingress-fixture'
(
  cd "$workspace/iam-backend-service/typescript-web-hono"
  exec env -i PATH="$PATH" TMPDIR="$scratch" NODE_ENV=production PORT="$iam_port" IAM_ORIGIN="$origin" \
    BILLING_ORIGIN="http://127.0.0.1:$billing_port" IAM_DATABASE="$scratch/iam.sqlite" \
    GITHUB_CLIENT_ID=fixture-id GITHUB_CLIENT_SECRET=fixture-secret TEAQL_LOG_ENDPOINT="$scratch/iam.jsonl" \
    node -r ts-node/register src/main.ts
) >"$scratch/iam.out" 2>&1 &
pids+=("$!")
(
  cd "$workspace/billing-backend-service/typescript-web-hono"
  exec env -i PATH="$PATH" TMPDIR="$scratch" NODE_ENV=production BILLING_PORT="$billing_port" BILLING_DATABASE="$scratch/billing.sqlite" \
    IAM_ORIGIN="$origin" NODE_EXTRA_CA_CERTS="$scratch/localhost.pem" PADDLE_ENVIRONMENT=sandbox \
    PADDLE_SANDBOX_API_KEY=fixture-key PADDLE_SANDBOX_WEBHOOK_SECRET="$provider_fixture_secret" \
    PADDLE_SANDBOX_PLUS_MONTH_PRICE_ID=pri_00000000000000000000000001 TEAQL_LOG_ENDPOINT="$scratch/billing.jsonl" \
    node -r ts-node/register src/main.ts
) >"$scratch/billing.out" 2>&1 &
pids+=("$!")
(
  cd "$workspace/billing-backend-service/typescript-web-hono"
  exec env -i PATH="$PATH" TMPDIR="$scratch" NODE_ENV=production PADDLE_SANDBOX_CHECKOUT_CLIENT_TOKEN=test_FixtureCheckout \
    PADDLE_SANDBOX_CHECKOUT_CERT="$scratch/localhost.pem" PADDLE_SANDBOX_CHECKOUT_KEY="$scratch/localhost.key" \
    node -r ts-node/register src/sandbox-checkout.ts
) >"$scratch/checkout.out" 2>&1 &
pids+=("$!")
"$nginx" -p "$scratch" -c "$scratch/nginx.conf" -g 'daemon off; master_process off;' >"$scratch/nginx.out" 2>&1 &
pids+=("$!")

await_health() {
  for ((attempt = 0; attempt < 40; attempt++)); do
    if curl --silent --fail --max-time 2 --cacert "$scratch/localhost.pem" "$1" >/dev/null; then
      return
    fi
    sleep 1
  done
  echo "Ingress fixture failed to start ($1)." >&2
  tail -n 12 "$scratch"/{iam,billing,checkout,nginx}.out >&2
  return 1
}

assert_http() {
  local expected="$1" path="$2" actual
  shift 2
  actual=$(curl --silent --show-error --max-time 5 --cacert "$scratch/localhost.pem" \
    --output "$scratch/response" --write-out '%{http_code}' "$@" "$origin$path")
  if [[ "$actual" != "$expected" ]]; then
    echo "Expected HTTP $expected from $path, got $actual." >&2
    return 1
  fi
}

await_health "http://127.0.0.1:$iam_port/health"
await_health "http://127.0.0.1:$billing_port/health"
await_health "$origin/sandbox-checkout"
assert_http 200 /
assert_http 200 /assets/console.js
assert_http 200 /assets/invitations.js
assert_http 200 /assets/workspace-ui.js
assert_http 200 /assets/teaql.svg
assert_http 404 /assets/unlisted.svg
assert_http 200 /auth/config
assert_http 401 /auth/session
assert_http 401 /v1/teams/1/invitations
assert_http 401 /v1/me/invitations/review --data-binary '{}'
assert_http 404 /v1/me/invitations/other --data-binary '{}'
assert_http 401 /billing/config
assert_http 404 /health
assert_http 404 /console-config
assert_http 404 /billing/webhooks/paddle --data-binary "{}"
assert_http 404 /demo/sign-in
assert_http 404 /v1/organizations/1/checkout
assert_http 405 /webhooks/paddle
assert_http 401 /webhooks/paddle --data-binary '{}'

# An unsupported fixture event passes signature validation without changing Billing.
# Whitespace and a trailing newline catch changes to the signed bytes at the proxy.
printf '%s\n' '{' '  "event_id": "evt_00000000000000000000000001",' '  "event_type": "fixture.ingress-smoke"' '}' > "$scratch/body"
signature=$(node -e '
  const {createHmac} = require("node:crypto");
  const {readFileSync} = require("node:fs");
  const timestamp = Math.floor(Date.now() / 1000);
  const digest = createHmac("sha256", process.argv[1]).update(timestamp + ":").update(readFileSync(process.argv[2])).digest("hex");
  process.stdout.write("ts=" + timestamp + ";h1=" + digest);
' "$provider_fixture_secret" "$scratch/body")
assert_http 200 /webhooks/paddle --header "Paddle-Signature: $signature" --data-binary "@$scratch/body"
grep -Fq '"status":"ignored"' "$scratch/response"

echo "PASS: staging HTTPS routes, private listeners, protected Billing access, and signed webhook bytes."
