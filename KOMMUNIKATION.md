# Kommunikation zwischen den Capabilities

Wie die zwölf Human-Agent-Teams Informationen austauschen und welches Format jede Datei hat. Grundlage: *hyperSPRINT Organisation, Rev 1, 2. Dez. 2026*.

> **Kurzform:** Alles, was eine Capability einer anderen gibt, ist **eine Markdown-Datei mit Frontmatter** (in Confluence: eine Seite mit Page-Properties-Tabelle). Der Typ legt den Aufbau fest. Absender, Empfänger und Status stehen im Frontmatter. Es gibt keine Seitenkanäle: Was nicht im gemeinsamen Gedächtnis steht, gilt als nicht übergeben.

---

## 1. Prinzipien (aus den Spielregeln)

1. **Ein gemeinsames Gedächtnis.** Sprint Context und Knowledge Ledger sind die eine Quelle. Menschen und Agenten lesen und schreiben dort.
2. **Ohne Spec kein Build.** Die Asset Factory baut nur aus einer Lieferung mit Status `uebergeben`, die ihr Fertig-Kriterium erfüllt.
3. **Entscheiden bis zum nächsten Gate.** Jede offene Frage hat ein Ziel-Gate. „Vertagen“ geht nur mit Datum.
4. **Agenten schlagen vor, Menschen entscheiden.** Agenten dürfen Entwürfe anlegen (`status: entwurf`). Nur ein Mensch setzt `uebergeben`, `angenommen` oder eine Entscheidung.
5. **Ein Lead spricht für die Capability.** Was eine Capability liefert oder zusagt, gibt der Lead frei.
6. **Ressourcen gegen Ergebnis.** Wer mehr will, stellt eine `anfrage` und nennt das zusätzliche Ergebnis.

---

## 2. Capability-IDs

Diese IDs werden in `from`, `to`, `owner` und `decided-by` verwendet.

| ID | Capability | Ebene | Entscheidet im eigenen Rahmen |
|---|---|---|---|
| `business-steering` | Business Steering | Steuern | Business Case, Prioritäten, Budget, alles außerhalb eines Rahmens |
| `challenge-board` | Challenge Board | Steuern | – (berät ohne Veto) |
| `orchestration` | Orchestration | Steuern | Takt, Agenda, Reihenfolge, Deadlines |
| `offering-studio` | Offering Studio ★ führt | Gestalten | Paketierung, Story, Partner |
| `customer-journey` | Customer journey | Gestalten | Ablauf und Touchpoints der Customer Journey |
| `installer-journey` | Installer journey | Gestalten | Ablauf und Touchpoints der Installer Journey, Partner-Onboarding |
| `creative-studio` | Creative studio | Gestalten | Gestaltung und Tonalität |
| `asset-factory` | Asset Factory | Umsetzen | Technik und Bauweise |
| `validation-lab` | Validation lab | Umsetzen | Testdesign, Testpersonen |
| `service-operations` | Service and operations | Umsetzen | Prozesse, Service-Level, Betreibbarkeit |
| `agentic-enablement` | Agentic enablement | Befähigen | Tools, Agenten-Standards, Wiederverwendung |
| `tech-foundation` | Tech Foundation | Befähigen | Systeme, Datenquellen, Schnittstellen |

Steckbrief je Capability: `10-capabilities/<id>/capability.md`.

---

## 3. Wo was liegt

