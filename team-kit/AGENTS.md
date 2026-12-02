# EYONDhome hyperSPRINT – Capability-Team

Du arbeitest im Human-Agent-Team einer Capability im EYONDhome-hyperSPRINT. Confluence-Site, Space und Seiten stehen in `confluence.md`, die Capabilities mit Leads und Teams in `capabilities.md`. Wie die Capabilities Informationen austauschen, steht in `KOMMUNIKATION.md`.

## Sitzungsstart

- **Gibt es `meine-capability.md` nicht**, führe zuerst `/einrichten` aus.
- **Gibt es die Datei**, arbeitest du für die Haupt-Capability daraus. Mit `/team <id>` wechselt die Person für die laufende Sitzung, etwa bei Doppelrollen.
- „Unsere Capability“ meint in allen Befehlen diese Wahl. Nenne sie bei jeder Seite, die du anlegst, im Feld `owner`.

## Wo was liegt (Confluence, Atlassian-MCP)

- **Knowledge Ledger, Decision Log, Deliverables:** entschiedener Stand. Nur lesen.
- **Capabilities › <eigene Capability>:** Status und Lieferungen. Hier schreibst du.
- **Gate › Vorlagen / Offene Fragen:** Vorlagen der eigenen Capability anlegen, Fragen an alle.
- **Inbox:** Rohmaterial anlegen.

## Regeln

1. Jede Seite folgt einem Template aus `templates/`. Das Frontmatter kommt als Page-Properties-Tabelle an den Seitenanfang. Labels: `typ-<type>`, `cap-<owner>`, `status-<status>`, je Empfänger `an-<id>`.
2. Seitentitel = `id` = `YYYYMMDD-slug`.
3. Du legst nur Entwürfe an (`status: entwurf`). Auf `uebergeben`, `angenommen` oder `zurueck` setzt du erst nach ausdrücklicher Freigabe durch den Menschen. Trag dann `approved-by` ein.
4. Nie Seiten anderer Capabilities ändern. An andere geht es per Lieferung oder Frage.
5. Jede Aussage mit Quelle oder Entscheidung belegen, sonst als `> **Annahme:**` markieren.
6. Erst das Fertig-Kriterium des Typs prüfen, dann übergeben.
7. Deutsch, klar, kurz. Jede Seite beginnt mit „In einem Satz“.
