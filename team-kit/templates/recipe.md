---
type: recipe
output: html            # html | nextjs | pptx | …
inputs: []              # ["[[persona-…]]", "[[journey-…]]", "tokens.json"]
---

# Rezept: <Artefakt>

## Ziel
Für wen, wofür (z. B. Nutzertest am Tag 5).

## Produkt-Kontext
Welche Basis-Notizen, welche Aussagen müssen vorkommen.

## Design-Kontext
Tokens aus `30-base/brand/tokens.json`, Tonalität aus `30-base/copy/`.

## Daten-Kontext
Beispieldaten (Haushalt, Tarif, Wallbox …).

## Output
Dateien, Struktur (z. B. eine HTML-Datei pro Screen, verlinkt als Clickdummy).

## Abnahme
- [ ] Jede Kernaussage aus den Inputs ist sichtbar
- [ ] Keine Aussage, die nicht in der Basis steht
- [ ] Tokens statt hartcodierter Farben
