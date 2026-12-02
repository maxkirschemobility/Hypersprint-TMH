#!/usr/bin/env bash
# HTTP assertions for the landing-pages image.
#
#   docker/test.sh
#     Builds the image from dist/ (run `pnpm build` first), starts it with a
#     read-only root filesystem like an ECS task, and asserts routing, headers,
#     errors, method filter, path hardening, and log IP truncation.
#
#   TARGET_URL=https://landing-pages.beta-new.webpresence.tmh.cloud EXPECT_GLOBAL_NOINDEX=1 docker/test.sh
#     Smoke test against a live host. Checks ingress wiring, redirects, noindex,
#     and (when TARGET_AUTH=user:password is set) the basic-auth gate and edge
#     non-caching behavior. Full nginx assertions run in local mode above.
set -uo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
IMAGE="${IMAGE:-landing-pages:test}"
CURL_IMAGE="${CURL_IMAGE:-curlimages/curl:8.12.1}"
TARGET_URL="${TARGET_URL:-}"
EXPECT_GLOBAL_NOINDEX="${EXPECT_GLOBAL_NOINDEX:-0}"
BETA_HOST="landing-pages.beta-new.webpresence.tmh.cloud"

FAILURES=0
CHECKS=0
CONTAINERS=()
DOCKER_NET=""
CURL_CID=""
TMP_DIR="$(mktemp -d)"
HDRS="$TMP_DIR/headers"
BODY="$TMP_DIR/body"
STATUS=""
BASE=""

cleanup() {
  for container in ${CONTAINERS[@]+"${CONTAINERS[@]}"}; do
    docker rm -f "$container" >/dev/null 2>&1
  done
  if [ -n "$DOCKER_NET" ]; then
    docker network rm "$DOCKER_NET" >/dev/null 2>&1
  fi
  rm -rf "$TMP_DIR"
}
trap cleanup EXIT

pass() {
  CHECKS=$((CHECKS + 1))
  echo "  ok    $1"
}

fail() {
  CHECKS=$((CHECKS + 1))
  FAILURES=$((FAILURES + 1))
  echo "  FAIL  $1"
}

# fetch METHOD PATH [curl args...]: sets STATUS, HDRS and BODY.
fetch() {
  local method="$1" path="$2"
  shift 2
  if [ -n "$CURL_CID" ]; then
    if [ "$method" = "HEAD" ]; then
      docker exec "$CURL_CID" curl --path-as-is -sS -I "$@" "$BASE$path" >"$HDRS"
      : >"$BODY"
    else
      docker exec "$CURL_CID" curl --path-as-is -sS -X "$method" -D /dev/stderr "$@" "$BASE$path" >"$BODY" 2>"$HDRS"
    fi
    STATUS="$(awk '/^HTTP\// {code=$2} END {print code}' "$HDRS")"
  elif [ "$method" = "HEAD" ]; then
    STATUS="$(curl --path-as-is -sS -I -D "$HDRS" -o /dev/null -w '%{http_code}' ${AUTH_ARGS[@]+"${AUTH_ARGS[@]}"} "$@" "$BASE$path")"
  else
    STATUS="$(curl --path-as-is -sS -X "$method" -D "$HDRS" -o "$BODY" -w '%{http_code}' ${AUTH_ARGS[@]+"${AUTH_ARGS[@]}"} "$@" "$BASE$path")"
  fi
}

header() {
  grep -i "^$1:" "$HDRS" | tail -1 | cut -d: -f2- | sed -e 's/^ //' -e 's/\r$//'
}

has_header() {
  grep -qi "^$1:" "$HDRS"
}

expect_status() {
  # expect_status LABEL METHOD PATH EXPECTED
  fetch "$2" "$3"
  if [ "$STATUS" = "$4" ]; then
    pass "$1 ($4)"
  else
    fail "$1: expected $4, got $STATUS"
  fi
}

expect_last_status() {
  # expect_last_status LABEL EXPECTED  (uses the last fetch, does not refetch)
  if [ "$STATUS" = "$2" ]; then
    pass "$1 ($2)"
  else
    fail "$1: expected $2, got $STATUS"
  fi
}

expect_header() {
  # expect_header LABEL NAME EXPECTED_VALUE  (uses the last fetch)
  local value
  value="$(header "$2")"
  if [ "$value" = "$3" ]; then
    pass "$1"
  else
    fail "$1: expected [$3], got [$value]"
  fi
}

expect_header_contains() {
  # expect_header_contains LABEL NAME NEEDLE  (uses the last fetch)
  local value
  value="$(header "$2")"
  case "$value" in
    *"$3"*) pass "$1" ;;
    *) fail "$1: [$value] lacks [$3]" ;;
  esac
}

