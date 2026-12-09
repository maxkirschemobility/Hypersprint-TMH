---
type: ledger
kind: brand
id: design-system-tmh
owner: creative-studio
status: entwurf
decisions: ["[[20261202-design-system-quick-landing]]"]
related: ["[[constitution]]"]
confluence: 6888849411
---

**In einem Satz:** Alles, was die Asset Factory baut, nutzt das TMH-Design-System aus `quick-landing/design-system/`. Es gibt keine eigenen Farben oder Schriften.

| Was | Quelle |
|---|---|
| Tokens (Farben, Typo, Abstände) | `quick-landing/design-system/assets/tokens.css`, Präfix `--lp-*` |
| Basis und Komponenten | `quick-landing/design-system/assets/base.css`, `components.css`, Partials in `design-system/components/` |
| Katalog für Agenten | `quick-landing/design-system/llms.txt` |
| Gestaltungsregeln, Tonalität, WCAG-Prüfliste | `quick-landing/docs/design/tmh-design-guideline.md` |
| Bilder, Logos, Icons | `quick-landing/design-system/assets/media/` (u. a. `eyond-logo-weiss.svg`, `eyond-app-mockup.webp`, `hero-landschaft.webp`) |
| Interaktion | `ui-sdk`-Webkomponenten, kein Inline-JavaScript |

## Kernregeln (Kurzfassung, verbindlich ist die Guideline)
- Ansprache: Deutsch, „Du“, Nutzen zuerst.
- Schriften: Sculpin für Headlines und Buttons, Inter für Text.
- TMH Blue 0 (`#000022`) nur für Header, Hero und Footer. Abschnitte wechseln zwischen Weiß und Neutral 10. TMH Blue 50 (`#0066ff`) sparsam einsetzen.
- Weißes TMH-Logo im Header und im Footer. Das EYOND-Logo erscheint nur im Produktkontext.

> **Annahme:** Das Creative studio bestätigt das als Grundlage für EYONDhome, siehe [[20261202-frage-design-system-bestaetigen]].
