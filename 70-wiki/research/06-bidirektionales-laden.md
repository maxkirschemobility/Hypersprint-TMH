---
type: wiki
kind: research
id: 06-bidirektionales-laden
owner: orchestration
title: Bidirektionales Laden (V2H/V2G/V2L) in DACH/EU - Markt und Reifegrad
updated: 2026-10-19
sources: []
---

Methodik: WebSearch war nicht verfügbar; Recherche über WebFetch auf Fachmedien (v.a. electrive), Herstellerseiten und Wikipedia. Viele Hersteller- und Behördenseiten waren nicht abrufbar (403/404/Timeout). Zahlen stammen aus Zweitquellen (electrive u.a.), nicht aus Primärdokumenten. Quellen siehe Ende, Nummern [n].

## Kurzfazit

- V2G für Privatkunden in Deutschland ist 2026 erstmals kommerziell buchbar, aber nur als proprietäre Bundles: BMW iX3 + E.ON (angekündigt 2025-09) [1], Mercedes GLC/C-Klasse + The Mobility House (2026-10-13) [2], VW/Cupra + Elli (Marktstart Q4 2026, Bestellung ab Ende 2026) [3][4].
- Die Hersteller-Erlösversprechen liegen bei rund 500 bis 720 EUR/Jahr (BMW/E.ON und VW/Elli bis 720 EUR, Mercedes "über 500 EUR") (Herstellerangaben) [2][3][5]. Unabhängige Praxisdaten aus Deutschland fehlen.
- Bis dato bildet "Zeit am Stecker" die Vergütungsbasis (E.ON 0,24 EUR/h, Elli bis 250 h/Monat, Mercedes pro Stunde verbunden), keine Arbitrage-Beteiligung für den Kunden [5][4][2].
- Die Hardware ist DC-Wallbox-zentriert (11 kW): ChargeLine BiDi (TMH/EcoG/EV-Tech) in Serie und zertifiziert [6]; Mercedes-Paket Wallbox 2.990 EUR (Einführungspreis 1.990 EUR für die ersten 500 Kunden) [2]. AC-BiDi (Fahrzeug-Ladegerät) ist günstiger, aber bei europäischen OEMs selten [7][8].
- Regulatorik hat sich 2025/26 deutlich verbessert: Bundestag beschloss am 13.11.2025 steuerliche Änderungen für Speicher (Energie-/Stromsteuer, wirksam 01.01.2026); dass dabei auch Netzentgelte entfielen, belegt nur electrive [9], nicht die Bundestagsseite; MiSpeL-Entwurf der BNetzA gleicht V2G mit stationären Speichern an [10]; Mai 2026 laut electrive noch nicht wirksam [11], BNetzA beschloss die Festlegung am 01.10.2026 (Az. 618-25-02), Übergang bis 09/2027 mit Zustimmung von Netz- und Messstellenbetreiber (Details in 05).
- Engpässe: Smart-Meter-Rollout (ca. 5,5 % in DE, Aug. 2026), Batteriegarantie-Fragen, Interoperabilität (ISO 15118-20: 57 von 186 Parametern in Europa optional) [12].
- Markteinschätzung: Durchbruch eher um 2030 (electrive-Autor) [12]; Agora-Studie: bis zu 500 EUR/Jahr bis 2030 für E-Auto-Besitzer [9].
- Wirklich kaufbar heute: BMW iX3-Paket (Wallbox Professional) [1], Mobilize/Renault 5 in Frankreich [13], VW-ID-Fahrzeuge technisch bereit (Schweiz: Sun2wheel-Wallbox seit 2024 bestellbar) [14]. Angekündigt/Pilot: Elli-Tarif (Q4 2026), TMH-V2G-Tarif für R5 in DE, Octopus V2G in DE, Hyundai/Kia (Pilot NL), Polestar (Pilot DK).
- V2H (Eigenverbrauch PV) ist laut Bundestagsdokument 2025 regulatorisch ohne bekannte Hürden (Zitat in Wikipedia, Zweitquelle) [15]; E.ON-Pilot: bis 420 EUR/Jahr Ersparnis bei Haushalten mit PV und dynamischem Tarif [16].
- Für den hyperSPRINT: Bidi ist ein Differenzierungs-Baustein mit Time-to-market-Vorteil von TMH als Technologiepartner, aber Fahrzeugabdeckung ist OEM-gebunden und klein (siehe Relevanz).

