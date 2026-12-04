---
type: wiki
kind: research
id: 11-preislogik-b2c-angebot
owner: orchestration
title: 11-preislogik-b2c-angebot
updated: 2026-12-04
sources: []
---

# 11 – Preislogik für ein B2C-Angebot aus Stromtarif, HEMS und bidirektionalem Laden (DE)

**Stand der Recherche:** 2026-11-27 (Web-Recherche, vier parallele Stränge). MiSpeL-Stichtag im Wiki war 2026-10-20, neuere Entwicklungen sind unten markiert.
**Methodik und Grenzen:** Ein Großteil der Angaben stammt aus Fachpresse, Ratgebern und Händlerseiten. Primärseiten waren teils nicht abrufbar (eon.de 403, octopusenergy.de 404). Die Agora- und FfE-PDFs waren nicht lesbar, die Studienzahlen dazu sind sekundär zitiert. **Keine Tarifpreisblätter (ct/kWh, Grundpreis) gefunden**, alle Arbeits- und Grundpreise sind daher "nicht belegt", sofern nicht genannt. Rechtliche Punkte sind keine Rechtsberatung und juristisch zu prüfen.

**Einordnungs-Legende:** **Fakt** = Gesetz, Urteil, Behörde, Primärseite · **Hersteller** = Herstellerangabe/-werbung · **Schätzung** = Dritt-/Anbieterangabe, nicht unabhängig geprüft · **n.b.** = nicht belegt.

---

## 1. Kurzfazit

- **Boni am Markt sind an Ansteckzeit gekoppelt, nicht an Geräte.** Ein fixer Bonus je Gerät (Auto/PV/Speicher) hat keine Entsprechung, am nächsten kommt die sonnen-Pauschale (65/100 €/Jahr je Batteriegröße).
- **Alle "fixen" Boni sind real "bis zu"-Deckel**: 720 €/Jahr (E.ON/BMW, Elli, erstes Jahr), 180 € (Tibber), 360 € (Ford/Octopus, Schwelle 300 h). Mercedes hat keinen Deckel (11,75 ct/h, ca. 515 €/Jahr bei 12 h/Tag).
- **Die PV-Zielgruppe ist ein Kernproblem:** BMW/E.ON nur mit Volleinspeisung, Mercedes nur ohne PV, Elli laut electrive (Juni 2026) mit PV-Ausschluss. Das passt nicht zur Hypothese "Hausbesitzer mit PV".
- **Unabhängige Erlöse liegen bei ca. 150–350 €/Jahr** (Obergrenze Fraunhofer 727 €). Die 720 € sind ein E.ON-Deckel. Netto nach Hardware liegt der mittlere Fall bei etwa null.
- **Hardware-Preisanker:** 1.995 € (Elli), 2.095 € (BMW), 2.990 € regulär (Mercedes/ChargeLine), Ambibox/Quasar 2 ab ca. 3.000–3.800 €, plus Installation. Das Ziel "3.000–4.000 € inkl. Installation" liegt über den OEM-Paketen.
- **Zahlungsbereitschaft ist kaum belegt:** HEMS, BiDi-Wallbox-Aufpreis, Einmalzahlung vs. Abo, "bis zu"-Wirkung, kWh vs. Euro-Bonus: n.b. Belegt ist die Präferenz für Fixpreis/Planbarkeit.
- **Rechtlich riskant:** absolute Claims ("kostenlos", "keine Stromkosten") und "bis zu"-Werte ohne Bezugsgrößen (Wettbewerbszentrale gegen 1Komma5°).
- **Installateur-Provisionen sind öffentlich fast nicht belegt** (nur E.ON-HEMS: bis 120 €, Leadpreise 25–200 €).
- **Smart Meter ist Engpass:** 26,1 % der Pflichteinbaufälle (Stichtag 30.06.2026), über alle Messlokationen 5,9 %.

---

## 2. Wettbewerber-Preise

### 2.1 Tarife und Bonusmodelle

