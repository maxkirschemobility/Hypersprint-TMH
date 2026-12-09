---
type: wiki
kind: research
id: 01-markt-hems-software
owner: orchestration
title: Markt für HEMS-Software in DACH/EU
updated: 2026-10-19
sources: []
---

# Markt für HEMS-Software in DACH/EU

Methodik: WebSearch war in dieser Umgebung nicht verfügbar. Alle Befunde stammen aus direkt abgerufenen Herstellerseiten und einer Marktforschungs-Übersichtsseite (Abruf 2026-10-19). Herstellerangaben sind Eigenangaben (Marketing) und nicht unabhängig geprüft. Wo eine Seite etwas nicht nennt, steht das unter "Lücken".

## Kurzfazit

- Marktgröße: MarketsandMarkets nennt für den globalen HEMS-Markt 4,81 Mrd. USD (2024) und 10,14 Mrd. USD (2029), CAGR 16,1 % ([MarketsandMarkets](https://www.marketsandmarkets.com/Market-Reports/home-energy-management-systems-market-262533128.html)). Eine belastbare DACH-/EU-Zahl wurde nicht gefunden.
- Es gibt vier Anbietertypen: Wechselrichter-Hersteller, unabhängige Energiemanager, Vollintegratoren und tarifgetriebene Versorger. Die Software wird meist nicht allein monetarisiert, sondern über Hardware, Tarif oder Finanzierung.
- Reine Software-Abos sind günstig: Solar Manager BASIC 48 EUR/Jahr, PREMIUM 72 EUR/Jahr ([Solar Manager Preise](https://www.solarmanager.ch/preise)). E3/DC wirbt dagegen mit "abofrei" ([E3/DC](https://www.e3dc.com/)).
- Der Tarif ist der zentrale Hebel für Erlöse: Tibber (Smart Dynamic, Tibber-Gebühr 5,99 EUR/Monat laut FAQ), Rabot (Grundgebühr, Smart Charging, Rabot Flow) und sonnen (EnergyDynamic/EnergyFix) koppeln Steuerung und Stromvertrieb ([Tibber](https://tibber.com/de), [Rabot](https://www.rabot.energy/), [sonnen](https://www.sonnen.de/)).
- B2B-Plattformen wie gridX liefern White-Label-HEMS an Versorger und Installateure (u. a. E.ON, Essent, IBC Solar) und beanspruchen "1 von 5 neuen Multi-Asset-HEMS in Europa" (Eigenangabe, [gridX](https://www.gridx.ai/)).
- Offenheit ist Standard-Versprechen: Solar Manager nennt über 700 unterstützte Geräte, gridX 500+ Geräte und 55+ OEMs, SMA unterstützt SG Ready, EEBUS, SEMP und Modbus ([Solar Manager](https://www.solarmanager.ch/), [gridX](https://www.gridx.ai/), [SMA](https://www.sma.de/produkte/monitoring-control/sunny-home-manager-20)).
- Regulatorik treibt Funktionen: §14a EnWG, Fernsteuerung über intelligente Messsysteme nach §9 EEG und 15-Minuten-Preise sind bei SMA, evcc und Rabot bereits abgebildet.
- Das Smart Meter ist der Engpass für dynamische Tarife; Anbieter bündeln es (E3/DC mit inexogy, Rabot mit eigenem Preismodell, Tibber über inexogy).
- Open-Source-Alternativen (evcc, Home Assistant mit über 2,7 Mio. Haushalten laut Eigenangabe) setzen Preis- und Offenheitsstandards für Technikaffine ([evcc](https://evcc.io/), [Home Assistant](https://www.home-assistant.io/)).
- Konsolidierung der Lösungsbreite: Anbieter positionieren sich als Komplettpaket (PV + Speicher + Wallbox + Tarif + App), z. B. Enpal.One, 1Komma5° Heartbeat, E3/DC.

## Befunde

### 1. Marktgröße und Wachstum

Fakten:
- Globaler HEMS-Markt: 4,81 Mrd. USD (2024), Prognose 10,14 Mrd. USD (2029), CAGR 16,1 % ([MarketsandMarkets](https://www.marketsandmarkets.com/Market-Reports/home-energy-management-systems-market-262533128.html)). Die Seite zeigt nur Zusammenfassungen; Titel nennt "Forecast to 2036", Zusammenfassung bezieht sich auf 2029 (Inkonsistenz auf der Quellseite).
- Regionaldaten für Europa/DACH: Grand View Research lieferte auf der abgerufenen Seite keine Zahlen ([Grand View Research](https://www.grandviewresearch.com/industry-analysis/europe-home-energy-management-systems-market-report)).
- Installierte Basis (Eigenangaben): SMA 420.000 Sunny Home Manager weltweit ([SMA](https://www.sma.de/produkte/monitoring-control/sunny-home-manager-20)); gridX 250.000+ vernetzte Assets in 12 Ländern ([gridX](https://www.gridx.ai/)); Home Assistant über 2,7 Mio. Haushalte ([Home Assistant](https://www.home-assistant.io/)); Tibber 1.000.000+ User (nicht nur Deutschland, [Tibber](https://tibber.com/de)); Enpal über 140.000 Kunden ([Enpal](https://www.enpal.de/)); FENECON über 40.000 gelieferte Systeme ([FENECON](https://www.fenecon.de/)); Rabot 200.000 Kunden laut Hero-Text, 100.000 Haushalte laut strukturierten Daten, also inkonsistent ([Rabot](https://www.rabot.energy/)).

Interpretation: Die Marktgröße ist nur als globale Orientierung belegt; Wachstum im zweistelligen Bereich passt zur Vielzahl neuer Angebote, ist aber für DACH nicht verifiziert.

### 2. Anbietertypen

**A. Wechselrichter-/Hardware-Hersteller**
- SMA Sunny Home Manager 2.0: prognosebasiertes Lastmanagement (48 h), EV-Laden mit Zielvorgabe oder Kostenlimit, dynamische Tarife (DE, BE, NL; FAQ zusätzlich SE, PL, AT, CH), Anbindung per SG Ready, EEBUS/SEMP, Modbus, Shelly/FRITZ!. Release 2.18.14.R (ca. April 2026) bringt Fernsteuerung nach §9 EEG und §14a-Unterstützung. Kein Preis genannt; Vertrieb über Handelspartner und Fachhandwerker ([SMA](https://www.sma.de/produkte/monitoring-control/sunny-home-manager-20)). Geschäftsmodell (Interpretation): Software als Hardware-Zusatz und Bindung ans Ökosystem.
- Huawei FusionSolar: Smart Energy Controller, SmartAssistant, LUNA2000-Speicher, App; Vertrieb über Distributoren/Installateure, Finanzierung (S-Factoring), Garantieverlängerung ([Huawei](https://solar.huawei.com/de/)). Preise nicht genannt.
- Victron: GX-Geräte (Cerbo GX) als Hub, Fremdgeräte (Fronius, SMA, ABB/FIMER, SolarEdge), Steuerung per GUI und Modbus TCP, Fernzugriff über VRM-Portal ([Victron](https://www.victronenergy.com/live/venus-os:start)).
- Fronius, Kostal, SolarEdge: nicht belegt (Fronius-Seite 404; Kostal/SolarEdge nicht abgefragt). SolarEdge, Tibber und andere sind Mitglieder der EEBus Initiative ([EEBUS](https://www.eebus.org/)).

**B. Unabhängige Energiemanager**
- Solar Manager (CH): herstellerunabhängig, über 700 Geräte, Zielgruppe Ein-/Mehrfamilienhäuser inkl. ZEV/vZEV/LEG, Vertrieb stark über Installateure und Partner. Abo: BASIC CHF 44 / EUR 48 pro Jahr, PREMIUM CHF 66 / EUR 72 pro Jahr, 3 Monate Test, ZEV +CHF 12 je Einheit ([Solar Manager](https://www.solarmanager.ch/), [Preise](https://www.solarmanager.ch/preise)). Hardware-Preis nicht belegt.
- evcc: Open Source, läuft auf eigener Hardware, Laden mit Solarüberschuss, dynamische Tarife, Wärmepumpen, §14a-Reduzierung, Lastmanagement; Finanzierung über Community/Sponsoren (u. a. Victron, Warp, lekker Energie, Sourceful) ([evcc](https://evcc.io/)). Protokolle OCPP/Modbus/EEBUS nennt die Startseite nicht.
- Home Assistant: Open Source, lokal, über 2,7 Mio. Haushalte, Cloud-Abo existiert (Preis nicht auf der Seite) ([Home Assistant](https://www.home-assistant.io/)).
- Loxone: Smart-Building-Anbieter mit Energiemanagement; Aktuell (2026-10-19) meldet Loxone einen Cyberangriff auf interne Systeme (18.10.2026), Miniserver/Remote Connect nach eigener Aussage nicht betroffen ([Loxone](https://www.loxone.com/dede/)). Produktdetails nicht belegt.
- gridX (B2B): White-Label-Plattform mit Paketen Connect/Control/Optimize/Flex, gridBox-Gateway, Installer-Hub, Endkunden-App, Unified API; Kunden E.ON, Essent, IBC Solar, greenblocks; Partnerprogramm "Ready for gridX"; Flex-Handel (über 40 MWh/Tag auf 13.000 aktiven Systemen, Eigenangabe); ISO 27001 für 2026 in Arbeit ([gridX](https://www.gridx.ai/)).
- FENECON: Speicherhersteller mit offenen Systemen, FEMS-Portal, OpenEMS (Open Source); über 130 Mio. EUR Umsatz, 40.000+ Systeme (Eigenangaben); Preise nicht genannt ([FENECON](https://www.fenecon.de/)).
- Enera: nicht recherchiert.

**C. Vollintegratoren**
- 1Komma5° Heartbeat AI: steuert PV, Speicher, Wallbox, Wärmepumpe, Klima; Börsenstrom oder Eigenerzeugung; wirbt mit bis zu 10 % mehr Eigenverbrauch und bis zu 1.000 EUR Vorteil mit dem dynamischen Tarif "Dynamic Pulse"; Preis für Heartbeat AI auf der Seite nicht genannt, Angebot per Anfrage ([1Komma5°](https://www.1komma5.com/de/heartbeat/)). Plattformübergreifend kompatibel (Eigenangabe).
- Enpal: Komplettpaket PV + Wärmepumpe + Energiemanager (Enpal.One), PV-Pläne ab 98 EUR/Monat, Wärmepumpen ab 7.999 EUR, Stromtarif (Enpal.One+), EasyFlex-Finanzierung ohne Anzahlung; über 140.000 Kunden (Eigenangabe) ([Enpal](https://www.enpal.de/)). Geschäftsmodell (Interpretation): Software als Bindeglied zu Finanzierung, Hardware und Tarif.
- sonnen: Speicher plus Tarife (EnergyDynamic, EnergyFix, sonnenFlat direkt) und sonnenVPP als "Europas größtes virtuelles Kraftwerk" (Eigenangabe) mit Gewinnbeteiligung für Batteriebesitzer; Vertrieb über regionale Partner ([sonnen](https://www.sonnen.de/)).
- E3/DC: Hauskraftwerk, "abofrei und anbieterunabhängig", Wallbox efy (bidirektional vorbereitet), Smart Meter im Lieferumfang neuer Systeme mit inexogy, Partner E.ON, Tibber, Ostrom; Vertrieb über zertifizierte Installateure ([E3/DC](https://www.e3dc.com/)).
- Tesla: nicht belegt (Seite 403).

**D. Tarif-/Energieversorger-getrieben**
- Tibber: Simple Fix (12 Monate), Smart Dynamic (15-Minuten-Börsenpreise, Smart Meter nötig, via inexogy), Tibber Pulse, Smart Charging, Smart Battery (Anbindung vorhandener Speicher-Wechselrichter), Tibber Store; Neukundenbonus 100 EUR für EV/Speicher; Ladebonus 7 ct/h mit Smart Meter bei Simple Fix ([Tibber](https://tibber.com/de)).
- Rabot Energy: rabot.dynamic/comfort/fix; Grundgebühr (Höhe nicht genannt); Smart-Meter-Preise 70 EUR einmalig + 45 EUR/Jahr (optional) bzw. 80 EUR + 50 EUR/Jahr (Pflichtfälle); Smart Charging (Ersparnis Ø rund 450 EUR/Jahr, Eigenangabe) und Rabot Flow Plug-in-Speicher (rund 120 EUR/Jahr, Eigenangabe) ([Rabot](https://www.rabot.energy/)).
- EnBW: Mavi als HEMS, das Wärmepumpen nach günstigen Tarifzeiten oder Eigenstrom steuert; intelligente Stromtarife, Wallbox- und Kombi-Angebote; keine Preise abgerufen ([EnBW](https://www.enbw.com/)).
- E.ON: als gridX-Kunde belegt ([gridX](https://www.gridx.ai/)); eigene Tarifseite nicht abrufbar (403). Octopus/Kraken: nicht belegt (Seiten 404 bzw. ohne Inhalt).

### 3. Geschäftsmodelle: wo wird Geld verdient

Belegt:
- Software-Abo klein: 48 bis 72 EUR/Jahr (Solar Manager).
- Tarif/Strom: Grundgebühr bzw. Tibber-Gebühr 5,99 EUR/Monat (Tibber FAQ), Smart-Meter-Gebühren (Rabot), Tarife als Bestandteil der Pakete (sonnen, Enpal, 1Komma5° Dynamic Pulse).
- Hardware: Speicher, Wallboxen, Wärmepumpen, Gateways (E3/DC, FENECON, Huawei, Tibber Store, Rabot Flow).
- Finanzierung/Abo-Miete: Enpal EasyFlex.
- B2B-Lizenz/Plattform: gridX an Versorger und Installateure.
- Flex-Vermarktung: sonnenVPP (Gewinnbeteiligung), gridX Flex-Paket.

Interpretation: Die HEMS-Software ist Differenzierungs- und Bindungsinstrument; die Marge liegt in Hardware, Stromvertrieb (inkl. dynamischer Tarif) und Flex-Erlösen. Genaue Margen sind nicht belegt.

### 4. Offenheit und Kompatibilität

- SMA: SG Ready (einseitig, Empfehlungen), EEBUS/SEMP (bidirektional), Modbus ([SMA](https://www.sma.de/produkte/monitoring-control/sunny-home-manager-20)).
- EEBUS: offener Standard (SHIP als Transport, SPINE als Datenmodell); Zertifizierung gestartet (erste Zertifizierung: CLS-Adapter von PPC); Mitglieder u. a. SMA, SolarEdge, Tibber, Bosch, Vaillant, Viessmann, Siemens; Use Cases Eigenverbrauchsoptimierung und §14a ([EEBUS](https://www.eebus.org/)).
- Modbus TCP: Victron-GX-Steuerung ([Victron](https://www.victronenergy.com/live/venus-os:start)).
- OCPP: auf den abgerufenen Seiten nicht belegt (evcc-Startseite nennt es nicht).
- Gerätezahlen (Eigenangaben): Solar Manager über 700, gridX 500+ Geräte/55+ OEMs.
- Open Source: evcc, Home Assistant, OpenEMS (FENECON).

### 5. Trends 2025-2026

Belegt:
- Dynamische Tarife auf 15-Minuten-Basis sind Standard bei SMA, Tibber, Rabot.
- Smart Meter wird Pflicht ab 7 kWp PV laut E3/DC-Seite ab 2025 ([E3/DC](https://www.e3dc.com/)); Rabot nennt Pflichtfälle (über 6.000 kWh/Jahr, §14a-Geräte, PV über 7 kWp).
- §14a EnWG und §9 EEG Fernsteuerung in HEMS-Releases (SMA, 2026; evcc).
- Bidirektionales Laden: E3/DC-Wallbox "vorbereitet", FENECON-News zu bidirektionalem Laden ([E3/DC](https://www.e3dc.com/), [FENECON](https://www.fenecon.de/)).
- Plug-in-Speicher (Rabot Flow) und Graustromspeicher-Sonderkonditionen 2026 (FENECON).
- Diskussion um das Ende der EEG-Einspeisevergütung (FENECON-Webinar zu EEG 2027).
- Rekord-PV-Einspeisung 2026 erwartet ([SMARD](https://www.smard.de/)).
- Cybersicherheit wird sichtbar: gridX CyberVadis 895/1000; Loxone-Vorfall Oktober 2026.

## Vergleichstabelle

| Anbieter | Typ | Angebot | Preismodell | Zielgruppe | Vertrieb | Stärken | Schwächen/Lücken | Quelle |
|---|---|---|---|---|---|---|---|---|
| SMA Sunny Home Manager 2.0 | Hardware-Hersteller | Lastmgmt, EV, Tarife | Kein Preis genannt | Eigenheim | Handel/Installateur | EEBUS, SG Ready, Modbus; 420.000 Einheiten | Peak-Shaving nicht mit dyn. Tarif kombinierbar | [SMA](https://www.sma.de/produkte/monitoring-control/sunny-home-manager-20) |
| Huawei FusionSolar | Hardware-Hersteller | Controller, Speicher, App | Nicht genannt | Eigenheim | Distributor/Installateur | Finanzierung, Garantie | Offenheit nicht belegt | [Huawei](https://solar.huawei.com/de/) |
| Victron | Hardware, offen | GX-Hub, VRM | Nicht belegt | Technikaffine | Fachhandel (unbestätigt) | Modbus TCP, Fremdgeräte | Nicht auf Endkunden-UX ausgerichtet (Interpretation) | [Victron](https://www.victronenergy.com/live/venus-os:start) |
| Solar Manager | Unabhängig | EMS, ZEV | 48/72 EUR/Jahr Abo | Haushalte, Installateure | Installateur/Partner | 700+ Geräte, günstig | Hardwarepreis unbekannt | [Solar Manager](https://www.solarmanager.ch/preise) |
| evcc | Open Source | Solar-Laden, Tarife, §14a | Sponsoring | Technikaffine | Community | Offen, Community | Kein Support/Marke (Interpretation) | [evcc](https://evcc.io/) |
| Home Assistant | Open Source | Home Energy Mgmt | Cloud-Abo (Preis unbekannt) | Technikaffine | Download | 2,7 Mio. Haushalte | Komplexität (Interpretation) | [HA](https://www.home-assistant.io/) |
| gridX | B2B-Plattform | White-Label HEMS/EVCI | B2B-Lizenz (Preis unbekannt) | Versorger, Installateure | Direkt/Partner | Skalierung, Flex-Paket | Kein eigener Endkundenkontakt | [gridX](https://www.gridx.ai/) |
| FENECON | Speicher/offen | Speicher, FEMS, OpenEMS | Nicht genannt | Eigenheim bis Industrie | Experten/Installateure | Offenes System | Preise unbekannt | [FENECON](https://www.fenecon.de/) |
| E3/DC | Vollintegrator | Hauskraftwerk, Wallbox | Hardware, abofrei | Eigenheim | Installateurnetz | Partner-Tarife (E.ON, Tibber) | Preise unbekannt | [E3/DC](https://www.e3dc.com/) |
| 1Komma5° Heartbeat | Vollintegrator | EMS + Tarif Dynamic Pulse | Per Anfrage | Eigenheim | Direktvertrieb/Installateur (unbestätigt) | Bündel mit Tarif | Preis intransparent | [1Komma5°](https://www.1komma5.com/de/heartbeat/) |
| Enpal | Vollintegrator | PV, WP, Enpal.One, Tarif | Abo/Finanzierung ab 98 EUR/Monat | Eigenheim | Direktvertrieb | 140.000+ Kunden | Bindung ans Paket | [Enpal](https://www.enpal.de/) |
| sonnen | Vollintegrator | Speicher, Tarife, VPP | Tarif, Gewinnbeteiligung | Speicherbesitzer | Partner | Größtes VPP (Eigenangabe) | Preise unbekannt | [sonnen](https://www.sonnen.de/) |
| Tibber | Tarif | Tarif, Pulse, Smart Charging | Tarif + 5,99 EUR/Mon. Gebühr | EV-/Speicher-Haushalte | Online | 1 Mio.+ User, Marke | Smart Meter nötig | [Tibber](https://tibber.com/de) |
| Rabot | Tarif | Dyn. Tarife, Charging, Flow | Grundgebühr + Smart-Meter-Gebühr | EV/WP-Haushalte | Online | Transparente Smart-Meter-Preise | Kundenzahl inkonsistent | [Rabot](https://www.rabot.energy/) |
| EnBW Mavi | Versorger | HEMS für Wärmepumpe | Nicht belegt | Haushalte | Online/EnBW | Konzernmarke | Nur Wärmepumpenfokus (laut Seite) | [EnBW](https://www.enbw.com/) |

## Relevanz für den hyperSPRINT (Interpretation)

- TMHE tritt als Mischtyp D/C an (Tarif + HEMS + Virtual Battery + Wallbox). Wettbewerber mit ähnlichem Bündel: 1Komma5°, sonnen, Enpal, Tibber, E3/DC mit Partner-Tarifen.
- Differenzierung möglich über die Flex-Kompetenz (B2B-Handel) und bidirektionales Laden, wo Wettbewerber nur "vorbereitet" sind (E3/DC) oder es nicht belegt ist.
- Software-Preis-Anker liegt niedrig (48 bis 72 EUR/Jahr); Monetarisierung wohl über Tarif, Hardware und Flex-Anteil.
- Offenheit (EEBUS, Modbus, OCPP) ist Hygienefaktor; Wahl zwischen eigenem Stack und White-Label (z. B. gridX) ist eine Make-or-Buy-Frage.
- Der Online-Abschluss ist bei Tibber/Rabot Standard, bei Installateur-getriebenen Anbietern (Solar Manager, E3/DC, sonnen) nicht; ein Funnel mit Installateur-Zweig läge dazwischen.

## Lücken und Unbestätigtes

- Keine belastbare DACH-/EU-Marktgröße; nur globale Zahl, Quellseite zeigt nur Zusammenfassung.
- WebSearch nicht verfügbar; keine unabhängigen Studien, Tests oder Pressequellen zu 2025-2026-Trends.
- Nicht belegt: Preise für Heartbeat AI, E3/DC, FENECON, SMA, Huawei; Kostal, SolarEdge, Fronius, Tesla, Octopus/Kraken, E.ON-Tarif, Enera; OCPP-Unterstützung der Anbieter; Hardwarepreise von Solar Manager.
- Alle Kundenzahlen und Ersparnisangaben sind Eigenangaben; Rabot-Kundenzahl widersprüchlich.
- Vertriebskanal von Victron und 1Komma5° Heartbeat: (unbestätigt).
- Smart-Meter-Rollout-Zahlen der Bundesnetzagentur: Seite nicht abrufbar.

## Quellen

1. https://www.marketsandmarkets.com/Market-Reports/home-energy-management-systems-market-262533128.html (Abruf 2026-10-19)
2. https://www.grandviewresearch.com/industry-analysis/europe-home-energy-management-systems-market-report (ohne Daten)
3. https://www.1komma5.com/de/heartbeat/
4. https://www.solarmanager.ch/
5. https://www.solarmanager.ch/preise
6. https://evcc.io/
7. https://www.gridx.ai/
8. https://tibber.com/de
9. https://www.sma.de/produkte/monitoring-control/sunny-home-manager-20
10. https://www.fenecon.de/
11. https://www.victronenergy.com/live/venus-os:start
12. https://www.e3dc.com/
13. https://www.sonnen.de/
14. https://www.enpal.de/
15. https://www.eebus.org/
16. https://www.home-assistant.io/
17. https://www.loxone.com/dede/
18. https://solar.huawei.com/de/
19. https://www.rabot.energy/
20. https://www.enbw.com/
21. https://www.smard.de/
