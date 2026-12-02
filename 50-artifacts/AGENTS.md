# 50-artifacts – Manifeste der gebauten Artefakte

- Nie von Hand bearbeiten. Fehler behebt man über Ledger, Lieferung oder Rezept und generiert dann neu.
- **HTML-Artefakte** (Landingpage, Klick-Dummy) liegen als Quelltext in `quick-landing/pages/<name>/`, weil Validator und Build sie dort erwarten. Hier steht nur das Manifest.
- **Andere Artefakte** (Print, PDF, Dashboards) liegen hier: `50-artifacts/<rezept>/<YYYYMMDD-HHMM>/` mit Output und `manifest.md`.
- Jedes Manifest folgt `_templates/artifact-manifest.md` und nennt Rezept, Ledger-Commit und Dateien.
- Zur Abnahme und zum Test liefert die Asset Factory eine `build`-Datei in `10-capabilities/asset-factory/lieferungen/`.
