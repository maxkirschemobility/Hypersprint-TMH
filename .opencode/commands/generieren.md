---
description: Artefakt aus einem Rezept in 40-generators bauen
---
Baue das Artefakt nach dem Rezept: $ARGUMENTS

1. Rezept aus `40-generators/` lesen. Nur die `inputs` laden: Ledger-Dateien und Lieferungen mit `status: angenommen`, dazu `30-ledger/constitution.md` und `30-ledger/brand/tokens.json`. Ist ein Input nicht `angenommen`, abbrechen und sagen, was fehlt (ohne Spec kein Build).
2. `git rev-parse --short HEAD` = ledger-Commit. Sind `30-ledger/` oder die Inputs uncommittet, abbrechen.
3. Output nach `50-artifacts/<rezept>/<YYYYMMDD-HHMM>/`. HTML mit `<meta name="generated-from" content="ledger@<commit>">` und `<!-- DO NOT EDIT -->`.
4. `manifest.md` nach `_templates/artifact-manifest.md`.
5. Abnahmekriterien des Rezepts und der Umsetzungspakete selbst prüfen und Abweichungen ehrlich ins Manifest schreiben.
6. `build`-Lieferung als `entwurf` in `10-capabilities/asset-factory/lieferungen/` anlegen (an Journey-Owner + creative-studio).
7. Commit `artifact: <rezept> ledger@<commit>`.
