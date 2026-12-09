---
type: wiki
kind: concept
id: mispel
owner: orchestration
title: MiSpeL
updated: 2026-11-24
sources: ["[[20261117-quelle-kaethe-produkt-kundenbeduerfnisse-2]]", "[[20261020-quelle-research-foundation-b2c-installateur-gtm]]", "[[20261117-quelle-prep-meeting]]", "[[20261008-quelle-intro-briefing]]", "[[20261123-quelle-prep-lars]]"]
---

# MiSpeL (BNetzA-Festlegung zu Speichern und Ladepunkten)

Schreibweise in den Quellen: "MiSpeL" (Bericht, BNetzA), im Wiki früher "MiSPEL". Die Langform wird im Bericht nicht ausgeschrieben; `research/05` nennt "Marktintegration von Speichern und Ladepunkten" (dort ohne Primärbeleg). Alle Aussagen unten aus [[2026-10-20-research-foundation]], sofern nicht anders markiert. Kein Rechtsrat.

## Definition (Fakt)

Finale Festlegung der Bundesnetzagentur, **Az. 618-25-02, beschlossen 2026-10-01**. Sie regelt Mengenabgrenzung und Ansprüche auf Umlagereduzierung bzw. Marktprämie, wenn Speicher und Ladepunkte (auch bidirektionale) Strom aus dem Netz **und** aus erneuerbaren Quellen mischen. Sie ist **keine universelle V2G-Zulassung** und behandelt Netzentgelte nicht unmittelbar ([[bidi-steuern-und-netzentgelte]]).

- Verfahren eröffnet 2025-07-31; Konsultation der Eckpunkte 2025-09-18 (nicht 09-19), Stellungnahmefrist 2025-10-24.
- **Nicht** BK6-24-210: Das ist MaBiS-Hub (Bilanzierung), ein eigenes Verfahren.

## Die drei Optionen

| Option | Kern | Wichtigste Grenze |
|---|---|---|
| **Ausschließlichkeit** | Bisheriger Pfad für Speicherstrom ausschließlich aus Erneuerbaren bleibt | Kein Freibrief, Netzstrom zu laden und alles als EEG-Strom abzurechnen |
| **Abgrenzung** | Viertelstündliche eichrechtskonforme Messung von Bezug/Einspeisung, rechnerische Zuordnung (Speichervorrang je Viertelstunde, nicht physische Rückverfolgung); monatlich berechnet, jährlich aggregiert | Standardfälle brauchen zusätzliche Speicher-/Ladepunktmessung; vereinfachte Fälle mit nur Netzanschlusszähler nicht auf jedes EFH übertragbar |
| **Pauschal** | Pauschale Bestimmung förder-/saldierungsfähiger Mengen für kleine Solaranlagen: bis 30 kWp, gleicher Betreiber, Fördergrenze 500 kWh je kW und Jahr | Viertelstunden-Netzanschlussmessung bleibt nötig ("pauschal" heißt nicht "ohne Smart Meter"); **Beihilfevorbehalt** |

Ein als "V2H" vermarktetes Setup kann im MiSpeL-Sinn trotzdem ein bidirektionaler Ladepunkt sein, wenn gleichzeitige Netzeinspeisung technisch nicht ausgeschlossen ist. Eine Software-Einstellung "nur Haus versorgen" reicht ohne technischen Nachweis nicht als Ausschluss (Interpretation des Berichts).

## Zeitliche Einordnung (für Launch-Planung zentral)

| Punkt | Stand 2026-10-20 |
|---|---|
| Wirkung | Tenor Ziff. 8: "mit der Bekanntgabe". Amtsblatt 2026-10-07 nennt Zustellfiktion nach zwei Wochen (am Stichtag noch nicht abgelaufen). Wirksamkeit je Beteiligtem **vor Rechtsanspruch prüfen** |
| Übergang bis **2027-09-30** | Ansprüche nur mit **Einverständnis von VNB und MSB** |
| Nach 2027-09-30 | VNB/MSB müssen die Inanspruchnahme ermöglichen; bedeutet nicht, dass jede IT-Umsetzung schon läuft |
| Pauschaloption | Anwendbar frühestens ab Monat nach EU-Beihilfegenehmigung (§ 19 Abs. 3c EEG). Genehmigung am Stichtag **nicht belegt** (betrifft Marktprämie **und** pauschale Umlagesaldierung) |
| Praxis | Keine bundesweite Liste bereiter VNB/MSB; Zustimmung in einem Netzgebiet gilt nicht für den Einzelfall |

## Marktrollen (wer muss was klären)

