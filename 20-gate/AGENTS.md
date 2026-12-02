# 20-gate – Decision Gates (12:40 G1, 16:15 G2)

- `vorlagen/`: eine Datei je Entscheidungsfrage, Template `_templates/vorlage.md`. Einreichen bis 11:45 bzw. 15:45 (`status: eingereicht`).
- `fragen/`: offene Fragen mit Ziel-`gate`. Keine Frage bleibt über ihr Gate hinaus offen. Orchestration (Decision Chaser) macht sie zur Vorlage oder holt die Antwort.
- `entscheidungen/`: Decision Log, append-only. Nie umschreiben, nur per `supersedes` ersetzen. Eine Entscheidung nennt in `changes` jede Ledger-Datei, die sie ändert, im selben Commit.
- Entscheidet im eigenen Rahmen der Lead (`decided-by: <capability>`), sonst `business-steering`. Das Challenge Board berät per `report/challenge`, ohne Veto.
- Die Vorlagen von heute sind aus *Organisation Rev 1* vorbefüllt (`author: agent:seed-…`). Die Owner prüfen und ergänzen sie.