| Anbieter | Baustein | Preisstruktur | Betrag | Bedingungen | Stand | Quelle | Einordnung |
|---|---|---|---|---|---|---|---|
| Tibber | Simple Fix + Ladebonus | Tarif + Bonus je Stunde | 7 ct/h, max. 15 €/Monat = 180 €/Jahr (vor Smart Meter max. 7,50 €/Monat). Tibber-Gebühr 5,99 €/Monat laut Presse | 12 Monate Laufzeit/Preisgarantie, Smart Meter, App, Wallbox/Auto mit Direktintegration; Auszahlung nach 12 Monaten; kein aktives Laden nötig | 2026; 15.06.2026 | https://tibber.com/de/stromtarif/fixer-stromtarif ; https://www.electrive.net/2026/06/15/tibber-startet-fixtarif-mit-ladebonus-fuer-e-autos/ | Bonus: Hersteller (Primärseite). Deckel erst bei ca. 214 h/Monat erreicht. Arbeits-/Grundpreis n.b. |
| Tibber | Grid Rewards (zu Smart Dynamic) | Gutschrift | bis 150 €/Jahr; mit Smart Charging bis 290 €, gesamt bis 440 € | Smart Dynamic, Smart Meter, kompatible Wallbox/Auto; kein V2G | 16.09.2026 | https://tibber.com/de/magazine/power-hacks/smart-charging-mit-grid-rewards | Hersteller, "bis zu" |
| 1Komma5° | Heartbeat + Dynamic Pulse | Hardware + Software-Abo + dynamischer Tarif | 599 € bzw. 699 € einmalig + 14,99 €/Monat (Vergleichsseiten); älter 9,99 €/Monat + 4,49 € Grundgebühr | Dynamic Pulse 1 Monat Mindestlaufzeit; Smart Meter, Heartbeat | 2026, undatiert | https://1komma5.com/de/heartbeat/ ; https://42watt.de/magazin/1komma5-erfahrungen | Ratgeber, **Widerspruch 599 vs. 699 €** und Grundgebühr ja/nein. Preise nicht auf Primärseite belegt |
| 1Komma5° | "bis zu 1.000 €" | Modellrechnung, keine Zahlung | bis 1.000 €/Jahr "Vorteil" | Annahme 35 ct Bezug/8 ct Einspeisung; Smart Meter, Heartbeat, Energy-Trader-Vertrag | 2026 | https://42watt.de/magazin/1komma5-erfahrungen | Hersteller-Werbung, kein Bonus |
| 1Komma5° | Speicheraktion | Einmalrabatt | "bis zu 3.500 €", bis 30.11.2026 | Details n.b. | 2026 | https://1komma5.com/de/heartbeat/dynamischer-stromtarif-dynamic-pulse/mit-speicher/ | Hersteller, im Abruf nicht bestätigt |
| 1Komma5° | Altmodell 2023 | Preisdeckel | 15 ct/kWh, 2.000 kWh je Gerät | Bestandsverträge laut Anbieter zum 01.06.2026 umgestellt | 13.09.2023 | https://www.pv-magazine.de/2023/09/13/1komma5-bietet-dynamischen-stromtarif-mit-15-cent-preisdeckel-fuer-speicher-wallbox-und-waermepumpe/ | Veraltet, Referenz |
| E.ON + BMW | V2G-Tarif "Home & Drive V2G" + Wallbox | Fixer AP/GP, Ansteckbonus, Rückspeisevergütung | 24 ct/h, max. 60 €/Monat = 720 €/Jahr; Rückspeisung 40 ct/kWh (andere Quelle 42); Wallbox 2.094–2.095 € ohne Installation; 700 € Rabatt für erste 100 iX3-Kunden (bis 31.12.2026) | Smart Meter; nur BMW Neue Klasse; PV nur Volleinspeiser; Bonus rechnet mit AP 32,97 ct/kWh; Laufzeit n.b. | 09.02.2026 | https://newsroom.bmwgroup.com/global/de/erstes-bidirektionales-vehicle-to-grid-v2g-ladeangebot-deutschlands-von-bmw-group-und-eon-wallbox-und-stromtarif-ab-sofort-bestellbar ; https://www.pv-magazine.de/2026/02/09/bmw-und-eon-starten-angebot-fuer-bidirektionales-laden/ | Primär (Pressemitteilung); 720 € ist Deckel. Cent-Preise n.b. |
| Elli (VW-Konzern) + TMHE | V2G Flow/Return + Elli BiDi Charger | Ansteckbonus, später Rückspeisevergütung | 24 ct/h ab 3 h Ladevorgang, max. 60 €/Monat, max. **720 € im 1. Vertragsjahr**; Rückspeisung "perspektivisch" 40 ct/kWh; Wallbox 1.995 € inkl. MwSt. und Versand | Tarife je 12 Monate; Smart Meter Pflicht; Start Dez. 2026; Bonus nur für begrenzte Kundenzahl; ID-Modelle mit SW 3.5 (≥77 kWh) oder SW 6 | 25.11.2026; 23.06.2026 | https://www.pv-magazine.de/2026/11/25/vw-startet-angebot-fuer-vehicle-to-grid-laden/ ; https://www.electrive.net/2026/06/23/vw-und-elli-schnueren-v2g-angebot-mit-bis-zu-720-euro-bonus-pro-jahr/ | Presse. **Widersprüche:** "pro kWh" (pv magazine) vs. "pro Stunde" (andere, plausibler); PV-Ausschluss im Juni, im November nicht wiederholt; Bonus nur 1. Jahr; Arbeitspreise n.b. |
| Mercedes + TMHE | MB.Charge Home Pro Intelligent (ChargeLine BiDi + Tarif "Intelligent Pro Eco") | Ansteckvergütung ohne Deckel | 11,75 ct/h (ca. 515 €/Jahr bei 12 h/Tag; Mercedes: ">500 €"); Wallbox regulär 2.990 €, erste 500 Kunden 1.990 € bis 31.03.2027, plus 250 € Guthaben MB.CHARGE Public | Smart Meter; nur GLC/C-Klasse; **nur Haushalte ohne PV**; Mercedes rechnet Amortisation 4–6 Jahre; Installation extra (VDI Nachrichten: ca. 1.000 €, Schätzung); Tariflaufzeit n.b. | 12.–14.10.2026 | https://media.mercedes-benz.com/article/cc7be439-a216-4590-80f5-3c1632de6a9f ; https://www.pv-magazine.de/2026/10/14/mercedes-benz-startet-bidirektionales-laden-in-deutschland/ | Presse/Primär. Tarifpreis n.b. |
| Octopus + Ford | V2G-Tarif + Ambibox | Schwellenbonus + Rabatt | 30 €/Monat ab 300 h angesteckt (sonst 0) = 360 €/Jahr; 18 ct/kWh Rabatt auf Ladestrom bis ca. 2.400 kWh; Ambibox-Paket 4.599 € inkl. Installation (Vergleichsseite) | Laufzeit n.b.; Octopus-Gesamtnutzen ca. 1.260 €/Jahr (Herstellerrechnung); FreeRide separat ab 2.599 €, 24 Monate | 09.02.2026 | https://www.fromtheroad.ford.com/de/de/articles/2026/ford-und-octopus-energy-starten-mit-bidirektionalem-laden--bis-z ; https://octopusenergy.de/octopus-freeride | Primär (Ford) / Hersteller |
| Rabot Energy | dynamic/comfort/fix/rabot.charge | Servicegebühr, Grundgebühr | 4,99 €/Monat (Portale); andere Quelle 9,99 € + 2,2 ct/kWh | Dynamic monatlich kündbar, comfort/fix 12 Monate | Nov. 2026 | https://www.rabot.energy/wallbox-stromtarif/ ; https://www.stromdiagnose.de/ratgeber/dynamische-stromtarife-2026-test | Ratgeber, **Widerspruch**; kein V2G/Wallbox-Bonus gefunden |
| Ostrom | SimplyDynamic, SimplyFair | Grundgebühr + Aufschlag/kWh | GG ca. 6 € (Mai) bis 8 € (Aug 2026); Aufschlag ca. 2,49 ct/kWh seit 04/2026; Neukundenbonus bis 300 € | Smart Meter für SimplyDynamic; Smart-Charging/V2G n.b. | 02.–08.2026 | https://ema-energiewelt.de/wissen/dynamische-stromtarife-tibber-ostrom-awattar-vergleich ; https://solar.red/ostrom/ | Ratgeber |
| sonnen | sonnenFlat / EnergyFix / EnergyDynamic | Freistrom, Fixkostenbeitrag, VPP-Beteiligung | VPP-Gewinnbeteiligung 65 € bzw. 100 €/Jahr je Batteriegröße; Fixkostenbeitrag 10 €/Monat bis Aktivierung; Netzbezug ab 0,40 €/kWh brutto | Preisgarantie "bis 31.12.2025" (veraltet); sonnenFlat läuft aus; AC-gekoppelt | 2026 | https://www.sonnen.de/haeufig-gestellte-fragen/sonnenflat ; https://energiemarie.de/stromanbieter/sonnen/tarife | Primär (FAQ, veraltete Fristen). "bis ca. 100 €" bestätigt als Obergrenze. Nachfolgetarife nur über Forum/Ratgeber |
| Renault/Mobilize + TMHE | V2G-Paket | Paket | Wallbox ca. 3.500 € (Ratgeber) | DE-Start "im Laufe 2026" angekündigt, unklar | 2026 | https://edison.media/energie/renault-bringt-v2g-aber-deutschland-muss-warten/25251567/ ; https://bidirektional-laden.at/v2g-tarife/ | Tarifbonus DE n.b. |
| Enpal | Enpal.One (PV, Speicher, Wallbox, EMS) | Miete, 20 Jahre | ab 98 €/Monat (Ratgeber); typisch 235–240 €/Monat; Wallbox +20–30 €/Monat (Schätzung) | 20 Jahre; Leistungsumfang widersprüchlich | Okt. 2026 | https://solar.red/enpal/ ; https://www.stromauskunft.de/solaranlage/miet-solaranlage-von-enpal/ | Ratgeber/Schätzung; kein V2G-Angebot belegt |
| priwatt | Balkon-PV, Speicher | – | Balkonsets ca. 249–1.099 € | Insolvenzstatus vor Verweis prüfen | 2026 | https://solarliebhaber.de/anbieter-test/priwatt | Wallbox-Miete/Tarif n.b. |

### 2.2 HEMS und Hardware

| Anbieter | Baustein | Preisstruktur | Betrag | Bedingungen | Stand | Quelle | Einordnung |
|---|---|---|---|---|---|---|---|
| Solar Manager | HEMS | Einmal (HW) + Abo | Abo BASIC 48 €/Jahr, PREMIUM 72 €/Jahr (inkl. MwSt.); HW Connect 2: 649,99–699 €, Flux 649–772 € (Händler) | Abo zwingend; Premium 3 Monate gratis (Händlerangabe); Mindestlaufzeit n.b. | 2026 | https://www.solarmanager.ch/de/preise ; https://www.greinsolar.de/alle_anzeigen/zubehoer/solar-manager-connect-2.aspx | Abo: Hersteller (Primär). **HW 750–800 € aus dem Briefing nicht bestätigt**, Händler zeigen 649–772 € |
| E3/DC | edsn-Wallbox (V2H, nur mit Hauskraftwerk) | Kauf | ca. 3.900 € netto + ca. 750 € Installation (Händler); Streuung 4.000–6.500 € | nur V2H, nur E3/DC-Partner; Auslieferung unbestätigt | 29.09.2026 | https://www.smarthome-kompass.de/tests/e3dc-edsn-bidi-wallbox | Händler, widersprüchlich |
| Fronius | Wattpilot | Kauf | ca. 940–1.120 € (nicht bidirektional) | keine bidirektionale Serienlösung belegt | 2026 | https://www.aceflex.de/magazin/fronius-bidirektionales-laden-ist-das-moeglich/ | Ratgeber |
| Kostal | BDL-Projekt | – | alter Listenpreis ca. 3.500 € | kein Serienprodukt belegt | 2026 | https://www.energiewende-check.de/bidirektionale-wallbox/ | veraltet/n.b. |
| Wallbox Quasar 2 | DC 11,5 kW | Kauf + Installation | Gerät ca. 3.300–3.800 € (Streuung 2.999–7.188 €); gesamt ca. 4.100–4.800 € | Zulassung DE seit 01/2026 | 2026 | https://automobilsalon-bellemann.de/news/bidirektionale-wallbox-praxis-test-2026-quasar-2-e3dc-ambicharge/ | Händler, Listenpreis n.b. |
| Ambibox ambiCHARGE | DC 11 kW | Kauf + Installation | ab 2.995 € netto (ca. 3.560 € brutto), Installation ca. 800 €; zusammen ab ca. 4.400 € | nur Reservierung, kein Liefertermin (06/2026) | 22.10.2026 | https://www.energiewende-check.de/bidirektionale-wallbox/ | Ratgeber (zitiert ADAC) |
| BMW Wallbox Professional | DC 11 kW | Kauf | 2.094–2.095 € ohne Installation | nur BMW Neue Klasse | 2026 | https://www.smarthome-kompass.de/tests/bmw-wallbox-professional-v2g | Händler/Presse |
| Sigenergy | Speicher-/Gateway-System | Kauf | SigenStor Gateway ab ca. 6.500 € mit Speicher; Wallbox-Preis n.b. | – | 2026 | https://www.adac.de/rund-ums-haus/energie/versorgung/bidirektionale-wallbox/ | Ratgeber |
| Zaptec Go 2 / Mennekes | AC, "V2G-ready" | Kauf | Zaptec ca. 764–1.035 €; Mennekes bidirektional n.b. | VW-Konzernfahrzeuge nur DC, daher inkompatibel | 2026 | https://www.wallboxdiscounter.com/de/wallbox/bidirektionale-wallbox/ | Händler |
| Allgemein | BiDi-Wallbox | Kauf | ADAC: ab ca. 2.100 € bis über 10.000 €; Mehrkosten ggü. AC 1.500–5.000 € | – | 2026 | https://www.adac.de/rund-ums-haus/energie/versorgung/bidirektionale-wallbox/ | Fakt (Marktpreise ADAC), Spannen über Dritte |
| Installation | DC-Wallbox | Arbeitskosten | ca. 800–1.500 € (DC), AC 300–800 €, bis 4.000 € mit Zählerschrankumbau; Zählerschrank 500–2.000 € | zertifizierter Elektriker, Netzbetreiber-Anmeldung | 2026 | https://www.energiewende-check.de/bidirektionale-wallbox/ ; https://volt-e.de/blog-wallbox-kosten | Schätzung |