Anlagenbetreiber (Anspruch, Zuordnung), Netznutzer/Lieferant (Umlagereduzierung, Weitergabe), Direktvermarkter/BKV (gesonderte Bilanzierung im Marktprämienpfad), VNB (Einverständnis), MSB (Messung, Einverständnis), Aggregator/HEMS (keine gesetzliche Sonderrolle; Rollen, Steuerprioritäten, Datenschutz vertraglich festlegen). Offene Frage des Berichts je Rolle: wer trägt Prognose-/Bilanzierungs-/Abrechnungsfehler, wer gibt den Vorteil an den Haushalt weiter.

## Freigabe-Gates vor Kundenfreigabe (Vorschlag des Berichts, Interpretation)

Asset/Garantie (OEM, VIN/Software, Zyklen/virtuelle km) · Anschluss (Installateur, NA-Schutz, Zertifikate) · Messpfad (Zählerpositionen, Viertelstundenwerte, Steuer- vs. Abrechnungstelemetrie) · Marktrollen und Vollmachten · Übergang (schriftliche VNB+MSB-Zustimmung, Beihilfestatus, Bekanntgabe) · § 14a ([[smart-meter-und-14a]]) · Wirtschaftlichkeit (Kundennetto) · Betrieb (Offline-Fallback, Mobilitätsreserve, Override, Exit) · Verbraucher-/Datenschutz.

**Empfohlene Stop-Kriterien:** keine schriftliche Zustimmung im Übergang; ungeklärte OEM-Garantie; nicht abrechnungsfähige Messung; kein Kundenmehrwert gegenüber sinnvoll optimiertem V1G; unklare Support-/Haftungsverantwortung.

## Relevanz für TMHE / Workshop

- Treiber für [[hems]], Tarife und [[bidirektionales-laden]] ([[2026-10-08-intro-briefing]]).
- Bericht-Empfehlung: **zwei Produktspuren** trennen. Spur 1 = HEMS/PV-Eigenverbrauch/V1G/§ 14a (früh testbar). Spur 2 = BiDi/V2G mit Vermarktung (eigener Pilot, je Netzgebiet freigegeben). Passt zu Niklas' Aussage, das Flagship laufe voll erst ca. Ende 2027 ([[26-11-17-prep-meeting]]); Ziel-Launch Januar bleibt mit Spur 1 plausibel (Interpretation, nicht von TMHE bestätigt).
- Für Installateure: Netzbetreiber-/Messstellenzustimmung ist ein konkreter Prozessschritt ([[installateur-kanal]]).
- Für den Sprint: Das Versprechen darf nicht "seit 1. Oktober allgemein gilt MiSpeL" lauten; stattdessen Pilotannahme mit ehrlichem Status ([[mispel-hems-themenlandkarte]]).

## Verwandte Seiten
[[bidi-steuern-und-netzentgelte]], [[smart-meter-und-14a]], [[erloesmodelle-hems-bidi]], [[flex-trading]], [[tmhe]]

## Offene Fragen
- Konkreter Bekanntgabezeitpunkt gegenüber den Pilotbeteiligten; EU-Beihilfe (Genehmigung, Geschäftszeichen, Beginn).
- Welche VNB/MSB unterstützen welchen Formelsatz tatsächlich (Messwertqualität, Fristen)? Siehe [[open-questions]].
- Valentins internes Regulatorik-Dokument ([[26-11-17-prep-meeting]]) mit dem Bericht abgleichen: bestätigt es "Ende 2027"?

## Zeitpunkt Marktstart (Käthe, 2026-11-17, [[20261117-quelle-kaethe-produkt-kundenbeduerfnisse]], unbestätigt)
- Käthe: Markteintritt und Flagship sollen "glaube ich" Anfang 2027 laufen, nicht Ende 2027. Vereinbar mit Niklas, wenn Marktstart (Anfang 2027) und volle Funktion der Einspeisung aus Auto und PV (ca. Ende 2027) getrennt gesehen werden; Abgleich offen.

## Einordnung Lars 2026-11-23 ([[26-11-23-prep-lars]])
- Lars sieht die Netzbetreiber seit diesem Jahr rechtlich in der Pflicht, bidirektionale Einspeisung anzubieten ("machen es aber nicht"), den Einspeise-Case erst Mitte nächsten Jahres relevant. Das ist vereinfacht und passt nicht zur Zustimmungspflicht beider Betreiber im Übergang bis 2027-09-30 (siehe oben); keine TMHE-Position, mit Valentins Regulatorik-Dokument abgleichen.
