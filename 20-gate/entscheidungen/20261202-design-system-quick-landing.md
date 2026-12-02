---
type: entscheidung
id: 20261202-design-system-quick-landing
owner: asset-factory
author: agent:claude
created: 2026-12-02
status: angenommen
gate: 2026-12-02-eigener-rahmen
decided-by: asset-factory
decision-makers: ["Daniel"]
vorlage: ""
changes: ["[[design-system-tmh]]"]
supersedes: ""
new-gate: ""
confluence: 6889144322
---

**Entscheidung:** Die Asset Factory baut Landingpages und Klick-Dummies mit `quick-landing/`, also mit dem TMH-Design-System, dem Validator und dem Build. Veröffentlicht wird nichts, die Seiten laufen nur lokal bzw. auf dem Testgerät. Die bisherigen Platzhalter-Tokens entfallen.

## Begründung
- Das Design-System ist vorhanden: TMH-Tokens, Schriften, EYOND-Assets, WCAG-Prüfliste und Agent-Skills (`new-landing-page`, `edit-landing-page`).
- `pnpm validate && pnpm build` laufen lokal grün (geprüft am 02.12.).
- Fällt in den eigenen Rahmen der Asset Factory (Technik und Bauweise). Gestaltung und Tonalität bleiben beim Creative studio.

## Konsequenzen / nächste Schritte
| Was | Wer | Bis |
|---|---|---|
| Den Skill `deploy-landing-page` im Sprint nicht nutzen, weil er auf `go.mobilityhouse.com` veröffentlicht | asset-factory | laufend |
| Design-System als EYONDhome-Grundlage bestätigen | creative-studio | 2026-12-02 G2 |
| Rezepte für Landingpage und Klick-Dummies | asset-factory | 2026-12-02 14:00 |
