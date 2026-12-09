---
description: Änderungen committen und pushen, danach die GitLab-Pipeline prüfen
argument-hint: [optionale Commit-Nachricht]
allowed-tools: Bash(git status:*), Bash(git diff:*), Bash(git log:*), Bash(git add:*), Bash(git commit:*), Bash(git push:*), Bash(glab ci:*), Bash(npm run check:*)
---

Committe und pushe die aktuellen Änderungen. Das gilt als ausdrückliche Aufforderung zu Commit und Push.

1. `git status` und `git diff` ansehen. Nur Dateien stagen, die zur aktuellen Aufgabe gehören. Fremde, schon vorher vorhandene Änderungen (z. B. an `CLAUDE.md`) nicht mitnehmen, sondern kurz erwähnen.
2. `npm run check` ausführen. Bei Fehlern abbrechen und die Fehler melden, nicht committen.
3. Commit-Nachricht im Stil der bisherigen Commits (`git log --oneline -10`, Conventional Commits auf Deutsch). Wenn ein Argument übergeben wurde, dieses als Nachricht nehmen: $ARGUMENTS
4. Mit der vorgegebenen Co-Authored-By-Zeile committen, dann `git push`. Kein Force-Push, kein `--no-verify`.
5. Pipeline prüfen (`glab ci status`, bei fehlender Pipeline kurz warten und `glab ci list` nutzen) und bis zum Ergebnis beobachten. Bei Fehlern direkt beheben, erneut committen, pushen und prüfen. Fix-Commits und Pushes zählen als beauftragt.
6. Am Ende in zwei, drei Sätzen berichten: Commit-Hash, Pipeline-Ergebnis, was nicht mitcommittet wurde.
