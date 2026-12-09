---

name: edit-landing-page
description: Edit, extend, or refine an existing Mobility House landing page under pages/ through a guided flow while keeping TMH design guidelines intact and growing the shared asset and UI SDK component libraries.
---

# Edit landing page

Author or update an existing landing page in `pages/` through a **guided** flow that keeps changes aligned with the TMH brand guidelines and grows the shared asset and component libraries whenever new building blocks are needed.

## Grounding (read before editing)

- `docs/design/tmh-design-guideline.md` — mandatory brand copy tone (German "Du" default), color surfaces, Sculpin/Inter typography, layout restraint, photography, and WCAG 2.1 AA Prüfliste.
- `design-system/llms.txt` — shared assets inventory, static TMH blocks, UI SDK interactive widgets, tokens, and hard validation guardrails.

## Steps

1. **Locate the page and clarify the change.**
   - If the user did not name a page, list available pages in `pages/` (`pages/*.html` and `pages/*/index.html`) and let them pick.
   - Read the page's HTML (and `style.css` if it is a folder page).
   - If the requested change leaves key decisions open (e.g. CTA destination, section placement, visibility change, or copy tone), ask one short plain-language batch of clarifying questions with recommended defaults. Skip questions when the request is already unambiguous.
     _Done when_: the target page is read and the intended edits are agreed.

2. **Check the shared libraries (reuse-first).**
   - Inspect `design-system/assets/` (including `design-system/assets/media/` if present), `design-system/components/`, and `design-system/llms.txt`.
   - Reuse existing shared assets and components for every addition or redesign before creating anything new.
   - If the page currently duplicates component CSS in `<style>` or uses ad-hoc markup where a shared TMH/UI SDK component exists, align the touched section with `/_design-system/components.css` and `ui-sdk` while preserving untouched content.
   - **Never strip creative layout or interaction to force a simpler existing block.** If a needed pattern (slider, calculator, full-bleed hero, press strip, …) is missing, grow the shared library in step 3 and keep the author’s composition.
     _Done when_: every requested addition or revision maps to either an existing shared asset/component or an explicit new library addition.

3. **Grow the shared libraries when adding new assets or components.**
   - **Shared assets**: Place any new reusable image or PDF in `design-system/assets/media/<lowercase-kebab-name>.<ext>` (WebP/AVIF below 1 MB for images; authentic photography or existing assets only) and register it in the _Current Shared Assets_ table of `design-system/llms.txt`. Reference it via `/_design-system/media/...`. Serve all videos from Strapi via the company CDN (`https://cdn-website.mobilityhouse.com/...`) rather than committing video files into the repository.
   - **Shared components (UI SDK principles)**: Implement every interactive element with declarative `ui-sdk` web components (`https://ui-sdk.dev/web@0.js`, adding the module script in `<head>` if not yet present; consult `https://ui-sdk.dev/web.md` for additional widgets). Whenever a new reusable section or `<ui-*>` widget is added, style it in `design-system/assets/components.css` with `--lp-*` tokens and WCAG 2.1 AA `:focus-visible`, save a partial in `design-system/components/<name>.html`, and document it in `design-system/llms.txt`.
     _Done when_: every new reusable asset and component lives in `design-system/` and is registered in `design-system/llms.txt`.

4. **Apply the page edits.**
   - Update the page while preserving required platform elements (`/_design-system/consent.js`, `data-lp-footer` with legal markers, single `<meta name="robots">`, full white logo in header and footer: eyond logo `/_design-system/media/eyond-logo-weiss.svg` on eyond / EYONDhome pages, TMH logo `/_design-system/tmh-logo-white.svg` on all others).
   - Enforce `docs/design/tmh-design-guideline.md` across every edited section (section surface alternation, card contrast, pill Sculpin buttons, concise benefit-first copy, restrained TMH Blue 50).
     _Done when_: all requested changes are in place with zero inline scripts, forbidden elements, or unstyled overrides.

5. **Verify quality until green.**
   - Check every touched section against the Prüfliste in `docs/design/tmh-design-guideline.md`.
   - Run `pnpm validate` and `pnpm build` and fix every error until both exit 0 (**green**).
   - Summarize in plain language: what changed on the page, any shared assets/components reused or newly added to the library, and offer to run `deploy-landing-page` when ready to publish.
     _Done when_: `pnpm validate` and `pnpm build` are green and the user has a clear summary and next step.
