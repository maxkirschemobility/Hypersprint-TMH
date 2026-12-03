# 0005: Feedback-Board als Steuerung der Iteration

- **Status:** angenommen
- **Datum:** 2026-12-01

## Kontext

Im Sprint geben viele Leute gleichzeitig Rückmeldung zu Seiten, die sich stündlich ändern. Rückmeldungen per Chat
gehen verloren, sind ohne Bildschirmbezug schwer zu verstehen und lassen sich nicht priorisieren. Umgesetzt wird
überwiegend mit Coding-Agenten.

## Entscheidung

Rückmeldungen kommen **im Prototyp selbst** an: Das Feedback-Widget nimmt Screenshot, rote/grüne Markierungen
(auch als Koordinaten) und Kommentar auf und speichert sie über `POST /api/feedback` in DynamoDB/S3. `/feedback/` ist
ein Kanban-Board (`new`, `prio`, `progress`, `done`, `rejected`); das Team priorisiert dort.
`scripts/feedback-sync.mjs pull` holt die Prio-Spalte nach `.claude/plans/feedback/`, ein Agent
(`/feedback-abarbeiten`) bearbeitet genau eine Karte (Plan, Freigabe, lokaler Commit), `status … done` schließt sie.
Jede sichtbare Änderung bekommt einen Eintrag im Changelog (`/changelog/`).

## Alternativen

- **Jira/hyperSPRINT-Tickets direkt:** kein Screenshot-Bezug, Medienbruch für Testpersonen.
- **Sammeln im Chat:** keine Priorisierung, kein Status.

## Konsequenzen

- Kurzer Weg von der Beobachtung zur Umsetzung; das Board ist die Wahrheit über „was als Nächstes“.
- Board und Screenshots liegen dauerhaft (`RETAIN`) und sind für alle mit dem Basic-Auth-Passwort sichtbar.
- Der Agent setzt nur um, was freigegeben ist; die Priorisierung bleibt beim Team.
- Die Heatmap (`/feedback/heatmap/`) wertet Markierungen je Seite und Gerätetyp aus.
