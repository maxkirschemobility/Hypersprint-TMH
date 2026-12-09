---
type: wiki
kind: concept
id: erloesmodelle-hems-bidi
owner: orchestration
title: Erlösmodelle und Wertquellen HEMS/BiDi
updated: 2026-11-17
sources: ["[[20261020-quelle-research-foundation-b2c-installateur-gtm]]"]
---

# Erlösmodelle und Wertquellen HEMS/BiDi

Was ein Haushalt tatsächlich erhält, was Anbieter bewerben und was unabhängig belegt ist. Quelle: [[2026-10-20-research-foundation]] (Kap. 6). Zum TMHE-Geschäftsmodell aus Sicht von Niklas siehe [[flex-trading]].

## Wertquellen (Fakt)

Eigenverbrauchsoptimierung (vermiedener Netzbezug, kein Börsenerlös) · dynamischer Day-ahead-Bezug (braucht iMSys, [[smart-meter-und-14a]]) · V2H-/Heimspeicher-Arbitrage (Systemwirkungsgrad mindestens 71 % nötig bei 25 ct laden / 35 ct vermeiden, HTW) · V2G Day-ahead/Intraday (Haushalt bekommt vertraglich weitergegebenen Teil oder festen Bonus) · FCR/aFRR (Mindestgebot **1 MW**, nur über präqualifizierten Pool, nicht direkt vom Haushaltsauto) · § 14a Modul 1/2/3 (Netzentgelt, kein Handel) · Verfügbarkeitsbonus (zeitbasiert). Ein VPP ist der Bündelungsmechanismus, **keine zusätzliche** Erlösquelle; dieselbe kWh nicht mehrfach zählen.

## Angebote am Markt (Anbieterangaben)

| Anbieter | Angebot | Grenzen |
|---|---|---|
| E.ON / BMW iX3 | 0,24 EUR je angesteckter V2G-Stunde, max. 60 EUR/Monat bei 250 h = **720 EUR/Jahr**, plus Vergütung rückgespeister Energie | BMW iX3, BMW Wallbox Professional, gekoppelte Verträge |
| Octopus PowerDrive / Ford | 18 ct je smart geladener kWh plus 30 EUR/Monat bei mindestens 300 h angeschlossen | Capri/Explorer, ambiCharge Home, iMSys; **PV-Überschusseinspeisung am selben Zähler ausgeschlossen**; Garantiehinweis virtuelle km |
| Mercedes MB.CHARGE Home | ca. 500 EUR/Jahr bei 12 h Anschluss/Tag | Modellangaben widersprüchlich, nicht als geprüfte Kalkulation nutzen |
| Enpal | "bis zu 2.000 EUR/Jahr" | keine Beispielrechnung; kann PV-Verkauf enthalten |
| Tesla Powerwall | bis 2.380 EUR/Jahr Einsparung (Beispielkonfig.) | Herstellerrechnung, kein V2G |

## Unabhängige Evidenz (Studien und Projekte)

- **Agora/RLI (2025-11), Modell:** gesteuertes Laden ohne PV 50-200 EUR/Jahr, mit PV 250-350 EUR, V2H + V2G-Arbitrage mit PV 300-1.800 EUR. Preise 2021/22, Kosten 2030, **keine Auszahlungen**. Nie als "typischer Haushalt verdient 1.800 EUR" zitieren.
- **FfE/Power2Drive (2026-06):** ca. 600 EUR Nettoerlös/Fahrzeug/Jahr als **TCO-Modellannahme**, Auftraggeber Power2Drive.
- **V2X Suisse (BFE 2024):** 50 Fahrzeuge, 18 Monate, bis 600 CHF/Fahrzeug/Jahr möglich, **Testphasenkosten nicht gedeckt** (Carsharing, Schweiz).
- Es gibt **keine** unabhängig geprüfte deutsche Jahresabrechnung für das volle PV/Speicher/EV/BiDi-Bundle.

## Interpretation für TMHE (Vorschlag des Berichts)

Erlöswasserfall statt "bis zu"-Versprechen:

Kundennetto = vermiedene Bezugskosten + vertragliche Auszahlungen + Netzentgeltvorteile − zusätzliche Energiekosten/Verluste − Gebühren − inkrementelle Hardware-/Installationskosten − Verschleiß/Garantiekosten − entgangene Alternative.

- Vergleichsbasis ist **optimiertes V1G**, nicht ungesteuertes Laden. Der BiDi-Mehrwert gegenüber V1G ist der eigentliche Beweis.
- Wertverteilung TMHE / HEMS-Partner / Installateur / Lieferant-MSB / Kunde ist öffentlich nicht belegt; im Pilot messen (Deckungsbeitrag je aktivem Asset, Installateurstunden, Messkosten).
- Passt zu Niklas: TMHE verdient über Profit-Share, Tarif ist Commodity ([[flex-trading]]). Der Bericht liefert dafür keine Zahlen.

## Offene Fragen
Reale Viertelstundenwerte und Rechnungen gegen V1G-Baseline; OEM-Garantie für V2G-Betrieb; Bonusgarantie vs. Umsatzbeteiligung ([[open-questions]]).