expect_content_type() {
  # expect_content_type LABEL PREFIX (uses the last fetch)
  local value
  value="$(header Content-Type)"
  case "$value" in
    "$2"*) pass "$1" ;;
    *) fail "$1: expected $2..., got [$value]" ;;
  esac
}

check_routing() {
  echo "routing"
  expect_status "healthz answers 200" GET /healthz 200
  fetch GET /healthz
  if [ "$(cat "$BODY")" = "ok" ]; then pass "healthz body is ok"; else fail "healthz body"; fi

  expect_status "/ redirects" GET / 302
  expect_header "/ redirects to the agreed target" Location "https://www.mobilityhouse.com"

  expect_status "folder without slash redirects" GET /example-single 301
  expect_header "redirect is relative (no scheme, host or port)" Location "/example-single/"
  expect_status "folder page redirect (folder)" GET /example-folder 301
  expect_header "folder redirect is relative" Location "/example-folder/"

  expect_status "single page entry" GET /example-single/ 200
  expect_content_type "single page is text/html" "text/html"
  expect_status "folder page entry" GET /example-folder/ 200
  expect_status "folder stylesheet" GET /example-folder/style.css 200
  expect_content_type "stylesheet is text/css" "text/css"
  expect_status "folder image" GET /example-folder/images/logo.svg 200
  expect_content_type "svg is image/svg+xml" "image/svg+xml"
  expect_status "design-system script" GET /_design-system/consent.js 200
  expect_status "design-system stylesheet" GET /_design-system/tokens.css 200
  expect_status "robots.txt" GET /robots.txt 200
  expect_content_type "robots.txt is text/plain" "text/plain"
  expect_status "sitemap.xml" GET /sitemap.xml 200
  expect_content_type "sitemap.xml is xml" "application/xml"
  expect_status "favicon" GET /favicon.ico 200
  expect_content_type "favicon is image/x-icon" "image/x-icon"

  expect_status "unknown page is 404" GET /does-not-exist/ 404
  if grep -q "Page not found" "$BODY"; then pass "404 serves the custom page"; else fail "404 body"; fi
  expect_status "error page is not served directly" GET /_errors/404.html 404
  expect_status "directory without index is 404" GET /_design-system/ 404
}

check_path_hardening() {
  echo "path hardening"
  local path
  local paths="//example-single/ /Example-Single/ /%2e%2e/etc/passwd /example-single/%2e%2e/ /example-single/../../etc/passwd /example-single/../ /example-single/%20 /example-single/%2fexample-single"
  for path in $paths; do
    expect_status "refused: $path" GET "$path" 404
  done
  expect_status "query string does not change routing" GET '/example-single/?v=2' 200
}

check_methods() {
  echo "methods"
  expect_status "POST is refused" POST / 405
  expect_status "PUT is refused" PUT /example-single/ 405
  expect_status "DELETE is refused" DELETE /healthz 405
  expect_status "HEAD on a page" HEAD /example-single/ 200
  expect_status "HEAD on the root" HEAD / 302
}

check_headers() {
  echo "headers"
  fetch GET /example-single/
  expect_header_contains "CSP sets default-src 'self'" Content-Security-Policy "default-src 'self'"
  expect_header_contains "CSP forbids framing" Content-Security-Policy "frame-ancestors 'none'"
  expect_header_contains "CSP script-src allows only self, GTM and ui-sdk" Content-Security-Policy "script-src 'self' https://www.googletagmanager.com https://ui-sdk.dev"
  expect_header_contains "CSP allows TMH CDN for media" Content-Security-Policy "media-src 'self' https://cdn-website.mobilityhouse.com"
  expect_header_contains "CSP allows TMH CDN for images" Content-Security-Policy "img-src 'self' data: https://cdn-website.mobilityhouse.com"
  expect_header "nosniff" X-Content-Type-Options "nosniff"
  expect_header "referrer policy" Referrer-Policy "strict-origin-when-cross-origin"
  expect_header "permissions policy" Permissions-Policy "camera=(), microphone=(), geolocation=()"
  expect_header "html cache is 5 minutes" Cache-Control "public, max-age=300"
  fetch GET /example-folder/style.css
  expect_header "assets cache is one day" Cache-Control "public, max-age=86400"

  fetch GET /does-not-exist/
  expect_header "404 is noindex" X-Robots-Tag "noindex"
  expect_header "404 is not cached" Cache-Control "no-store"

  fetch GET /example-folder/
  expect_header "noindex page is noindex" X-Robots-Tag "noindex"

  fetch GET /example-single/
  if has_header X-Robots-Tag; then
    fail "index page sends no X-Robots-Tag, got [$(header X-Robots-Tag)]"
  else
    pass "index page sends no X-Robots-Tag"
  fi
}

