## What changes

<!-- Which page or component changes, and why. Merging publishes to go.mobilityhouse.com. -->

## Checklist

- [ ] Consent: no inline script, forms, iframes, or third-party tags. Analytics loads only through the design system's consent script.
- [ ] Robots: the `<meta name="robots">` is set deliberately (`index, follow` or `noindex, nofollow`).
- [ ] Design system: built from `design-system/templates/` and `design-system/components/`.
- [ ] Copy reviewed. Impressum and Datenschutz text checked by the owner if it changed.
- [ ] Images optimised: WebP or AVIF below 1 MB (10 MB max), stored in `design-system/assets/media/` when reusable; videos served from Strapi CDN (`https://cdn-website.mobilityhouse.com/...`).
- [ ] `pnpm validate` passes.
