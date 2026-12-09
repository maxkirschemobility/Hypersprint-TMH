---
type: wiki
kind: concept
id: wettbewerb-hems-bidi
owner: orchestration
title: Wettbewerb und Technologie HEMS/BiDi
updated: 2026-11-30
sources: ["[[20261020-quelle-research-foundation-b2c-installateur-gtm]]", "[[20261130-quelle-was-heartbeat-ai-ist]]"]
---

# Wettbewerb und Technologie HEMS/BiDi

Die Landschaft besteht nicht nur aus HEMS-Software, sondern aus Kombinationen von Hardware, lokaler Steuerung, Tarif, Vermarktung und Installateurzugang. Quelle: [[2026-10-20-research-foundation]] (Kap. 8). Anbieterangaben, nicht unabhängig geprüft.

## Typen (Auswahl)

| Typ | Beispiele | Merkpunkt |
|---|---|---|
| Tarif + BiDi-Paket | E.ON/BMW, Octopus PowerDrive/Ford, Mercedes MB.CHARGE Home (mit TMH-Wallbox) | konkrete Boni, OEM-/Wallbox-gebunden; Maßstab für Produktklarheit ([[erloesmodelle-hems-bidi]]) |
| Integrierte Hardware-Ökosysteme | Fronius GEN24, KOSTAL, SolarEdge ONE, Tesla Powerwall, sonnen, SMA, E3/DC, Viessmann, Sigenergy | Offenheit je Gerät/Firmware; Schreibrechte oft unklar |
| Herstellerunabhängige HEMS | Solar Manager, gridX (500+ Geräte, 55+ OEMs, White-Label), Consolinno Leaflet (über 28 Großhändler, § 14a via EEBUS/Relais) | "angebunden" ≠ volle Schreibsteuerung |
| Open Source / lokal | evcc, Home Assistant | Referenz für Transparenz/DIY; keine Marktrollen oder Eichrecht-Abrechnung |
| Installateur-/Vertriebsplattformen | 1KOMMA5°, Enpal(.pro) | Partnerprogramme, siehe [[installateur-kanal]] |
| Historisch | enera (SINTEG 2017-2020) | nicht als aktiver Anbieter führen |

**TMHE/Solar Manager:** gemeinsame Home Energy Solution (2026-06-18) mit herstellerunabhängigem HEMS, ChargeLine BiDi, FlexibilityAggregator/-Trader, laut Pressemeldung "in Entwicklung"; Funktions-/Firmwarematrix, Preis und Verfügbarkeit fehlen öffentlich ([[solarmanager]], [[hems]]).

## Hauptwettbewerber laut Installateur: Heartbeat AI (2026-11-30)
Ein Installateur nennt [[heartbeat-ai]] (1KOMMA5°) als Hauptwettbewerber (Käthe mündlich, unbestätigt). Steckbrief in [[2026-11-30-was-heartbeat-ai-ist]]: Box-basiertes HEMS plus eigener dynamischer Tarif plus Direktvermarktung, Bestandskanal (599-699 € + 14,99 €/Monat), Dritt-Installateur-Programm mit Provision seit 04/2026, 100.000+ Systeme. Maßstab für unseren Installateur-Pfad; Schwächen laut Dokument: Service/Inbetriebnahme, unbelegte Sparversprechen, Spannung zu eigenen Betrieben.

## Hardware mit offenem Nachweis
Wallbox Quasar 2 (BiDi nur bei freigegebenen Herstellern) und Sigenergy EVDC: kein durchgängiger Nachweis einer in Deutschland bestellbaren, zulässigen, abrechnungsfähigen Kombination (nicht als "nicht zugelassen" zu lesen). Ford: V2H mit E3/DC und V2G mit Octopus getrennte Pfade; US-Home-Power nicht übertragbar.

## Interpretation: Differenzierungshypothese
Nicht "noch ein Dashboard", sondern **nachweislich funktionierende Multi-Vendor-Steuerung + nachvollziehbare Vermarktung + installateurfreundlicher Betrieb**. Dafür Kompatibilitätsmatrix pro Funktionsklasse: Lesen, Leistungsbegrenzung, Netzladen, Entladesperre, Entladen ins Haus, Netzeinspeisung, SoC-/Abfahrtsplanung, Offlinebetrieb, Firmwarepflege. Offener Standard ist nur Voraussetzung; Steuerrechte, OEM-Garantie, Netzvorgaben und Vermarktungspfad kommen hinzu. Passt zu H6 in [[hypotheses]] (Kompatibilität als Kernschmerz).

## Offene Fragen
Tiefere Prüfung zu Kraken, clever-PV, FEMS und einzelnen OEM-APIs (Bericht: nicht abgedeckt). Siehe [[open-questions]].

## Nachtrag 2026-11-30 Nachmittag ([[26-11-30-hypersprint-montag-nachmittag]])
- [[leif-kimmerwich]] ([[volpro]]): am ehesten 1Komma5° mit Heartbeat AI als offenem Drittkunden-Produkt; Enpal/1Komma5° als Gesamtpaket-Anbieter sonst nicht direkter Konkurrent (andere Kunden); [[sigenergy]] als schneller BiDi-Wettbewerber/Referenz (Retrofit-Lücke AC-gekoppelt, VW-MEB-Probleme, proprietäres System); [[spot-my-energy]] als Tarif-/Messstellenpartner-Maßstab.
- [[herbert-diess]]: Konkurrenz um den Kunden aus drei Lagern (OEMs, Enpal/1Komma5°/Octopus, Utilities); Enpal/1Komma5° machten den Fehler, ohne Installateur zu bauen (seine Sicht).
- [[lars-ziegenbein]]: E.ON gut darin, Flexibilität mit festem Wert zu nennen; reine Technik-Clouds weniger kritisch.
