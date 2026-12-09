---
type: wiki
kind: source
id: 2025-q4-v2x-research
owner: orchestration
title: Status Research BiDi Charging (TMHE-intern, Stand Februar 2026)
updated: 2026-11-25
sources: ["[[20251001-quelle-v2x-research.pdf]]"]
---

# Status Research: BiDi Charging (TMHE-intern)

- **Typ:** Dokument (Foliendeck, 25 Seiten, Englisch)
- **Datum:** Titelfolie "Februar 2026" / "Status February 26" (Dateiname sagt "2025-q4": Erhebung vermutlich Q4 2025, Stand Feb 2026; unbestätigt)
- **Beteiligte:** [[tmhe]] (Autor:innen nicht genannt; Zuordnung unbekannt)
- **Raw:** [[20251001-quelle-v2x-research.pdf]]

## Zusammenfassung
Qualitative Kurz-Research von TMHE zu BiDi-Laden: über 50 Interviews/Tests mit Endkunden, 6 Interviews mit Installationspartnern, 3 mit Autohändlern, jeweils mit interaktiven App-/Website-Prototypen (S. 2-3). Drei Endkunden-Personas entlang der Adoptionskurve (Innovator, Early Adopter, Early Majority), Installateure als Schlüssel, Händler brauchen mehr als Provision. Keine Quantifizierung von Zahlungsbereitschaft; ein Großteil der Aussagen sind "Hypothesen" der Autor:innen mit O-Tönen.

## Kernpunkte
- **Stichprobe:** 50+ Endkunden (Interviews + Tests), 6 Installationspartner, 3 Autohändler (S. 2). Rekrutierung, Auswahl, Land und Zeitraum nicht genannt.
- **Persona 1, Energy-Transition-Maker (Innovator):** 50-68 J., männlich, technisch, PV seit Jahren, oft Speicher/Wärmepumpe, forenaktiv. Motiv: Energiewende; Geld sekundär, ROI muss plausibel sein. Must-haves: offene Schnittstellen, Transparenz (Echtzeitdaten, Rechenlogik), Beta-Programm. Alternativen: Wallbox + PV-Überschuss, Heimspeicher, selbstprogrammiertes HEMS (Home Assistant) (S. 5-6).
- **Persona 2, Optimizer (Early Adopter):** 40-60 J., männlich, Führungskraft/Berater, PV, 1-2 EV, Firmenwagen, dynamischer Tarif. Motive: Kontrolle, Gamification, "mit eigenem Solarstrom zum See". Must-haves: Investitionsrechner, API/Home-Assistant, Feintuning (SoC-Fenster, Ladeleistung), Leaderboards. Alternativen: PV-Überschussladen + dynamischer Tarif ohne BiDi, Tibber/aWATTar/[[solarmanager]] (S. 7-9). Größte Hürde laut Deck: komplexe Installation, Registrierung, Steuern/Abrechnung unterschätzt (S. 8).
- **Persona 3, Safety Pragmatist (Early Majority):** 30-65 J., Familie, mittleres Einkommen, erstes EV, PV frisch. Motive: "muss sich rechnen, kein Stress", Backup bei Blackout, Vertrauen in lokalen Elektriker/Autohaus. Must-haves: "es muss einfach funktionieren", ROI-Rechner, Backup als Sicherheitsversprechen, Fixpreis oder Finanzierung (kein Abo). Sorge: hohe Vorab-Kosten (3-5 Tsd. EUR), Wirkung auf Autobatterie, komplexe Installation (Netzbetreiber, Smart Meter, Zählerschrank) (S. 10-12). Emotionaler Treiber: mit selbst erzeugtem PV-Strom fahren (S. 11); Unsicherheit "jetzt investieren oder warten?" (S. 12).
- **Take-away Endkunden:** 78 % haben oder planen PV ("Solar-Mindset"); das EV wird als Ergänzung des Heim-Energiesystems gesehen; Wunsch nach Integration statt zusätzlicher Komplexität (S. 15). Die 78 % sind nicht auf eine Teilstichprobe bezogen (unklar).
- **Installateure:** 66 % der Kund:innen kaufen die Wallbox bei Anbietern mit Beratung (zitiert: uScale EV-Wallbox-Studie 2024, S. 17). Installationspartner C: "80 % meiner Kunden wollen eine BiDi-ready Wallbox", primär gemeint ist V2H (S. 18). Partner A empfiehlt keine Wallbox mit Abo, ohne Zuverlässigkeit oder mit Handbuchzwang (S. 19). Partner E: feste Marge 30-35 %, Preisänderungen werden durchgereicht (S. 20). Fazit: "Electricians are the key to success", können aber Engpass sein (Verfügbarkeit, fehlende HEMS-/Smart-Wallbox-Erfahrung) (S. 22).
- **Autohändler (3):** Provision allein reicht nicht; Verkäufer fürchten Mehraufwand bei Problemen; Hebel ist Eigennutzung/Überzeugung des Verkäufers; Pflicht: direkter, verlässlicher Telefon-Support des BiDi-Partners (hier: TMH) (S. 24).

