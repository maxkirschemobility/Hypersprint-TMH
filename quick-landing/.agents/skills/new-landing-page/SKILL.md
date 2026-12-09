---

name: new-landing-page
description: Create a new Mobility House landing page under go.mobilityhouse.com through a guided interview, reusing and growing the shared TMH asset and UI SDK component libraries.
---

# New landing page

Build a new public static landing page under `pages/` through a **guided** flow so the author only answers plain-language product questions while the agent handles design, structure, shared libraries, and validation.

## Grounding (read before asking or writing)

- `docs/design/tmh-design-guideline.md` — mandatory brand copy tone (German "Du" default), color surfaces, Sculpin/Inter typography, layout restraint, photography, and WCAG 2.1 AA Prüfliste.
- `design-system/llms.txt` — shared assets inventory, static TMH blocks, UI SDK interactive widgets, tokens, and hard validation guardrails.

## Steps

1. **Run a short guided brief.**
   Ask only what the user's opening message left open, in one concise plain-language message with clear defaults:
   - **Goal & audience**: Who is the page for and what concrete benefit should they grasp in 5 seconds?
   - **Offer, sections & CTA**: Key message, desired sections (e.g. benefits, comparison, FAQ, modal details), and where the primary CTA should link.
   - **Page URL name**: Suggest a clean lowercase kebab-case name (`go.mobilityhouse.com/<name>`) for confirmation.
   - **Language & search visibility**: Default German ("Du") and unlisted (`noindex, nofollow`) unless the user wants it indexed on Google (`index, follow`).
   - **Media**: Ask whether they have photos/files to include, prefer reusing existing shared assets, and for any video ask for its Strapi company CDN URL (`https://cdn-website.mobilityhouse.com/...`).
     _Done when_: every open brief item is answered or explicitly accepted at its default.

2. **Check the shared libraries (reuse-first).**
   - List `design-system/assets/` (including `design-system/assets/media/` if present) and `design-system/components/` alongside `design-system/llms.txt`.
   - Map each planned section and image to an existing shared asset or component first.
   - Propose a compact section outline (Header → Hero → alternating White/Neutral sections → CTA → Footer) noting which shared assets/components will be reused and whether any new shared asset or component is needed. Get quick approval before writing code if the outline introduces new assumptions.
   - **Guidelines guide placement and reuse; they do not flatten creative layouts.** Missing patterns (sliders, calculators, full-bleed heroes, …) are new library additions in step 3 — not reasons to drop the idea.
     _Done when_: every planned section and media slot has a concrete reuse-or-add plan.

3. **Grow the shared libraries when needed.**
   - **Shared assets**: Place any new reusable image or PDF in `design-system/assets/media/<lowercase-kebab-name>.<ext>` (WebP/AVIF below 1 MB for images; authentic photography or existing assets only) and register it in the _Current Shared Assets_ table of `design-system/llms.txt`. Reference it via `/_design-system/media/...`. Serve all videos from Strapi via the company CDN (`https://cdn-website.mobilityhouse.com/...`) rather than committing video files into the repository.
   - **Shared components (UI SDK principles)**: Use declarative `ui-sdk` web components (`https://ui-sdk.dev/web@0.js`) for every interactive behavior—consult `https://ui-sdk.dev/web.md` if a widget is not yet in `design-system/llms.txt`. Whenever a new reusable section or `<ui-*>` widget is introduced, add its TMH Light-DOM styles (using `--lp-*` tokens and WCAG 2.1 AA `:focus-visible`) to `design-system/assets/components.css`, save a reusable partial in `design-system/components/<name>.html`, and document it in `design-system/llms.txt`.
     _Done when_: every new reusable asset and component lives in `design-system/` and is registered in `design-system/llms.txt`.

4. **Create the page from a template.**
   - Default to a **Single Page** (`pages/<name>.html`, copied from `design-system/templates/single-page.html`) whenever all media comes from `/_design-system/`. Use a **Folder Page** (`pages/<name>/index.html`, copied from `design-system/templates/folder-page/`) only when strictly one-off page CSS or non-reusable page assets are required.
   - Keep `/_design-system/tokens.css`, `base.css`, `components.css`, and `consent.js`; add `<script type="module" src="https://ui-sdk.dev/web@0.js"></script>` in `<head>` when `<ui-*>` widgets are used.
   - Apply every rule in `docs/design/tmh-design-guideline.md` (TMH Blue 0 only in header/hero/footer, full white logo top-left and footer, alternating White/Neutral 10 sections, restrained TMH Blue 50, calm whitespace, German "Du" benefit-first copy).
   - **Logo by brand:** eyond / EYONDhome pages (page name starts with `eyond`, or the offer is an eyond product) use the white eyond logo `/_design-system/media/eyond-logo-weiss.svg` in header and footer (`alt="eyond"`, header `width="99" height="32"`, footer `width="87" height="28"`). All other pages keep the full white TMH logo `/_design-system/tmh-logo-white.svg`.
     _Done when_: the page file(s) exist, use shared stylesheets and partials cleanly, and carry zero inline scripts or copy-pasted component CSS.

5. **Verify quality until green.**
   - Walk every bullet of the Prüfliste in `docs/design/tmh-design-guideline.md` against the generated HTML.
   - Run `pnpm validate` and `pnpm build` and resolve every error until both exit 0 (**green**).
   - Report in plain language: created path and future URL (`go.mobilityhouse.com/<name>`), search visibility (`index` vs `noindex`), shared assets/components reused vs. newly added to the library, and offer to run `deploy-landing-page` when ready to open the PR.
     _Done when_: `pnpm validate` and `pnpm build` are green and the user has a clear summary and next step.