| Ort (Repo) | Confluence-Seitenbaum | Inhalt | Schreibt |
|---|---|---|---|
| `00-inbox/` | Inbox | Rohmaterial: Transkripte, Interviews, Mails, Uploads | alle |
| `10-capabilities/<id>/` | Capabilities › <Name> | `capability.md`, `status.md`, `lieferungen/` | nur diese Capability |
| `20-gate/vorlagen/` | Gate › Vorlagen | Entscheidungsvorlagen für ein Decision Gate | Vorlagen-Owner |
| `20-gate/fragen/` | Gate › Offene Fragen | Fragen, die bis zu einem Gate geklärt sein müssen | alle |
| `20-gate/entscheidungen/` | Gate › Decision Log | Entscheidungen (append-only) | Orchestration nach dem Gate |
| `30-ledger/` | Knowledge Ledger | entschiedener Stand: Angebot, Personas, Journeys, Touchpoints, Copy, Brand, Systeme | nur über eine Entscheidung |
| `30-ledger/sprint-context.md` | Sprint Context | Tag, Prioritäten, nächste Gates, Blocker | Orchestration |
| `40-generators/` | – | Bau-Rezepte der Asset Factory | Asset Factory |
| `50-artifacts/` | – | gebaute Artefakte (Klick-Dummy, Landingpage, Print) | nur durch Generierung |
| `60-deliverables/` | Deliverables | D1–D10: Owner, Zuarbeit, Stand v1/final | Owner des Deliverables |
| `70-wiki/` | – | Aufbereitetes Wissen aus Vorbereitung und Sprint: Quellen-Zusammenfassungen, Personen, Konzepte, Hypothesen, offene Fragen, Research. Kein entschiedener Stand (das ist `30-ledger/`) | Orchestration |

Die Teams arbeiten in Confluence. Die Asset Factory synchronisiert mit `/sync-confluence` in dieses Repo. Der Knowledge Ledger und der Decision Log werden schreibgeschützt nach Confluence gespiegelt.

---

## 4. Gemeinsames Format aller Dateien

### Frontmatter (Pflicht für jeden Typ)

```yaml
---
type: <typ>                 # siehe Abschnitt 5
id: 20261202-kurzer-slug    # = Dateiname ohne .md, in Confluence = Seitentitel
owner: <capability-id>      # wer verantwortet die Datei
author: <name> | agent:<agent-name>
created: 2026-12-02
status: <status>            # Werte je Typ, siehe Abschnitt 6
---
```

Je nach Typ kommen dazu: `from`, `to`, `deliverable`, `gate`, `due`, `decided-by`, `refs`, `sources`.

### Regeln

- **Dateiname / Seitentitel:** `YYYYMMDD-slug`, Kleinbuchstaben, Bindestriche. Ausnahmen mit festem Namen: `capability.md`, `status.md`, `sprint-context.md`, Deliverables `D01-…` bis `D10-…`.
- **Links:** `[[id]]` ohne Pfad. In YAML immer in Anführungszeichen: `refs: ["[[20261202-angebot-v2]]"]`. In Confluence ein normaler Seitenlink, den der Sync in `[[…]]` umwandelt.
- **Belege:** Jede inhaltliche Aussage verweist auf eine Quelle (`sources`) oder eine Entscheidung. Was nicht belegt ist, wird als Annahme markiert: `> **Annahme:** …`.
- **Eine Sache pro Datei.** Lieber drei kleine Lieferungen als ein Sammeldokument.
- **Kopf jeder Datei:** eine Zeile `**In einem Satz:** …`, damit Menschen und Agenten nicht alles lesen müssen.
- **Zeiten** als `Mi 12:40` (Gate) oder ISO-Datum. Gates: `G1` = 12:40, `G2` = 16:15, z. B. `gate: 2026-12-03-G1`.
- **Sprache:** Deutsch, kurz, Fachbegriffe wie im Ledger (`30-ledger/`).

### Confluence-Abbildung

| Markdown | Confluence |
|---|---|
| Frontmatter | Page-Properties-Makro als erste Zeile der Seite |
| `type`, `owner`, `status` | zusätzlich als Labels: `typ-<type>`, `cap-<owner>`, `status-<status>` |
| `to` | Label `an-<capability-id>` je Empfänger. So findet jedes Team per Label, was an es geht |
| `[[id]]` | Seitenlink |

---

## 5. Nachrichtentypen

### 5.1 Lieferungen (eine Capability übergibt einer anderen)

Eine Lieferung **ist** die Übergabe. Es gibt keine separate „Übergabe-Datei“: `from`, `to` und `status` stehen im Frontmatter der Lieferung selbst.

