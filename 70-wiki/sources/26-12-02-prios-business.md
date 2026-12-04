---
type: wiki
kind: source
id: 26-12-02-prios-business
owner: orchestration
title: Use Cases und HS-Priorisierung (Prios for Hypersprint, Business)
updated: 2026-12-04
sources: ["[[20261202-quelle-prios-for-hypersprint-business]]"]
---

# Use Cases und HS-Priorisierung (Prios for Hypersprint, Business)

- **Typ:** Dokument (Foliendeck, Text-Extrakt; ein Slide mit Tabelle, Whiteboard-Foto im Anhang als Bild, im Extrakt leer)
- **Datum:** 2026-12-02 (Ordner Day_3; Datum aus Ordner, unbestätigt)
- **Beteiligte:** nicht genannt ("Ergebnis aus dem Whiteboard-Workshop")
- **Raw:** [[20261202-quelle-prios-for-hypersprint-business]] (+ pptx)

## Zusammenfassung

Aus einem Whiteboard-Workshop (Business-Seite) stammt eine **Liste von neun Use Cases**, davon haben **vier HS-Priorität** (Nr. 2, 3, 5, 6), mit **HEMS und V2H als Einstieg** (auf dem Whiteboard als "Entry" markiert). Das Dokument ist die Übertragung durch KI/Mensch aus einem Foto; Unsicherheiten sind am Ende aufgeführt.

## Neue Erkenntnisse

| Nr. | Use Case | Baut auf | HS Prio |
|---|---|---|---|
| 1 | Chargeline BiDi | - | - |
| 2 | HEMS | - | **Prio, Einstieg** |
| 3 | V2H | Chargeline BiDi + HEMS | **Prio, Einstieg** |
| 4 | Tarif only | - | - |
| 5 | H1G uni | HEMS + Tarif | **Prio** |
| 6 | H1G BiDi | Chargeline BiDi + HEMS + Tarif | **Prio** |
| 7 | H2G | Chargeline BiDi + HEMS + Tarif, mit Einspeisung | - |
| 8 | SoMa Upselling | Tarif | - |
| 9 | PV DV | - | - |

- **Löst offenen Punkt aus [[26-12-02-installer-journey-1101]]:** Die dort genannten Offering-Nummern (3, 5, 6) lassen sich damit lesen: **3 = V2H (BiDi-Box + HEMS, ohne Tarif)**, **5 = H1G uni (HEMS + Tarif)**, **6 = H1G BiDi (BiDi-Box + HEMS + Tarif)**. Die Passung ist sehr gut, bleibt aber Interpretation (unbestätigt).
- **Nuance/Widerspruch zu [[26-12-02-installer-journey-1101]]:** Dort wurde (vermutlich von [[valentin-kunkel]]) gesagt, der **Fokus liege auf den Varianten mit Tarif (5 und 6)** und Variante 3 (ohne Tarif) komme nach; hier ist **V2H (3) als Einstieg und Prio** markiert, zusammen mit HEMS (2). Ob beide Aussagen denselben Stand abbilden (Einstieg = erste Kundenansprache, Fokus = Umsatzprodukt), ist offen.
- **Passung zu "vier Produkte Ende Januar verkaufbar"** ([[26-12-02-installer-journey-1101]]): Vier Prio-Use-Cases (2, 3, 5, 6) entsprechen in der Zahl den "vier Produkten". Zuordnung unbestätigt. Roadmap-Stand: [[26-12-01-sprint-artefakte-app]] (31.1./15.2.).
- **Nicht priorisiert:** Chargeline BiDi allein (1), Tarif only (4), **H2G (7, Einspeisung)**, SoMa Upselling (8, Solar-Manager-Bestandskunden mit Tarif), PV DV (9). Konsistent mit "H2G nicht vor Oktober 2027" ([[26-12-02-installer-journey-1101]]) und der Roadmap (Q4). SoMa-Upselling war als Test in [[20261125-quelle-lars-endkunden-hypothesen-test-setups]] (Solarmanager-Upsell) vorgesehen; hier nicht priorisiert.
- **Einordnung:** Alle priorisierten Cases enthalten HEMS. Das deckt sich mit der Aussage im Offering-Team "Wir haben kein Angebot ohne HEMS" ([[26-12-01-ws-offering-review-decide]]).

**Unsicher gelesen (laut Dokument):** "H1G"/"H2G" auf dem Whiteboard, "eventuell V1G/V2G gemeint" (im Wiki als H1G/H2G, siehe [[wiki-glossar]]); "H1G uni" = unidirektional; "PV DV" evtl. PV-Direktvermarktung; "mit Einspeisung" aus "mit injection" übersetzt; Häkchen bei 2, 3, 5, 6; 2 und 3 zusätzlich "Entry".

## Entscheidungen / Zusagen
- **Priorisierung (Ergebnis des Business-Whiteboards):** HS-Prio für HEMS, V2H, H1G uni, H1G BiDi; Einstieg HEMS und V2H. Charakter: Workshop-Ergebnis des Business-Teams, nicht als TMHE-Entscheidung bestätigt.

## Offene Punkte
- Wer war im Whiteboard-Workshop, wann genau, und wie hängt das mit dem Offering-Team zusammen?
- "Entry" = Einstiegsprodukt für Kunden oder erste Entwicklungsstufe?
- Erweitertes Verständnis von "H1G BiDi": BiDi-Hardware, aber unidirektionaler Betrieb (MVP unidirektional, siehe [[26-12-02-installer-journey-1101]]) (unbestätigt).

## Betroffene Seiten
[[26-12-02-installer-journey-1101]], [[26-12-01-ws-offering-review-decide]], [[26-12-01-sprint-artefakte-app]], [[loesungs-themen]], [[hems]], [[bidirektionales-laden]], [[wiki-glossar]], [[hypotheses]]
