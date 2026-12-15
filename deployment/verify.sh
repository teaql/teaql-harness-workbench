#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."

if [[ "$(node -p 'process.versions.node')" != "22.22.1" ]]; then
  echo "Use Node 22.22.1 for the Workbench release check." >&2
  exit 2
fi

case "${1-}" in
  --install)
    for workspace in frontend iam-backend-service/typescript-lib-core iam-backend-service/typescript-web-hono \
      billing-backend-service/typescript-lib-core billing-backend-service/typescript-web-hono; do
      npm --prefix "$workspace" ci
    done
    ;;
  "") ;;
  *)
    echo "Usage: deployment/verify.sh [--install]" >&2
    exit 2
    ;;
esac

npm --prefix iam-backend-service run check
npm --prefix iam-backend-service run build
npm --prefix billing-backend-service run build
node --test frontend/tests/*.test.cjs
npm --prefix iam-backend-service test
npm --prefix billing-backend-service test
