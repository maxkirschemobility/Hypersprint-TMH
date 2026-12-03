---
description: Oberste Prio-Karte aus dem Feedback-Board planen, nach deiner Freigabe umsetzen (ein Eintrag pro Lauf, lokaler Commit, kein Push)
allowed-tools: EnterPlanMode, ExitPlanMode, Bash(node scripts/feedback-sync.mjs:*), Bash(git status:*), Bash(git diff:*), Bash(git log:*), Bash(git add:*), Bash(git commit:*), Bash(npm run check:*), Read, Edit, Write, Glob, Grep
---

Arbeite genau **eine** Karte aus der Prio-Spalte des Feedback-Boards ab. Gebaut wird erst **nach ausdrücklicher Freigabe des Plans** durch den Nutzer. Das gilt dann als Auftrag zum lokalen Commit, **nicht** zum Push.

1. `node scripts/feedback-sync.mjs pull` ausführen. Die Karten liegen danach in `.claude/plans/feedback/` (`<id>.md` mit Kommentar, Seite, Name; `<id>.jpg` mit rotem Markierungs-Screenshot), Rang 1 = oberste Karte. Gibt es keine, kurz melden und enden.
2. Nimm die Karte mit Rang 1. Lies `.md` und sieh dir den Screenshot mit Read an: Die rote Markierung zeigt die Stelle, der Kommentar sagt, was gemeint ist. Ordne die Stelle der Seite (`seite:`) und der Komponente im Code zu.
3. Ist die Karte unklar oder nicht ohne Rückfrage planbar (Inhalt unbekannt, Geschäftsentscheidung, Widerspruch zum Wiki), setze **nichts** um, lass die Karte in Prio und frag den Nutzer mit konkreter Frage. Dann enden.
4. Plan erstellen, noch nichts ändern: `EnterPlanMode` nutzen, Code lesen, dann einen kurzen Plan schreiben (Ziel laut Karte, betroffene Dateien, geplante Änderung, Tests) und zusätzlich als `.claude/plans/feedback/<id>.plan.md` ablegen. Per `ExitPlanMode` zur Freigabe vorlegen. Lehnt der Nutzer ab oder will Änderungen, Plan anpassen oder die Karte unverändert lassen. **Ohne Freigabe nichts umsetzen**, die Karte bleibt in Prio.
5. Nach Freigabe: `node scripts/feedback-sync.mjs status <id> progress`, den Plan umsetzen (Seitentexte Deutsch, Du-Ansprache, Brand-Guideline; bei Logik/Bugs Test zusammen mit der Änderung, bei Bugs erst Regressionstest).
6. `npm run check`. Bei Fehlern beheben. Gelingt das nicht, Karte zurück auf `prio` (`status <id> prio`), Änderungen nicht committen, Problem melden.
7. Nur die für diese Karte geänderten Dateien stagen (fremde Änderungen nicht mitnehmen), Commit im Stil der bisherigen Commits (Conventional Commits, Deutsch), Nachricht endet mit `Feedback <id>` und der Co-Authored-By-Zeile. **Kein Push.**
8. `node scripts/feedback-sync.mjs status <id> done`.
9. In zwei, drei Sätzen berichten: Karte (Seite, Kommentar), was geändert wurde, Commit-Hash, und dass noch nicht gepusht ist.

Karte für Karte: den Befehl nach jedem Abschluss erneut aufrufen. Ein `/loop` hält nur an, wenn die Freigabe fehlt; dann pausiert er bei der ersten Karte.
