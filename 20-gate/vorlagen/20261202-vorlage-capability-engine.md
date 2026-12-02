---
type: vorlage
id: 20261202-vorlage-capability-engine
owner: asset-factory
author: agent:claude-code
approved-by: ""
created: 2026-12-02
status: entwurf
gate: 2026-12-03-G1
decided-by: agentic-enablement
consulted: [orchestration, asset-factory]
refs: ["[[20261202-vorlage-was-agenten-allein-entscheiden-duerfen]]", "[[20261202-design-system-quick-landing]]"]
challenge: ""
---

**In einem Satz:** Unser Protokoll (Dateitypen, Status, Rechte) ist komplett beschrieben, aber nichts führt es aus. Eine kleine Capability-Engine soll Statuswechsel erkennen, die zuständige Capability mit ihrem Agenten anstoßen und Lücken als `frage` zurückmelden.

**Entscheidungsfrage:** Bauen wir eine Capability-Engine, die das Protokoll aus [[KOMMUNIKATION]] automatisch ausführt? Wenn ja, in welcher Ausbaustufe bis Freitag?

## Kontext

### Was der Test am 02.12. gezeigt hat

Die Asset Factory hat eine Testseite `quick-landing/pages/eyondhome-test.html` mit dem Skill `new-landing-page` gebaut. Sie liegt nur lokal vor und ist `noindex`. Der reguläre Weg über `/generieren landingpage` wäre sofort abgebrochen:

- `30-ledger/angebot/`, `journeys/`, `touchpoints/` und `copy/` sind leer.
- Keine Lieferung steht auf `angenommen`.

Deshalb hat ein Mensch die Antworten fürs Skill-Interview aus dem Gedächtnis geliefert. Das Ergebnis lässt sich bauen und besteht `pnpm validate` und `pnpm build`. Offen geblieben sind genau die Punkte, die eigentlich andere Capabilities liefern:

| Lücke auf der Testseite | Wer sie liefern müsste | Nachrichtentyp |
|---|---|---|
| Kernaussage, Paket, USP | offering-studio | `spec/angebotssteckbrief` |
| Ziel und Inhalt des Touchpoints Landingpage | customer-journey | `spec/touchpoint` |
| Ziel des CTA „Interesse melden“ (Formular ist im Repo verboten) | customer-journey + tech-foundation | `spec/umsetzungspaket`, `spec/systeme` |
| Hero-Foto mit E-Auto am Haus (gibt es im Design-System nicht) | creative-studio | `spec/umsetzungspaket`, neues Asset |
| Grafik zum Zurückspeisen (vorhandene zeigt nur Smart Charging) | creative-studio | `spec/umsetzungspaket` |
| Darf „Partnerbetrieb installiert“ so auf die Seite? | installer-journey | `spec/uebergaben` |
| Wirkt die Seite bei echten Kund:innen? | validation-lab | `report/insight` |

**Folgerung:** Wo der Ablauf hakt, liegt es nicht am Bauen. Die Lücken werden nicht automatisch sichtbar, und niemand wird angestoßen, sie zu schließen.

### Was schon da ist

| Schicht | Stand |
|---|---|
| Gedächtnis: Repo als Obsidian-Vault, Confluence als Arbeitsort | ✅ vorhanden, `/sync-confluence` |
| Protokoll: Typen, Frontmatter, Status, Rechte | ✅ [[KOMMUNIKATION]], `scripts/lint.mjs` |
| Bauen: Rezepte und Skills | ✅ `40-generators/`, `quick-landing/` |
| **Ausführen: wer reagiert, wenn sich ein Status ändert?** | ❌ fehlt, heute erledigen das Menschen per Zuruf |

## Konzept: die Capability-Engine

### Systembild

