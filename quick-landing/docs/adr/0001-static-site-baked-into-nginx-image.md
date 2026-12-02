# Static site baked into an nginx image on the shared cluster

**Status:** Proposed

## Context

Landing Pages are public, static, and published at `go.mobilityhouse.com/<page-name>`. The concept proposed an S3 bucket behind a simple reverse proxy and the central ALB.

Constraints:

- Public ingress for `go.mobilityhouse.com` goes through Cloudflare by default. Cloudflare serves DNS and terminates TLS for visitors, and provides WAF, DDoS protection, and CDN at the edge.
- Corporate ingress forwards HTTP port 80 only to `tmh-business-alb`. Cloudflare's connection to the origin therefore goes through this path. How it is secured (origin protocol, and whether the origin only accepts Cloudflare) is for the network team to decide.
- An ALB-to-Lambda response is capped at 1 MB per file, about 700 KB for base64-encoded binaries. The site will carry many full-size marketing images, some of them above that cap.
- The Quick Host already serves static content, but it is SSO-only by design. "Nothing on Quick is reachable without SSO" is a core invariant there.

## Decision

- Each merge to `main` builds one immutable container image: `nginx-unprivileged`, pinned by digest, plus our `nginx.conf` and the whole built site. The image goes to a per-app ECR repository and is tagged `landing-pages-<sha>`.
- A `landing-pages` Fargate service (2 tasks, auto scaling to 6) on `business-it-cluster` runs the image. `tmh-business-alb` routes the host header `go.mobilityhouse.com` to it.
- Deploys use ECS blue/green. A full set of new tasks must pass health checks before the ALB rule moves to them in one step, and the old set stays up for a bake period.
- nginx owns the URL mapping (`/<name>` → `/<name>/` → `<name>/index.html`), the 404 page, the method filter, path hardening, rate limiting, caching headers, and security headers.
- There is no S3 bucket.

## Considered options

- **S3 + nginx proxy** (the concept's design): it works, but needs a bucket, an S3 VPC endpoint, an S3 deploy role, request hardening toward S3, and an ordered sync to avoid half-deployed pages. The image-baked design gets atomic deploys and rollback for free. S3 stays the plan for large media only, if the image budget is ever reached.
- **Lambda behind the ALB** (mcp-registry pattern): rejected because of the 1 MB per-response cap. Redirecting large files to presigned S3 URLs was also rejected: it exposes S3 URLs, the links expire, and it defeats caching.
- **CloudFront + S3**: bypasses the central ALB, which the concept requires, and needs a `us-east-1` certificate stack.
- **Cloudflare hosting**: not chosen. Cloudflare is the public edge in front of the origin. The site is still hosted in our AWS account.
- **GitHub Pages**: rejected. It is outside our AWS controls and gives no control over response headers or CSP.
- **Quick Host**: rejected because it would break Quick's SSO-only invariant.

## Consequences

- A deploy replaces whole tasks, so a page can never be half-deployed.
- Rollback is the previous image, either through a revert PR or by re-running an older pipeline. The ECS circuit breaker and blue/green bake time revert unhealthy deploys on their own.
- The production image runs locally unchanged, and ECR's image scan covers content and server together.
- Merge to live takes about 8–12 minutes instead of seconds.
- Fargate pulls the full image on every task start, so image size limits deploy and scaling speed. CI enforces a budget (warn at 300 MB, fail at 1 GB). Beyond that, media moves to S3.
- Cloudflare sits in front of the origin, so WAF and DDoS protection come from the edge. Caching at the edge depends on Cloudflare's configuration and on the cache headers nginx sends. Image weight still matters for origin load and for task start time.
- nginx sees Cloudflare's address as the connecting IP. The visitor's IP comes from `CF-Connecting-IP`, and nginx must trust that header only from Cloudflare's published ranges.
- The service depends on a per-app ECR repository from `business-it-infrastructure`.
- Response headers, including the CSP, are code-reviewed in `docker/nginx.conf`.
