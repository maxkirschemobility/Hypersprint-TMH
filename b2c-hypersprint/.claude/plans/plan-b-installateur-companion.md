# Plan B: Installateur-Companion (`/installateur/`)

Eigenständiger Auftrag für einen zweiten Agenten. Parallel dazu baut ein anderer Agent den Kompatibilitätscheck (Plan A, `.claude/plans/plan-a-kompatibilitaetscheck.md`). Die Schnittstelle steht unter "Vertrag mit Plan A".

## Context

Lars' Installateur-MVP-Tests (`~/dev/tmh/wiki/wiki/sources/2026-11-25-lars-installateur-hypothesen.md`) sind fast alle Artefakte: Checkliste, Kompatibilitätsliste, Prozess "wer macht was", Handy-ROI-Rechner, Pitch-Karte, FAQ. H13/H28: Installateure kaufen Aufwandsreduktion und fertige Artefakte, nicht Provision oder Schulung. Die Solarmanager-Schulung vom 13.11. (`wiki/sources/26-11-13-solarmanager-interview.md`) liefert den belegten Ablauf (Onboarding, Installation, Support).

Heute gibt es nur die Anwerbe-Seite `content/channels/installateure.ts` (`/c/installateure/`, Hero, Nutzen, Baukasten, Lead-Formular). Der Companion ist etwas anderes: **ein Werkzeug für Betriebe, die schon dabei sind, für Power User. Kein Hero, keine Slogans, kein Baukasten, keine Lead-Strecke.** Nüchterne, sachliche Sprache (weiter Du-Ansprache), dicht, per Tastatur bedienbar, druckfreundlich.

Die Seite ist statisch (`output: 'export'`, kein Server). Zustand nur im Browser (`localStorage`). Muster: `app/tarifrechner/page.tsx`, Shell aus `components/blocks/Shell.tsx`, `robots: { index: false }`, Logik in `lib/`, Tests in `test/`. Alle Pfade relativ zu `apps/web/`.

## Aufbau: ein Werkzeug-Hub auf einer Seite

Abschnitte mit Anker-Navigation (jeder Abschnitt einzeln verlinkbar, z. B. für spätere QR-Flyer: `/installateur/#checkliste`). Aufteilung in eigene Routen bleibt später möglich, weil jedes Werkzeug eine eigene Komponente ist.

1. **Kompatibilitätscheck**: Komponente aus Plan A eingebettet (kein zweites Datenmodell), mit `compact`.
2. **Installations-Checkliste**: Schritte aus der Solarmanager-Schulung (Registrierung unter dem TMH-Account, Freigabe, QR-Scan am Gateway, Kunden-E-Mail zuordnen, große Assets per IP-Suche einbinden, § 14a/EEBus, Übergabe). Abhakbar, Fortschritt in `localStorage`, Zurücksetzen-Knopf. Je Schritt Quelle.
3. **Wer macht was**: Tabelle für Smart-Meter-Anmeldung, § 14a, Netzbetreiber-Antrag Rückspeisung. Wo das Wiki keine Antwort hat, steht sichtbar `[offen: …]`, nichts Erfundenes.
4. **Anlagen-Rechner (≤ 5 Eingaben)**: PV kWp, Jahresverbrauch, E-Auto ja/nein, Speicher ja/nein, Wallbox. Ausgabe als **Spannen mit Quelle je Zahl**, nicht als Einzelwert. Kein Claim "keine Stromkosten" (H24).
5. **Support und Eskalation**: First Level bis Wissensdatenbank, danach Ticket an Solarmanager (Second Level), Telefon Mo–Fr 8–17 Uhr, ausdrücklich als Herstellerangabe. Kontaktweg und Zeiten bei TMHE: `[offen]`.
6. **Pitch-Karte und FAQ**: 3 Kernaussagen für das Gespräch von höchstens zwei Minuten, FAQ in Stichpunkten.
7. **Druck**: `@media print` blendet Nav/Footer aus, Checkliste und Pitch-Karte laufen als A4.

**Bewusst nicht dabei:** Provisionsmodell und Konditionen (im Wiki nicht belegt, bleiben `[offen]`), Empfehlungslink/QR-Flyer mit persönlichem Code (braucht Backend), Login, Lead-Formular.

## Inhalte strukturiert und nicht doppelt

