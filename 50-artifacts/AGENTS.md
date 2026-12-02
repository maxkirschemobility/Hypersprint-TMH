# 50-artifacts – gebauter Output

- Nie von Hand bearbeiten. Fehler beheben wir über Ledger, Lieferung oder Rezept und generieren dann neu.
- Struktur: `50-artifacts/<rezept>/<YYYYMMDD-HHMM>/` mit `manifest.md` (Template `_templates/artifact-manifest.md`) und dem Output.
- HTML trägt `<meta name="generated-from" content="ledger@<commit>">` und `<!-- DO NOT EDIT -->`.
- Zur Abnahme und zum Test liefert die Asset Factory eine `build`-Datei in `10-capabilities/asset-factory/lieferungen/`.
