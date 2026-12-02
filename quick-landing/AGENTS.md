# Landing Pages

Public static HTML pages at `go.mobilityhouse.com/<page-name>`. Pages build from the shared TMH design system (`/_design-system/`) and declarative `ui-sdk` web components, validate against strict rules, bake into an nginx image, and deploy on merge to `main` via CircleCI.

## Where to look

| Branch                                                | Pointer                                                                                                            |
| ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| Authoring, editing, or deploying a page               | `.agents/skills/` (`new-landing-page`, `edit-landing-page`, `deploy-landing-page`; `.claude/skills` symlinks here) |
| Brand tone, visuals, and WCAG 2.1 AA checklist        | `docs/design/tmh-design-guideline.md`                                                                              |
| Shared assets, TMH sections, `ui-sdk` widgets, tokens | `design-system/llms.txt`, `design-system/assets/components.css`                                                    |
| Validation rules and build output                     | `scripts/lib/rules.ts`, `scripts/lib/build-site.ts`                                                                |
| Routing, CSP, and HTTP assertions                     | `docker/nginx.conf`, `docker/test.sh`                                                                              |
| Consent and analytics                                 | `design-system/assets/consent.js`, `design-system/assets/analytics.js`                                             |
| Architecture decisions and AWS stack                  | `docs/adr/`, `infrastructure/lib/landing-pages-stack.ts`, `.circleci/config.yml`                                   |

## Checks

- Page changes: `pnpm validate && pnpm build`
- Platform/script changes: `pnpm lint && pnpm typecheck && pnpm test` and `docker/test.sh` (needs Docker)
- Infrastructure (`infrastructure/`): `pnpm build` only; run `cdk synth` / `cdk deploy` exclusively from CI

## Guardrails & Conventions

- **Reuse-first shared libraries**: put reusable images/PDFs in `design-system/assets/media/` and reusable UI patterns in `design-system/assets/components.css` + `design-system/components/`, registering both in `design-system/llms.txt`.
- **Interactive UI**: use declarative `ui-sdk` web components (`https://ui-sdk.dev/web@0.js`) styled in `/_design-system/components.css` (never load `ui-sdk.dev/web@0.css`, inline `<script>`, `on*=`, `<form>`, `<iframe>`, or third-party tags).
- **Videos**: serve from Strapi via `https://cdn-website.mobilityhouse.com/...` instead of committing video files into the repository.
- **Validation code**: one rule per function in `scripts/lib/`, one fixture per rule in `tests/fixtures/`. Comments explain constraints (why), not mechanics (what).
- **Infrastructure code**: one factory per resource in `infrastructure/lib/resources/` with kebab-case filenames.
- **ADRs**: never edit `docs/adr/` without an explicit decision recorded there first.
