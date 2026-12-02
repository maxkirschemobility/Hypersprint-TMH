# Build context is the landing-pages repo root (see .dockerignore).
# Run `pnpm build` first so dist/ and dist-nginx/ exist.
FROM nginxinc/nginx-unprivileged:1.29-alpine@sha256:0c79d56aee561a1d81c63f00eee5fb5fe29279560cdc55e91425133104c7fbe6

COPY docker/nginx.conf /etc/nginx/nginx.conf
COPY docker/basic-auth.sh /docker-entrypoint.d/05-basic-auth.sh
COPY dist-nginx/noindex-map.conf /etc/nginx/lp/noindex-map.conf
COPY dist/ /usr/share/nginx/html/

USER 101
EXPOSE 8080
