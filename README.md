# EYONDhome hyperSPRINT – gemeinsames Gedächtnis

Git-Repo und Obsidian-Vault der zwölf Capabilities. Hier liegen Sprint Context, Knowledge Ledger, Decision Log, Lieferungen, Deliverables und die von der Asset Factory gebauten Artefakte.

- **Wie ein Team arbeitet:** [ARBEITSWEISE.md](ARBEITSWEISE.md)
- **Wie wir kommunizieren:** [KOMMUNIKATION.md](KOMMUNIKATION.md) (Nachrichtentypen, Formate, Status, Rechte)
- **Regeln für Agenten:** [AGENTS.md](AGENTS.md) plus je Ordner eine `AGENTS.md`
- **Templates:** `_templates/`
- **Aufbereitetes Wissen (Vorbereitung und Sprint):** `70-wiki/`, Einstieg [[wiki-index]]; Rohmaterial dazu in `00-inbox/`
- **Obsidian-Views:** `_views/*.base` (Gate, Lieferungen, An mich, Decision Log, Deliverables)
- **Team-Kit für OpenCode + Confluence:** `team-kit/` bzw. `team-kit.zip`
- **Prüfen:** `node scripts/lint.mjs`

## Das Prinzip

```
Teams (OpenCode → Confluence)                      Asset Factory (dieses Repo)
───────────────────────────────                    ──────────────────────────────────────────
Lieferungen, Vorlagen, Fragen  ── /sync-confluence ──►  10-capabilities, 20-gate, 00-inbox
                                                         │
                                          Gate 12:40 / 16:15 → /entscheiden → 30-ledger
                                                         │
Abnahme per /annehmen  ◄── build-Lieferung ◄── /generieren (quick-landing) ◄── angenommene Specs
```

- Alles, was eine Capability einer anderen gibt, ist **eine Seite nach Template**. Was nicht als Seite existiert, gilt als nicht übergeben.
- **Agenten schreiben Entwürfe, Menschen entscheiden:** Übergeben, annehmen und entscheiden darf nur ein Lead.
- **Ohne Spec kein Build:** Die Asset Factory baut nur aus angenommenen Lieferungen.
- **Entscheiden bis zum nächsten Gate:** Jede offene Frage hat ein Ziel-Gate.

## Arbeitsweise eines Capability-Teams

Ein Team besteht aus einem Lead, ein bis zwei Leuten und deren Agenten in OpenCode. Es hat drei Aufgaben: **lesen**, was entschieden ist und was an das Team geht; **liefern**; **Entscheidungen einfordern**, wenn etwas blockiert.

| Zeit | Was das Team tut | Befehl |
|---|---|---|
| 10:00 Kickoff | Hören, was heute entschieden werden muss | – |
| 10:15 | Lagebild | `/ledger`, `/an-uns` |
| 10:30–11:45 | Lieferungen erarbeiten, Eingänge annehmen oder zurückgeben | `/liefern`, `/annehmen`, `/suche` |
| bis 11:45 | Was wir nicht selbst entscheiden dürfen, als Vorlage einreichen | `/vorlage` |
| 11:45 | Challenge-Fenster (Vorlagen-Owner) | – |
| 12:40 Gate I | Lead vertritt die Vorlage, Business Steering entscheidet | – |
| 14:00 Kickoff | Entscheidungen übernehmen, Pairing und Übergaben an die Asset Factory | – |
| 14:15–16:15 | wie vormittags, Vorlagen für Gate II bis 15:45 | `/liefern`, `/vorlage`, `/frage` |
| bis 16:45 | Status aktualisieren | `/status` |

**Rollen:**
- **Lead:** gibt frei, vertritt Vorlagen am Gate und entscheidet im eigenen Rahmen.
- **Teammitglieder:** arbeiten jeweils mit ihrem Agenten an *einer* Lieferung.
- **Agenten:** lesen, recherchieren, schreiben Entwürfe, prüfen Fertig-Kriterien. Sie setzen nie einen Status.

**Nie:** Nebenkanäle als Übergabe nutzen, Seiten anderer Teams bearbeiten, selbst bauen oder veröffentlichen.