| `type` | `kind` | Von → An | Fertig, wenn … | Template |
|---|---|---|---|---|
| `rahmen` | – | business-steering → offering-studio | Steht im Decision Log, Offering Studio hat bestätigt | `rahmen.md` |
| `spec` | `angebotssteckbrief` | offering-studio → customer-journey, installer-journey, creative-studio, service-operations | Kern, Preislogik, USP, Partner auf einer Seite | `spec-angebotssteckbrief.md` |
| `spec` | `uebergaben` | customer-journey ↔ installer-journey (gemeinsam) | Jede Übergabe hat Auslöser, Inhalt und Verantwortliche | `spec-uebergaben.md` |
| `spec` | `journey` | customer-journey, installer-journey → service-operations | Jeder Schritt ist als „betreibbar“ oder „Lücke“ markiert | `spec-journey.md` |
| `spec` | `touchpoint` | customer-journey, installer-journey → creative-studio | Ziel, Botschaft, Inhalte und Kanal je Touchpoint | `spec-touchpoint.md` |
| `spec` | `umsetzungspaket` | Journey + creative-studio (gemeinsam) → asset-factory | Asset Factory kann ohne Rückfrage bauen | `spec-umsetzungspaket.md` |
| `spec` | `preislogik` | offering-studio → asset-factory | Formeln und Beispielwerte geprüft | `spec-preislogik.md` |
| `spec` | `systeme` | tech-foundation → asset-factory | Asset Factory weiß, welche Daten echt sind und welche simuliert | `spec-systeme.md` |
| `build` | – | asset-factory → Journey-Owner + creative-studio (Abnahme) und → validation-lab | Abgenommen; läuft auf dem Testgerät, QA bestanden | `build.md` |
| `check` | `umsetzbarkeit` | asset-factory, service-operations → tech-foundation → offering-studio | Jede Funktion ist „machbar“, „mit Workaround“ oder „Lücke“ | `check.md` |
| `check` | `betreibbarkeit` | service-operations → offering-studio | Jeder Journey-Schritt bewertet, Lücken benannt | `check.md` |
| `report` | `insight` | validation-lab → offering-studio, customer-journey, installer-journey | Jede Zeile: Erkenntnis · Beleg · vorgeschlagene Änderung | `report-insight.md` |
| `report` | `challenge` | challenge-board → business-steering | Einwand · Evidenz · Empfehlung, vor dem Gate | `report-challenge.md` |
| `report` | `agent-setup` | agentic-enablement → anfragende Capability | Läuft mit Sprint Context, in 30 Minuten | `report-agent-setup.md` |

### 5.2 Steuerung (Entscheiden und Takten)

| `type` | Zweck | Wer schreibt | Template |
|---|---|---|---|
| `vorlage` | Entscheidung vorbereiten: Frage, Optionen, Empfehlung, Ziel-Gate | Vorlagen-Owner (Capability) | `vorlage.md` |
| `entscheidung` | Ergebnis eines Gates oder einer Entscheidung im eigenen Rahmen | Orchestration bzw. Lead | `entscheidung.md` |
| `frage` | Offene Frage mit Ziel-Gate. Muss bis dahin beantwortet oder zur Vorlage werden | alle | `frage.md` |
| `anfrage` | Ressourcen gegen Ergebnis (an business-steering) oder Agenten-Setup (an agentic-enablement) | alle | `anfrage.md` |
| `status` | Aktueller Stand einer Capability, kein Log | jede Capability | `status.md` |

### 5.3 Gedächtnis und Output

| `type` | Zweck | Template |
|---|---|---|
| `source` | Rohmaterial in `00-inbox/`, unverändert | `source.md` |
| `ledger` | Entschiedener Stand, ein Thema pro Datei | `ledger.md` |
| `deliverable` | D1–D10: Owner, Zuarbeit, Stand | `deliverable.md` |
| `capability` | Steckbrief | `capability.md` |
| `recipe` / `artifact` | Bau-Rezept und Manifest des gebauten Artefakts | `recipe.md`, `artifact-manifest.md` |

---

## 6. Status-Lebenszyklen

**Lieferungen** (`rahmen`, `spec`, `build`, `check`, `report`):

```
entwurf ──► uebergeben ──► angenommen
                │
                └──► zurueck (mit Begründung im Abschnitt „Rückmeldung“) ──► entwurf
```