## Fahrzeuge und Freigaben

Stand Oktober 2026, DACH-Fokus. "Bundle" = Fahrzeug nur im Paket mit bestimmtem Tarif/Wallbox nutzbar.

| Fahrzeug | Funktion | Status DACH | Details / Quelle |
|---|---|---|---|
| BMW iX3 (Neue Klasse) | V2H, V2G, V2L | Kaufbar (DE) als Bundle mit E.ON | Erste Serien-BMW mit BiDi; BMW Wallbox Professional (DC, in einigen Märkten bis 19,2 kW); BMW: Entladen beeinträchtige Batterielebensdauer nicht (Herstellerangabe) [1]. Umfang des Marktstarts: Polestar-Artikel nennt März 2026 als Einführung in DE [17]; electrive-Artikel von 2025-09 spricht von "launch" [1] (Datum widersprüchlich, unbestätigt) |
| Mercedes GLC (elektrisch), C-Klasse | V2G über DC-Wallbox | Angebot DE seit 2026-10-13; GLA, EQS, CLA per OTA "to follow" | MB.CHARGE Home Pro Intelligent; Smart Meter nötig [2][18] |
| VW ID.-Modelle (ID.3/4/5/7/Buzz, MEB, 77 kWh, ID. Software 3.5+; alle mit SW 6) | V2H/V2G, DC | Technisch bereit; DE-Angebot Elli ab Q4 2026; CH seit 2024/25 | VW: ca. 360.000 von ca. 1 Mio. MEB-Fahrzeugen in Europa technisch ausgestattet (Herstellerangabe) [3]; Schweiz: Sun2wheel-Wallbox ab ca. 13.000 CHF, Lieferung ab ca. Juni 2025 [14]; VW: Feature selten genutzt [19] |
| Cupra, VW Nutzfahrzeuge (MEB) | wie ID. | Erste Zielgruppe des Elli-Angebots in DE | [3] |
| Renault 5 / Alpine A290 | V2G (AC, onboard) | Frankreich kommerziell (seit Okt. 2024); DE: V2L 3,7 kW, V2G-Tarif von TMH für 2026 angekündigt | [13][20][21] |
| Kia EV9 / Hyundai Ioniq 5 | V2L (3,6/3,68 kW) Serie; V2G nur Pilot | Pilot NL mit Vattenfall (bis 80 Haushalte, 6 Monate, 2. Jahreshälfte 2026) | [22][23] |
| Tesla Cybertruck | V2H 11,5 kW (Powershare) | Nicht für DACH relevant; V2G laut Wikipedia 2025 nicht unterstützt (regulatorisch) | [24] |
| Ford F-150 Lightning | V2H/V2L 9,6 kW | Nur USA; Produktion Dez. 2025 beendet | [25] |
| Nissan Leaf | CHAdeMO V2G (Gen. 2) | Europa: Altfahrzeuge in Projekten; Gen. 3 mit CCS2, BiDi-Angabe in Quelle nicht belegt (Lücke) | [26][27] |
| Volvo EX90 | "unterstützt bidirektionales Laden" | Art (V2H/V2G) in Quelle nicht spezifiziert (unbestätigt) | [28] |
| Polestar 4 | V2X per OTA | Nur Pilot DK (Clever), kommerziell ab 2027 geplant | [29] |
| Ford (Europa) mit Octopus | BiDi-Angebot angekündigt | Details nicht verifiziert (unbestätigt) | Nur Erwähnung in [4] |

Protokolle und Standards:
- ISO 15118-20 ist der zentrale Standard für BiDi in Europa; Task 53 (IEA) bemängelt, dass in Europa 57 von 186 Parametern optional sind, was Interoperabilität gefährdet [12]. Volkswagen ist Task-53-Partner, um "bugs & gaps" zu beheben [19].
- ChargeLine BiDi unterstützt ISO 15118-2/-20 und OCPP 1.6/2.0.1/2.1 [6].
- CHAdeMO: Altstandard (V2X-Protokoll seit 2014), in Europa auf wenigen Fahrzeugen, EU verlangt CCS2 für öffentliche DC-Ladesäulen [30]. Mercedes setzt in Japan auf CHAdeMO, in Europa auf ISO 15118-20 [31].
- Laut Wikipedia soll ISO-15118-Einspeisung ins öffentliche Netz ab 2028 möglich sein (Zweitquelle, unbestätigt) [15].
- AC vs. DC: Rund 80 % der OEMs starten mit DC, weil die Wallbox die Netzcode-Konformität übernimmt (Mercedes) [31]; E.ON: Interesse an AC wächst wegen Kosten, DC-Wallbox kostet vierstellig [16]; Fendt (TMH) erwartet langfristig AC als kosteneffizienter [32]; P3 erwartet DC-Dominanz wegen PV/Batterie [33]. Renault 5 nutzt AC mit Onboard-Lader [34].