## Methodik / Stichprobe / Aussagegrenzen
- Qualitativ, Prototyp-Tests; keine Angaben zu Rekrutierung, Fragebogen, Codierung, Zeitraum. Personas sind Hypothesen des Teams, nicht statistisch abgeleitet.
- Zahlen (78 %, 80 %, 66 %, 30-35 %) sind jeweils Einzelaussagen oder Fremdstudien, nicht aus der eigenen Stichprobe belegt. "80 % meiner Kunden" ist eine Einzelaussage eines Installateurs von sechs.
- Personas sind überwiegend männlich, PV-Eigentümer, Haus: Mieter/ohne PV/ohne Wallbox sind nicht abgebildet (vgl. [[2026-10-teltscher-v2g-project-study]], dort 39 % ohne Eigentum).
- "BiDi" wird nicht sauber in V2H/V2G getrennt; Installateurzitat zeigt, dass Kunden "BiDi" als V2H verstehen.

## Widersprüche / Abgleich mit Bestand
- [[kundenbeduerfnisse-b2c]] (Research-Foundation): "Autarkie vor Rendite als dominantes Motiv nicht belegt". Dieses Deck: Innovatoren: "es geht nicht ums Geld" (Energiewende), Early Majority: ROI zuerst. Kein Widerspruch, aber Segmentabhängigkeit; die Teltscher-Studie ([[2026-10-teltscher-v2g-project-study]]) sieht dagegen Wirtschaftlichkeit klar vorn und Nachhaltigkeit nur als Add-on. Gegenüberstellung nötig.
- [[kundenbeduerfnisse-b2c]]: "Lock-in/Abo segmentabhängig". Hier: Pragmatist will "kein Abo", Installateur A empfiehlt Wallboxen mit Abo nicht. Stützt Hypothese, dass Abo ein Hemmnis ist (Einzelstimmen).
- [[bidirektionales-laden]]: "Installateur-Kanal wichtig" wird bestätigt; Lars sieht OEM-Kanal als wichtigsten ([[26-11-23-prep-lars]]), dieses Deck sieht Elektriker als Schlüssel plus Händler-Support-Bedarf. Spannung, kein Beleg für eine Seite.
- [[erloesmodelle-hems-bidi]]: keine Erlöszahlen im Deck; nichts zu widerlegen. Installateurmarge 30-35 % ist neu (Einzelaussage) und fehlt in [[installateur-kanal]] (unbestätigt, nicht geprüft).
- [[mispel]]: nicht berührt. Registrierungs-/Steuerhürde (S. 8) deckt sich thematisch mit [[bidi-steuern-und-netzentgelte]].

## Offene Fragen
- Wer hat die Research erstellt, wann genau, welche Rekrutierung/Länder? Verhältnis zur HGI-Research (siehe raw/research/hgi-*) und zur Teltscher-Studie?
- Woher die 78 % PV und auf welcher Basis?
- Kann die Margenaussage (30-35 %) durch weitere Installateure bestätigt werden?
- Welche Prototypen (App, Website) wurden getestet? Screens verfügbar? (Relevant für Testballon und Funnel, [[testballon]], [[funnel-und-lieferantenwechsel]])

## Erwähnenswerte Zitate
- "Honestly, it's not really about the money, it's about making a successful energy transition work." (Innovator, S. 5)
- "That's the main problem: the complexity, and that no one has the full overview." (Early Adopter, S. 8)
- "I won't recommend a wallbox if it has a subscription, doesn't work reliable, I need to read a manual." (Installation Partner A, S. 19)
- "80% of my customers say they want their wallbox to be ready for bidirectional charging, by which they primarily mean V2H." (Installation Partner C, S. 18)
- "Electricians are the key to success." (Interviewee, S. 22)

## Betroffene Seiten
[[bidirektionales-laden]], [[kundenbeduerfnisse-b2c]], [[installateur-kanal]], [[endkunden-journeys]], [[hems]], [[wettbewerb-hems-bidi]], [[tmhe]], [[testballon]]