check_robots_meta_alignment() {
  echo "robots meta and header agree"
  fetch GET /example-folder/
  if grep -q 'name="robots" content="noindex' "$BODY"; then
    pass "example-folder meta robots is noindex"
  else
    fail "example-folder meta robots is not noindex"
  fi
}

check_local_only() {
  echo "local container checks"
  fetch GET /example-single/ -H "Host: $BETA_HOST"
  expect_header "beta host sends noindex (local Host header)" X-Robots-Tag "noindex"

  # Cloudflare replaces Server and may add its own cookies on the public host.
  fetch GET /example-single/
  expect_header "server header hides the version" Server "nginx"
  if has_header Set-Cookie; then fail "pages set no cookies"; else pass "pages set no cookies"; fi

  docker run --rm --read-only --tmpfs /tmp "$IMAGE" nginx -t >"$TMP_DIR/nginx-t" 2>&1
  if [ $? -eq 0 ]; then pass "nginx -t accepts the config"; else fail "nginx -t: $(cat "$TMP_DIR/nginx-t")"; fi

  local uid
  uid="$(docker run --rm --entrypoint sh "$IMAGE" -c 'id -u')"
  if [ "$uid" = "101" ]; then pass "runs as UID 101 (non-root)"; else fail "runs as UID [$uid]"; fi

  local logs
  logs="$(docker logs "$CID" 2>&1 | grep ' - \[' | awk '{print $1}')"
  if [ -z "$logs" ]; then
    fail "access log has no entries"
  elif printf '%s\n' "$logs" | grep -qv '\.0$'; then
    fail "access log keeps a full visitor IP"
  else
    pass "access log IPs have the last octet zeroed"
  fi

  # Dotfiles are denied even when the file exists on disk.
  local dotfile_image="$IMAGE-dotfile"
  printf 'FROM %s\nUSER root\nRUN printf SECRET > /usr/share/nginx/html/example-single/.hidden\nUSER 101\n' "$IMAGE" \
    | docker build -q -t "$dotfile_image" -f - "$TMP_DIR" >/dev/null
  local dotfile_container
  dotfile_container="$(docker run -d --read-only --tmpfs /tmp --tmpfs /var/cache/nginx --network "$DOCKER_NET" --network-alias dotfile "$dotfile_image")"
  CONTAINERS+=("$dotfile_container")
  wait_for "http://dotfile:8080"
  local saved_base="$BASE"
  BASE="http://dotfile:8080"
  expect_status "dotfile on disk is refused" GET /example-single/.hidden 404
  if grep -q SECRET "$BODY"; then fail "dotfile contents leaked"; else pass "dotfile contents not leaked"; fi
  BASE="$saved_base"
}

check_basic_auth() {
  echo "basic auth"
  local htpasswd_line='lp-test:$apr1$Xy7bQ2kd$Oh1gMDfysGeBbe6jhHLl31'

  local gated_cid
  gated_cid="$(docker run -d --read-only --tmpfs /tmp --tmpfs /var/cache/nginx \
    --network "$DOCKER_NET" --network-alias gated \
    -e "BASIC_AUTH_HTPASSWD=$htpasswd_line" "$IMAGE")"
  CONTAINERS+=("$gated_cid")
  wait_for "http://gated:8080" || return

  local saved_base="$BASE"
  BASE="http://gated:8080"
  expect_status "gated page asks for credentials" GET /example-single/ 401
  expect_header_contains "gated page sends a Basic challenge" WWW-Authenticate "Basic"
  expect_header "gated 401 html is not cached" Cache-Control "no-store"
  expect_status "gated font asks for credentials" GET /_design-system/fonts/inter-semibold.woff2 401
  expect_header "gated 401 asset is not cached" Cache-Control "no-store"
  expect_status "healthz stays open behind the gate" GET /healthz 200
  expect_header "healthz is not cached" Cache-Control "no-store"
  fetch GET /example-single/ -u "lp-test:wrong-password"
  expect_last_status "wrong password is refused" 401
  expect_header "wrong password 401 is not cached" Cache-Control "no-store"
  fetch GET /example-single/ -u "lp-test:test-password"
  expect_last_status "correct credentials are accepted" 200
  expect_header "gated 200 html is not cached" Cache-Control "no-store"
  fetch GET /_design-system/fonts/inter-semibold.woff2 -u "lp-test:test-password"
  expect_last_status "gated font accepts credentials" 200
  expect_header "gated 200 asset is not cached" Cache-Control "no-store"
  BASE="$saved_base"

  local bad_cid
  bad_cid="$(docker run -d --read-only --tmpfs /tmp --tmpfs /var/cache/nginx \
    -e "BASIC_AUTH_HTPASSWD=not-a-hash" "$IMAGE")"
  CONTAINERS+=("$bad_cid")
  local exit_code
  exit_code="$(docker wait "$bad_cid")"
  if [ "$exit_code" != "0" ]; then
    pass "malformed secret stops the container"
  else
    fail "malformed secret let the container start"
  fi
}