## Wallboxen und Hardware

| Produkt | Typ / Leistung | Status | Preis / Hinweise | Quelle |
|---|---|---|---|---|
| ChargeLine BiDi (TMH, EcoG, EV-Tech) | DC, 800 V, 11 kW; ISO 15118-2/-20, OCPP 2.1 | Serienreif und zertifiziert, gezeigt Power2Drive Juni 2026; Teil des Mercedes- und Elli-Angebots | Mercedes-Paket: 2.990 EUR (Einführung 1.990 EUR, erste 500 Kunden bis Ende März 2027); Elli-Preis nicht genannt | [6][2][3] |
| BMW Wallbox Professional | DC, bis 19,2 kW in einigen Märkten | Mit iX3 + E.ON erhältlich | Preis nicht genannt | [1] |
| Mobilize PowerBox Verso | AC-BiDi-Wallbox (Renault 5) | Frankreich im Markt; Hersteller Lacroix | Preis nicht verifiziert | [13][35] |
| Sun2wheel BiDi-Wallbox | 22 kW | CH, bestellbar | ca. 13.000 CHF (2024), Kantonsförderungen | [14] |
| Ambibox ambiCHARGE Home | DC, 11 kW | Reservierung möglich; Schweden-Feldtest mit VW (200 Wallboxen) | Preis nicht genannt; Serienreife nicht eindeutig | [36][22] |
| Wallbox Quasar (1/2) | DC, CHAdeMO (Quasar 1); Quasar 2 US-Fokus | TMH-Seite (veraltet) nennt Quasar als BiDi-Option; Quasar 2 für Nordamerika vorgestellt 2022 | Preis in Quellen nicht belegt; ADAC: BiDi-Wallboxen 3-4x teurer als normale | [37][38][39] |
| Kostal Enector | Prototyp in E.ON-Pilot (Bi-clEVer) | Seite nennt BiDi nicht; Produktstatus offen | - | [16][40] |
| Alpitronic | Mercedes-Ladenetz, HYC1000 (öffentliches DC) | Kein Heim-BiDi-Produkt belegt | - | [41] |
| SMA, Fronius, E3DC, Sigenergy | - | In Recherche nicht abrufbar/belegt (Lücke) | - | - |
| Ford Home Power / Sunpower | - | Keine Quelle abrufbar (Lücke) | - | - |

Hinweis E.ON: Hardware ist teuer, Wirkungsgrad schwach bei niedriger Leistung (typisch V2H); E.ON betont Interoperabilität über ein HEMS (gridX) [16].

## Angebote und Piloten