### 2.3 Einordnung der Bonusmodelle (fix vs. "bis zu")

| Anbieter | Bemessung | Satz | Deckel | Zeitraum | "fix" oder "bis zu" |
|---|---|---|---|---|---|
| Tibber Ladebonus | Stunde angesteckt | 7 ct/h | 180 €/Jahr | 12 Monate, Auszahlung am Ende | bis zu |
| E.ON/BMW | Stunde angesteckt + V2G | 24 ct/h + 40 ct/kWh | 720 €/Jahr (nur Bonus) | n.b. | bis zu |
| Elli/VW | Stunde angesteckt (ab 3 h) | 24 ct/h | 720 € im 1. Jahr | 12 Monate, begrenzte Kundenzahl | bis zu |
| Mercedes | Stunde angesteckt | 11,75 ct/h | keiner | n.b. | nahe "fix", Höhe hängt an Stunden |
| Octopus/Ford | Schwelle 300 h/Monat | 30 €/Monat + 18 ct/kWh Rabatt | 360 €/Jahr | n.b. | fix bei Schwelle, sonst 0 |
| sonnen | VPP-Beteiligung | 65/100 €/Jahr | pauschal | 12 Monate | fix je Batteriegröße |
| Ostrom | Neukundenbonus | bis 300 € | – | nach ≥1 Jahr | bis zu |

### 2.4 Förderung, Quersubvention, Miete

- **Quersubvention (Fakt, Presse):** BMW 700 € für 100 Kunden; Mercedes 1.000 € Rabatt für 500 Kunden + 250 € Guthaben (bis 31.03.2027); Ford/Octopus 18 ct/kWh Rabatt; Elli 1.995 € (Subvention vermutlich, **nicht belegt**). Wer die Aktionen trägt (OEM, Stromanbieter), wird nirgends ausgewiesen: n.b.
- **Förderung:** KfW-Zuschüsse für private Wallboxen eingestellt (Ratgeber, enyo nennt noch 442, vermutlich veraltet). Bundesprogramm "Laden im Mehrparteienhaus" (bis 2.000 € für bidirektionalen Ladepunkt, seit 15.04.2026) ist für EFH-B2C nicht relevant (Ratgeber). Landesförderungen widersprüchlich, Primärprüfung nötig.
- **Mietmodelle:** Enpal (PV/Speicher/Wallbox) nur über Ratgeber belegt; Miete oder Finanzierung speziell für BiDi-Wallboxen: n.b.
- **Audi, Hyundai, Kia, Volvo/Polestar, Nissan:** kein vergüteter V2G-Tarif in DE belegt (Stand 10/2026).

---

## 3. Zahlungsbereitschaft und Preiswahrnehmung (Studien)

**Gesamtlage:** Für HEMS-Zahlungsbereitschaft, BiDi-Wallbox-Aufpreis, Einmalzahlung/Abo/Erfolgsbeteiligung, "bis zu"-Wirkung und kWh- vs. Euro-Bonus wurde **keine belastbare deutsche Quelle** gefunden. Die Mercedes-Angaben aus dem Briefing (n=270, 73 %; 12/12; 7/14) konnten nicht gegengeprüft werden. Nur wenige Studien wurden im Volltext gelesen (vzbv, pv magazine, Centouris, Mannheim-Konferenzseite), der Rest basiert auf Suchzusammenfassungen. Vor Verwendung in Entscheidungsunterlagen Primärquellen nachziehen.

| Studie | Stichprobe | Befund | Belastbarkeit | Quelle |
|---|---|---|---|---|
| HEMS-Zahlungsbereitschaft (Endkunden) | – | Keine Studie gefunden | **n.b.** | – |
| gridX/KOSTAL Installateurumfrage, 04/2025 | 336 Installateure | Hohe vermutete Investitionskosten dominanter Grund gegen HEMS; 56 % sehen klaren Mehrwert. Indirekt, keine Euro-Werte | Hersteller, indirekt | https://www.gridx.ai/resources/installer-survey-turning-regulatory-and-market-changes-into-customer-value |
| vzbv/forsa, 07/2024 | 1.001 Erwachsene, haushaltsrepräsentativ | 53 % kennen dynamische Tarife nicht; 81 % schlecht informiert; 72 % würden mit Schutz vor Preisspitzen eher wechseln; Wechselschwelle 11–20 % Ersparnis (nur Infografik) | Fakt, Wechselschwelle schwach belegt | https://www.vzbv.de/pressemitteilungen/dynamische-stromtarife-19-millionen-haushalte-im-dunkeln |
| Ruhnau/Farag (Uni Köln), Mannheim-Konferenz 2026 | reale Tarifwahlen, Stichprobe unklar | Haushalte ohne Elektroheizung zahlen 19–40 % Aufpreis für 12 Monate Festpreis; mit Elektroheizung Festpreis unabhängig von Prämie | Fakt, vorläufig (Abstract, nicht peer-reviewed) | https://pretalx.com/mcee2026/talk/XBLPBU/ |
| Nakai et al., DE vs. JP (Ecological Economics 2024) | n nicht verifiziert | DE-Haushalte verlangen deutliche Kompensation für wechselnde Preise; Preisdeckel erhöht Wahl | Fakt (peer-reviewed), n/Euro-Werte nicht geprüft | https://www.sciencedirect.com/science/article/abs/pii/S0921800924001368 |
| ToU-Choice-Experiment (Energies 2020) | ca. 1.400 | Für Echtzeitpreise Kompensation ggü. Fixtarif nötig | Fakt, älter | https://www.researchgate.net/publication/340607304_Consumers'_Willingness_to_Accept_Time-of-Use_Tariffs_for_Shifting_Electricity_Demand |
| Schlereth et al. 2018 | 779 Kunden eines Anbieters | Preisdeckel erhöht Wahl dynamischer Tarife | Fakt, einzelner Anbieter, Fundstelle indirekt | https://www.sciencedirect.com/science/article/pii/S0140988322003012 |
| Fraunhofer ISI WP 2012 (Dütschke) | 160 | Statischer Tarif bevorzugt | Fakt, veraltet | https://www.isi.fraunhofer.de/content/dam/isi/dokumente/sustainability-innovation/2012/WP01-2012_Dynamische-Stromtarife_final_v1.pdf |
| Fraunhofer ISI (Helferich et al. 2024), Akzeptanz gesteuertes Laden | 689 E-Auto-Nutzende | Für 50 % spricht Kostensenkung für BiDi; Preisgestaltung größtes Gewicht. Keine Euro-WTP erkennbar | Fakt (Auszug) | https://www.digitale-technologien.de/DT/Redaktion/DE/Downloads/Publikation/IKT-EM/IKT-Akzeptanzstudie_01.pdf?__blob=publicationFile&v=5 |
| Centouris/Uni Passau, 09/2025 | 593 (Führerschein, ≥teilelektrisches Fahrzeug im Haushalt) | Finanzielle Anreize wichtigster Treiber; erwartete Vergütung Median ca. 500 €/Jahr; V2H klarer Favorit; Bedenken Verschleiß, Zusatzkosten, Komplexität | Fakt (Umfrage), Online, kleine Fallzahl | https://www.centouris.de/aktuelles/news/news-detail/wirtschaftlichkeit-des-bidirektionalen-ladens-aus-der-nutzersicht |
| Fünf-Länder-Studie (Quelle elektroquatsch.de, Träger nicht geprüft) | >10.000 Autofahrende | 53 % der E-Auto-Fahrer können sich V2G vorstellen; unter realen Bedingungen nur 17 % zahlungsbereit (Verbrenner 6 %) | Sekundär, Methode unklar | https://www.elektroquatsch.de/artikel/studie-zum-bidirektionalen-laden-hype-schlaegt-realitaet |
| "Bidirectional Charging Study" 07/2025 | 1.862 E-Auto-Fahrende | ca. 30 % bereit; Mehrheit bereit, bis 1.500 € in Technik zu investieren (Suchtreffer) | Hersteller/unklar | https://www.firmenauto.de/management/fuhrparkmanagement/bidirektionales-laden-flotten-v2g-v2h-verguetung-anbieter/ |
| YouGov für 1KOMMA5° | n nicht verifiziert | 49 % bereit, Verbrauch an Börsenpreise anzupassen; 6 % nutzen dynamische Tarife; größte Hürde Zufriedenheit (36 %) | Hersteller | https://1komma5.com/de/magazin/news/umfrage-fast-die-haelfte-der-deutschen-zu-flexiblem-stromverbrauch-bereit-nur-sechs-prozent-nutzen-dynamische-tarife/ |
| E.ON-Umfrage (Presseportal) | Hauseigentümer, n nicht verifiziert | Gut die Hälfte offen für Flex-Tarif ohne Preisschwankungen (Festpreis + Flexibilitätsbonus) | Hersteller | https://www.presseportal.de/pm/109984/6072170 |
| Verivox/Check24-Wechselmotive (via siriuscampus.de, t-online) | n nicht angegeben | 23 % wollen längere Preisgarantie; Gründe gegen dynamisch: 36 % zufrieden, 22 % fehlende Technik, 20 % Angst vor Kosten, 14 % Prinzip unklar | Hersteller, sekundär | https://www.siriuscampus.de/strommarkt-ein-viertel-der-haushalte-sind-preis-hopper-ein-drittel-ist-langfristig-treu/ ; https://www.t-online.de/heim-garten/aktuelles/id_101408190/dynamischer-stromtarif-mehrheit-scheut-technik-kosten-und-aufwand.html |
| Verbraucherzentrale NRW, PV-Pachtmodelle 2017 | 13 Modelle | Nur 3 von 13 finanziell attraktiv; Rechner teils mit unrealistischen Annahmen | Fakt, 2017, sekundär; stützt Abo-/Pacht-Skepsis, keine Präferenzstudie | https://www.pv-magazine.de/2017/12/06/verbraucherzentrale-nrw-moniert-unwirtschaftliche-photovoltaik-pachtmodelle/ |
| Einmalzahlung vs. Abo vs. Erfolgsbeteiligung | – | Keine Studie gefunden | **n.b.** | – |
| kWh-Gutschrift vs. Euro-Bonus | – | Keine Studie gefunden | **n.b.** | – |
| Wirkung von "bis zu"-Claims; Glaubwürdigkeit von Spar-Claims | – | Keine empirische Studie gefunden | **n.b.** (rechtlich: Abschnitt 6) | – |
| Wirkung von Rechnern mit eigenen Werten | – | Keine Wirkungsstudie gefunden; vzbv fordert Mindeststandards (Forderung, kein Befund) | **n.b.** | https://www.vzbv.de/pressemitteilungen/dynamische-stromtarife-19-millionen-haushalte-im-dunkeln |
| Wallbox-Aufpreis BiDi (WTP) | – | Keine Umfrage; nur Marktpreise (Abschnitt 2). T&E/Fraunhofer erwarten langfristig nur ca. 100 € Mehrpreis (Schätzung) | **n.b.** | https://www.pv-magazine.de/2024/10/30/bidirektionales-laden-kann-das-deutsche-energiesystem-bis-2040-jaehrlich-um-84-milliarden-euro-entlasten/ |

