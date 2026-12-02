#!/bin/sh
# Beta gate: HTTP basic auth, switched on by the BASIC_AUTH_HTPASSWD secret.
# Runs from /docker-entrypoint.d before nginx starts. The root filesystem is
# read-only, so the results go to /tmp. Prod has no secret and stays open. A
# malformed secret stops the container, so a bad deploy cannot serve pages open.
set -eu

conf=/tmp/lp-auth.conf
users=/tmp/lp-htpasswd

if [ -z "${BASIC_AUTH_HTPASSWD:-}" ]; then
    printf 'auth_basic off;\nset $lp_auth_gated 0;\n' >"$conf"
    exit 0
fi

umask 077
printf '%s\n' "$BASIC_AUTH_HTPASSWD" >"$users"
if ! grep -qE '^[^:[:space:]]+:[^[:space:]]+$' "$users"; then
    echo "basic-auth: BASIC_AUTH_HTPASSWD holds no user:hash line; refusing to start" >&2
    exit 1
fi
printf 'auth_basic "Landing pages beta";\nauth_basic_user_file %s;\nset $lp_auth_gated 1;\n' "$users" >"$conf"