| Anbieter | Angebot | Konditionen | Status | Quelle |
|---|---|---|---|---|
| BMW + E.ON (DE) | iX3 + Wallbox Professional + V2G-Tarif | 0,24 EUR je Stunde Anschluss, max. 60 EUR/Monat, zusätzlich 0,40 EUR/kWh Rückspeisung; "bis 720 EUR/Jahr" (Herstellerangabe) | Kaufbar | [1][5][12] |
| Mercedes + TMH (DE) | MB.CHARGE Home Pro Intelligent: ChargeLine BiDi + Intelligent Pro Eco Tariff | Zahlung pro Stunde Anschluss, 250 EUR Ladeguthaben (Einführung), Smart Meter nötig; Amortisation ca. 4 Jahre (mit Einführungspreis) bzw. 6 Jahre (Herstellerrechnung) | Angeboten seit 2026-10-13 | [2] |
| VW / Elli (DE) | Tarif "Volkswagen Naturstrom V2G Flow" + ChargeLine BiDi | Bonus bis 60 EUR/Monat (250 Anschlussstunden, 3 h Mindestdauer je Session), max. 720 EUR im 1. Jahr; PV-Haushalte laut electrive ausgeschlossen; begrenzte Kundenzahl | Anmeldung offen, Marktstart Q4 2026 | [3][4] |
| The Mobility House + Mobilize/Renault (FR) | R5/A290 + PowerBox Verso + Tarif Mobilize Power | Erste kommerzielle V2G-Offerte für Endkunden in Europa; Frankreich: rund 10 ct je Stunde Anschluss (Interview 2025) | Im Markt seit Okt. 2024 | [13][32] |
| TMH Deutschland | "Gratis-Strom" für V2G-Kunden (R5, Mercedes GLC) | ca. 14 h/Tag verbunden: Ladekosten für 10.000 km nahe null (Pilot Frankreich, Herstellerangabe) | Angekündigt für 2026 | [42] |
| Octopus + BYD (UK) | Dolphin + Zaptec Pro + Tarif, ca. 300 GBP/Monat | Ersparnis ">620 GBP/Jahr vs. Standard-EV-Tarif" (Herstellerangabe); 20x/Monat >=12 h anstecken; G99-Netzgenehmigung nötig | UK, Reservierung 2025 | [43] |
| Octopus (DE) | Leasing + Intelligent Octopus; V2G "bald" | Keine V2G-Details | Leasing ab Anfang 2026 geplant; V2G Ankündigung | [44] |
| Octopus Powerloop (UK) | Trial mit Nissan Leaf | Ergebnisberichte laut Seite ausstehend, Seite veraltet | Beendet | [45] |
| Hyundai/Kia + Vattenfall (NL) | Pilot, bis 80 Haushalte, Entladen 16-21 Uhr, Erstattung Ladestrom bis 500 EUR | 6 Monate | Pilot | [22] |
| Utrecht Energized (NL) | 50 Renault 5 im Carsharing, Ziel 500, AC-V2G | Zahlen zum Geschäftsfall nicht veröffentlicht | Betrieb | [23] |
| Clever + Polestar (DK) | Polestar 4, DC-Wallbox, V2H/V2G/Inselbetrieb | Kommerziell ab 2027 geplant | Pilot bis Herbst 2026 | [29] |
| BDL Next (DE) | BMW, E.ON, Bayernwerk, TenneT, KIT: V2G Intraday, Netzverträglichkeit | Feldtest | Pilot | [16] |
| BiFlex-Industrie (DE) | 16 Partner, 7 Standorte, 50 Fahrzeuge, Flotten | Förderprojekt (2024) | Pilot | [46] |
| Tibber | Kein BiDi-Angebot in den abgerufenen Quellen belegt; viertelstündlicher dynamischer Tarif seit 2025-10-01 | - | Lücke | [47] |
| Schweden (Vattenfall/VW/Ambibox) | 200 VW + 200 Ambibox-Wallboxen | Feldtest | Pilot | [22] |

Marktstruktur: Die Angebote sind proprietär an Fahrzeug, Wallbox und Tarif gebunden; TMH erwartet herstellerübergreifende Standards später [42]. VW-Marken Elli und Moon (Skoda) konkurrieren intern [12]. P3 warnt vor Lock-in [12][33].

## Erlöse und Wirtschaftlichkeit

Alle Werte sind Anbieter- oder Studienschätzungen; belastbare Praxisabrechnungen von Privatkunden in DE wurden nicht gefunden.

| Wert | Quelle / Jahr | Einordnung |
|---|---|---|
| bis 720 EUR/Jahr (E.ON/BMW; Elli) | [5][3] 2025/2026 | Herstellerangabe, Maximalwert bei sehr hoher Anschlusszeit (z. B. 250 h/Monat) |
| >500 EUR/Jahr bei 12 h/Tag verbunden | [2] 2026 | Mercedes-Schätzung |
| 700-900 EUR/Jahr bei optimalen Bedingungen | [4] 2026 | Elli-Aussage, dynamischer Tarif, DC-Wallbox, Smart Meter |
| bis 900 EUR/Jahr (V2H+V2G), bis 420 EUR/Jahr (PV-Haushalt, V2H) | [16] 2025 | E.ON-Schätzung bzw. Piloterfahrung Bi-clEVer mit Prototyp-Hardware; Energieautonomie verdoppelt |
| 400-700 EUR/Jahr | [31] 2025 | Mercedes-Manager, Schätzung |
| bis 500 EUR/Jahr bis 2030 | [9] (Agora-Studie, zitiert 2025) | Unabhängigere Schätzung |
| bis 400 EUR/Jahr durch §14a EnWG-getriebenes Laden | [32] 2025 | TMH-Aussage zu intelligentem Laden (nicht BiDi) |
| >620 GBP/Jahr gegenüber Standard-EV-Tarif (UK) | [43] 2025 | Octopus-Angabe |
| Southern California Edison Pilot 2016: Erlöse unter Projektkosten | [48] | Warnsignal historisch |

