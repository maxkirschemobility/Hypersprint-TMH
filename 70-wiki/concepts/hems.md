---
type: wiki
kind: concept
id: hems
owner: orchestration
title: HEMS (Home Energy Management System)
updated: 2026-11-24
sources: ["[[09-solarmanager-website]]", "[[20261117-quelle-kaethe-produkt-kundenbeduerfnisse]]", "[[20261020-quelle-research-foundation-b2c-installateur-gtm]]", "[[20261008-quelle-intro-briefing]]", "[[20261019-quelle-kickoff]]", "[[20261019-quelle-kickoff-miro.pdf]]", "[[20261123-quelle-prep-lars]]"]
---

# HEMS

## Definition
Home Energy Management System: Steuerung von PV, Speicher, Wallbox und weiteren Verbrauchern im Haushalt.

## Relevanz für TMHE / Workshop
Eines der geplanten B2C-Themenfelder von [[tmhe]]. HEMS-Partner: [[solarmanager]] ([[2026-10-08-intro-briefing]]). Zusammenhang mit [[mispel]] und [[bidirektionales-laden]].

## Stand nach Kickoff 2026-10-19
Zusammenfassung dessen, was TMHE zur gewünschten HEMS-Lösung gesagt hat: [[hems-loesung-wunschbild]]. Kern: HEMS ist Teil eines Home-Produkts (bidirektionale DC-Ladestation + HEMS-Integration + Energievertrag); Funktionsumfang wurde nicht beschrieben ([[26-10-19-kickoff-transcript]], Miro).

## Research-Foundation 2026-10-20 ([[2026-10-20-research-foundation]])
- TMHE/Solar Manager kündigten am 2026-06-18 eine gemeinsame Home Energy Solution an (HEMS, ChargeLine BiDi, FlexibilityAggregator, FlexibilityTrader), "in Entwicklung", ohne Funktionsmatrix/Preis/Verfügbarkeit öffentlich ([[solarmanager]]).
- Differenzierungshypothese: nachweisbare Multi-Vendor-Steuerung + nachvollziehbare Vermarktung + installateurfreundlicher Betrieb ([[wettbewerb-hems-bidi]]).
- HEMS muss § 14a-Netzvorgaben prioritär umsetzen ([[smart-meter-und-14a]]); nicht jedes HEMS ist eine zertifizierte CLS-Komponente.
- Kundensicht: Nettovorteil, Kontrolle, Datenschutz, Kompatibilität; WTP unbekannt ([[kundenbeduerfnisse-b2c]]). Themenüberblick: [[mispel-hems-themenlandkarte]].

## Präzisierung Flagship (Käthe, 2026-11-17, [[20261117-quelle-kaethe-produkt-kundenbeduerfnisse]], unbestätigt)
- HEMS umfasst Box im Keller (steuert Geräte) und die HEMS-App, derzeit als "eyond Home" white-gelabelt auf Basis der [[solarmanager]]-App; sie zeigt PV, Speicher und Auto. UI ist Power-User-lastig und soll je Kundentyp vereinfacht werden. App noch nicht fertig gebrandet, kann noch nicht ins Netz zurückspeisen.

## Funktionsumfang laut Solar-Manager-Website (2026-11-17)
Siehe [[solarmanager]] und [[09-solarmanager-website]]: Gateway plus App, Steuerung von PV, Speicher, Wallbox(en), Wärmepumpe, dynamische Tarife, bidirektionales Laden. Damit ist ein Teil der Frage "Welche HEMS-Funktionen?" aus Herstellersicht beantwortet; welche davon TMHE im Flagship anbietet, bleibt offen ([[open-questions]]).

## Gespräch Käthe/Lars 2026-11-23 ([[26-11-23-prep-lars]])
- HEMS ist im Flagship Teil des Bundles (Solarmanager); Konfigurator muss vorhandenes HEMS, Wechselrichter und Smart Meter abfragen; White-Label-App wird gerade vereinfacht umgestaltet. Details [[endkunden-journeys]], [[solarmanager]].

## Steuerungskonflikte mehrerer Systeme (Käthe, 2026-11-30, mündlich, unbestätigt)
- Problem "übereinander steuern": Sobald zu viele Systeme im Haus steuern, z. B. "spot energy" oder Sigenergy ("sig"; "spot energy" Schreibweise unklar), konkurrieren sie um dieselben Assets (Speicher, Wallbox, Wärmepumpe). Quelle des Hinweises nicht genannt. Bezug: Zielkonflikte und Übersteuerbarkeit in [[04-kundenwuensche-painpoints]]; Hypothese H36 in [[hypotheses]].
- Folge für das Angebot (Interpretation): eine klare Steuerungshoheit (ein führendes System), Kompatibilitätsprüfung auch auf Steuerkonflikte, Hinweis im Funnel, wenn schon ein Optimierer im Haus ist.
- **Kompatibel heißt nicht automatisch steuerbar:** Manche kompatiblen Geräte müssen in einen bestimmten Modus versetzt werden, damit Steuerbarkeit gewährleistet ist. Beispiel Sigenergy: steuert selbst sehr stark. Der Kunde soll sich bewusst sein, dass er das Gerät hier nicht "smart" agieren lassen soll, sondern nur eyond steuert (Käthe, 2026-11-30, mündlich).
- **Support-Grenze:** Bei Fehlern, die aus eigener Steuerung/falschem Modus entstehen, liefert TMHE im Zweifel keinen Support. Das muss vor Vertragsabschluss kommuniziert werden (Interpretation, Formulierung und Umfang offen, mit Recht/Support klären).
- Folge für Kompatibilitätsliste/Funnel: pro Gerät nicht nur "kompatibel ja/nein", sondern auch "erforderlicher Modus" und "Support-Umfang" ausweisen; Bezug zu H6 (Gerätekompatibilität als Kernschmerz) und H32.

## Nachtrag 2026-11-30 Nachmittag ([[26-11-30-hypersprint-montag-nachmittag]])
- [[leif-kimmerwich]]: HEMS bevorzugt **auf der Wallbox** (kürzere Installation, weniger Schrankplatz, ein Kabel pro Ladepunkt, Trockenkontakt/Relais), Freischaltung per Software preislich attraktiv; ohne EMS "Hände gebunden". Steuerungskonflikte durch "Optimieren"-Button im Spot-App (H36); klare Guidance "nicht die Welt zu weit öffnen". Retrofit-HEMS (800–1.200 €) bei Bestandsanlagen nicht Fokus (Supportrisiko).
- [[lars-ziegenbein]]: Nachweis Be-/Entladen im Dashboard heute durch Solarmanager abgedeckt (Antwort auf Rückfrage); Hardware- und Software-Zugänge (Installateur-/Kundenpasswort) sind Hindernis; Netzscan im Feld.