### Beispiel: Customer journey am Nachmittag

1. **Lagebild.** Tabea startet OpenCode im Team-Kit-Ordner und gibt `/an-uns` ein. Der Agent meldet: „Angebotssteckbrief v2 vom Offering Studio ist übergeben und wartet auf eure Annahme.“
2. **Eingang prüfen.** Mit `/annehmen angebotssteckbrief-v2` prüft der Agent das Fertig-Kriterium („Kern, Preislogik, USP, Partner auf einer Seite“) und meldet, dass die Partner fehlen. Tabea entscheidet, ihn zurückzugeben. Der Agent trägt die Lücke ein, und das Offering Studio sieht es in seinem `/an-uns`.
3. **Selbst liefern.** Tabea arbeitet trotzdem weiter: `/liefern Touchpoint-Spec Landingpage`. Der Agent liest Steckbrief und Ledger, sucht mit `/suche` nach Einwänden aus den Interviews und füllt das Template aus. Der Reviewer-Agent findet zwei Behauptungen ohne Quelle, die als Annahme markiert werden. Tabea liest gegen und sagt „übergeben“. Die Seite geht an das Creative studio.
4. **Pairing.** Mit Fabi (Creative studio) arbeitet Tabea an *einer* Seite, dem Umsetzungspaket Endkund:in. Fabis Agent schreibt das Copy-Deck, Tabeas Agent die Klickpfade. Am Ende sagen beide Leads „übergeben“, und das Paket geht an die Asset Factory.
5. **Blocker melden.** Ob der Flex-Bonus pro Stunde oder pro kWh angezeigt wird, entscheidet nicht die Customer journey. Also `/frage` an das Offering Studio mit Gate G2. Bis dahin arbeitet das Team mit der Annahme weiter.
6. **Abnehmen.** Später kommt ein `build` von der Asset Factory. Mit `/annehmen` klickt das Team den Klick-Dummy gegen das eigene Umsetzungspaket durch und nimmt ihn ab oder gibt ihn mit Lückenliste zurück.
7. **Status.** Um 16:40 stellt der Agent mit `/status` den Stand aus Confluence zusammen, Tabea ergänzt einen Satz.

Mehr dazu in [ARBEITSWEISE.md](ARBEITSWEISE.md).

## Befehle und Skills

### Team-Kit: für alle Capability-Teams (`team-kit/`, arbeitet in Confluence)

| Befehl | Was er tut | Wer |
|---|---|---|
| `/einrichten` | Einmalig: fragt, zu welcher Capability man gehört, speichert das lokal in `meine-capability.md` und prüft die Zugänge zu Confluence und hyperSPRINT | alle |
| `/team <id>` | Capability für diese Sitzung wechseln (Doppelrollen) | alle |
| `/ledger <thema>` | Liest den entschiedenen Stand (Ledger, Decision Log) und fasst ihn mit Links zusammen. Ohne Thema zeigt er Index und Sprint Context | alle |
| `/an-uns` | Was an uns geht: Lieferungen, die auf Annahme warten, offene Fragen an uns, eigene Lieferungen, die zurückkamen | alle |
| `/liefern <was>` | Lieferung (Spec, Check, Report, Build) nach Template erstellen, vom Reviewer prüfen lassen, als Entwurf anlegen. Übergabe erst nach Freigabe | Team, Lead gibt frei |
| `/annehmen <seite>` | Lieferung an uns gegen ihr Fertig-Kriterium prüfen, dann annehmen oder mit Lückenliste zurückgeben | Lead |
| `/vorlage <frage>` | Entscheidung fürs nächste Gate vorbereiten. Prüft auch, ob wir im eigenen Rahmen selbst entscheiden dürfen | Lead |
| `/frage <frage>` | Offene Frage an die zuständige Capability, mit Ziel-Gate | alle |
| `/status` | Status-Seite aktualisieren (nur aktueller Stand) | Lead, bis 16:45 |
| `/inbox <material>` | Rohmaterial unverändert in die Inbox legen | alle |
| `/suche <frage>` | hyperSPRINT-Wissensbasis durchsuchen | alle |
| Agent `reviewer` | Wird von `/liefern` aufgerufen. Prüft Frontmatter, Fertig-Kriterium, Widersprüche zum Ledger, fehlende Quellen, Größe | automatisch |

