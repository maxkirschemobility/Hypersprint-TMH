# Landing Pages

Public marketing and product pages, authored as static HTML in one GitHub repository and published at `go.mobilityhouse.com/<page-name>` when a pull request is merged to `main`.

## Language

**Landing Page**:
One public page published under `go.mobilityhouse.com`, either a **Single Page** or a **Folder Page**.
_Avoid_: site, microsite, Static Page Site (that is Quick's SSO-gated concept)

**Single Page**:
One HTML file `pages/<page-name>.html`.
_Avoid_: simple page, file page

**Folder Page**:
A directory `pages/<page-name>/` with `index.html` as its **Entry Point**, plus its own CSS, images, and other assets.
_Avoid_: multi-page site, bundle

**Page Name**:
The URL segment of a **Landing Page**: the file name without `.html`, or the folder name. Lowercase kebab-case, unique across both page types.
_Avoid_: slug, page id

**Entry Point**:
The `index.html` at the root of a **Folder Page**.
_Avoid_: homepage

**Author**:
A member of the author group (Marketing, Product) who opens pull requests that add or change pages, the **Design System**, or the **Page Skill**.
_Avoid_: publisher, owner

**Reviewer**:
A member of the developer group whose approval is required before merge. Never the **Author** of the same pull request.
_Avoid_: approver (when meaning the group), admin

**Design System**:
Shared tokens, components, templates, and the **Consent Platform** loader, served once at `/_design-system/` and used by every **Landing Page**.
_Avoid_: theme, style guide

**Page Skills**:
`.agents/skills/` (`new-landing-page`, `edit-landing-page`, `deploy-landing-page`), the guided workflows an AI agent follows to create, edit, and publish a **Landing Page**.
_Avoid_: prompt, guide

**Consent Platform**:
Cookiebot, the consent management platform the **Design System** loads through `/_design-system/consent.js`. It shows the banner, stores the visitor's choice in its own cookie, and updates Google Consent Mode. Google Consent Mode keeps analytics denied until the statistics category is accepted; the **Design System** is the only code that loads Google Analytics.
_Avoid_: cookie popup, consent banner, lp_consent, CMP (unless a corporate CMP replaces it)

**Unlisted Page**:
A **Landing Page** marked `noindex`: public to anyone with the URL, but kept out of search results and `sitemap.xml`.
_Avoid_: private page, hidden page

## Relationships

- Every **Landing Page** is public. An **Unlisted Page** is still public; `noindex` is not access control.
- A **Landing Page** goes live only through a merge to `main`; only the pipeline deploys, and only from `main`.
- Changes to the **Design System** and the **Page Skill** follow the same pull request and approval process as pages.
- Analytics stays denied under Google Consent Mode until the visitor accepts in the **Consent Platform**.

## Flagged Ambiguities

- "Landing page" in Quick means the **Site Entry Point**; here it means a whole published **Landing Page**.
- "Live" means served publicly at `go.mobilityhouse.com`, with no SSO, unlike Quick's **Live Publication**.
