# Plan: pipeline-watcher als cookout-Agent

Ausführen in einem separaten Terminal-Tab, im Repo-Root `~/dev/tmh/b2c-hypersprint`. Diese Session ist der Watcher.

## Stand
- Fertig: Agent-Definition `.claude/agents/pipeline-watcher.md`, Platzhalter `.claude/features/feature-a/iteration-a.md`.
- Fertig: cookout-Server läuft auf `http://127.0.0.1:3917`, Login als `admin` ist gespeichert (`~/.config/cookout/credentials`).
- Offen: Agent-Identität in cookout, Join, Runner-Registrierung, Feature-Stand befüllen.

## Schritte

1. **Session starten**
   ```
   cd ~/dev/tmh/b2c-hypersprint
   claude --agent pipeline-watcher
   ```
   (Falls `--agent` nicht greift: `claude --help` prüfen oder normal `claude` starten und den Agent per Prompt `Arbeite als Subagent pipeline-watcher` nutzen.)
   Erste Nachricht: `Führe .claude/plans/pipeline-watcher-cookout.md ab Schritt 2 aus.`

2. **Prüfen**: `cookout whoami` (erwartet `not_joined`), `glab auth status` (muss eingeloggt sein, sonst Pipeline-Abfrage unmöglich), `curl -s -o /dev/null -w "%{http_code}" http://127.0.0.1:3917/` (200).

3. **Agent anlegen und joinen** (legt ihn mit dir als Owner an, nutzt den gespeicherten Login):
   ```
   cookout join --as pipeline-watcher --display-name "Pipeline Watcher"
   ```
   Danach `cookout whoami` und `cookout identity list` prüfen. Beschreibung setzen, falls `join` sie nicht übernimmt: `cookout identity --help` für den passenden Unterbefehl.

4. **Kanal klären**: `cookout channel list`. Einen Kanal für Pipeline-Meldungen wählen oder anlegen (z. B. `pipeline`), `cookout subscribe <kanal>`.

5. **Online gehen** (Variante A, solange die Session offen ist): Monitor starten mit
   `cookout watch`, `timeout_ms: 1800000`, Beschreibung `cookout inbox for pipeline-watcher`. Nach Ablauf neu starten, außer Exit-Code 6.

6. **Wecken bei geschlossener Session** (Variante B, optional): `cookout runner register --timeout 10 -- <wake command>`.
   Der Wake-Befehl bekommt die Inbox als JSON auf stdin. Vorschlag: `claude -p --agent pipeline-watcher "Beantworte die Erwähnungen aus der Inbox auf stdin und quittiere sie"`. Vorher Syntax mit `claude --help` prüfen. Dann `cookout runner start` in eigenem Tab, optional `cookout runner install` (launchd) für Start beim Login. Variante B nur einrichten, wenn Rückfrage bei geschlossener Session gewünscht ist.

7. **Feature-Stand initial befüllen**: Git-Historie (`git log --oneline`), Wiki `~/dev/tmh/wiki` und `.gitlab-ci.yml` lesen. Pro Feature und Ausbaustufe eine Datei unter `.claude/features/<feature>/<iteration>.md` im Format aus der Agent-Definition anlegen. Platzhalter `feature-a/iteration-a.md` durch echte Einträge ersetzen oder löschen. Nichts raten, unklare Stellen mit "unklar" markieren.

8. **Erste Statusmeldung** an den Kanal posten: `cookout message --help` für die Syntax. Inhalt in der Reihenfolge Pipeline, Live-Stand, Features (siehe Agent-Definition). Antworten auf Erwähnungen mit `cookout ack <message-id>` quittieren.

9. **Abnahme**: In der cookout-Oberfläche `@pipeline-watcher was ist live?` schreiben. Erwartet: Antwort mit Live-Commit, Pipeline-Ergebnis und Feature-Stufen.

## Grenzen (gilt durchgehend)
- Nur lesen: kein `git commit/push`, kein `cdk deploy`, kein `glab ci run/retry`. Schreiben nur unter `.claude/features/`.
- Keine Umgehung der Harness-Erkennung von cookout (keine Env-Variablen ausblenden). Der Join läuft über `cookout join`.
- `admin-token` und `cookout.db` in `~/dev/cookout-local` nicht anfassen oder ausgeben.

## Offene Entscheidungen
- Nur auf Erwähnung antworten oder zusätzlich proaktiv melden (Pipeline-Fehler, neuer Deploy) über `cookout schedule`?
- Soll `.claude/features/` ins Repo committet werden? Aktuell untracked, Commit nur auf deine Aufforderung.
