#!/usr/bin/env bash
# Verification helper for Kuis Edukasi Anak.
#
# Steps:
#   1. node --check on every js/**/*.js file
#   2. spin up `python3 -m http.server` in the background
#   3. curl the root URL and the question bank to confirm the server works
#   4. run scripts/smoke.mjs against the repo (DOM + question-bank assertions)
#   5. tear down the server cleanly
#
# Idempotent and self-cleaning. Exits non-zero on the first failure.

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "${SCRIPT_DIR}/.." && pwd)"

cd "${REPO_ROOT}"

SERVER_PID=""
cleanup() {
  if [[ -n "${SERVER_PID}" ]] && kill -0 "${SERVER_PID}" 2>/dev/null; then
    kill "${SERVER_PID}" 2>/dev/null || true
    wait "${SERVER_PID}" 2>/dev/null || true
  fi
}
trap cleanup EXIT INT TERM

port=8765

echo 'Checking JS syntax...'
js_files=()
while IFS= read -r -d '' f; do
  js_files+=("$f")
done < <(find js -type f -name '*.js' -print0)
if [[ ${#js_files[@]} -eq 0 ]]; then
  echo '  FAIL: no JS files found under js/'
  exit 1
fi
for f in "${js_files[@]}"; do
  if ! node --check "$f"; then
    echo "  FAIL: node --check $f"
    exit 1
  fi
  echo "  ok  node --check $f"
done

echo 'Starting static server...'
python3 -m http.server "${port}" >/tmp/kuis-verify-server.log 2>&1 &
SERVER_PID=$!

# Wait for the server to accept connections (up to ~3 seconds).
ready=0
for _ in 1 2 3 4 5 6 7 8 9 10 11 12; do
  if curl -sf "http://localhost:${port}/" >/dev/null 2>&1; then
    ready=1
    break
  fi
  sleep 0.25
done
if [[ "${ready}" -ne 1 ]]; then
  echo '  FAIL: static server did not become ready'
  exit 1
fi
echo "  ok  server listening on http://localhost:${port}"

echo 'Checking index.html content...'
if ! curl -sf "http://localhost:${port}/" | grep -q 'Kuis Edukasi Anak'; then
  echo '  FAIL: index.html does not contain "Kuis Edukasi Anak"'
  exit 1
fi
echo '  ok  index.html references "Kuis Edukasi Anak"'

echo 'Checking questions bundle is served...'
first_line=$(curl -sf "http://localhost:${port}/js/data/questions.js" | head -1 || true)
if [[ -z "${first_line}" ]]; then
  echo '  FAIL: js/data/questions.js not served'
  exit 1
fi
echo "  ok  js/data/questions.js first line: ${first_line}"

echo 'Running jsdom smoke test...'
if ! node scripts/smoke.mjs; then
  echo '  FAIL: scripts/smoke.mjs failed'
  exit 1
fi

echo 'OK'
