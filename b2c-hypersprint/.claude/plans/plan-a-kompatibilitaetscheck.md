# Plan A: Kompatibilitätscheck (`/kompatibilitaet/`)

Eigenständiger Auftrag für einen Agenten. Parallel dazu arbeitet ein zweiter Agent am Installateur-Companion (Plan B, `.claude/plans/plan-b-installateur-companion.md`). Die Schnittstelle zwischen beiden steht unter "Vertrag mit Plan B".

## Context

Das Wiki nennt Gerätekompatibilität als Kernschmerz (H6, H28). Im Repo gibt es dazu nur ein Mock-Tool `check_compatibility` im Agenten (`apps/api/app/tools.py`, sechs Herstellernamen). Es fehlt eine eigene Seite, auf der man ein Gerät sucht und eine ehrliche Antwort bekommt.

Echte Gerätedaten liegen nicht vor: Die Solarmanager-Liste (842 Geräte, laut Interview per API abrufbar) lädt per JavaScript nach, eine öffentliche Daten-URL wurde nicht gefunden. Entscheidung: **wenige Mock-Daten jetzt, später eine echte `devices.json` einspielen.** Das Schema ist der Vertrag, die UI darf sich beim Datentausch nicht ändern. Die Seite ist statisch (`output: 'export'`), also Import als Modul, kein Fetch, kein Server.

Muster: `app/tarifrechner/page.tsx` (eigene Route, `Nav`/`Section`/`Footer` aus `components/blocks/Shell.tsx`, `robots: { index: false }`), Logik in `lib/`, Client-Komponente in `components/`, Tests in `test/`. Alle Pfade relativ zu `apps/web/`. Seitentexte Deutsch, Du-Ansprache.

## Wo die Daten hin sollen

- **`content/compat/devices.json`**: die Datei, die später ersetzt wird. `tsconfig` hat `resolveJsonModule`.
- **`content/compat/meta.json`**: `source`, `retrievedAt`, `isMock`. Solange `isMock: true`, zeigt die Seite ein sichtbares Banner "Beispieldaten, nicht geprüft" (Muster `.notice` aus `components/Dashboard.tsx`).
- **`lib/kompatibilitaet.ts`**: Typen, Laden, Normalisierung, Suche, Klassifizierung. Einzige Stelle, die das JSON kennt. Enthält `mapRaw()` als einzigen Ort für Feldumbenennungen, falls der Solarmanager-Export andere Namen nutzt.
- **`content/compat/README.md`**: Schema und Austauschanleitung ("Datei ersetzen, `meta.json` anpassen, `npm run check`").

## Schema (ein Eintrag)

```
id: string (eindeutig)
category: 'wechselrichter' | 'speicher' | 'wallbox' | 'waermepumpe' | 'fahrzeug' | 'smartmeter'
manufacturer: string
model: string
connection?: string            // z. B. Modbus TCP, RS485, API, SG Ready
gateway?: ('flux' | 'connect')[]   // Wiki: Flux ~600, Connect ~800 Geräte
functions?: string[]           // z. B. lesen, schreiben, §14a, bidi
status: 'verified' | 'listed' | 'unverified' | 'incompatible'
notes?: string
docUrl?: string
mock?: boolean
```

Optionale Felder blendet die UI aus, wenn sie fehlen.

## Mock-Daten

8 bis 12 Einträge quer über alle Kategorien, mit Randfällen: ein `incompatible`, ein `unverified`, ein Gerät nur mit Connect statt Flux, ein Fahrzeug ohne bidi. Alle mit `"mock": true` und offensichtlich generischen Namen ("Beispiel Wechselrichter A", Hersteller "Beispielhersteller 1"). **Keine echten Herstellernamen mit erfundener Kompatibilität.**

## UI

- Suchfeld (Hersteller/Modell, tolerant bei Groß-/Kleinschreibung, Leerzeichen, Bindestrichen), Filter für Kategorie, Gateway, Status.
- Trefferliste als Tabelle (`.table-wrap` aus dem Dashboard), Status als Text plus Badge, nicht nur Farbe.
- **Drei Ergebnisklassen statt Ja/Nein**: kompatibel, nicht gelistet (heißt nicht inkompatibel, Hinweis auf SG Ready/EEBus laut Solarmanager-Interview), nicht kompatibel. Das übernimmt die Logik des Agenten-Tools (`None` statt `False`).
- Teilbarer Link: Suche und Filter in der URL (`?q=&kategorie=`), damit Flyer/QR darauf zeigen können.
- Fußhinweis mit Stand, Quelle, "ohne Gewähr" (Herstellerhinweis der Solarmanager-Liste), aus `meta.json`.
- Einstieg: neue `Section` in `app/page.tsx` nach dem Muster "Tarifrechner".