- `entwurf`: Darf ein Agent anlegen.
- `uebergeben`: Setzt der Lead des Absenders. Das Fertig-Kriterium ist erfüllt.
- `angenommen` / `zurueck`: Setzt der Empfänger. Bei gemeinsamen Übergaben setzen es alle Empfänger.
- Eine neue Version ist eine neue Datei mit `supersedes: "[[alte-id]]"`. Die alte bekommt `status: ersetzt`.

**Vorlage:** `entwurf → eingereicht (bis 11:45 bzw. 15:45) → challenged → entschieden | vertagt (mit neuem gate)`

**Entscheidung:** `angenommen | abgelehnt | vertagt` (append-only, nie überschreiben)

**Frage:** `offen → beantwortet | zur-vorlage` (mit Link auf die Vorlage)

**Anfrage:** `offen → zugesagt | abgelehnt`

---

## 7. Der Weg zur Entscheidung

```
frage / Lieferung mit Lücke
        │
        ▼
vorlage (owner, gate, decided-by)          ← bis 11:45 bzw. 15:45 eingereicht
        │
        ▼
Challenge-Fenster 11:45 → report/challenge  ← challenge-board, berät ohne Veto
        │
        ▼
Decision Gate 12:40 / 16:15 → entscheidung  ← business-steering (oder Lead im eigenen Rahmen)
        │
        ├─► 30-ledger/ wird im selben Commit aktualisiert (Feld `changes`)
        └─► orchestration aktualisiert sprint-context.md
```

- **Im eigenen Rahmen** entscheidet der Lead direkt. Er schreibt trotzdem eine `entscheidung` mit `decided-by: <eigene-id>`, damit der Ledger nachvollziehbar bleibt.
- **Außerhalb des Rahmens** (Preis, Scope, Budget, Konflikte zwischen Capabilities) geht es ans Gate mit `decided-by: business-steering`.
- **Ledger-Änderungen** gibt es nur mit einer Entscheidung, die sie in `changes` auflistet.

---

## 8. Was Agenten dürfen

| Aktion | Agent | Mensch (Lead) |
|---|---|---|
| Lesen: Ledger, Decision Log, Lieferungen an die eigene Capability | ✅ | ✅ |
| Entwurf anlegen oder ändern im eigenen Capability-Bereich | ✅ | ✅ |
| Rohmaterial in die Inbox legen | ✅ | ✅ |
| `frage` anlegen | ✅ | ✅ |
| Status `uebergeben`, `angenommen`, `zurueck` setzen | ❌ (nur vorschlagen) | ✅ |
| `entscheidung` schreiben, Ledger ändern | ❌ | ✅ (Orchestration nach Gate) |
| Fremde Capability-Bereiche ändern | ❌ | ❌ (stattdessen Lieferung oder Frage an sie) |

Jede von einem Agenten erzeugte Datei trägt `author: agent:<name>`. Der Mensch, der sie freigibt, wird in `approved-by` eingetragen.

---

## 9. Beispiel: vom Angebot zum Klick-Dummy

1. `offering-studio` legt `10-capabilities/offering-studio/lieferungen/20261202-angebotssteckbrief-v2.md` an: `type: spec`, `kind: angebotssteckbrief`, `to: [customer-journey, installer-journey, creative-studio, service-operations]`, Status `uebergeben`.
2. `customer-journey` liefert `…/20261202-touchpoint-landingpage.md` (`kind: touchpoint`, `refs: ["[[20261202-angebotssteckbrief-v2]]"]`) an `creative-studio`.
3. Im Pairing entsteht `…/20261202-umsetzungspaket-endkunde.md` (`kind: umsetzungspaket`, `owner: customer-journey`, `co-owner: creative-studio`, `to: [asset-factory]`).
4. `asset-factory` setzt `angenommen` oder `zurueck` mit Liste der Lücken. Danach legt sie `40-generators/klick-dummy-endkunde.md` an, generiert und liefert `build` zur Abnahme.
5. `validation-lab` testet und liefert einen `report` vom Typ `insight`. Jede vorgeschlagene Änderung wird zur `vorlage` oder geht als `frage` an den Owner.
