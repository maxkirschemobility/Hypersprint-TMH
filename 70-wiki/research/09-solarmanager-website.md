---
type: wiki
kind: research
id: 09-solarmanager-website
owner: orchestration
title: 09-solarmanager-website
updated: 2026-12-04
sources: []
---

# 09 Solar Manager: Produkt laut Hersteller-Website

**Abruf:** 2026-11-17, direkt per HTTP (curl) von solarmanager.ch (WebFetch/WebSearch waren in der Sitzung nicht nutzbar; ein erster Subagent-Lauf lieferte nichts Belastbares). Nur Herstellerangaben, nicht unabhängig geprüft. Keine Datumsangabe auf den Produktseiten außer wo genannt. Quelle der Fragen: Käthe, [[20261117-quelle-kaethe-produkt-kundenbeduerfnisse]].

## Hardware ("die Box" = Gateway)
Quelle: https://www.solarmanager.ch/produkt/gateways/
- Drei Gateways: **Flux** (nur LAN, >90 % der kompatiblen Geräte einbindbar), **Connect** (2x LAN, RS-485/Modbus RTU, Hutschiene), **Connect 2** (LAN, RS-485, Relais mit 2 digitalen Ein- und 2 Ausgängen, Analogausgang 0-10 V).
- Alle brauchen Netzteil und LAN-Internet (kein WLAN). Alle drei: Energiemanagement, Eigenverbrauchsoptimierung, Energieassistent, E-Mobility.

## App (Kunden-App)
Quelle: https://www.solarmanager.ch/produkt/kunden-app/
- iOS und Android (ab iOS 12, Android 6), Demo-Modus ohne Anlage.
- Stromfluss-Diagramm, Verbraucher-Statistik, 7-Tage-Übersicht, Ladeeinstellungen Elektroauto, Steuerung von Wärmepumpen, Smart Plugs, Heizeinsätzen per Klick, Anpassung sämtlicher Einstellungen (z. B. Priorisierung der Geräte), Dashboard (u. a. Warmwassertemperatur, Batterie-Ladestand).
- Hinweis zur Einschätzung "Power-User-UI" (Käthe): Die Website zeigt eine konfigurierbare App mit vielen Einstellungen; eine UI-Bewertung ist daraus nicht belegt.

## Abos und Funktionen
Quelle: https://www.solarmanager.ch/produkt/preise-und-abo-funktionen/ (Preise inkl. MwSt.)
- **Basic** CHF 44 bzw. € 48 pro Jahr: Priorisierung von Geräten, intelligente Steuerung, Visualisierung (10-Sekunden-Auflösung), dynamische Tarife enthalten.
- **Premium** CHF 66 bzw. € 72 pro Jahr: Basic plus Aria (KI-Energieoptimierung), Energieberichte, Fahrzeug-SoC, Energieassistent mit Push, PV-Performance-Analyse (bis 30 kWp). Premium 3 Monate ab Installation gratis.
- Weitere Funktionen: Steuerung von bis zu 10 Ladestationen verschiedener Hersteller, **bidirektionales Laden** (Versorgung des Gebäudes aus der Fahrzeugbatterie, Zuordnung zum Abo auf der Seite nicht eindeutig lesbar), **§ 14a EnWG** für Deutschland, Regelung nach Hoch-/Niedertarif und dynamischen Preisen (inkl. Batterien mit Einspeisung), ZEV/Mieterstrom (CHF 12 je Einheit), API zum Lesen und Schreiben, CSV-Export, Push bei Fehlern.
- Dynamische Tarife: Anbieter u. a. aWATTar, Tibber, Rabot.Energy, EPEX SPOT (DE), Quelle https://www.solarmanager.ch/anwendungen/dynamische-stromtarife/; auch ohne PV nutzbar; steuert Wallboxen, Wärmepumpen, Heizstäbe, Relais, Smart Plugs, Batterien.

## Kompatibilität
Quelle: https://www.solarmanager.ch/produkt/unterstuetzte-geraete/
- Durchsuchbare, filterbare Liste (Hersteller, Anbindung, Hardware, Funktionen, Kategorie); Inhalt wird dynamisch geladen und war per einfachem Abruf nicht lesbar. Hersteller-Hinweis: Liste ohne Gewähr, Geräte getestet, Herstelleränderungen können zu Inkompatibilität führen.
- Laut Pressemitteilung vom 2026-06-18: >700 integrierte Energie-Assets, ca. 90 % der im DACH-Raum installierten Systeme.
- Die Seite https://www.solarmanager.ch/anwendungen/e-mobility/ enthält eine Fahrzeugliste mit "Stand April 2022" (veraltet, nicht verwenden).

## Installateure
Quellen: https://www.solarmanager.ch/installateure/ , https://www.solarmanager.ch/installateure/installations-app/
- Eigener Installateur-Bereich: Solar Manager beziehen, Schulungen & Events, Portal-Monitoring, Installationsanleitung, Beispiel-Visualisierung, Downloads, Wiki.
- **Installations-App** (iOS/Android): führt durch die Installation, findet IP-Adressen der Geräte automatisch, Hilfen bei typischen Problemen, Anlagenüberwachung, neue Kunden per QR-Code des Solar Managers plus E-Mail-Adresse.
- Vertriebspartner: https://www.solarmanager.ch/ueber-uns/vertriebspartner/ (nicht ausgewertet).

## Partnerschaft mit The Mobility House (Pressemitteilung 2026-06-18)
Quelle: https://www.solarmanager.ch/the-mobility-house-und-solar-manager-schlieen-partnerschaft-und-vernetzen-eigenheim-elektroauto-und-energiemarkt-zu-einem-neuen-energiesystem/
- Gemeinsame **Home Energy Solution**: Heimenergiemanagement, Elektromobilität, Flexibilitätsvermarktung; Haushalte werden zu einem virtuellen Kraftwerk (VPP).
- TMHE-Seite: Aggregation und Vermarktung von Fahrzeugbatterien (V2G) wird um **V2H** erweitert; Solar Manager bringt das HEMS ein.
- Behind-the-Meter: Eigenverbrauch, PV, Lademanagement in Echtzeit. In-front-of-the-Meter: automatisierte Vermarktung an europäischen Strommärkten, ohne aktives Eingreifen der Nutzer.
- Komponenten: HEMS von Solar Manager, bidirektionale Ladestation, FlexibilityAggregator und FlexibilityTrader von The Mobility House Energy.
- Keine Nennung von "eyond", Preisen, Funktionsmatrix oder Verfügbarkeitsdatum.

## Weitere Presse (nur Titel gesehen, https://www.solarmanager.ch/category/presse/)
- 2026-10-08: Solar Manager und Hardy Barth: EMS direkt auf der Wallbox (ab Version 2), serienmäßig, nachrüstbar.
- "Bidirektionales Laden ist jetzt Realität: Ambibox und Solar Manager setzen den Standard" (Datum nicht gelesen).
- 2026-04-08: Erdgas Südwest Service (Installateur/Versorger) kooperiert mit Solar Manager.

## Nicht gefunden
White-Label-Angebot, "eyond Home"/"eyond Drive", Kundenzahl (~5000 TMHE-Kunden stammen nicht von dieser Seite), Preise der gemeinsamen Lösung.
