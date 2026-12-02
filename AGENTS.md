# EYONDhome hyperSPRINT – gemeinsames Gedächtnis

In fünf Tagen bauen wir, wie EYONDhome für Kund:innen und Installateure aussieht und funktioniert, testen es mit echten Menschen und holen uns damit das Budget für den Launch.

Dieses Repo ist Git-Repo und Obsidian-Vault zugleich. Es ist das gemeinsame Gedächtnis der zwölf Capabilities (Sprint Context, Knowledge Ledger, Decision Log) und die Bauquelle der Asset Factory. Die Teams arbeiten in Confluence mit OpenCode (`team-kit/`). `/sync-confluence` holt ihre Arbeit hierher.

**Bevor du etwas schreibst, lies [[KOMMUNIKATION]].** Dort stehen Nachrichtentypen, Frontmatter, Status-Lebenszyklen und Rechte. Templates liegen in `_templates/`.

## Fluss

```
00-inbox ─► 10-capabilities/*/lieferungen ─► 20-gate (vorlage → entscheidung) ─► 30-ledger ─► 40-generators ─► 50-artifacts
   ▲                                                                                                              │
   └──────────────────────────────── report/insight (validation-lab) ◄────────────────────────────────────────────┘
```

## Harte Regeln

1. Jede Datei hat Frontmatter nach `_templates/`. `node scripts/lint.mjs` muss grün sein.
2. `30-ledger/` ändert sich nur zusammen mit einer `entscheidung`, die die Datei in `changes` nennt, im selben Commit.
3. `50-artifacts/` wird nie von Hand bearbeitet. Änderungen gehen über Ledger oder Rezept.
4. Ohne Spec kein Build: Generiert wird nur aus Lieferungen mit `status: angenommen`.
5. Agenten legen Entwürfe an. Den Status `uebergeben`/`angenommen`, Entscheidungen und Ledger-Änderungen setzt ein Mensch.
6. Jede Capability schreibt nur in `10-capabilities/<eigene-id>/`. An andere geht es per Lieferung oder `frage`.
7. Dateinamen `YYYYMMDD-slug.md`. Links nur `[[id]]`, nie Pfade.
8. Die nächstliegende `AGENTS.md` im Ordner gilt zusätzlich.

## Bauen: `quick-landing/`

Landingpages und Klick-Dummies baut die Asset Factory in `quick-landing/`. Dort liegen das TMH-Design-System, der Validator und die Skills `new-landing-page` und `edit-landing-page`. Rezepte stehen in `40-generators/`. Lokal prüfen mit `pnpm validate && pnpm build`, Vorschau mit `python3 -m http.server 4173 -d dist`. **Nie `deploy-landing-page` ausführen**, denn der Skill veröffentlicht öffentlich auf `go.mobilityhouse.com`.

## Commits

Präfixe: `inbox:`, `lieferung:`, `gate:`, `ledger:`, `generator:`, `artifact:`, `sync:`, `factory:` (Struktur/Tooling).

## Befehle (OpenCode, `.opencode/commands/`)

- `/sync-confluence`: Confluence ↔ Repo abgleichen
- `/entscheiden <vorlage>`: Entscheidung festhalten, Ledger ändern
- `/generieren <rezept>`: Artefakt bauen, mit Manifest
- `/drift-check`: Artefakte gegen den aktuellen Ledger prüfen

## hyperSPRINT Integration

BASE_URL: https://build.hypersprint.app
PROJECT_ID: 245a845e-d647-4168-b904-5bcc2abefabb

- `/search` durchsucht die Projekt-Wissensbasis (RAG), `/feedback` holt Tickets aus dem Backlog.
