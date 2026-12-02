# EYONDhome Team-Kit (OpenCode)

Damit arbeitet deine Capability mit OpenCode, ohne Git. Alles landet in Confluence. Die Asset Factory synchronisiert es ins gemeinsame Gedächtnis.

## Einrichten (einmalig, ca. 10 Minuten)

1. Ordner entpacken. Alle bekommen dasselbe Zip.
2. Im Ordner `opencode` starten.
3. Bei Confluence anmelden: `opencode mcp auth atlassian` (Browser-Login).
4. Für `/suche` die Umgebungsvariable `HYPERSPRINT_TOKEN` setzen (bekommt ihr von Agentic enablement).
5. `/einrichten` ausführen: Der Agent fragt, zu welcher Capability du gehörst, speichert das lokal und prüft Confluence- und hyperSPRINT-Zugang.
6. Bei Doppelrollen wechselst du für eine Sitzung mit `/team <id>`.

## Befehle

| Befehl | Wofür |
|---|---|
| `/einrichten` | einmalig: Capability wählen, Zugänge prüfen |
| `/team <id>` | Capability für diese Sitzung wechseln (Doppelrollen) |
| `/ledger <thema>` | entschiedenen Stand lesen |
| `/an-uns` | was an uns geht und auf uns wartet |
| `/liefern <was>` | Spec, Check, Report oder Build erstellen und übergeben |
| `/annehmen <seite>` | Lieferung an uns prüfen, annehmen oder zurückgeben |
| `/vorlage <frage>` | Entscheidung fürs nächste Gate vorbereiten |
| `/frage <frage>` | offene Frage an eine Capability |
| `/status` | Status-Seite aktualisieren (vor 16:45) |
| `/inbox <material>` | Rohmaterial ablegen |
| `/suche <frage>` | hyperSPRINT-Wissensbasis durchsuchen |

Wie ein Team den Tag über arbeitet, steht in `ARBEITSWEISE.md`. Wie die Capabilities miteinander reden, steht in `KOMMUNIKATION.md`.
