#!/usr/bin/env sh
set -eu

OPENAPI_URL="${OPENAPI_URL:-http://localhost:8000/openapi.json}"
OUTPUT_PATH="apps/web/src/lib/api/generated/schema.d.ts"

echo "Generating TypeScript client types from ${OPENAPI_URL}"
npx openapi-typescript "${OPENAPI_URL}" --output "${OUTPUT_PATH}"
echo "Wrote ${OUTPUT_PATH}"