Kosten: BiDi-Wallbox 2.990 EUR (Mercedes-Paket, regulär) [2]; ADAC: 3-4x teurer als konventionelle Wallbox [38]; Amortisation 4-6 Jahre laut Mercedes (Herstellerrechnung) [2].

Garantie und Batterie:
- BMW: Entladen beeinträchtige Lebensdauer nicht (Herstellerangabe) [1]. Renault übernimmt die Batteriegarantie im französischen Angebot, TMH sieht keine sichtbaren Verschleißeffekte (Herstellerangabe) [13].
- Laut ADAC ist unklar, wie Hersteller die Garantie bei zusätzlichen Zyklen handhaben [38]; auch Wikipedia nennt Garantiebeschränkungen als Hürde [15]. IEA (Global EV Outlook 2026, zitiert in Wikipedia): Degradation hängt von Ladezustand, Zyklentiefe und Nähe zu Ladegrenzen ab; gesteuertes V2G könne Zusatzdegradation begrenzen [48].

Messkonzept und Netz:
- Zweitzähler und langsamer Smart-Meter-Rollout (ca. 5,5 % in DE, 2026) sind Hürden [12][15]. BNetzA konsultiert eine Pauschaloption, die ohne zweiten Zähler auskommt; Netzbetreiber benötigen 9-12 Monate für IT-Anpassung; Smart Meter bleibt nötig [9].
- Seit Januar 2026 fallen laut ADAC keine Netzentgelte für zurückgespeisten Strom an; Stromsteuerbefreiung derzeit nur mit eigener PV [38]. Elli: regulatorische Hürden bis Ende 2025 seien beseitigt [4]; electrive Mai 2026: MiSpeL noch nicht in Kraft, Netzentgeltbefreiung noch in Umsetzung [11] (leichter Widerspruch zu Elli, aktueller Stand vor Ort zu prüfen).
- MiSpeL-Entwurf: bidirektionale Ladepunkte wie stationäre Speicher, EEG-Förderung und reduzierte EnFG-Umlagen für Einspeiseanteil; Sonderregel bei Dienstwagen [10].
- UK: G99-Netzgenehmigung bis 12 Wochen [43]. In DE gibt es über 900 Netzbetreiber, Frankreich nur einen großen (Enedis) [13].
- §14a EnWG und EEBus: BNetzA empfiehlt EEBus als Mindeststandard für netzgeführte Steuerung [16].

Markterwartung 2026-2030:
- electrive-Autor (Aug. 2026): echte Marktdurchdringung wohl erst um 2030; Flotten mit planbaren Zeiten zuerst [12].
- P3 (2025): V2G könnte sich bis ca. 2027 verzögern, Kundenverständnis fehlt [33].
- Agora (zit. 2025): bis 500 EUR/Jahr bis 2030 [9].
- IEA Global EV Outlook 2026 enthält einen V2G-Technologiebericht (nicht im Detail abrufbar) [48].
- TMH-Interview (Feb. 2025): "jedes neue E-Auto 2026 bidi-fähig" (Herstellerprognose, nicht eingetreten: nur wenige Modelle am Markt, siehe oben) [32].

## Relevanz für den hyperSPRINT

Interpretation, keine belegte Aussage.

