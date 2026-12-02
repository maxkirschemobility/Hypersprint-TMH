# Landing Pages

Public landing pages for The Mobility House, published at `go.mobilityhouse.com/<page-name>`. Every change goes through a pull request and a developer approval. Merging to `main` deploys automatically.

> Public pages only. Anything that must not be public does not belong in this repository. `noindex` keeps a page out of search results; it does not stop anyone with the URL from opening it.

Design guidelines live in [docs/design/tmh-design-guideline.md](docs/design/tmh-design-guideline.md), component and asset references in [design-system/llms.txt](design-system/llms.txt), architecture decisions in [docs/adr/](docs/adr/), and domain terms in [CONTEXT.md](CONTEXT.md).

## How publishing works

1. An **Author** (Marketing or Product) creates a branch and adds `pages/<name>.html` or `pages/<name>/index.html`.
2. They open a pull request. CI validates the page and attaches a preview.
3. A **Reviewer** (developer) checks design-system use and content, then approves.
4. On merge, CI builds a new nginx image containing the whole site and deploys it. After about 10 minutes the page is live at `go.mobilityhouse.com/<name>`.

To roll back, revert the merge commit through a pull request.