**Widersprüche:**
- Dynamik vs. Fixpreis: Stated Choice und Köln-Studie stützen Fixpreis; ein ENERDAY-2026-Abstract fand dagegen im Schnitt eine Präferenz für dynamische E-Auto-Tarife (Risikoaversion als Erklärung, Details nicht geprüft, https://conf.enerday.de/event/3/contributions/114/).
- Lohnt sich dynamisch? Verivox: für die meisten Haushalte in 5 Jahren nicht; vzbv/FÖS: ca. 7 % zusätzlich bei Verbrauchsverlagerung. Annahmen (Profil, Zeitraum) entscheiden. https://www.verivox.de/strom/nachrichten/dynamische-stromtarife-lohnen-sich-fuer-die-meisten-haushalte-noch-nicht-1120424/ ; https://www.vzbv.de/sites/default/files/2024-10/2024_VZBV%20Dynamische%20Tarife_final_0.pdf
- Absicht vs. Zahlung: 53 % V2G-Interesse vs. 17 % reale Zahlungsbereitschaft.

**Neukundenboni allgemein (Marktdaten):** Boni machen Tarife nur im ersten Jahr günstig (Finanztip, Verivox: Neukundentarife 5-Jahres-Schnitt 30,24 ct mit vs. 33 ct ohne Bonus; Octopus nennt ≥180 € Mehrkosten im 2. Jahr, Anbieterangabe). Quellen: https://www.finanztip.de/stromvergleich/stromtarif-mit-praemie/ ; https://www.inside-digital.de/news/strom-bonus-erst-180-euro-geschenkt-dann-kommt-die-rechnung

---

## 4. Rechenrahmen Nettovorteil pro Haushalt und Jahr

### 4.1 Eingangswerte (unabhängig vs. Hersteller)

| Wert | Quelle | Einordnung |
|---|---|---|
| V2G-Handel ohne PV bis 500 €/Jahr; mit PV + V2H + V2G 300–1.800 €/Jahr (nach 200 €/Jahr Technik-Mehrkosten; Preisbasis 2021/22-Spitzen, Durchschnitt 2024 ca. ein Drittel) | Agora Verkehrswende 2025, über https://www.cleanthinking.de/bidirektionales-laden/ | Unabhängig, Szenario, **sekundär zitiert**, Obergrenze auf Krisenpreisen |
| V2H mit PV + konstantem Tarif 150–300 €/Jahr; dynamischer Tarif ohne PV −50 bis +150 €/Jahr | Agora, über https://solarliebhaber.de/ratgeber/bidirektionales-laden-pv | Unabhängig, sekundär |
| Ersparnis 350–490 €/Jahr, Basisfall 350 € (3.100 kWh, 7 kWp, Preise 2021/22, 32 ct statisch, <20 Zusatzzyklen). Mehrkosten einmalig 2.700–5.800 € (2024), 1.200–3.100 € (2030); nötiger Erlös für 10 Jahre Amortisation 300–600 €/Jahr (2024), 100–300 € (ab 2030) | FfE für ADAC, 09/2023: https://www.ffe.de/wp-content/uploads/2023/09/Zwischenergebnisse_ADAC_Bidi_Studie.pdf | Unabhängig (im ADAC-Auftrag), Modellrechnung, Preise 2021/22 |
| Ersparnis bis 727 €/Jahr (bis 45 % der Stromrechnung) | Fraunhofer ISI/ISE für Transport & Environment, 10/2024: https://www.pv-magazine.de/2024/10/30/bidirektionales-laden-kann-das-deutsche-energiesystem-bis-2040-jaehrlich-um-84-milliarden-euro-entlasten/ | Obergrenze; Auftraggeber Interessenverband; unklar, ob netto nach Hardware |
| 362 €/Jahr (Familie, 10 kWp) | HTW Berlin, Salehi 2024 (Nebenangabe): https://solar.htw-berlin.de/wp-content/uploads/SALEHI-2024-Energetische-und-oekonomische-Bewertung-bidirektionaler-Ladeloesungen.pdf | Unabhängig, Annahmen nicht gelesen |
| VDE-Experte: 200–300 €/Jahr | pv magazine 10/2024 (siehe oben) | Schätzung |
| E.ON: bis 720 €/Jahr (24 ct/h, max. 60 €/Monat) | Abschnitt 2 | **Hersteller**, Deckel, kein Nettovorteil |
| Wirkungsgrad Laden+Entladen 80–86 % (FfE BDL 2023); stationäre Heimspeicher 87,9–97,1 %, Arbitrage lohnt ab ca. 71 % Systemwirkungsgrad (HTW/aquu 2026) | http://ffe.de/wp-content/uploads/2023/03/BDL-Abschlussbericht.pdf ; https://solar.htw-berlin.de/wp-content/uploads/HTW-aquu-Stromspeicher-Inspektion-2026.pdf | Unabhängig; HTW-Wert nicht auf Autos übertragbar |
| Batterieverschleiß: Agora 1,7–5,8 % Kapazitätsverlust nach 10 Jahren; Fraunhofer: bis +9 % Lebensdauer möglich | über cleanthinking | Sekundär, **nicht in Euro bewertet** |
| Dynamischer Tarif ohne steuerbare Lasten 20–70 €/Jahr; mit E-Auto/WP 100–400 € | Neon/Naturstrom-Studie, https://www.naturstrom.de/Betreiber/user_upload/Folien_zu_Neon-Studie_zu_Dynamischen_Stromtarifen.pdf | Auftraggeber Tarifanbieter, mit Vorbehalt |
| § 14a Modul 1: 110–190 €/Jahr; Modul 3 zusätzlich 50–250 € (nur mit Smart Meter) | https://ema-energiewelt.de/wissen/netzentgelte-paragraph-14a-steuerbare-verbraucher-2026 ; https://lehr-energiesysteme.de/14a-enwg/ | Ratgeber; Modul 3 Schätzung; **nicht V2G-spezifisch** |
| Gewerbe/Flotten 2.200–9.500 €/Jahr | Agora-Zusammenstellung | Nicht für Haushalte verwenden |

**Einordnung der "500–720 €" aus dem Briefing:** 720 € = E.ON-Deckel (Herstellerangabe), 500 € = Agora-Obergrenze für V2G ohne PV (unabhängig). Unabhängige Mittelwerte liegen bei 150–350 €.

### 4.2 Drei Szenarien (eigene Rechnung, Eingangswerte oben)

Annahmen: Hardware-Annuität = Mehrkosten ÷ 10 Jahre, ohne Zins. Batterieverschleiß nicht bewertet. Unklar, ob Studienwerte Messstellenkosten enthalten. Ob Brutto-Nutzen und Mehrkosten aus derselben Studie stammen, ist unterschiedlich (konservativ/optimistisch mischen Quellen).

| Posten (€/Jahr) | Konservativ | Mittel | Optimistisch |
|---|---|---|---|
| Brutto-Nutzen | 150 (Agora V2H+PV, konstanter Tarif) | 350 (FfE-Basisfall) | 727 (Fraunhofer-Obergrenze) |
| Messstelle/Steuerung (§ 30 MsbG-Obergrenzen) | −50 bis −100 | −50 | −50 |
| Hardware-Annuität (Mehrkosten/10 J.) | −270 bis −580 (FfE 2024) | −120 bis −310 (FfE 2030) | −120 (FfE 2030, Untergrenze) |
| **Netto** | **−170 bis −530** | **−10 bis +180** | **+557** |

(Der Agent hatte beim Mittelfall −20 bis +180 gerechnet. Nachgerechnet: 350 − 50 − 310 = −10.)

**Nicht einrechnen / nicht addieren:** § 14a-Entlastung ist nicht V2G-spezifisch (Wallbox oder Wärmepumpe lösen sie ohne BiDi aus). Dynamischer-Tarif-Ersparnis überschneidet sich teilweise mit V2G-Erlösen. Der E.ON-Deckel gehört in keine Spalte, ihm fehlt die Gegenseite (Strom, Verschleiß, Wirkungsgrad). Eine belegte Gesamtrechnung nach Netzentgelten, Steuern, Umlagen, Wirkungsgrad und Verschleiß für einen typischen Haushalt: **n.b.**

### 4.3 Anbieterseitige Kostenblöcke

| Block | Wert | Quelle | Einordnung |
|---|---|---|---|
| Messstellenbetrieb iMSys (§ 30 MsbG) | bis 6.000 kWh 30 €/Jahr; Pflichtfall 6.000–10.000 kWh 40 €; 10.000–20.000 kWh 50 €; PV 7–15 kW 50 €; Steuerung +50 €. Einbau auf Verlangen: Angemessenheitsvermutung bis 100 € einmalig (§ 35 MsbG) | https://42watt.de/magazin/smart-meter ; https://www.energie-experten.org/news/eeg-2027-erste-direktvermarkter-fuer-kleinanlagen-starten-angebote | Gesetzesrahmen über Sekundärquellen; eine Quelle nennt 20/50 €; Gesetzestext nicht geprüft |
| Direktvermarktung Kleinanlage | Studie: 200 € einmalig + 142,80 €/Jahr, Ziel ca. 50 €/Jahr. Markt: 3–8 €/Monat oder 0,2–0,4 ct/kWh; SpotmyEnergy 5,99 €/Monat + 1 ct/kWh; 1KOMMA5° rechnet mit 150 €/Jahr | https://www.agora-energiewende.de/publikationen/vom-hausdach-in-den-strommarkt ; https://peak-energy.gmbh/blog/1komma5-direktvermarktung-einordnung | Studie unabhängig (Zahlen über Suche); Marktpreise Hersteller |
| Hardware-Subvention | Aktionsrabatte 700–1.000 € belegt, Träger n.b. | Abschnitt 2 | Fakt (Rabatt), Subventionsträger n.b. |
| CAC/Leadpreise Solar | geteilt 15–75 €, exklusiv online 40–150 €, telefonisch vorqualifiziert 120–250 €; Kosten je Auftrag ca. 260–1.500 € | https://anfragenfluss.de/neuigkeiten/photovoltaik-leads-kosten-preise-modelle ; https://www.leadfluss.de/blog/photovoltaik-leads-kosten | Lead-Anbieter, interessengeleitet |
| CAC Stromvertrieb | n.b. (Monitoringbericht weist Vertrieb und Marge nur zusammen aus) | https://data.bundesnetzagentur.de/Bundesnetzagentur/SharedDocs/Mediathek/Monitoringberichte/MonitoringberichtEnergie2025.pdf | n.b. |
| Beschaffung, Bilanzierung, Support je Kunde | n.b. | – | n.b. |
| Kontext Neukundenpreis | 34,9 ct/kWh (modelliert 01/2026), Bestandskunden 37,4 ct/kWh (2025) | Monitoringbericht 2025 | Fakt |

### 4.4 MiSpeL (Stand 27.11.2026)

**Fakten:**
- BNetzA-Festlegung 618-25-02 am 01.10.2026 erlassen, mit Bekanntgabe wirksam: https://www.bundesnetzagentur.de/SharedDocs/Pressemitteilungen/DE/2026/20261001_Mispel.html (Volltext: https://www.bundesnetzagentur.de/DE/Fachthemen/ElektrizitaetundGas/ErneuerbareEnergien/EEG_Aufsicht/MiSpeL/DL/MiSpeL_TenorMitBegruendung.pdf). Andere Quellen nennen abweichende Daten (01.04.2026), BNetzA ist maßgeblich.
- Erfasst stationäre Speicher und bidirektionale Ladepunkte. Zwei Optionen: Abgrenzungsoption (alle, meist zwei Zähler) und Pauschaloption (bis 30 kWp, ein viertelstundengenauer Zweirichtungszähler). Pauschal bis zu 500 kWh je kWp als gefördert nutzbarer Solarstrom, darüber nach fester Formel als Netzstrom (Gleiss Lutz, 04.11.2026: https://www.gleisslutz.com/de/know-how/update-batteriespeicher-bundesnetzagentur-beschliesst-mispel-festlegung).
- Bis 30.09.2027 nur im Einvernehmen mit Netz- und Messstellenbetreiber, ab 01.10.2027 Pflicht zur Ermöglichung.
- **Neu gegenüber Wiki-Stichtag:** Pauschaloption gilt erst ab dem Monat nach Beihilfe-Genehmigung der EU-Kommission. In Quellen bis November 2026 **keine Genehmigung und kein Zeitplan gefunden** ("ausstehend, Termin unbekannt"). Die Abgrenzungsoption hängt nicht daran. (https://www.netze-bw.de/stromeinspeisung/mispel ; https://www.prometheus-recht.de/bundesnetzagentur-mispel-speicher/)

**Was ist darstellbar:** MiSpeL legt **keine** Endkunden-Preisobergrenzen oder Euro-Boni fest, sondern Mengenabgrenzung und Förderung. Ein "Bonus in €/kWh" lässt sich daraus nicht ableiten. Qualitativ: Wegfall der Doppelbelastung bei Netzentgelten/Umlagen, EEG-Förderung bleibt bei Zwischenspeicherung. Vor Genehmigung nur über die Abgrenzungsoption mit zwei Zählern und Netzbetreiber-Zustimmung.

**Offen in der Auslegung:**
- Stromsteuer: § 5a StromStG seit 01.01.2026 (keine Steuer auf V2H/V2B ohne Netz der allgemeinen Versorgung, https://batteriespeicher-report.de/aktuelles/stromsteuer-reform-2026-speicher). Quellen widersprechen sich, ob dies für V2G/Zwischenspeichern von Netzstrom im Auto gilt (eine Quelle: nur mit eigener PV; cleanthinking: nur stationäre Speicher). Nicht am Gesetzestext geprüft.
- Netzentgeltprivileg für zwischengespeicherten Netzstrom hängt über § 118 Abs. 6 EnWG an § 21 EnFG, Übertragung der MiSpeL-Grundsätze laut Gleiss Lutz wahrscheinlich, nicht abschließend geklärt.
- AgNes (Netzentgeltsystematik ab 01.01.2029): Entwurf 06.08.2026, Konsultation bis 18.09.2026, Festlegung noch nicht erlassen. Offen, ob das Speicher-Netzentgeltprivileg entfällt (Gleiss Lutz erwartet das); Vertrauensschutz nur bei Investitionsentscheidung vor Bekanntgabe (voraussichtlich 01.01.2027). https://batteriespeicher-report.de/aktuelles/agnes-festlegungsentwurf-2026 ; https://www.roedl.com/insights/agnes-festlegungsentwurf-netzentgelte-ab-2029/
- Netzentgelt-Befreiung für Rückspeisung seit 23.12.2025 laut cleanthinking (nur eine Quelle, sekundär).
- Praktische Umsetzung des Mess-/Bilanzierungskonzepts bei Netz- und Messstellenbetreibern bis 09/2027.

**Smart-Meter-Rollout (BNetzA, Stichtag 30.06.2026):** 26,1 % der quotenrelevanten Pflichteinbaufälle (1.259.270 von 4.831.178); über alle 54,1 Mio. Messlokationen 5,9 %; 41 Messstellenbetreiber bei 0 %; am 27.03.2026 leitete die BNetzA 77 Verfahren wegen Verfehlens der 20-%-Quote ein. Neuere Quartalsdaten nicht gefunden. https://bundesnetzagentur.de/1099028 ; https://www.klamm.de/news/smart-meter-rollout-261-prozent-der-quotenrelevanten-pflichteinbaufaelle-zum-30-juni-2026-ausgestattet-4N1313342.html

---

## 5. Provisions- und Margen-Spannweiten (Installateure und OEMs)

**Kernbefund:** Margen, Rabattstaffeln und Provisionssätze der Hersteller und Plattformen sind öffentlich **nicht belegt**. Wiederkehrende Provisionen für Installateure (z. B. Anteil an Stromvertrag/Bonus): **n.b.**

### 5.1 Installateure

| Thema | Aussage | Einordnung | Quelle (Datum) |
|---|---|---|---|
| E.ON Home HEMS-Partnerprogramm | Bis zu 120 € Prämie je Endkunde; 1 Punkt je installiertem HEMS = 20 €; zusätzlich Geld für Service-Verträge; 3 Stufen; keine Mindestabnahme; Auszahlung Januar 2027; wirkt als Einmalprämie; Willkommenspaket, Hotline, Schulungen, Endkunden-Support | Hersteller | https://www.pv-magazine.de/2026/02/24/eon-startet-hems-partnerprogramm-fuer-installateure/ (24.02.2026) |
| Fronius | Stufenmodell: Rabatt auf Schulungen (20/50/100 %) und Solar.web Premium; Kriterien u. a. 20 registrierte Seriennummern, 60 Schulungspunkte. Gegenleistung = Rabatt + Schulung, keine Provision | Hersteller | https://www.fronius.com/de-de/germany/solarenergie/installateure-partner/service-support/fronius-system-partner |
| KOSTAL | Installateur- und Handelspartnerprogramm; "höhere Marge" beworben, keine Zahlen, keine Mindestmenge | Hersteller, Zahlen n.b. | https://www.kostal-solar-electric.com/de/installateur-werden/ |
| Mennekes | dreistufiger Vertrieb über Großhandel/Handwerk; Konditionen n.b. | n.b. | https://www.mennekes.de/presse/nachrichten/wallbox-inklusive-installation-einfach-online-bestellen/ |
| TMHE Partnershop | Online-Großhandel für Reseller, über 1.000 Artikel, "attraktive" Konditionen | Hersteller, n.b. | https://www.mobilityhouse.com/de_de/partnershop-wallbox-grosshandel |
| 1Komma5° Handwerk | keine öffentlichen Konditionen; Stellenanzeige: Konditionen werden individuell verhandelt ("Kooperationsmodell") | n.b. | https://startup.jobs/partner-recruiting-manager-m-w-d-1komma5-handwerk-remote-1komma5-7196214 |
| Enpal | keine belegten Vergütungssätze/Zahlungsziele; Installation überwiegend über Subunternehmer; **unbestätigte Vorwürfe** zu ausbleibenden Zahlungen (Anwaltskanzlei zitiert Trustpilot) | n.b./unbestätigt | https://www.ra-poeppel.de/enpal-unter-beschuss-vorwuerfe-moderner-sklaverei-erschuettern-deutschen-solar-vorreiter/ |
| Zolar | Plattform seit 09/2024, über 700 Regionalpartner; Gebühr für Installateure nicht veröffentlicht. Affiliate: 30 € je Beratung, 200 € je Verkauf (Listing 200–500 €), das ist nicht die Installateurgebühr | Fakt (Affiliate-Listing), Installateurkonditionen n.b. | https://www.100partnerprogramme.de/p/zolar-5238/ |
| Check24/Tarifcheck | Affiliate 30 € je Solar-Lead; Wettbewerber (Leospardo) behauptet 120–180 € je Lead für Installateure | Fakt (Affiliate) / Wettbewerberbehauptung | https://www.check24-partnerprogramm.de/affiliate-marketing/ankuendigungen/empfehlung-tarifcheck-partnerprogramm-solaranlage/ ; https://leospardo.de/fachpartner/photovoltaik-leads-kaufen/ |
| Leadpreise PV | Gesamtspanne ca. 25–200 €; geteilt (3–5 Betriebe) 15–70 €, exklusiv online 40–150 €, vorqualifiziert exklusiv 120–200 €; Pay-per-Lead/Termin/Sale (Sätze n.b.) | Schätzung (Lead-Vermittler) | https://anfragenfluss.de/neuigkeiten/photovoltaik-leads-kosten-preise-modelle ; https://www.leadfluss.de/blog/photovoltaik-leads-kosten |
| Vermittlungsprovision | 10–20 % des Auftragsvolumens "typisch" (eine Plattform, nicht zolar-spezifisch) | Schätzung | https://solar.tr-immobilien.com/ |
| Solar Manager, Zaptec, Wallbox (Hersteller), Sigenergy | kein Partnerprogramm mit Konditionen gefunden | n.b. | – |

### 5.2 Erwartungen der Installateure (Frage 11)

Belastbare Studien zu Schulung, Support, Zahlungszielen sind weitgehend hinter Bezahlschranken. Verwertbar:
- EuPD Installateursmonitor 2008/09 (303 Befragte): zufriedenste Installateure bei vereinbartem Zahlungsziel mit Skonto, alt, nur Hinweis. https://www.sbz-online.de/solar/was-photovoltaik-handwerker-kuenftig-erwarten-heiss-umworbene-installateure
- EuPD InstallerMonitor 2020/21: Installateure binden sich kaum noch an feste Hersteller. https://www.solarserver.de/2021/05/11/mehr-wettbewerb-um-installateure-bei-photovoltaik-herstellern/
- EuPD 2018/19: Produktqualität wichtiger als Preis. https://www.pv-magazine.de/unternehmensmeldungen/produktqualitaet-deutlich-wichtiger-als-preise-kaufentscheidung-fuer-pv-module-wechselrichter-und-speicher-aus-sicht-des-installateurs/
- Speicher-Umfrage 374 Installateure (Händlerzusammenfassung): 10 % wollen besseren technischen Support/After-Sales; gefordert offene Plattformen und Integration von Fremdgeräten. https://shop.rongstar.de/aktuelle-markterhebung-zu-pv-speichern/
- EUPD InstallerMonitor 2024/25 (PDF) existiert, nicht ausgewertet: https://www.eupd-research.com/wp-content/uploads/EUPD_Research_PV_EES_InstallerMonitor_2024_2025.pdf
- ZVEH-Konjunkturumfragen: Geschäftsklima Frühjahr 2026 mit 65,6 Punkten niedrigster Wert seit über 15 Jahren; Dachanlagen-PV 2025 −10 %, Wärmepumpen +28 %; 52,1 % der Betriebe in PV aktiv (2024: 57,1 %). Zu Schulung/Support/Zahlungszielen nichts: n.b. https://www.elektro.net/127032/zveh-fruehjahrskonjunkturumfrage-2025-stimmung-truebt-sich-weiter-ein/ ; https://www.si-shk.de/zveh-fruehjahrsumfrage-geschaeftsklima-faellt-auf-15-jahres-tief-244245/
- ZVSHK, photovoltaik.eu: keine einschlägigen Treffer.
- Indirekt aus Programmen (Hersteller, kein Erwartungsnachweis): Schulungsrabatte (Fronius), Hotline, Willkommenspaket und Vertriebsschulung (E.ON), keine Mindestabnahme (KOSTAL, E.ON).

### 5.3 OEM-Bundles (Preisaufbau)

| OEM | Endkundenpreis | Bindung/Kopplung | Quelle |
|---|---|---|---|
| Mercedes (mit TMHE), 12.10.2026 | ChargeLine BiDi 1.990 € (erste 500 Kunden, bis 03/2027; regulär 2.990 €) + 250 € Guthaben; Bonus je angesteckter Stunde ohne Deckel; Installation extra | Tarif "Intelligent Pro Eco", App MB.CHARGE Home Pro, Smart Meter, Mercedes me ID; Tariflaufzeit n.b.; nur ohne PV | https://media.mercedes-benz.com/article/cc7be439-a216-4590-80f5-3c1632de6a9f |
| VW/Cupra/Škoda via Elli, Start 12/2026 | Wallbox 1.995 €; Bonus 24 ct/h, max. 720 €/Jahr; Installation/Smart Meter-Kosten nicht genannt | Nur als Paket Wallbox + App + zwei VW-Naturstrom-Tarife, je 12 Monate; Smart Meter Pflicht | https://www.pv-magazine.de/2026/11/25/vw-startet-angebot-fuer-vehicle-to-grid-laden/ ; https://www.goingelectric.de/2026/11/24/news/vwelli-v2g-wallbox-fuer-1-995-euro-bis-zu-720-euro-bonus/ |
| BMW/E.ON, seit 02/2026 | Wallbox 2.095 €, 700 € Rabatt für erste 100 iX3-Kunden; Bonus bis 720 €/Jahr; Rückspeisung 40/42 ct/kWh | Geschlossenes Paket Auto + Wallbox + Tarif "ÖkoStrom Home & Drive V2G"; Laufzeit n.b. | https://bidirektional-laden.at/v2g-tarife/ |
| Ford/Octopus | Ambibox 4.599 € inkl. Installation; 30 €/Monat ab 300 h; 18 ct/kWh Rabatt | Laufzeit n.b.; FreeRide separat ab 2.599 €, 24 Monate | https://bidirektional-laden.at/v2g-tarife/ ; https://octopusenergy.de/octopus-freeride |
| Renault/Mobilize | PowerBox Verso AC ca. 3.500 € (Vergleichsseite) | DE-Konditionen offen | https://bidirektional-laden.at/v2g-tarife/ |

Wer was subventioniert, wird nirgends offen ausgewiesen (n.b.). Erkennbar sind nur Aktionsrabatte. Die Boni sind an Anschlusszeit gekoppelt, nicht an Energie. Die tatsächliche Wirtschaftlichkeit ist Schätzung.

---

## 6. Rechtliche Hinweise (Stichpunkte, keine Rechtsberatung, alles juristisch zu prüfen)

Etliche Punkte stützen sich auf Ratgeber und Suchzusammenfassungen. Gesetzestexte (§ 41, § 41a EnWG, § 309 BGB) im Wortlaut gegenprüfen.

1. **Preisanpassung Strom (§ 41 EnWG).** BGH 21.10.2025, EnZR 97/23 (VZ NRW/immergrün): Preiserhöhungen nur wirksam bei verständlicher Begründung des konkreten Anlasses; "operative Gründe"/allgemein gestiegene Großhandelspreise genügen nicht; Mitteilung nur im Online-Postfach genügt nicht. Fakt. https://datenbank.nwb.de/Dokument/1080275/ ; https://www.verbraucherzentrale.nrw/urteilsdatenbank/energie/energieanbieter-immergruen-mitteilungen-ueber-preisaenderungen-unzureichend-111860. Klauseln, die das Sonderkündigungsrecht bei Weitergabe hoheitlicher Belastungen ausschließen, sind laut BGH unwirksam (Datum nicht verifiziert). BGH 13.05.2025, EnZR 24/24: kein Stromlieferverhältnis zwischen Ladesäulenbetreiber und Nutzer (relevant für Ad-hoc-Laden, nicht Haushaltsstrom).
2. **Bündelprodukte.** Laut Zusammenfassung darf der Letztverbraucher gebündelte Produkte separat kündigen (§ 41 EnWG). Ein ausdrückliches allgemeines Kopplungsverbot wurde nicht belegt (§ 42a EnWG nur für Mieterstrom). **Kernprüfpunkt** für Wallbox-plus-Tarif-Pakete. https://dejure.org/gesetze/EnWG/41.html
3. **Widerruf.** Energie im Fernabsatz/außerhalb von Geschäftsräumen: 14 Tage (§ 312g BGB), bei fehlerhafter Belehrung bis 1 Jahr + 14 Tage, Wertersatz für bezogene Energie. Ob Wallbox-Kauf und Stromvertrag verbundene Verträge (§ 360 BGB) sind und der Widerruf durchschlägt: **n.b., besonders prüfen**.
4. **Laufzeit/AGB (§ 309 Nr. 9, § 307 BGB).** BGH 08.01.2026, III ZR 8/25 (Telekommunikation): Mindestlaufzeit darf nicht erst ab Freischaltung beginnen; Ausstrahlung auf andere Branchen laut Kommentar möglich (Einschätzung). BGH 12.12.2012, VIII ZR 14/12: ein Jahr Erstlaufzeit ab Lieferbeginn bei Strom zulässig. Relevant, wenn Laufzeiten an Hardware- oder Smart-Meter-Einbau anknüpfen. https://rewis.io/urteile/urteil/no8-08-01-2026-iii-zr-825/ ; https://ra.de/urteil/bgh/urteil-viii-zr-1412-2012-12-12
5. **PAngV (ab 28.05.2022).** Gesamtpreis inkl. MwSt. und aller Preisbestandteile; bei Aufgliederung Gesamtpreis hervorheben; für Strom Arbeitspreis. Für Bundles offen: Darstellung von Wallbox, Installation, Bonus und Tarif als Gesamtpreis. https://www.ihk-bonn.de/fileadmin/dokumente/Downloads/Recht_und_Steuern/Vertragsrecht/Preisangaben_gegenueber_Verbrauchern.pdf
6. **UWG, Spar- und "bis zu"-Claims.**
   - Wettbewerbszentrale beanstandete 11/2024 Werbung "Kostenloser Strom für Braunschweig" von 1Komma5° (§ 5a Abs. 1 UWG): "kostenlos" werde als dauerhaft verstanden, tatsächlich fallen Netzentgelte/Steuern/Abgaben an; Hinweis auf Kauf von PV/Speicher/WP/Wallbox fehlte. 1Komma5° änderte auf "nahezu kostenlos" mit Zusatz; Ausgang offen. https://www.pv-magazine.de/2024/11/15/wettbewerbszentrale-beanstandet-werbung-von-1komma5-fuer-kostenlosen-strom/
   - BGH-Beschluss 11.07.2024, I ZR 152/23 ("bis zu 151,27 € sparen"): laut Titel prozessual (Bestimmtheit des Unterlassungsantrags), nicht die materielle "bis zu"-Frage; nur aus Suchtreffer. https://datenbank.nwb.de/Dokument/1051048/
   - OLG Hamm 08.11.2011, I-4 U 58/11: "Festpreis"-Werbung irreführend ohne Aufklärung über variable Bestandteile (relevant für "Planbarkeit"). https://nrwe.justiz.nrw.de/olgs/hamm/j2011/I_4_U_58_11urteil20111108.html
   - LG München I, 28.02.2023, 33 O 8940/21 (VZ NRW, SolarCloud/"virtueller Speicher"): Teile der Werbung irreführend (§ 5 UWG), kein "bis zu"-Fall.
   - VZ Niedersachsen: "bis zu 131 € Ersparnis/Jahr" bei Smart Meter, Entlastung nur mit zusätzlicher steuerbarer Verbrauchseinrichtung. https://www.verbraucherzentrale-niedersachsen.de/pressemitteilungen/werbung-fuer-smartmeter-verspricht-mehr-als-viele-haushalte-sparen-koennen-124017
   - VZ Brandenburg 2026: erfolgreiche Abmahnung wegen günstigem Preis ohne Hinweis "nur Neukunden".
   - Eine einschlägige Entscheidung speziell zu "bis zu"-Ersparnis bei dynamischen Tarifen oder V2G: nicht gefunden. Absolute Claims und "bis zu"-Werte ohne Bezugsgrößen (Verbrauch, Haushaltsgröße, PV/Speicher/Smart Meter) im Blickfang sind angreifbar. Übertragbar auf "bis zu 720 €" und "Wallbox amortisiert sich in 4 Jahren".
7. **Dynamische Tarife (§ 41a EnWG).** Seit 01.01.2025 müssen alle Lieferanten Kunden mit intelligentem Messsystem einen dynamischen Tarif anbieten (Ratgeberquellen; frühere Schwelle 100.000 Kunden wird unterschiedlich dargestellt). https://ema-energiewelt.de/wissen/dynamische-stromtarife-tibber-ostrom-awattar-vergleich
8. **Messstellenbetrieb (MsbG).** Einbau durch den Messstellenbetreiber, nicht den Lieferanten: Terminrisiko für Bundles. Obergrenzen siehe 4.3, Ratgeberquellen widersprechen sich teils. https://www.netz-trends.de/smart-meter-2026-wer-zahlt-wie-viel/
9. **Informationspflichten** (Vertragszusammenfassung, Energielieferverträge): nichts Belastbares gefunden, n.b.
10. **PV-Haushalte:** Ausschluss/Einschränkung bei BMW, Mercedes und laut Juni-Bericht Elli hängt an EEG/MiSpeL-Regeln (siehe 4.4). Für ein PV-Bundle rechtlich und regulatorisch vorab klären.

---

## 7. Lückenliste mit Testideen

| Lücke | Wie klären | Testidee |
|---|---|---|
| Zahlungsbereitschaft HEMS (Einmal vs. Abo) | Interviews/Conjoint/interne Daten | Conjoint oder Van-Westendorp mit 3 HEMS-Preisstufen (Hardware 0/400/750 €, Abo 0/48/72 €) im Konfigurator-Prototyp; Klickraten pro Variante |
| Aufpreis BiDi-Wallbox | Conjoint, Landingpage-Test | Preisvarianten (1.995/2.990/3.990 € inkl. Installation) auf OEM-Landingpage, Messung Anfrage- und Terminquote |
| Bonusform: kWh-Gutschrift vs. €/kWh vs. fix je Gerät | A/B-Test | Drei Bonus-Darstellungen im Konfigurator mit gleichem ökonomischem Wert; Verständnis- und Vertrauensfrage; Interviews mit n≥30 statt 14 |
| Wirkung "bis zu" vs. fixe Zahl vs. Rechner | A/B + Interviews | Claim-Varianten mit/ohne Rechner mit eigenen Werten; Glaubwürdigkeitsskala; juristische Freigabe vorab |
| Glaubwürdigkeit "keine Stromkosten" | Interviews | Claim-Test mit und ohne Beispielrechnung (12/12-Befund validieren) |
| PV-Haushalte: Ausschluss bei OEM-Tarifen | Prüfung bei Netzbetreibern, MiSpeL-Anmeldung, OEM-Partnerabstimmung | Technische/regulatorische Machbarkeitsklärung für PV + BiDi (Abgrenzungsoption) |
| Nettoerlöse BiDi-Kunden | Interne TMHE-Daten (V1G/V2G-Pilotkunden) | Auswertung realer Anschlusszeiten, Einspeise- und Ladeprofile; Verteilung statt Mittelwert |
| Installateur-Konditionen (Marge, Provision, Zahlungsziele) | Interviews/Mystery Shopping | 10–15 Interviews mit Installateuren; Provisionsmodell-Karten (Einmal vs. laufend vs. Lead) vorlegen |
| CAC je Kanal | Interne Kampagnendaten, Pilot | Kleiner Pilot je Kanal (OEM-Landingpage, Installateur, Webshop, Solar-Manager-Bestand), CAC je Abschluss |
| Marge/Kosten je Kunde (Beschaffung, Bilanzierung, Support) | Interne TMHE-Daten | Aus bestehendem V1G-Tarif ableiten |
| Tariflaufzeiten/Cent-Preise Wettbewerb | Preisblätter anfordern, Testbestellungen | Tarifrechner/Preisblätter von E.ON, Elli, Mercedes, Octopus beschaffen |
| Smart-Meter-Verfügbarkeit | Messstellenbetreiber-Daten, Kundenabfrage | Vorcheck pro PLZ/Netzbetreiber im Konfigurator; Absprungrate bei fehlendem Smart Meter |
| MiSpeL/Beihilfe, Stromsteuer, AgNes | Fachanwalt, Monitoring BNetzA/EU | Monatliches Update; Szenarien "mit/ohne Pauschaloption" im Angebot hinterlegen |
| Solar Manager Hardwarepreis | Direkt beim Hersteller | Preis- und Konditionsabfrage (Briefing 750–800 € vs. Händler 649–772 €) |

---

## 8. Preislogik-Optionen

Hinweis: Keine Empfehlung als Fakt. Pro/Contra nur aus den oben genannten Befunden. Alle Beträge sind Platzhalter aus Marktankern, keine Kalkulation.

### Option A: Hardware einmalig + Tarif mit Fixbonus je Gerät (Briefing-Logik)

- **Pro:** Fixpreis/Planbarkeit wird in mehreren Methoden bevorzugt (Stated Choice, reale Tarifwahl 19–40 % Aufpreis, 72 % Preisdeckel-Wunsch). Passt zur (nicht gegengeprüften) Mercedes-Studie (73 % Einmalzahlung HEMS). Markt hat keinen vergleichbaren Geräte-Fixbonus, Differenzierung möglich.
- **Contra:** Fixbonus je Gerät hat am Markt keine Entsprechung, Zahlungsbereitschaft n.b. Bonus ohne Gegenleistung muss aus Flex-Erlösen finanziert werden, die unabhängig bei ca. 150–350 €/Jahr liegen (Netto im Mittelfall um null). Bonus als "fix" bewerben ist UWG-sensibel, wenn er an Voraussetzungen hängt. Hohe Anfangsinvestition (Hardware 750–800 € + BiDi 3.000–4.000 €) vs. OEM-Pakete ab 1.995 €.

### Option B: Abo-Bundle (HEMS + Tarif + Wallbox in Monatsrate/Miete)

- **Pro:** Senkt die Einstiegshürde (hohe Investitionskosten sind laut gridX-Umfrage dominanter Hemmnisgrund, Herstellerbefragung). Enpal zeigt Mietmodelle am Markt (20 Jahre). Wiederkehrende Erlöse.
- **Contra:** Abo-/Pachtmodelle begegnen Skepsis (VZ NRW 2017: 3 von 13 attraktiv; YouGov 2015 75 % Skeptiker bei Stadtwerke-Kunden, alt). Präferenz Einmal vs. Abo für deutsche Kunden n.b. Für BiDi-Wallboxen keine Miet-/Finanzierungsangebote am Markt belegt. Rechtlich anspruchsvoll (Bündel, Laufzeit, verbundene Verträge, § 309 Nr. 9 BGB, BGH III ZR 8/25).

### Option C: Erfolgsbeteiligung (Anteil an Flex-Erlösen, wenig/keine Vorabzahlung)

- **Pro:** Passt zu sonnen (feste VPP-Beteiligung) und Rabot (Service 20 % der Einsparung, nur ein Portal, widersprüchlich). Anbieter trägt kein Bonusversprechen über realem Erlös. Vermeidet "bis zu"-Claim, wenn Auszahlung Ist-Erlös folgt.
- **Contra:** Bei Erlösen um 150–350 €/Jahr ist der Anteil klein (Beispiel: 50 % ergibt 75–175 €). Intransparente Erfolgsbeteiligung erzeugt Misstrauen (vzbv fordert Mindeststandards, Wirkung eigener Rechner n.b.). Erlöse 2021/22 waren Spitzen, Preisrisiko liegt beim Kunden. Verhältnis zu "Planbarkeit" (Fixpreis-Präferenz) unklar.

### Option D: OEM-analoges Ansteckbonus-Modell (Stundenvergütung mit Deckel, Hardware subventioniert für begrenzte Stückzahl)

- **Pro:** Marktüblich (BMW/E.ON, Elli, Mercedes, Tibber, Octopus), Kunden kennen "720 €"-Anker. Subventionierte Wallbox (1.995–2.095 €) senkt Einstiegspreis, Aktionsrabatte sind etabliert.
- **Contra:** Kein Alleinstellungsmerkmal, der Preisanker 720 € ist ein Deckel und kein Nettovorteil (E.ON-Cap, unabhängig 150–350 €). Subventionsträger und -höhe nicht belegt. Angebote schließen PV-Haushalte aus oder beschränken sie (BMW, Mercedes, laut Juni Elli), im Widerspruch zur PV-Zielgruppe. "Bis zu"-Claims rechtlich angreifbar (Wettbewerbszentrale). Hardware-Zielpreis 3.000–4.000 € inkl. Installation liegt über OEM-Paketen (1.995–2.095 € + Installation).

### Ergänzende Gestaltungshinweise aus den Befunden (keine Empfehlung)

- "Bis zu"-Werte und Boni immer mit Bezugsgrößen (Ansteckstunden, Voraussetzungen, Zeitraum, Kundenzahl) nennen; Modellrechnungen (z. B. 1Komma5° "bis zu 1.000 €") nicht als Bonus bezeichnen.
- Ein Rechner mit eigenen Werten ist durch die Befunde (VZ-Kritik an Anbieterrechnern, 12/12-Interviews) plausibel, die Wirkung ist aber n.b. und sollte getestet werden.
- Planbarkeit (Fixpreis) ist der am besten belegte Präferenztreiber.

---

## Quellen-Qualität (Kurzbewertung)

- Von Primärseiten bestätigt: Tibber (Ladebonus), BMW (Newsroom), Ford (Presse), Mercedes (Newsroom), Solar Manager (Abo), BNetzA-Pressemitteilung MiSpeL.
- Presse/Ratgeber/Händler: alle übrigen Tarif- und Hardwarepreise.
- Studien: überwiegend Sekundärzitate (Agora, FfE, Fraunhofer ISI/ISE, HTW), keine Originalprüfung der PDFs.
- Nicht abrufbar: eon.de (403), octopusenergy.de-V2G (404), Primärseiten von Rabot, Ostrom, priwatt, Enpal, Kostal, Fronius, Mennekes, Sigenergy.