- Kaufbar vs. angekündigt: Heute wirklich kaufbar sind nur geschlossene OEM-Bundles (BMW/E.ON, Mercedes/TMH, in Q4 Elli). Ein TMHE-eigenes B2C-Bundle (HEMS-App + Tarif + Virtual Battery + ChargeLine) hängt von der Fahrzeugfreigabe pro OEM ab. Fahrzeugliste für Launch: Mercedes GLC/C, VW MEB (ID.), R5 (Tarif DE angekündigt), BMW iX3 (E.ON bereits besetzt).
- Positionierung: Mercedes- und Elli-Angebot nutzen bereits ChargeLine BiDi [2][3]. TMH ist damit Technologie- und Marktplatz-Partner; ein eigener B2C-Funnel müsste sich vom Rollenmodell "OEM-Bundle" abgrenzen (z. B. PV-/HEMS-Haushalte, die bei Elli ausgeschlossen sind [3]).
- PV-Haushalte: V2H mit HEMS ist das stärkste Use Case für HEMS-Kunden (E.ON-Pilot bis 420 EUR/Jahr [16]), gleichzeitig schließen manche V2G-Tarife PV-Haushalte aus [3]. Das ist eine Chance für ein integriertes Angebot, benötigt aber Klärung von Messkonzept und Stromsteuer.
- Wirtschaftlichkeit: Die Vergütungsmodelle (Stundenpauschale) sind für Kunden einfach, für den Anbieter margenabhängig von Anschlussstunden (12-14 h/Tag nötig [4][42]). Für den Funnel: Anschlusszeit/Smart-Meter-Verfügbarkeit als Eligibility-Check.
- Skalierung: Smart Meter (5,5 %), proprietäre Systeme und Garantiefragen begrenzen die Zielgruppe bis ca. 2028-2030. BiDi eher als "Option/Upsell" im Funnel konzipieren, nicht als Kernversprechen.
- Installateurkanal: Hardware vierstellig, DC-Wallbox benötigt Netzanschluss-Anmeldung und Smart Meter, sodass ein Installateurzweig plausibel ist (Hypothese).

## Lücken und Unbestätigtes

- Praxisdaten: Keine Quelle mit tatsächlichen Jahreserlösen realer Privatkunden in DE (alles Herstellerangaben/Schätzungen).
- Datum/Umfang des BMW/E.ON-Starts widersprüchlich (2025-09-Ankündigung [1], "März 2026" [17]).
- Wallbox Quasar 2, Kostal, SMA, Fronius, E3DC, Sigenergy, Alpitronic (Heim-BiDi), Ford Home Power/Sunpower: keine verwertbaren Quellen abrufbar.
- Kia EV9 V2H in Europa, Nissan Leaf Gen. 3 BiDi, Volvo EX90 (Art der BiDi-Funktion): unbestätigt.
- Tibber: kein BiDi-Angebot belegt; Elli/VW-Preis der Wallbox nicht genannt.
- TMH-Seite zu V2G ist veraltet (CHAdeMO-only, "kein V2G-Produkt") und widerspricht aktuellen Aussagen; nicht als aktueller Stand verwenden [37].
- Elli (Apr. 2026): "Hürden beseitigt" vs. electrive (Mai 2026): MiSpeL noch nicht in Kraft: Stand der Umsetzung klären.
- Studien 2026-2030 (IEA, Agora, Fraunhofer ISE-Leitfaden) nur sekundär zitiert; Primärdokumente prüfen.
- Messkonzept: Genaue Anforderungen pro Netzbetreiber (Zweitzähler vs. Pauschaloption) sind nicht final.

## Quellen

