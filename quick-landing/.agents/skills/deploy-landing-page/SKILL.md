---

name: deploy-landing-page
description: Deploy or publish Mobility House landing-page changes by guiding pre-flight checks, committing and pushing a branch, opening a GitHub PR with the repo template, and assigning review to the AI Initiative team.
---

# Deploy landing page

Guide the author from local landing-page changes to a review-ready Pull Request assigned to the **AI Initiative Team** (`@mobilityhouse/ai-initiative`). Merging an approved PR to `main` deploys to `go.mobilityhouse.com` via CircleCI.

## Grounding

- `.github/pull_request_template.md` — mandatory PR structure and checklist.

## Steps

1. **Inspect local changes and confirm scope.**
   - Run `git status` and `git diff --stat` (plus `git branch --show-current`) to list every modified and untracked page, shared asset, and design-system component.
   - Show the user a short plain-language summary of what will be included. If unrelated files appear in the working tree, ask whether to exclude them rather than staging everything blindly.
   - For every created or edited page in `pages/`, read its `<meta name="robots">` value and confirm search visibility in plain language ("Listed on Google (`index, follow`)" vs "Direct link only (`noindex, nofollow`)") if not already confirmed in this session.
     _Done when_: the exact set of files to ship and each page's visibility are confirmed by the user.

2. **Run local quality gates until green.**
   - Run `pnpm validate` and `pnpm build`.
   - If files under `scripts/`, `tests/`, `docker/`, or root config changed, also run `pnpm lint`, `pnpm typecheck`, and `pnpm test`.
   - Fix every error before continuing. Never open a PR while any check is red.
     _Done when_: all required local checks exit 0 (**green**).

3. **Prepare branch, commit, and push.**
   - If currently on `main` (or another unrelated branch), create and switch to a clean branch named `page/<page-name>` (for a single page) or `feat/<short-topic>` (for multi-page or design-system updates).
   - Stage only the confirmed files and create a clear commit describing the page and any shared library additions.
   - Push the branch to `origin` (`git push -u origin <branch>`).
     _Done when_: the branch is pushed to `origin` with a clean commit containing only the confirmed changes.

4. **Open the PR and assign the AI Initiative Team for review.**
   - Read `.github/pull_request_template.md` and populate it accurately:
     - **What changes**: name every added/updated page (with its `go.mobilityhouse.com/<name>` URL and `index`/`noindex` setting) plus any new shared assets (`design-system/assets/media/`) or shared components (`design-system/components/`) added to the library.
     - **Checklist**: tick every verified item honestly.
   - Create the PR targeting `main` and assign **`mobilityhouse/ai-initiative`** as reviewer (for example via `gh pr create --base main --reviewer mobilityhouse/ai-initiative --title "..." --body "..."`, or update an existing open PR on the same branch and add `--add-reviewer mobilityhouse/ai-initiative`).
   - If `gh` cannot assign the team (e.g. missing permissions), report the exact error clearly and tell the user to add `@mobilityhouse/ai-initiative` in the GitHub PR sidebar.
     _Done when_: the PR is open against `main` with the completed template and `@mobilityhouse/ai-initiative` requested as reviewer (or any assignment failure explicitly surfaced).

5. **Hand back with clear next steps.**
   Share the PR link and explain in two lines what happens next: CircleCI runs checks and builds a beta preview; once `@mobilityhouse/ai-initiative` (and Business IT if infrastructure/scripts/page JS changed) approves and merges to `main`, the page goes live at `go.mobilityhouse.com/<page-name>` in ~8–12 minutes.
   _Done when_: the user has the PR URL, reviewer confirmation, and live URL.
