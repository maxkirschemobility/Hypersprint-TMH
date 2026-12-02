# Run beta in its own AWS account with its own image repository

**Status:** Accepted

## Context

Beta was first planned in the production account, on the `tools.tmh.energy` zone (plan §7). The beta environment now runs in a separate AWS account, `476114120956`, under the host `landing-pages.beta-new.webpresence.tmh.cloud` (formerly planned as `beta-new.webpresence.tmh.cloud`). It uses the web-presence ALB and its own ECS cluster.

Prod stays in account `669443522577`, on the shared cluster, the shared ALB, and the business-it ECR repository. Prod publishing remains merge-to-main only ([ADR 0002](0002-merge-to-main-publishing.md)).

## Decision

- Beta has its own ECS cluster (`landing-pages-beta`), its own ECR repository (`landing-pages-beta`), and its own ALB listener rule. The stack creates the cluster and reuses the existing listener. The repository is **not** created by the stack: config references it `byName`, and whoever owns the beta account creates it out of band (immutable tags, scan-on-push).
- CI pushes an image to **each** account's repository with that account's deploy role. Prod keeps the ECR scan gate. Beta skips the scan gate (`check_scan: false`) so branch deploys stay fast; prod remains the hard gate on critical findings.
- Every branch pipeline pushes to beta and may deploy there after a CircleCI **manual approval** step (`approve-beta-deploy`). Beta uses the shared account role `OIDC-role-web-presence-apollo` until a dedicated `landing-pages-deploy` role with a main-only OIDC trust exists in that account. Prod still aims for the dedicated main-only role in the prod account (ADR 0002); that control is not yet claimed for beta. Prod on `main` still follows the smoke after beta, so the same approval also gates prod.
- The CDK diff is split into one job per account. It is informational only (`--fail-on=never`), because the image tag changes on every commit, so a diff always exists.
- After beta deploy, CI runs `docker/test.sh` in remote mode (`TARGET_URL` + `EXPECT_GLOBAL_NOINDEX=1` + `TARGET_AUTH` from the CircleCI project env `BETA_BASIC_AUTH`) against the live beta host. That is the only post-deploy check behind the real ingress; the local image battery in `build-image` does not replace it.
- The Datadog log router is optional and all-or-nothing: the API key secret, the router repository, and the fluent-bit tag must be set together, or the task definition refuses to synthesise. Beta runs without Datadog today.
- The router log group is `DESTROY` on stack rollback for beta (throwaway environment) and `RETAIN` for prod (audit trail).

## Considered options

- **Beta in the production account:** rejected. Beta and prod would share an account, roles, and blast radius.
- **Cross-account ECR pull from the prod repository:** rejected. It couples beta to the prod account, against the isolation this decision is for.
- **Gating deploys on `cdk diff`:** rejected. The diff is never empty because of the per-commit image tag, so the gate can never pass.
- **Main-only beta deploys until a dedicated role exists:** rejected for now. Branch deploys to beta are the feedback loop for page authors; the shared role is an accepted interim risk limited to the beta account.
- **Scanning every beta push like prod:** rejected for branch velocity. Prod still fails on critical findings before it can go live.
- **Stack-managed beta repository:** rejected. The platform already provisions the repo; importing by name avoids two owners fighting over the same resource.
- **Two-curl smoke instead of `docker/test.sh`:** rejected. The remote mode already asserts routing, headers, methods, path hardening, and noindex alignment; a miniature copy in the workflow drifts and drops deploy-time failures.

## Consequences

- Branch pipelines hold credentials that can push and deploy in the beta account. A malicious branch config can affect beta, not prod. The approval step reduces accidental deploys; it does not stop a crafted config that skips the hold. Tightening beta to a dedicated main-only role is a follow-up in `business-it-infrastructure`.
- Unscanned images can reach beta. Prod remains scan-gated; treat beta as non-production.
- Someone outside this stack must create and retain `landing-pages-beta` in account `476114120956` before the first push.
- Beta basic auth needs Secrets Manager secret `landing-pages-beta/basic-auth` (one htpasswd line) and CircleCI project env `BETA_BASIC_AUTH=user:password` for the remote smoke. Without the secret, tasks fail to start; without the env var, smoke fails closed.
- The beta host name is `landing-pages.beta-new.webpresence.tmh.cloud` everywhere (nginx map, stack config, smoke `TARGET_URL`, docs).
- Plan §4, §6, and §7 describe this layout.
