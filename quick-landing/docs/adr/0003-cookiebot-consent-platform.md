# Use Cookiebot as the consent platform instead of the custom banner

**Status:** Proposed

## Context

Plan §5 and open decision 4 proposed a custom host-only cookie banner (`lp_consent`) in `design-system/assets/consent.js`, unless a corporate consent platform had to be reused. Legal/DPO has not yet confirmed which option applies. The team now requires Cookiebot.

Constraints:

- Analytics (GA4, plan §5) must not send any request to Google before the visitor accepts. That rule stays.
- Cookiebot loads its configuration and script from its own domains (`consent.cookiebot.com` and related CDN hosts). Pages cannot reference third-party scripts directly (`AGENTS.md`, `scripts/lib/rules.ts`, plan §3), and the CSP allows only `'self'` plus Google domains (plan §4, `docker/nginx.conf`).
- The Cookiebot domain group must list every host that serves the site, including the beta host, or the banner does not appear there.
- Cookiebot's configuration is per domain and per customer. Its ID (CBID) is not yet known to this repo.

## Decision

- `design-system/assets/consent.js` loads Cookiebot's `uc.js` with a CBID from a single design-system config value. The custom banner and the `lp_consent` cookie are removed.
- The loader is the only place that references Cookiebot. Pages keep including only `/_design-system/consent.js`, so the page rules in plan §3 do not change.
- Analytics is gated through Google Consent Mode v2. `consent.js` sets the consent defaults to `denied` before `analytics.js` runs. Cookiebot updates them after the visitor's choice. gtag.js is only injected after the statistics category is accepted.
- The footer "Cookie settings" link calls Cookiebot's renew function.
- The CSP in `docker/nginx.conf` gains the Cookiebot hosts it needs for script, connect, and image sources. The exact list comes from Cookiebot's documentation and is verified in the browser. Each change is recorded in plan §4.
- Until Marketing/Legal supply the real CBID, the loader keeps a placeholder and the Cookiebot CSP hosts stay out of nginx. Validate warns by default and fails under `--strict-consent` (the prod deploy gate). Consent Mode defaults stay denied, so analytics never fires while the banner cannot load.
- The Cookiebot domain group includes the beta host (`landing-pages.beta-new.webpresence.tmh.cloud`) and the production host.

## Considered options

- **Custom banner (plan §5 default):** no third-party consent code and no CSP change, but it does not meet the requirement for Cookiebot.
- **Corporate CMP (Usercentrics, OneTrust) if www.mobilityhouse.com already uses one:** not chosen. Plan §5 asked Legal/DPO to check this, and the requirement names Cookiebot.
- **Cookiebot loaded from each page template:** rejected. It would add a third-party `<script src>` to every page and require a validator exception. Loading it from the design system keeps the rule set unchanged.

## Consequences

- Visitors' browsers contact Cookiebot's servers on every page view. The privacy notice (Datenschutz) and the processing agreement with Cookiebot must cover that, and Legal/DPO must sign off.
- The CSP becomes more permissive. Each added host is a Business IT review item, as with any change to `docker/nginx.conf`.
- Cookiebot's own cookies (`CookieConsent`) replace `lp_consent`. The withdrawal rule that deletes `_ga*` cookies stays, and Cookiebot's cookie declaration must list the GA4 cookies.
- The CBID and the domain group are external configuration owned by Marketing or Legal. Without them, the build cannot ship a working banner.
- A new Cookiebot dependency is added to the consent flow, so a Cookiebot outage affects consent display. Analytics stays off in that case, because the defaults are `denied`.
