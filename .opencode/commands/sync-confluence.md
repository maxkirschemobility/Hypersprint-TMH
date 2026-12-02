---
description: Confluence ↔ Repo abgleichen (Lieferungen, Vorlagen, Fragen rein; Ledger und Decision Log raus)
---
Lies zuerst `KOMMUNIKATION.md` §3–4 (Ablage und Confluence-Abbildung). Site, Cloud-ID, Space-Key und Seiten-IDs stehen in `team-kit/confluence.md`.

**Confluence → Repo** (Atlassian-MCP):
1. Per CQL alle Seiten im Space mit einem Label `typ-*` finden, die seit dem letzten Commit mit Präfix `sync:` geändert wurden.
2. Je Seite: Page-Properties → Frontmatter, Labels → `type`/`owner`/`status`/`to`, Seitenlinks auf gesyncte Seiten → `[[id]]`, Body → Markdown. Feld `confluence: <page-id>` setzen.
3. Ablage nach Typ: Lieferungen → `10-capabilities/<owner>/lieferungen/`, `status` → `10-capabilities/<owner>/status.md`, `vorlage`/`frage` → `20-gate/…`, `source` → `00-inbox/`. Gleiche `confluence`-ID überschreibt.
4. `entscheidung` und `ledger` werden **nicht** aus Confluence übernommen. Sie entstehen nur hier per `/entscheiden`.

**Repo → Confluence:**
5. `30-ledger/**` → Seitenbaum „Knowledge Ledger“, `20-gate/entscheidungen/**` → „Decision Log“, `60-deliverables/**` → „Deliverables“. Hinweis oben: „Nur lesen, wird aus dem Repo gespiegelt.“

Danach `node scripts/lint.mjs`. Befunde nicht still korrigieren, sondern als `frage` an den Owner melden. Commit `sync: confluence <Datum Uhrzeit>`. Am Ende eine Liste mit neuen, geänderten und fehlerhaften Seiten ausgeben.
