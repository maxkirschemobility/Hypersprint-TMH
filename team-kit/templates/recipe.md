---
type: recipe
output: html            # html | nextjs | pptx | …
inputs: []              # ["[[design-system-tmh]]", Lieferungen mit status: angenommen]
---

# Rezept: <Artefakt>

## Ziel
Für wen, wofür (z. B. Nutzertest am Tag 5).

## Produkt-Kontext
Welche Basis-Notizen, welche Aussagen müssen vorkommen.

## Design-Kontext
[[design-system-tmh]] (Tokens, Komponenten, Guideline in `quick-landing/`), Tonalität aus `30-ledger/copy/`.

## Daten-Kontext
Beispieldaten (Haushalt, Tarif, Wallbox …).

## Output
Dateien, Struktur (z. B. eine HTML-Datei pro Screen, verlinkt als Clickdummy).

## Abnahme
- [ ] Jede Kernaussage aus den Inputs ist sichtbar
- [ ] Keine Aussage, die nicht in der Basis steht
- [ ] Nur `--lp-*`-Tokens und Design-System-Komponenten, keine eigenen Farben
- [ ] `pnpm validate` und `pnpm build` in `quick-landing/` grün
