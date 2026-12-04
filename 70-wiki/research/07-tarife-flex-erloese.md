---
type: wiki
kind: research
id: 07-tarife-flex-erloese
owner: orchestration
title: Dynamische Tarife, Flex-Erlöse im B2C und Virtual-Battery-Konzepte (DACH)
updated: 2026-10-19
sources: []
---

> Methodik-Hinweis: Die WebSearch-Funktion war in dieser Umgebung nicht verfügbar. Alle Angaben stammen aus direkt abgerufenen Seiten (WebFetch), meist Anbieter-Websites (Eigenangaben, nicht unabhängig geprüft) und Wikipedia. Studien von Fraunhofer ISE, Rystad, Aurora, Enervis und ISEA konnten nicht gefunden werden (siehe Lücken). Zahlen sind mit Quelle und Jahr angegeben, soweit die Seite ein Jahr nennt.

## Kurzfazit

- Dynamische Tarife sind in DE Standard-Angebot: Seit 1.1.2025 müssen Lieferanten sie Kunden mit intelligentem Messsystem anbieten (EnWG § 41a) ([Wikipedia Dynamischer Stromtarif](https://de.wikipedia.org/wiki/Dynamischer_Stromtarif), Stand 2026).
- Marktstandard im Preismodell: Börsenpreis (Day-Ahead, seit Okt 2025 viertelstündlich) plus Netz/Steuern/Abgaben plus fixe Monatsgebühr statt Arbeitspreis-Marge. Beispiele: Tibber 5,99 EUR/Monat ([tibber.com](https://tibber.com/de)), Rabot Servicegebühr 4,99 EUR ([rabot.energy](https://www.rabot.energy/dynamischer-stromtarif/)), EnBW "ohne Aufschlag" ([enbw.com](https://www.enbw.com/strom/dynamischer-stromtarif), Stand 2024).
- Smart Meter ist praktisch immer Voraussetzung; die Kostenübernahme (Rabot, EnBW bis 100 EUR) ist Akquise-Hebel ([rabot.energy](https://www.rabot.energy/dynamischer-stromtarif/), [enbw.com](https://www.enbw.com/strom/dynamischer-stromtarif)).
- Kundenbasis dynamischer Tarife ist klein: ca. 500.000 Kunden in DE Mitte 2023 ([Wikipedia](https://de.wikipedia.org/wiki/Dynamischer_Stromtarif)); Eigenangaben Anbieter: Tibber >1 Mio. Nutzer (EU-weit, unklar) ([tibber.com](https://tibber.com/de)), Ostrom >100.000 ([ostrom.de](https://ostrom.de/)), Rabot >100.000 bis >200.000 (widersprüchlich auf einer Seite) ([rabot.energy](https://www.rabot.energy/dynamischer-stromtarif/)).
- Bonus für VPP-Teilnahme im B2C ist niedrig: sonnenFlat direkt bis zu 100 EUR/Jahr Gewinnbeteiligung ([sonnen.de](https://www.sonnen.de/stromtarife/sonnenflat/)); Tibber Ladebonus 7 ct/Ladestunde, max. 180 EUR/Jahr ([tibber.com](https://tibber.com/de)). Wer mehr will, verkauft Gesamtnutzen: 1Komma5° wirbt mit "bis zu 1.000 EUR" Vorteil (ohne Bedingungen) ([1komma5.com](https://www.1komma5.com/de/heartbeat/)).
- Das Aggregator-Geschäft ist B2B-getrieben: Next Kraftwerke 15.541 MW / 14.375 Einheiten (Q4/2025), Heimspeicher nicht erwähnt ([next-kraftwerke.de](https://www.next-kraftwerke.de/)). sonnen: FCR-Präqualifikation bei TenneT 2018, Amprion 2021, TransnetBW 2024 ([Wikipedia Sonnen](https://de.wikipedia.org/wiki/Sonnen_(Unternehmen))).
- Der Haupthebel für Haushalte ist die Vermarktungs- und Netzseite, nicht die Spreizung allein: Agora nennt heutige Direktvermarktungskosten von ca. 140 EUR/Jahr plus ca. 200 EUR Einrichtung plus 3 % der Markterlöse, Ziel < 50 EUR/Jahr ([Agora, 2026](https://www.agora-energiewende.de/publikationen/vom-hausdach-in-den-strommarkt)).
- Dynamischer Tarif plus dynamische Einspeisung: +71 bis 155 EUR/Jahr Marktwert Einspeisung, -20 bis -148 EUR/Jahr Bezugswert; Vorteil setzt voraus, dass Speicher Netzstrom laden/rückspeisen dürfen (MiSpeL) ([Agora, 2026](https://www.agora-energiewende.de/publikationen/vom-hausdach-in-den-strommarkt)).
- Bidirektionales Laden: doppelte Netzentgelte und zweiter Zähler sind Hürden; MiSpeL soll das vereinfachen ([Wikipedia Bidirektionales Laden](https://de.wikipedia.org/wiki/Bidirektionales_Laden)).
- Öffentliche Margen/Unit Economics von B2C-Flex-Tarifen: praktisch keine. Octopus gesamt: Betriebsergebnis 195 Mio GBP (2024), Nettoverlust 255 Mio GBP (2025) ([Wikipedia Octopus](https://en.wikipedia.org/wiki/Octopus_Energy)); keine Segmentzahlen.

## Dynamische Tarife im Vergleich

| Anbieter | Preismodell (laut Quelle) | Smart Meter | Kunden (Eigenangabe, Jahr falls bekannt) | Quelle |
|---|---|---|---|---|
| Tibber | Börsenpreis (15 min seit 1.10.2025) plus Steuern/Abgaben; Tibber-Gebühr 5,99 EUR/Monat; Aufschlag nicht beziffert | Ja für Smart Dynamic; Alternative Pulse/Bridge. Ladebonus nur mit SM | >1 Mio Nutzer (alle Märkte, unbestätigt für DE); 100.000 (Okt 2020) | [tibber.com](https://tibber.com/de), [de.wikipedia Tibber](https://de.wikipedia.org/wiki/Tibber) |
| Octopus Energy DE | Voll dynamischer Tarif, Intelligent Octopus (E-Auto/Speicher), Wärmepumpentarif; Preise auf Seite nicht genannt | nicht auf Seite genannt | DE-Zahl nicht genannt; Konzern UK ca. 14 Mio Konten (2026) | [octopusenergy.de](https://octopusenergy.de/), [Wikipedia Octopus](https://en.wikipedia.org/wiki/Octopus_Energy) |
| Rabot Energy | Arbeitspreis = Beschaffungskosten, Grundpreis enthält Netz/Messung plus Servicegebühr 4,99 EUR; Aufschlag nicht offengelegt; Netzentgelt im Grundpreis | Ja; Einbau 100 EUR, von Rabot übernommen bei Geräteanbindung (Seite widersprüchlich) | >200.000 Haushalte (Header) vs. >100.000 (strukturierte Daten) | [rabot.energy](https://www.rabot.energy/dynamischer-stromtarif/) |
| Ostrom (SimplyDynamic) | Feste Monatsgebühr (Höhe nicht genannt), Börsenpreis; Stiftung Warentest 2024: Fixkosten 16,2 ct/kWh vor MwSt (Berlin-Testhaushalt) | Ja, Bestellung in Partner-Netzgebieten | >100.000 | [ostrom.de](https://ostrom.de/) |
| EnBW | Grundpreis 17,63 EUR/Monat (PLZ 73760, 08/2024), Arbeitspreis 19,16 ct/kWh (Netz, Steuern, Abgaben) plus Börsenpreis "ohne Aufschlag" | Ja; Übernahme bis 100 EUR bei 12 Monaten Bezug | 5,5 Mio (Gesamtkunden, nicht nur dynamisch) | [enbw.com](https://www.enbw.com/strom/dynamischer-stromtarif), [Wikipedia](https://de.wikipedia.org/wiki/Dynamischer_Stromtarif) |
| E.ON | Seite nicht abrufbar (403); als Anbieter geführt | unbestätigt | unbestätigt | [Wikipedia](https://de.wikipedia.org/wiki/Dynamischer_Stromtarif) |
| aWATTar / tado | Stundentarif; Konditionen auf abgerufener Seite nicht lesbar | unbestätigt | unbestätigt | [energy.tado.com](https://energy.tado.com/tariffs/hourly) |
| 1Komma5° (Dynamic Pulse / Heartbeat) | Tagespreis "Heartbeat-Strompreis" aus Stromkosten, Vermarktungserlösen, Systemkosten; Grundgebühr/Aufschlag nicht genannt | Ja plus Speicher, dynamischer Tarif, Heartbeat AI | keine Zahl; 6.000+ Bewertungen | [1komma5.com](https://www.1komma5.com/de/heartbeat/) |
| Enpal | Stromtarif über Enpal.One an Börse gekoppelt; keine Preise | unbestätigt | >140.000 Kunden (Solar/Wärmepumpe, nicht Tarif) | [enpal.de](https://www.enpal.de/) |
| Weitere in DE gelistet: Yello, GASAG, naturstrom | keine Details abgerufen | - | Yello 900.000 (Gesamtkunden) | [Wikipedia](https://de.wikipedia.org/wiki/Dynamischer_Stromtarif) |

Netzentgelt-Handling: Bei Rabot und EnBW sind Netzentgelte in Grund-/Arbeitspreis eingepreist (statisch); zeitvariable Netzentgelte (Modul 3) wurden nicht belegt gefunden (siehe Lücken). Durchschnittliches Netto-Netzentgelt Haushalte 2025: 11,51 ct/kWh ([Wikipedia Netzentgelt](https://de.wikipedia.org/wiki/Netzentgelt)).

Ersparnis: Rabot wirbt mit durchschnittlich 475 EUR/Jahr ggü. Grundversorgung (2025, Eigenangabe, Vergleich gegen 39 ct/kWh) ([rabot.energy](https://www.rabot.energy/dynamischer-stromtarif/)). Tägliche Preisschwankungen oft ca. 30 %; EV und Speicher am wirksamsten ([Wikipedia](https://de.wikipedia.org/wiki/Dynamischer_Stromtarif)).

AT/CH: In dieser Recherche keine belastbaren Quellen gefunden (aWATTar AT, Eneco, CH-Anbieter nicht abgedeckt). Siehe Lücken.

## Virtual Battery / VPP für Privatkunden

| Modell | Mechanik | Kundenvorteil (Eigenangabe) | Voraussetzungen | Quelle |
|---|---|---|---|---|
| sonnenFlat direkt / sonnenCommunity / sonnenVPP | Direktvermarktung Überschuss, VPP-Teilnahme, bilanzielles Teilen, Freistrom | Bonus bis 100 EUR/Jahr; Einspeisung Post-EEG 4 ct/kWh, bis zu 30 % mehr als ohne Steuerung; Freistromrest wird am Jahresende ausgezahlt | sonnenBatterie neueste Generation, iMSys, Anlage <= 24,99 kW; Seite kündigt Ablösung durch "EnergyFix" an | [sonnen.de](https://www.sonnen.de/stromtarife/sonnenflat/) |
| sonnen (Unternehmen) | VPP ca. 250 MWh (2023); FCR-Präqualifikation TenneT 2018 / Amprion 2021 / TransnetBW 2024; >150.000 Geräte (2025); Umsatz ca. 78 Mio EUR (2024); 2026 von Shell an Tiven verkauft | - | - | [Wikipedia Sonnen](https://de.wikipedia.org/wiki/Sonnen_(Unternehmen)) |
| Enpal.One / VPP | Energiemanager plus Börsentarif, VPP gemeinsam mit Entrix (laut Wikipedia EN) | Empfehlungsbonus 300 EUR/300 EUR; kein VPP-Bonus genannt | Enpal-Anlage | [enpal.de](https://www.enpal.de/), [Wikipedia VPP](https://en.wikipedia.org/wiki/Virtual_power_plant), [Wikipedia Enpal](https://de.wikipedia.org/wiki/Enpal) |
| 1Komma5° Heartbeat | KI-Steuerung plus Dynamic Pulse; VPP-Konditionen nicht beschrieben | "bis zu 1.000 EUR" Vorteil (Bedingungen unbekannt), Strom "ab 0 ct/kWh" (Kundendaten Mai-Aug 2024, Sommer) | iMSys, Speicher, dynamischer Tarif | [1komma5.com](https://www.1komma5.com/de/heartbeat/) |
| Tibber Smart Charging | Laden zu günstigsten Stunden; Flexibilitätsvermarktung als dritte Erlösquelle | 7 ct je Ladestunde, max. 15 EUR/Monat bzw. 180 EUR/Jahr (Simple Fix mit SM); 100 EUR Wechselbonus mit E-Auto/Speicher | Smart Meter; kompatibles Auto | [tibber.com](https://tibber.com/de), [Wikipedia Tibber EN](https://en.wikipedia.org/wiki/Tibber) |
| Ostrom + NeoGrid | VPP für E-Auto-Laden; Kunde verdient "pro Ladung" (Betrag nicht genannt) | unbestätigt | kompatibles Auto, teils Wallbox | [ostrom.de](https://ostrom.de/) |
| Octopus Intelligent / Kraken | Smartes Laden, Wärmepumpe 8 günstige Stunden täglich, V2G; Kraken als Plattform (Lizenznehmer u.a. E.ON, EDF; Spin-off Dez 2025 mit 8,65 Mrd USD Bewertung angekündigt) | bis zu 50 % Ersparnis je Ladung (Eigenangabe) | Tarif plus Hardware | [octopusenergy.de](https://octopusenergy.de/), [Wikipedia Octopus](https://en.wikipedia.org/wiki/Octopus_Energy) |
| LichtBlick Schwarmbatterie | Zentral gesteuerte Heimspeicher, Kunden werden vergütet (Betrag unbekannt) | unbestätigt | - | [Wikipedia Heimspeicher/Batteriespeicher](https://de.wikipedia.org/wiki/Heimspeicher), [lichtblick.de](https://www.lichtblick.de/schwarmbatterie/) (Seite enthält keine Angaben) |
| Next Kraftwerke | B2B-Aggregator: Direktvermarktung, Regelenergie, Bilanzkreis, Redispatch 2.0, Batterien (Tolling 300 MW) | Heimspeicher nicht erwähnt | Anlagenbetreiber | [next-kraftwerke.de](https://www.next-kraftwerke.de/) |
| The Mobility House (Referenz) | ChargeLine BiDi (ISO 15118-2/-20, OCPP 2.1), V2G mit Renault/Mobilize inkl. Energievertrag; TMH stellt Stromtarif und Technologie; Home Energy Solution mit Solar Manager | Keine Boni/Preise auf Seite; Begriff "Virtual Battery" dort nicht gefunden | - | [mobilityhouse.com](https://www.mobilityhouse.com/de_de/) |

Nicht belegt: Entrix (Domain nicht erreichbar), Lition, Rabot "Grid", Eneco.

## Erlöspotenziale und Märkte

Märkte und Mechanik
- Regelleistung (FCR/aFRR/mFRR) wird über die gemeinsame Plattform der vier ÜNB beschafft, Pay-as-bid; Pools sind seit BNetzA-Entscheidung zugelassen ([Wikipedia Regelleistung](https://de.wikipedia.org/wiki/Regelleistung_(Stromnetz)), [Wikipedia VPP](https://de.wikipedia.org/wiki/Virtuelles_Kraftwerk), [regelleistung.net](https://www.regelleistung.net/)).
- Kosten Sekundärreserve: über 530 Mio EUR (2023), ca. 400 Mio EUR (2024); Minutenreservebedarf ca. 600 MW (2024), seit 2014 rückläufig ([Wikipedia Regelleistung](https://de.wikipedia.org/wiki/Regelleistung_(Stromnetz))). Das begrenzt das Volumen für neue Anbieter (Interpretation).
- Aggregator vermarktet im eigenen Bilanzkreis, prognostiziert und trägt Marktrisiko (EEG-Direktvermarktung) bzw. teilt Regelenergie-Erlöse vertraglich ([Wikipedia VPP](https://de.wikipedia.org/wiki/Virtuelles_Kraftwerk)). Next Kraftwerke bietet Bilanzkreismanagement und Redispatch 2.0 als Dienste ([next-kraftwerke.de](https://www.next-kraftwerke.de/)).

Erlöse pro Haushalt (belegt)
- Agora (2026): Marktintegration PV-Kleinanlagen kostet je nach Profil ca. 185 bis 333 EUR/Jahr Mehrkosten (Direktvermarktung/Nulleinspeisung gegenüber fixer EV); dynamische Einspeisung plus dynamischer Bezug: +71 bis 155 EUR Einspeisewert, -20 bis -148 EUR Bezugswert. Ohne E-Auto und Wärmepumpe sind PV-Speicher bei hohen Vermarktungskosten oft unwirtschaftlich ([Agora](https://www.agora-energiewende.de/publikationen/vom-hausdach-in-den-strommarkt)).
- Anbieter-Boni als Indikator der Weitergabe: 100 EUR/Jahr (sonnen), 180 EUR/Jahr (Tibber, nur Laden) (Quellen siehe oben).
- Heimspeicher-Wirtschaftlichkeit: HTW-Studie 2019 sah Speicher als nicht wirtschaftlich begründbar; veraltet ([Wikipedia](https://de.wikipedia.org/wiki/Heimspeicher)).
- Bestand: ca. 2 Mio Heimspeichersysteme, 15 GW / 22 GWh in DE (Sept 2025) ([Wikipedia BESS](https://en.wikipedia.org/wiki/Battery_energy_storage_system)).

Kannibalisierung
- Zu FCR/aFRR-Preisverfall und Speicherzubau fand ich keine verwertbare Quelle. Die belegten Hinweise (sinkendes Reservevolumen, 2023er Preisspitze, 2024 Rückgang, Speicherbestand) sind nur indirekt (Interpretation: Zubau trifft auf begrenztes Regelleistungsvolumen).

Rechtliches/Regulatorik
- Lieferant vs. Dienstleister: § 41a EnWG verpflichtet Lieferanten zum dynamischen Tarif ([Wikipedia](https://de.wikipedia.org/wiki/Dynamischer_Stromtarif)). Dritt-Aggregator-Modell (Kraken, Tibber) ist als Konzept belegt (Kraken-Lizenzierung an Energieversorger), deutsche Rechtsform-Details nicht belegt.
- MiSpeL (BNetzA-Festlegung) soll Speicher-/Ladepunkt-Marktintegration und Ein-Zähler-Lösung bringen ([Wikipedia Bidirektionales Laden](https://de.wikipedia.org/wiki/Bidirektionales_Laden)). Übertragungsnetzentgelt 2026 durch 6,5-Mrd-Zuschuss auf 2,86 ct/kWh gesenkt ([Wikipedia Netzentgelt](https://de.wikipedia.org/wiki/Netzentgelt)).

Margen/Unit Economics (öffentlich)
- Tibber: Erlös aus Monatsgebühr, Hardware, Flex-Vermarktung ([Wikipedia Tibber EN](https://en.wikipedia.org/wiki/Tibber)); keine Zahlen.
- Preisniveau der Gebühren als Margenproxy: 4,99 EUR/Monat (Rabot), 5,99 EUR/Monat (Tibber), Ostrom Fixkosten 16,2 ct/kWh vor MwSt (inkl. Netz etc., 2024).
- Enpal: Umsatz ca. 1,1 Mrd EUR (2025), Verkauf von Beteiligungen für 65 Mio EUR (2026) ([Wikipedia Enpal](https://de.wikipedia.org/wiki/Enpal)); nicht tarifspezifisch.
- Octopus: siehe Kurzfazit.

## Relevanz für den hyperSPRINT

Interpretation, nicht Fakt:
- Marktstandard ist "Börsenpreis plus Fixgebühr plus Hardware-Bundle"; ein HES-Tarif mit "Virtual Battery Bonus" muss sich an Boni von ca. 100 bis 180 EUR/Jahr messen lassen. Ein Bonus in dieser Größenordnung dürfte als Marketing-Hook taugen, trägt aber kaum die Akquisitionskosten allein (unbestätigt, da keine CAC-Daten).
- Der stärkste Differenzierer laut Quellenlage ist die Kombination aus Heimspeicher/E-Auto, Netzstrom-Laden und Rückspeisung (MiSpeL, Doppelnetzentgelt), weil Agora den Vorteil dynamischer Tarife genau daran knüpft. Bidirektionales Laden mit ChargeLine kann hier gegenüber reinen Smart-Charging-Tarifen (Tibber, Ostrom) differenzieren.
- Smart Meter als Funnel-Hürde: Marktteilnehmer lösen das über Kostenübernahme (Rabot, EnBW) oder Partner (inexogy). Für die Online-Abschlussstrecke ist der iMSys-Status vermutlich ein Abbruchpunkt (Hypothese).
- TMHE-Vorteil: bestehende Aggregator-/Regelenergie-Kompetenz (B2B) als Rückgrat, B2C-Tarif als Kundenschnittstelle; Vorbild Kraken/Octopus (Plattform) und sonnen (FCR-Pool aus Heimspeichern).
- Offene Fragen für den Workshop: Wie hoch ist der tatsächliche Netto-Erlös je Speicher/EV nach Vermarktungskosten? Lieferant werden oder Partner-Lieferant? Wer trägt Bilanzkreisrisiko?

## Lücken und Unbestätigtes

- WebSearch war nicht nutzbar; keine gezielte Studiensuche. Nicht gefunden: Fraunhofer ISE-, ISEA-, Rystad-, Aurora-, Enervis-Studien zu Erlösen je Heimspeicher/EV (unbestätigt, keine Zahl angegeben).
- FCR/aFRR-Preisentwicklung 2025/26 und Kannibalisierung: keine direkten Daten (regelleistung.net Datencenter nicht ausgewertet).
- AT/CH: aWATTar AT, Eneco, Schweizer Modelle nicht belegt.
- Konditionen E.ON, aWATTar, Octopus DE (Grund-/Arbeitspreise) nicht lesbar; Entrix, Lition, Rabot Grid nicht recherchiert/erreichbar.
- Tibber DE-Kundenzahl: ">1 Mio" auf der Website ist vermutlich Gesamt (unbestätigt); Wikipedia nennt nur 100.000 (2020).
- Kundenzahlen EnBW/Yello betreffen Gesamtkunden, nicht dynamische Tarife.
- Rabot-Seite widersprüchlich (Kundenzahl, Smart-Meter-Kosten).
- Einzelne Anbieter-Zahlen (1Komma5° "ab 0 ct", Octopus "50 %") sind Marketingaussagen ohne Methodik.
- Zeitvariable Netzentgelte (Modul 3, § 14a) und Rechtsform Lieferant/Dienstleister: nicht belegt.
- Sonnen-Seite nennt Preisgarantie bis 31.12.2025 und Ablösung durch "EnergyFix"; Stand der Konditionen unklar.
- Wikipedia-Angaben (Sonnen, Enpal, Octopus) sind Sekundärquellen.

## Quellen

1. https://tibber.com/de
2. https://de.wikipedia.org/wiki/Dynamischer_Stromtarif
3. https://www.sonnen.de/stromtarife/sonnenflat/
4. https://www.rabot.energy/dynamischer-stromtarif/
5. https://ostrom.de/
6. https://www.enbw.com/strom/dynamischer-stromtarif
7. https://www.1komma5.com/de/heartbeat/
8. https://www.enpal.de/
9. https://octopusenergy.de/
10. https://www.next-kraftwerke.de/
11. https://en.wikipedia.org/wiki/Octopus_Energy
12. https://en.wikipedia.org/wiki/Tibber
13. https://de.wikipedia.org/wiki/Tibber
14. https://de.wikipedia.org/wiki/Virtuelles_Kraftwerk
15. https://de.wikipedia.org/wiki/Regelleistung_(Stromnetz)
16. https://de.wikipedia.org/wiki/Bidirektionales_Laden
17. https://de.wikipedia.org/wiki/Heimspeicher
18. https://www.mobilityhouse.com/de_de/
19. https://www.agora-energiewende.de/publikationen/vom-hausdach-in-den-strommarkt
20. https://de.wikipedia.org/wiki/Sonnen_(Unternehmen)
21. https://de.wikipedia.org/wiki/Enpal
22. https://en.wikipedia.org/wiki/Virtual_power_plant
23. https://de.wikipedia.org/wiki/Netzentgelt
24. https://en.wikipedia.org/wiki/Battery_energy_storage_system
25. https://www.regelleistung.net/
26. https://www.lichtblick.de/schwarmbatterie/
27. https://energy.tado.com/tariffs/hourly
