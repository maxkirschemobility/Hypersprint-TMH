# Merge to main is the only way to publish

**Status:** Proposed

## Context

Marketing and Product members author pages, and a smaller developer group approves them. Nobody may push to `main` directly or deploy by hand.

Two facts shape the pipeline:

- CircleCI runs the pipeline configuration from whatever branch is built. A PR branch could change `.circleci/config.yml` and try to deploy.
- Other business-it repos deploy through the shared `OIDC-role-business-it`, which any pipeline of an org project can assume, from any branch. They put a manual approval in front of prod.

## Decision

- A GitHub ruleset on `main` requires: a PR, Code Owner approval, approval of the most recent push, and passing `checks` + `build-image`. Stale approvals are dismissed. There is no bypass list, admins included.
- CODEOWNERS gives `pages/`, `design-system/`, and `.agents/skills/` to the reviewer team. Pipeline, Docker/nginx, infrastructure, scripts, and page-level JavaScript go to Business IT only.
- Every merge to `main` builds the image, waits for a CircleCI **manual approval** (`approve-beta-deploy`), deploys to beta, smoke-tests it, and deploys to prod through ECS blue/green. The GitHub PR approval is still the content review; the CircleCI click is the deploy go-ahead (also required for branch beta deploys — see [ADR 0004](0004-beta-in-own-aws-account.md)).
- CircleCI deploys **prod** through a dedicated IAM role, `landing-pages-deploy`. It trusts only this CircleCI project with `vcs-ref = refs/heads/main`, and the shared `OIDC-role-business-it` excludes this project. Branch builds cannot obtain **prod** deploy credentials, whatever their config says.
- Branch pipelines may push and deploy to **beta** only. That exception, including the interim shared beta role, is recorded in [ADR 0004](0004-beta-in-own-aws-account.md). Prod images are still pushed and deployed only from `main`.
- Rollback is a revert PR. The faster path is re-running the prod deploy of the last good `main` pipeline.

## Consequences

- Infrastructure changes also deploy on merge. Their gate is the Business IT code-owner review plus the `cdk-diff` output in the PR's pipeline.
- An emergency takedown also needs a PR approval and a pipeline run. An out-of-hours approver must be named. Re-running an older pipeline can bring a taken-down page back, so the takedown runbook must cover it.
- The exclusion on the shared role is a change in `business-it-infrastructure` and must land before the first prod deploy.