```
 Confluence (Teams arbeiten)        Repo = gemeinsames Gedächtnis
        │  /sync-confluence                │
        ▼                                  ▼
 ┌──────────────────────────────────────────────────────────┐
 │ 1. Ereignisquelle   git-Commit nach Sync oder Push       │
 │    → Diff der Frontmatter: welche Datei hat welchen      │
 │      Status gewechselt?                                  │
 ├──────────────────────────────────────────────────────────┤
 │ 2. Router           Trigger-Tabelle (unten):             │
 │    Typ + Status + to → zuständige Capability + Aktion    │
 ├──────────────────────────────────────────────────────────┤
 │ 3. Wächter          lint.mjs + „ohne Spec kein Build“    │
 │    + Rechte-Matrix (§8): Agent darf nur entwurf/frage    │
 ├──────────────────────────────────────────────────────────┤
 │ 4. Capability-Agenten  je Capability ein Agent mit       │
 │    eigenem Skill-Set, schreibt nur in den eigenen Ordner │
 ├──────────────────────────────────────────────────────────┤
 │ 5. Lückenmelder     fehlender Input → `frage` an Owner   │
 │    oder Lieferung `zurueck` mit Lückenliste              │
 └──────────────────────────────────────────────────────────┘
        │                                  │
        ▼                                  ▼
 Board „Was wartet auf wen“        hyperSPRINT: log_progress,
 (_views/an-mich.base)             Feedback-Tickets
```

**Grundsatz:** Die Engine entscheidet nichts. Sie erkennt Ereignisse, stößt den nächsten Schritt an, legt Entwürfe an und meldet Lücken. Freigaben (`uebergeben`, `angenommen`, `entscheidung`, Ledger) setzen weiterhin nur Menschen, so wie in §8 festgelegt.

### Trigger-Tabelle (Router)

| Ereignis | Zuständig | Agent tut automatisch | Mensch tut |
|---|---|---|---|
| `source` neu in `00-inbox/` | orchestration | ordnet zu, schlägt Empfänger-Capabilities vor | bestätigt die Zuordnung |
| `rahmen` → `uebergeben` | offering-studio | legt Entwurf `spec/angebotssteckbrief` an | schärft ihn, setzt `uebergeben` |
| `spec/angebotssteckbrief` → `uebergeben` | customer-journey, installer-journey, creative-studio, service-operations | je ein Entwurf `spec/touchpoint` bzw. `spec/journey` | prüfen, `angenommen`/`zurueck` |
| `spec/touchpoint` → `uebergeben` | creative-studio | Entwurf `spec/umsetzungspaket` mit Copy und Asset-Liste, prüft Assets gegen `design-system/llms.txt` | ergänzt Fotos und Ton, gibt frei |
| `spec/umsetzungspaket` → `uebergeben` | asset-factory | **Vollständigkeitsprüfung** gegen die Interviewfragen des Rezepts; bei Lücken `zurueck` mit Liste | setzt `angenommen` |
| `spec/umsetzungspaket` → `angenommen` | asset-factory | `/generieren <rezept>`, Manifest, `build` als Entwurf | nimmt ab, setzt `uebergeben` |
| `build` → `uebergeben` | Journey-Owner, creative-studio, validation-lab | QA-Agent prüft gegen Spec und Prüfliste; validation-lab legt Testskript-Entwurf an | Abnahme, Testrunde |
| `report/insight` → `uebergeben` | offering-studio, Journeys | je vorgeschlagene Änderung ein Entwurf `vorlage` oder `frage` | entscheiden am Gate |
| `entscheidung` mit `changes` | orchestration | aktualisiert `sprint-context.md`, startet `/drift-check` | – |
| `/drift-check` findet Abweichung | asset-factory | legt Re-Build-Entwurf an | gibt frei |
| `frage` ist kurz vor `gate` noch `offen` | orchestration | erinnert Owner, schlägt `zur-vorlage` vor | antwortet oder macht eine Vorlage daraus |

### Zwei Spuren: Regelspur und Spike-Spur

Der Test am 02.12. war ein **Spike**, also eine schnelle Wegwerf-Probe. Das ist erlaubt und oft sinnvoll, aber er muss als Spike erkennbar bleiben und Wissen zurückgeben.

| | Regelspur | Spike-Spur |
|---|---|---|
| Startet aus | `spec` mit `angenommen` | Zuruf eines Leads |
| Ergebnis liegt in | `50-artifacts/` mit Manifest | nur lokal oder `pages/*-spike-*`, nie im Manifest |
| Darf zum Test mit echten Menschen | ja | nein |
| Pflicht danach | `build`-Lieferung | **Lückenliste**: jede Annahme wird automatisch zur `frage` an die zuständige Capability |

Die Lückenliste ist der eigentliche Nutzen eines Spikes. Der Test hätte damit sieben Fragen an fünf Capabilities erzeugt, siehe die Tabelle oben.