## Vertrag mit Plan B

Plan B bettet den Check in den Installateur-Companion ein. Damit beide Agenten unabhängig arbeiten, gilt:

- Export: `components/Kompatibilitaet.tsx` mit `export default function Kompatibilitaet(props: { compact?: boolean; initialQuery?: string })`. Kein eigenes `Nav`/`Footer`/`Section`, nur der Inhalt. `compact` blendet Einleitungstext und Erklärabschnitt aus.
- Die Seite `app/kompatibilitaet/page.tsx` ist der Rahmen drumherum.
- **Dateien, die nur Plan A anfasst:** alles unter `content/compat/`, `lib/kompatibilitaet.ts`, `components/Kompatibilitaet.tsx`, `app/kompatibilitaet/`, `test/kompatibilitaet*`.
- **Geteilte Dateien (`app/page.tsx`, `app/globals.css`):** nur additiv ändern. In `globals.css` einen eigenen Block `/* Kompatibilität */` ans Dateiende, CSS-Klassen mit Präfix `compat-`. Bei Merge-Konflikten beide Blöcke behalten.
- Sinnvoll: beide Agenten in eigenen Worktrees (`isolation: worktree`), Merge durch dich.

## Dateien

| Datei | Zweck |
|---|---|
| `app/kompatibilitaet/page.tsx` | Route, Metadata, Shell |
| `components/Kompatibilitaet.tsx` | Client-Komponente (Suche, Filter, Tabelle) |
| `lib/kompatibilitaet.ts` | Typen, `searchDevices`, `classify`, `mapRaw` |
| `content/compat/devices.json`, `meta.json`, `README.md` | Daten und Vertrag |
| `test/kompatibilitaet.test.tsx` | Logik, Schema, Smoke |
| `app/page.tsx`, `app/globals.css` | Einstieg, wenige Styles (additiv) |

## Tests (Logik und Test entstehen zusammen)

- Suche findet nach Hersteller und Modell, ignoriert Groß-/Kleinschreibung und Bindestriche.
- Unbekanntes Gerät ergibt "nicht gelistet", nie "inkompatibel".
- `incompatible` und `unverified` werden unterschiedlich ausgewiesen.
- **Schema-Test auf `devices.json`**: Pflichtfelder, gültige Kategorie und Status, eindeutige `id`. Das sichert den Datentausch ab.
- Bei `isMock: true` rendert das Banner.
- Render-Smoke der Seite (Muster `test/tarifrechner.test.tsx`).

## Nicht in diesem Plan

- Agent-Tool `check_compatibility` (`apps/api`) bleibt Mock. Nach dem Datentausch eigener Schritt: JSON müsste ins API-Image.
- Kein Live-Abruf der Solarmanager-API (keine Quelle, CORS/Key unklar).
- Fahrzeuge: Solarmanager-Fahrzeugliste ist "Stand April 2022", nicht verwenden. Nur Mock-Einträge.

## Verifikation

- `npm run check` im Repo-Root grün.
- `npm run dev -w apps/web`: `/kompatibilitaet/` durchgehen (Suche, Filter, Teilen-Link, leere Treffer, Banner).
- Austauschprobe: Test-`devices.json` mit 500 generierten Zeilen, Seite läuft ohne Codeänderung und filtert flüssig; danach zurücksetzen.
- `npm run build -w apps/web`: Export erzeugt die Route.
- Kein Commit/Push ohne Aufforderung.

## Offene Punkte für dich

- Wer besorgt den echten Export (Lars oder Kathrin Rust bei Solarmanager)? Darf die Liste weiterverwendet werden?
- Browser-Weg: Liste auf solarmanager.ch öffnen, Entwicklertools, Netzwerk, "Mehr laden". Request-URL liefert evtl. den Datenzugang.
