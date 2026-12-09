---
type: wiki
kind: source
id: 2026-07-20-tmh-web-brand-design-guideline
owner: orchestration
title: TMH Web Brand and Design Guideline (Stand 2026-07-20)
updated: 2026-11-25
sources: ["[[20260720-quelle-tmh-web-brand-design-guideline]]", "raw/assets/tmh-brand/"]
---

# TMH Web Brand and Design Guideline (Stand 2026-07-20)

- **Typ:** Dokument (als Prompt/Skill für KI-Tools formuliert)
- **Datum:** 2026-07-20 (aus Dateiname); Autor unbekannt, von Lars geliefert
- **Raw:** [[20260720-quelle-tmh-web-brand-design-guideline]]; Assets in `raw/assets/tmh-brand/` (Logos, Sculpin-Fonts; Bilder nur lokal, nicht im Git)

## Zusammenfassung

Verbindliche Gestaltungsregeln für Landingpages, Websites, Dashboards und Webapps von The Mobility House. Relevant für alles, was im Sprint gebaut wird ([[online-abschlussstrecke]], Landingpages, Rechner): Prototypen sollten sich an diese Regeln halten.

## Kernregeln

- **Sprache:** Deutsch, per Du; Nutzen zuerst, kurze aktive Sätze; keine Superlative, keine Buzzwords, klare CTAs.
- **Form:** flächig, ruhig, viel Weißraum; keine Linien/Borders, keine Hintergrundbilder, leichte Schatten nur auf Cards; alles leicht abgerundet; einzeilige Elemente (Buttons, Inputs, Filter) pill-shaped.
- **Farbe:** TMH Blue 0 `#000022` (nur Navigation, Footer, Hero), Blue 50 `#0066FF` (primäre Aktion, sparsam), Neutral 10 `#F3F3F3`, Neutral 60 `#979797`, Neutral 80 `#5B5B5B`, Weiß, Schwarz. Cards: auf Weiß in Neutral 10, auf Neutral 10 weiß, auf Blue 0 in `#212142`.
- **Typo:** Sculpin Bold nur für Headlines, Buttons, große Zahlen; Inter (Medium bevorzugt) für alles andere. Fallback Inter.
- **Buttons:** primär Blue 50 vollflächig, Hover Blue 0; sekundär transparent mit blauer Kontur. Sichtbarer Fokus, WCAG 2.1 AA.
- **Bilder:** Menschen im Mobilitätskontext (Einfamilienhaus, E-Auto), authentisch; keine generierten Illustrationen/Icons, nur bestehende Assets oder professionelle Stock-Fotos.
- **Motion:** subtil und funktional.
- **Logo:** immer das vollständige SVG (im Dokument eingebettet, weiß) in Navigation oben links und Footer.
- **Standardausgabe:** eine HTML-Datei mit eingebetteter Sculpin-Schrift und eingebettetem Logo.

## Abgleich

- Die [[2026-10-15-eyond-home-test-landingpage]] folgt den Farbtoken (Blue 0/50, Neutral, Sculpin/Inter, pill) direkt.
- Die Guideline spricht von "The Mobility House" (TMH); die Produktmarke ist eyond. Das eyond-Logo liegt separat vor (`raw/assets/tmh-brand/logos/`). Welche Marke Landingpages tragen sollen, steht in der Guideline nicht (Brand-Entscheidung liegt bei [[niklas-hemberger]], [[26-11-23-prep-lars]]).

## Offene Punkte

Gilt die Guideline auch für eyond-Auftritte? Gibt es eine eigene eyond-Gestaltung? Lizenz der Sculpin-Schrift für Prototypen?

## Betroffene Seiten

[[tmhe]], [[prototyp-tech-setup]], [[online-abschlussstrecke]]
