---
description: Artefakt aus einem Rezept in 40-generators bauen
---
Baue das Artefakt nach dem Rezept: $ARGUMENTS

1. Rezept aus `40-generators/` lesen. Nur die `inputs` laden: Ledger-Dateien und Lieferungen mit `status: angenommen`, dazu `30-ledger/constitution.md` und `30-ledger/brand/design-system-tmh.md`. Ist ein Input nicht `angenommen`, abbrechen und sagen, was fehlt (ohne Spec kein Build).
2. `git rev-parse --short HEAD` = ledger-Commit. Sind `30-ledger/` oder die Inputs uncommittet, abbrechen.
3. HTML-Artefakte (Landingpage, Klick-Dummy) entstehen in `quick-landing/pages/<name>/`, wie im Rezept beschrieben. Jede Seite trägt `<meta name="generated-from" content="ledger@<commit>">`. `pnpm validate && pnpm build` müssen grün sein. Andere Artefakte (Print, PDF) kommen nach `50-artifacts/<rezept>/<YYYYMMDD-HHMM>/`. **Nie** `deploy-landing-page` ausführen.
4. `manifest.md` nach `_templates/artifact-manifest.md` in `50-artifacts/<rezept>/<YYYYMMDD-HHMM>/`, bei HTML mit `files:` auf die Pfade in `quick-landing/pages/`.
5. Abnahmekriterien des Rezepts und der Umsetzungspakete selbst prüfen und Abweichungen ehrlich ins Manifest schreiben.
6. `build`-Lieferung als `entwurf` in `10-capabilities/asset-factory/lieferungen/` anlegen (an Journey-Owner + creative-studio).
7. Commit `artifact: <rezept> ledger@<commit>`.
