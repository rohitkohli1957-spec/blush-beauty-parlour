#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p dist/server/drizzle dist/.openai
cp worker/index.js dist/server/index.js
cp worker/shop-sdk-ui.js dist/server/shop-sdk-ui.js
if [[ ! -f .openai/hosting.json ]]; then
  echo "Missing .openai/hosting.json: copy .openai/hosting.example.json and set a real project_id." >&2
  exit 1
fi
cp .openai/hosting.json dist/.openai/hosting.json
cp -R drizzle/. dist/server/drizzle/
node --input-type=module --check < dist/server/index.js