### Asset Factory: in diesem Repo (`.opencode/commands/`)

| Befehl | Was er tut |
|---|---|
| `/sync-confluence` | Holt Team-Seiten anhand ihrer Labels ins Repo und spiegelt Ledger, Decision Log und Deliverables schreibgeschützt nach Confluence. Läuft vor jedem Gate (11:30, 15:30) und nach dem Tagesabschluss |
| `/entscheiden <vorlage>` | Nach dem Gate: Entscheidung festhalten, Ledger im selben Commit ändern, Sprint Context aktualisieren |
| `/generieren <rezept>` | Artefakt nach Rezept in `40-generators/` bauen, nur aus angenommenen Lieferungen. Danach Validate und Build, Manifest und eine `build`-Lieferung zur Abnahme |
| `/drift-check` | Meldet, welche Artefakte hinter dem Ledger zurückliegen. Ändert nichts |

**Rezepte** (`40-generators/`): `landingpage`, `klick-dummy-endkunde`, `klick-dummy-installateur`.

### `quick-landing/`: Seitenbau mit dem TMH-Design-System

Den Agenten **im Ordner `quick-landing/`** starten. Prüfen mit `pnpm validate && pnpm build`, Vorschau mit `python3 -m http.server 4173 -d dist`.

| Skill | Was er tut | Im Sprint |
|---|---|---|
| `new-landing-page` | neue Seite über ein kurzes Interview, im TMH-Design-System | ✅ über die Rezepte; die Antworten kommen aus der Spec |
| `edit-landing-page` | bestehende Seite nach den Design-Regeln ändern | ✅ für Fixes nach Abnahme oder Test |
| `deploy-landing-page` | PR, Review, nach dem Merge öffentlich auf `go.mobilityhouse.com` | ❌ **nicht nutzen** |

### Aus dem hyperSPRINT-Setup

| Befehl | Was er tut | Relevanz |
|---|---|---|
| `/search` | Wissensbasis durchsuchen | ✅ |
| `/feedback`, `/sprint-status` | Feedback-Ticket holen, Sprint-Kontext anzeigen | bei Bedarf |
| `/feature`, `/build`, `/review`, `/improve`, `/next-ticket`, `/ship` | Entwicklungs-Workflows für eine Next.js-App | ❌ nicht für die Vault-Arbeit |

## Ordner

| Ordner | Inhalt |
|---|---|
| `00-inbox/` | Rohmaterial |
| `10-capabilities/<id>/` | Steckbrief, Status, Lieferungen je Capability |
| `20-gate/` | Vorlagen, offene Fragen, Decision Log |
| `30-ledger/` | Knowledge Ledger und Sprint Context |
| `40-generators/` | Bau-Rezepte der Asset Factory |
| `50-artifacts/` | Manifeste der gebauten Artefakte (nicht von Hand bearbeiten) |
| `60-deliverables/` | D1–D10 |
| `quick-landing/` | TMH-Design-System, Seiten-Quelltext, Validator, Build |
| `team-kit/` | OpenCode-Setup für die Teams |

## Einrichten

**Teams:** Alle bekommen dasselbe `team-kit.zip`. Entpacken, `opencode` starten, `opencode mcp auth atlassian` ausführen, `HYPERSPRINT_TOKEN` setzen. Danach `/einrichten`: Der Agent fragt nach der Capability und prüft die Zugänge. Wechseln geht mit `/team <id>`.

**Vor dem Verteilen (einmalig, Asset Factory):** Site, Cloud-ID, Space-Key und Seiten-IDs in `team-kit/confluence.md` eintragen und das Zip neu packen.

**Asset Factory:** Im Repo-Root `opencode` starten und `opencode mcp auth atlassian` ausführen. Für den Seitenbau einmalig `cd quick-landing && pnpm install`.
