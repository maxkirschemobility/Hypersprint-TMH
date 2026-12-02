---
description: Prüfen, welche Artefakte hinter Ledger oder Lieferungen zurückliegen
---
1. Für jedes `50-artifacts/**/manifest.md`: `git diff --stat <base_commit> HEAD` auf die `inputs` des Rezepts.
2. Betroffene Artefakte inhaltlich gegen den aktuellen Ledger prüfen.
3. Tabelle: Artefakt | Stand | veraltet? | konkrete Widersprüche | Empfehlung.
Nur berichten, nichts ändern.
