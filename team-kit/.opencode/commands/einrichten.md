---
description: Ersteinrichtung – fragt, zu welcher Capability du gehörst, und prüft Confluence- und hyperSPRINT-Zugang
---
Richte das Team-Kit für diese Person ein. Schritt für Schritt, kurz und freundlich:

1. **Wer bist du?** Mit `atlassianUserInfo` den Namen ermitteln. Klappt das nicht, ist der Atlassian-MCP noch nicht angemeldet: Sag der Person, sie soll OpenCode beenden, `opencode mcp auth atlassian` ausführen und `/einrichten` erneut starten. Dann hier aufhören.
2. **Zu welcher Capability gehörst du?** Tabelle aus `capabilities.md` zeigen und die Capabilities vorschlagen, in denen der Name als Lead oder im Team steht. Die Person wählt eine oder mehrere. Ist sie in mehreren, fragen, welche ihre Haupt-Capability ist.
3. **Speichern** in `meine-capability.md` (überschreiben, falls vorhanden):
   ```
   # Meine Capability
   - **Name:** <Name>
   - **Haupt-Capability:** <id>
   - **Weitere:** <id>, <id>
   - **Lead von:** <id oder –>
   ```
4. **Zugänge prüfen:** (a) Confluence: die Seite „Capabilities“ aus `confluence.md` lesen. (b) hyperSPRINT: `search_knowledge` mit einer Testanfrage aufrufen. Schlägt (b) fehl, erklären, dass `HYPERSPRINT_TOKEN` gesetzt sein muss (Agentic enablement fragen).
5. **Abschluss:** Kurz bestätigen, was eingerichtet ist, und die drei wichtigsten Befehle für den Start nennen: `/an-uns`, `/ledger`, `/liefern`. Hinweis: Wechseln der Capability für eine Sitzung geht mit `/team <id>`.
