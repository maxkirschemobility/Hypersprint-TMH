---
type: recipe
output: html
inputs: ["[[design-system-tmh]]", "[[constitution]]"]
---

# Rezept: Landingpage

**In einem Satz:** Erzeugt eine EYONDhome-Landingpage mit dem Skill `new-landing-page` aus `quick-landing/`. Die Antworten für dessen Interview stammen aus einem angenommenen Umsetzungspaket und dem Angebotssteckbrief.

## Inputs (alle `status: angenommen`)
- `spec/umsetzungspaket` der Customer journey für den Touchpoint „Landingpage“
- `spec/angebotssteckbrief` des Offering Studio
- Ledger: [[design-system-tmh]], [[constitution]], Copy-Notizen unter `30-ledger/copy/`

## Interview-Antworten aus der Spec ableiten (statt den Menschen zu fragen)
| Frage im Skill | Quelle |
|---|---|
| Ziel und Zielgruppe | Umsetzungspaket › Journey/Persona, Touchpoint-Spec › Ziel |
| Angebot, Abschnitte, CTA | Angebotssteckbrief › Kern + USP; Umsetzungspaket › Screens und Klickpfade |
| URL-Name | `eyondhome-<variante>` (kebab-case) |
| Sprache und Sichtbarkeit | immer Deutsch („Du“) und **`noindex, nofollow`** |
| Medien | nur vorhandene Assets aus `design-system/assets/media/` |

Fehlt eine Antwort in der Spec, wird nicht geraten. Das Umsetzungspaket geht mit `status: zurueck` und einer Lückenliste an den Owner.

## Ablauf
1. Im Ordner `quick-landing/` arbeiten. `pnpm install` nur beim ersten Mal.
2. Skill `new-landing-page` mit den abgeleiteten Antworten befolgen. Bevorzugt eine **Folder Page** `pages/eyondhome-<variante>/`.
3. `pnpm validate && pnpm build` laufen lassen, bis beide grün sind.
4. Vorschau: `python3 -m http.server 4173 -d dist` öffnen, dann `http://localhost:4173/eyondhome-<variante>/`.
5. Manifest unter `50-artifacts/landingpage/<YYYYMMDD-HHMM>/manifest.md` anlegen, mit Verweis auf den Seitenpfad.
6. Eine `build`-Lieferung an customer-journey und creative-studio zur Abnahme schicken.

**Nicht** `deploy-landing-page` ausführen. Der Skill veröffentlicht öffentlich auf `go.mobilityhouse.com`.

## Abnahme
- [ ] Jede Kernaussage aus Angebotssteckbrief und Umsetzungspaket ist sichtbar
- [ ] Keine Aussage, die nicht in Ledger oder Spec steht (Preise, Ersparnis, Fristen)
- [ ] Prüfliste aus `docs/design/tmh-design-guideline.md` erfüllt
- [ ] `noindex, nofollow`
- [ ] `pnpm validate` und `pnpm build` grün
