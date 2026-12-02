# Public ingress for go.mobilityhouse.com goes through Cloudflare

**Status:** Accepted

## Context

ADR 0001 and plan §1 and §4 assumed that Cloudflare cannot be used for `go.mobilityhouse.com`. That assumption was wrong. All public ingress goes through Cloudflare by default, and the DNS record for `go.mobilityhouse.com` points to Cloudflare.

This changes three things the plan had treated as open:

- **Edge protection.** Cloudflare provides CDN, WAF, and DDoS protection in front of the origin.
- **TLS.** Cloudflare terminates HTTPS for visitors. Its connection to the origin is a separate question.
- **Client IP.** nginx does not see the visitor's address directly. It sees Cloudflare's edge address, and the visitor's IP is passed in a Cloudflare header.

## Decision

- `go.mobilityhouse.com` is served through Cloudflare. Cloudflare terminates TLS for visitors. The DNS record and proxy setting are owned by the team that manages Cloudflare for the public ingress.
- Cloudflare's WAF, DDoS protection, and rate limiting are the primary control against abusive traffic. The nginx per-IP rate limit (`limit_req`) stays off unless Cloudflare's controls prove insufficient.
- The visitor's IP is taken from the `CF-Connecting-IP` header. nginx trusts that header only from Cloudflare's published IP ranges. It does not trust `X-Forwarded-For` from the private range, as the earlier draft in `docker/nginx.conf` did.
- The Cloudflare-to-origin connection (plain HTTP or HTTPS to the ALB, and whether Cloudflare authenticates the origin) is decided by the network team. Until it is decided, the origin must not be reachable without going through Cloudflare, so a visitor cannot bypass the edge controls.

## Considered options

- **No Cloudflare, nginx rate limit as the only control:** rejected. The premise of the earlier decision was false, and Cloudflare already offers stronger edge protection.

## Consequences

- `docker/nginx.conf` needs its client IP handling changed to Cloudflare's ranges and `CF-Connecting-IP`. Until that change lands, the real-IP config in the file is wrong for this setup.
- Plan §4 "No edge protection" and open decisions 5 and the Phase 0 DDoS/WAF question are resolved in part by this ADR. The remaining questions are the origin connection and the origin lock-down.
- The Cloudflare zone configuration (SSL mode, WAF rules, rate limits, and any cache rules) becomes a dependency of the site's behaviour. Its ownership should be recorded in the plan.
- Cloudflare's proxy may cache responses or alter headers. `docker/test.sh` already notes that Cloudflare replaces `Server` and normalises paths, and that remains true.
