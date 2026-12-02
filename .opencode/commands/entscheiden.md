---
description: Gate-Entscheidung festhalten, Ledger ändern, Sprint Context aktualisieren
---
Halte die Entscheidung zu dieser Vorlage fest: $ARGUMENTS

1. Vorlage aus `20-gate/vorlagen/` lesen, dazu `challenge`-Report, `refs` und betroffene Ledger-Dateien.
2. Kurz zeigen: Frage, Empfehlung, Einwände des Challenge Boards, betroffene Ledger-Dateien.
3. **Fragen:** angenommen, abgelehnt oder vertagt (mit neuem Gate)? Wer hat entschieden? Ohne Antwort eines Menschen nichts festschreiben.
4. `20-gate/entscheidungen/<YYYYMMDD-slug>.md` nach `_templates/entscheidung.md` anlegen. Vorlage auf `entschieden` bzw. `vertagt` setzen.
5. Bei Annahme: Ledger-Dateien gemäß „Was sich bei Annahme im Ledger ändert“ anlegen oder ändern (Template `_templates/ledger.md`), Entscheidung in deren `decisions` und in `changes` eintragen, `30-ledger/index.md` pflegen.
6. `30-ledger/sprint-context.md`: Entscheidung unter „Offen bis zum nächsten Gate“ entfernen.
7. `node scripts/lint.mjs`, dann **ein** Commit `gate: <slug>` mit Entscheidung und Ledger-Änderungen.