1. https://www.electrive.com/2025/09/10/bmw-group-and-e-on-launch-first-v2g-offer/ (2025)
2. https://www.electrive.com/2026/10/13/mercedes-benz-introduces-v2g-package-for-private-customers/ (2026)
3. https://www.electrive.com/2026/06/23/vw-and-elli-launch-v2g-offer-with-up-to-e720-euros-annual-bonus/ (2026)
4. https://www.electrive.com/2026/04/17/vw-and-elli-to-launch-v2g-offering-in-q4-2026/ (2026)
5. https://www.electrive.com/2026/04/15/the-mobility-house-to-offer-free-electricity-for-v2g-customers/ (2026; nennt E.ON 0,24 EUR/h, 0,40 EUR/kWh)
6. https://www.electrive.com/2026/06/18/the-mobility-house-ecog-and-ev-tech-unveil-bidi-wallbox/ (2026)
7. https://www.electrive.com/2025/04/21/how-will-customers-benefit-from-bidirectional-charging-five-questions-for-michael-rahil-from-e-on/ (2025)
8. https://www.electrive.com/2025/02/11/how-v2g-is-changing-the-energy-landscape-an-interview-with-marcus-fendt-from-the-mobility-house/ (2025)
9. https://www.electrive.com/2025/11/14/germany-clears-the-way-for-bidirectional-charging/ (2025)
10. https://www.electrive.com/2025/09/22/germany-to-align-bidirectional-charging-with-stationary-storage/ (2025)
11. https://www.electrive.com/2026/05/21/europe-must-close-ranks-on-bidirectional-charging-as-germany-gets-caught-in-red-tape/ (2026)
12. https://www.electrive.com/2026/08/19/from-promise-to-reality-the-state-of-bidirectional-charging/ (2026)
13. https://www.electrive.com/2024/10/22/renault-and-the-mobility-house-launch-v2g-project-in-france/ (2024)
14. https://www.electrive.com/2024/11/04/volkswagen-launches-bidirectional-charging-in-switzerland/ (2024)
15. https://de.wikipedia.org/wiki/Bidirektionales_Laden (abgerufen 2026-10; Zweitquelle)
16. (siehe 7) E.ON-Interview, Bi-clEVer, BDL Next
17. https://www.electrive.com/2026/06/01/polestar-and-clever-test-bidirectional-charging/ (2026)
18. https://www.electrive.com/2025/09/08/mercedes-introduces-new-alpitronic-fast-chargers-and-bidirectional-charging/ (2025)
19. https://www.electrive.com/2025/09/25/volkswagen-joins-task-53-programme-for-bidirectional-charging/ (2025)
20. https://de.wikipedia.org/wiki/Renault_5_E-Tech (Fahrzeugdaten)
21. (siehe 13) R5 in DE zunächst nur V2L 3,7 kW (Stand 2024)
22. https://www.electrive.com/2026/05/29/v2g-project-hyundai-group-and-vattenfall-test-evs-as-mobile-energy-storage/ (2026)
23. https://www.electrive.com/2025/06/11/utrecht-energized-launched-how-bidirectional-charging-is-set-to-make-the-breakthrough/ (2025); Kia EV9 V2L: https://en.wikipedia.org/wiki/Kia_EV9
24. https://en.wikipedia.org/wiki/Tesla_Cybertruck
25. https://en.wikipedia.org/wiki/Ford_F-150_Lightning
26. https://en.wikipedia.org/wiki/Nissan_Leaf
27. https://en.wikipedia.org/wiki/Vehicle-to-grid
28. https://en.wikipedia.org/wiki/Volvo_EX90
29. (siehe 17) Clever/Polestar
30. https://en.wikipedia.org/wiki/CHAdeMO
31. https://www.electrive.com/2025/03/10/mercedes-benz-and-the-future-of-bidirectional-charging/ (2025)
32. (siehe 8) Fendt/TMH-Interview
33. https://www.electrive.com/2025/04/07/vehicle-to-grid-is-a-stalled-vision-markus-hackmann-from-p3/ (2025)
34. (siehe 23) Utrecht: AC mit Onboard-Lader
35. https://www.electrive.com/?s=Mobilize+V2G (Suchliste; u. a. Lacroix-Artikel 2024-02-09)
36. https://ambibox.de
37. https://www.mobilityhouse.com/de_de/vehicle-to-grid (veraltet)
38. https://www.adac.de/rund-ums-fahrzeug/elektromobilitaet/laden/bidirektionales-laden/
39. https://www.electrive.com/?s=Wallbox+Quasar (Suchliste)
40. https://www.kostal-solar-electric.com/de-de/
41. (siehe 18) Alpitronic/Mercedes
42. (siehe 5) TMH-Angebot DE, Pilot FR
43. https://www.electrive.com/2025/06/24/octopus-energy-and-byd-launch-uks-first-v2g-bundle/ (2025)
44. https://www.electrive.com/2025/09/11/octopus-launches-all-in-one-ev-leasing-charging-and-home-energy-offer-in-germany/ (2025)
45. https://octopusev.com/powerloop (veraltet)
46. https://www.electrive.com/2024/02/24/german-government-funds-project-to-utilize-v2g-capability-of-commercial-fleets/ (2024)
47. https://de.wikipedia.org/wiki/Tibber
48. https://en.wikipedia.org/wiki/Vehicle-to-grid (IEA GEVO 2026 zitiert; SCE-Pilot 2016)