Die Belegtexte (Ablauf, Support, Offenes) stehen heute als Einzeiler in `content/channels/installateure.ts`. Neu: `content/installateur/` mit strukturierten Daten (`checkliste.ts`, `wer-macht-was.ts`, `support.ts`, `pitch.ts`), jeder Eintrag mit `quelle` und `stand`. Änderungen an `installateure.ts` klein halten, in diesem Auftrag nicht nötig.

Rechner: wiederverwenden statt neu bauen. `lib/tarifrechner.ts` (Typ `Spanne`, Posten/Summen, Kennzeichnung belegt/geschätzt/Herstellerangabe) und `components/tarifrechner/common.tsx` (`Feld`, `Segment`, `spanne`, `eur`). Neue Rechenlogik in `lib/installateur.ts`, Annahmen und Quellen je Zahl sichtbar, Stand der Recherche nennen (wie der Abschnitt "Grenzen" in `components/Tarifrechner.tsx`).

## Vertrag mit Plan A

- Plan A liefert `components/Kompatibilitaet.tsx` mit `export default function Kompatibilitaet(props: { compact?: boolean; initialQuery?: string })` (nur Inhalt, kein `Nav`/`Footer`/`Section`).
- Solange Plan A noch nicht gemergt ist, lege einen **Platzhalter** an (`components/installateur/KompatibilitaetSlot.tsx`) mit gleicher Signatur und Hinweis "Kompatibilitätscheck folgt", und tausche ihn nach dem Merge gegen den Import. Der Rest der Seite darf davon nicht abhängen.
- **Dateien, die nur Plan B anfasst:** `app/installateur/`, `components/Installateur.tsx`, `components/installateur/`, `lib/installateur.ts`, `content/installateur/`, `test/installateur*`.
- **Geteilte Dateien (`app/page.tsx`, `app/globals.css`):** nur additiv. In `globals.css` eigener Block `/* Installateur-Companion */` am Dateiende, CSS-Klassen mit Präfix `inst-`. Bei Merge-Konflikten beide Blöcke behalten.
- Beide Agenten in eigenen Worktrees (`isolation: worktree`), Merge durch dich.

## Dateien

| Datei | Zweck |
|---|---|
| `app/installateur/page.tsx` | Route, Metadata, keine Indexierung |
| `components/Installateur.tsx` | Hub mit Anker-Navigation |
| `components/installateur/Checkliste.tsx`, `WerMachtWas.tsx`, `AnlagenRechner.tsx`, `Support.tsx`, `Pitch.tsx`, `KompatibilitaetSlot.tsx` | je ein Werkzeug |
| `lib/installateur.ts` | Checklisten-Zustand (Storage, Fortschritt), Rechner-Aufbereitung |
| `content/installateur/*.ts` | strukturierte Inhalte mit Quelle und Stand |
| `test/installateur.test.tsx` | Logik und Smoke |
| `app/page.tsx`, `app/globals.css` | Einstieg, Print-Styles (additiv) |

## Tests (Logik und Test entstehen zusammen)

- Checklisten-Fortschritt zählt richtig und übersteht Neuladen (Storage gemockt), Zurücksetzen leert ihn.
- Rechner: Ergebnis ist eine Spanne, Eigenwert ersetzt Studienwert, jede Zeile hat Quelle; bei fehlender Voraussetzung (z. B. kein PV) werden keine Speicherposten gerechnet.
- Jeder Inhaltseintrag hat `quelle`; `[offen]`-Einträge werden sichtbar gerendert.
- Render-Smoke der Seite. Companion enthält keinen Hero und keinen Lead-Block (Regressionsschutz für "keine Werbung").

## Verifikation

- `npm run check` im Repo-Root grün.
- `npm run dev -w apps/web`: `/installateur/` durchgehen (Anker, Checkliste abhaken und neu laden, Rechner, Druckvorschau, Tastaturbedienung, Smartphone-Breite).
- `npm run build -w apps/web`: Export erzeugt die Route.
- Kein Commit/Push ohne Aufforderung.

## Offene Punkte für dich

- Provisionsmodell, TMHE-Supportweg und Schulungsträger sind im Wiki offen und bleiben `[offen]` auf der Seite.
- Soll der Companion später hinter einem Installateur-Login liegen? (Aktuell nur Basic Auth wie alles.)
- Welche Rechner-Annahmen gelten für Installateure (eigene Werte oder dieselben Studienspannen wie der Tarifrechner)? Plan geht von denselben Spannen aus.