wait_for() {
  local url="$1" attempt
  for attempt in $(seq 1 30); do
    if [ -n "$CURL_CID" ]; then
      if docker exec "$CURL_CID" curl -fsS -o /dev/null "$url/healthz" 2>/dev/null; then return 0; fi
    else
      if curl -fsS -o /dev/null "$url/healthz" 2>/dev/null; then return 0; fi
    fi
    sleep 1
  done
  echo "  FAIL  container never answered on $url"
  FAILURES=$((FAILURES + 1))
  return 1
}

run_local() {
  if [ ! -f "$ROOT/dist/robots.txt" ]; then
    echo "dist/ is missing; run pnpm build first" >&2
    exit 1
  fi
  echo "building $IMAGE"
  docker build -q -f "$ROOT/docker/Dockerfile" -t "$IMAGE" "$ROOT" >/dev/null || {
    echo "docker build failed" >&2
    exit 1
  }

  # CircleCI's remote Docker engine is unreachable over localhost from the job
  # container, so local checks send HTTP requests from a helper container on
  # the same Docker network.
  DOCKER_NET="lp-test-$$"
  docker network create "$DOCKER_NET" >/dev/null
  CURL_CID="$(docker run -d --network "$DOCKER_NET" --entrypoint sleep "$CURL_IMAGE" 300)"
  CONTAINERS+=("$CURL_CID")

  CID="$(docker run -d --read-only --tmpfs /tmp --tmpfs /var/cache/nginx --network "$DOCKER_NET" --network-alias target "$IMAGE")"
  CONTAINERS+=("$CID")
  wait_for "http://target:8080" || exit 1
  BASE="http://target:8080"

  check_routing
  check_path_hardening
  check_methods
  check_headers
  check_robots_meta_alignment
  check_local_only
  check_basic_auth
}

run_remote() {
  BASE="${TARGET_URL%/}"
  local smoke_cb="$(date +%s)-$$"
  echo "smoke testing $BASE"

  expect_status "healthz answers 200" GET /healthz 200
  if [ "$(cat "$BODY")" = "ok" ]; then pass "healthz body is ok"; else fail "healthz body"; fi

  if [ -n "${TARGET_AUTH:-}" ]; then
    # Prove the gate is on and probe a fresh static asset across unauth -> auth -> unauth
    # to verify the edge (Cloudflare) caches neither 401 challenges nor gated 200s.
    expect_status "gated host asks for credentials" GET /example-single/ 401
    expect_header_contains "gated host sends a Basic challenge" WWW-Authenticate "Basic"

    local smoke_probe="/_design-system/fonts/inter-semibold.woff2?smoke=$smoke_cb"
    expect_status "gated asset asks for credentials" GET "$smoke_probe" 401
    AUTH_ARGS=(-u "$TARGET_AUTH")
    expect_status "gated asset accepts credentials after 401" GET "$smoke_probe" 200
    AUTH_ARGS=()
    expect_status "gated asset stays protected after authenticated 200" GET "$smoke_probe" 401
    AUTH_ARGS=(-u "$TARGET_AUTH")
  fi

  expect_status "page renders" GET /example-single/ 200
  expect_header_contains "CSP survives the proxy" Content-Security-Policy "default-src 'self'"
  if [ "$EXPECT_GLOBAL_NOINDEX" = "1" ]; then
    expect_header "beta host is noindex" X-Robots-Tag "noindex"
  elif has_header X-Robots-Tag; then
    fail "index page sends no X-Robots-Tag, got [$(header X-Robots-Tag)]"
  else
    pass "index page sends no X-Robots-Tag"
  fi

  expect_status "/ redirects" GET / 302
  expect_header "/ redirects to the agreed target" Location "https://www.mobilityhouse.com"
  expect_status "folder without slash redirects" GET /example-single 301
  expect_header "redirect stays relative through proxy" Location "/example-single/"
}

if [ -n "$TARGET_URL" ]; then
  run_remote
else
  run_local
fi

echo
if [ "$FAILURES" -gt 0 ]; then
  echo "docker/test.sh: $FAILURES of $CHECKS checks failed"
  exit 1
fi
echo "docker/test.sh: all $CHECKS checks passed"
