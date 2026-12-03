# 0004: Wissensbasis als JSON-Startbestand mit Freigabe-Workflow

- **Status:** angenommen
- **Datum:** 2026-12-03

## Kontext

FAQ, Einwände, Briefing und Support-Agent brauchen dieselben Antworten. Das Support-Team soll Einträge auf
`/service/` pflegen und freigeben können, und nur Freigegebenes darf Kund:innen und Installateure erreichen. Früher
lag der Startbestand doppelt (Web und API) und musste per Test synchron gehalten werden.

## Entscheidung

**Eine Quelle:** `apps/api/app/wissen_start.json` ist der Startbestand. Die API liefert ihn über `GET /api/wissen`
aus; mit `HS_WISSEN_BACKEND=aws` sät sie eine leere DynamoDB-Tabelle beim ersten Lesen daraus. Änderungen gehen über
`PUT /api/wissen/{id}` mit Versionsnummer (optimistische Sperre, 409 mit aktuellem Stand). Nur Einträge mit
`status=freigegeben` erreichen Kanäle und KI.

## Alternativen

- **Startbestand im Web und in der API:** doppelte Pflege, Abgleichtest nötig – abgelöst.
- **CMS/Headless-CMS:** zu viel Einrichtung für den Sprint.

## Konsequenzen

- Inhalte im Repo sind versioniert und reviewbar; Änderungen im Betrieb liegen nur in DynamoDB (`RETAIN`).
- Ein späterer Wechsel des Startbestands wirkt nicht auf eine schon gesäte Tabelle: nach dem Test bewusst
  zurücksetzen oder übernehmen.
- Das Web importiert dieselbe Datei direkt (`apps/web/lib/wissensbasis.ts`) und nutzt sie, wenn die API nicht erreichbar ist; ein Test in Web und API stellt sicher, dass es keine zweite Kopie gibt.