### Capability-Agenten

Jeder Agent ist ein Skill-Bündel aus `capability.md` → „Agenten (Vorschlag)“. Er liest nur: Ledger, Decision Log und Lieferungen mit `to: <eigene-id>`.

| Capability | Agent (Beispiel) | Werkzeuge |
|---|---|---|
| asset-factory | Code Builder, QA Agent | `/generieren`, `new-landing-page`, `edit-landing-page`, `pnpm validate && pnpm build` |
| creative-studio | Copy- und Asset-Agent | `tmh-design-guideline.md`, `design-system/llms.txt` |
| customer-journey | Journey-Agent | Templates `spec-touchpoint`, `spec-journey` |
| validation-lab | Testskript-Agent | `report-insight`-Template, Testplan |
| orchestration | Router und Erinnerer | Sprint Context, Gate-Zeiten |

Neue Agenten richtet agentic-enablement über `anfrage` → `report/agent-setup` ein (30-Minuten-Regel).

### Beispiel: die Landingpage über die Regelspur

1. offering-studio setzt den Angebotssteckbrief „Bidi-Wallbox + SolarManager-HEMS + Flex-Tarif“ auf `uebergeben`.
2. Die Engine legt einen Entwurf `spec/touchpoint` „Landingpage“ bei customer-journey an.
3. customer-journey entscheidet das CTA-Ziel. tech-foundation sagt per `spec/systeme`, wohin die Interessensmeldung geht.
4. creative-studio liefert im Umsetzungspaket Copy, ein Foto (E-Auto am Haus) und die Bidi-Grafik.
5. Die Asset Factory prüft das Paket auf Vollständigkeit, nimmt es an, generiert die Seite mit `generated-from: ledger@<commit>` und liefert `build`.
6. validation-lab testet mit 5–8 Personen. Daraus entsteht ein `report/insight`, daraus eine Vorlage, und am Gate fällt die Entscheidung. Danach meldet `/drift-check` die betroffene Seite zum Neubau.

## Optionen

| Option | Pro | Contra |
|---|---|---|
| A: Weiter manuell (Befehle per Zuruf) | Kein Aufwand | Lücken bleiben unsichtbar, Asset Factory baut auf Annahmen wie am 02.12. |
| B: **Router-Skript + Board + Spike-Lückenliste** | In ~½ Tag baubar (`scripts/route.mjs` liest den Frontmatter-Diff und schreibt Entwürfe und Fragen); passt zum bestehenden Protokoll | Agenten laufen noch per Hand an; Trigger nach dem Sync statt live |
| C: Volle Engine (CI-Job je Push, Agenten laufen automatisch, hyperSPRINT-Anbindung) | Fluss läuft ohne Zuruf | Zu groß für diese Woche; braucht vorher die Entscheidung „was Agenten allein dürfen“ |

## Empfehlung

**Option B bis Do G1, C nur skizzieren.**

1. `scripts/route.mjs` mit der Trigger-Tabelle als Datenstruktur. Läuft nach jedem `/sync-confluence`. Schreibt nur `entwurf` und `frage`.
2. Vollständigkeitsprüfung für `umsetzungspaket` gegen die Interviewfragen in `40-generators/landingpage.md`.
3. Spike-Regel ins Rezept aufnehmen: Spike-Seiten heißen `*-spike-*`, und eine Lückenliste ist Pflicht.
4. Die Lückenliste des Tests vom 02.12. sofort als `frage`-Dateien anlegen, so wie in der Tabelle oben.

> **Annahme:** Die Rechte aus §8 bleiben unverändert. Ob Agenten mehr dürfen, entscheidet [[20261202-vorlage-was-agenten-allein-entscheiden-duerfen]].

## Was sich bei Annahme im Ledger ändert

| Ledger-Datei | Änderung |
|---|---|
| – | Keine Ledger-Änderung. Neu wären `scripts/route.mjs`, ein Abschnitt in [[KOMMUNIKATION]] (Trigger-Tabelle, Spike-Spur) und eine Ergänzung in `40-generators/landingpage.md`. |

## Wenn wir nicht entscheiden

Die Asset Factory baut weiter auf Zuruf und Annahmen. Bis Freitag entstehen Artefakte, die keine angenommene Spec haben und deshalb nicht in den Test mit echten Menschen dürfen.
