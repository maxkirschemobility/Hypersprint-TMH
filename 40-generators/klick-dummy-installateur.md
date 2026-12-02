---
type: recipe
output: html
inputs: ["[[design-system-tmh]]", "[[constitution]]"]
---

# Rezept: Klick-Dummy installateur

**In einem Satz:** Baut den klickbaren Prototyp (Installateursbereich und Verkaufsunterlagen-Screens) als statische Folder Page in `quick-landing/pages/klick-dummy-installateur/`, eine HTML-Datei pro Screen, im TMH-Design-System.

## Inputs (alle `status: angenommen`)
- `spec/umsetzungspaket` von installer-journey und creative-studio (Klickpfade, Screens, Copy-Deck, Bildwelt)
- `spec/preislogik` des Offering Studio, wenn der Rechner oder Preise vorkommen
- `spec/systeme` der Tech Foundation (welche Daten echt und welche simuliert sind)
- Ledger: [[design-system-tmh]], [[constitution]]

## Bauweise
- Ein Screen ist eine Datei: `pages/klick-dummy-installateur/<screen-id>.html`, der Einstieg ist `index.html`. Die Screen-IDs stammen aus dem Umsetzungspaket.
- Alle Dateien liegen flach im Ordner. Unterordner würden relative Pfade brechen.
- Die Navigation besteht ausschließlich aus Links (`<a href="<screen-id>.html">`) gemäß den Klickpfaden. Es gibt kein `<form>`, kein Inline-JavaScript und kein `on*=`. Eingaben und Ergebnisse werden durch vorbereitete Screens simuliert, z. B. „Ergebnis bei 8 kWp“.
- Interaktion innerhalb eines Screens (Akkordeon, Slider, Dialog) läuft über `ui-sdk`-Komponenten aus `design-system/llms.txt`.
- App-Screens stehen in einem Smartphone-Rahmen, der als Layout in `style.css` der Folder Page liegt. Daten, die simuliert sind, tragen eine Markierung, die nur im Testmodus sichtbar ist.
- Header und Footer kommen aus dem Design-System. Das EYOND-Logo steht im Produktkontext.
- `noindex, nofollow` auf jeder Seite.

## Ablauf
1. In `quick-landing/` arbeiten. Für Struktur und Regeln den Skill `new-landing-page` als Leitfaden nehmen (Schritte 2–5) und das Interview aus der Spec beantworten.
2. Screens in der Reihenfolge der Klickpfade bauen.
3. `pnpm validate && pnpm build` laufen lassen, bis beide grün sind. Vorschau mit `python3 -m http.server 4173 -d dist`.
4. Jeden Klickpfad aus dem Umsetzungspaket einmal durchklicken. Tote Links gelten als Fehler.
5. Manifest unter `50-artifacts/klick-dummy-installateur/<YYYYMMDD-HHMM>/manifest.md`, danach eine `build`-Lieferung an installer-journey und creative-studio.

**Nicht** `deploy-landing-page` ausführen.

## Abnahme
- [ ] Jeder Klickpfad ist vollständig klickbar
- [ ] Jeder Screen aus dem Umsetzungspaket existiert, Texte stammen 1:1 aus dem Copy-Deck
- [ ] Preise und Werte stammen aus der Preislogik, Simuliertes ist markiert
- [ ] Prüfliste aus `docs/design/tmh-design-guideline.md` erfüllt
- [ ] Läuft auf dem Testgerät (Smartphone und Laptop)
