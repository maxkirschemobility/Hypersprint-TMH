---
type: wiki
kind: source
id: 2026-11-25-lars-endkunden-hypothesen-test-setups
owner: orchestration
title: Lars: Endkunden-Hypothesen und Test-Setups (Taskforce Gruppe 5/6)
updated: 2026-11-25
sources: ["[[20261125-quelle-lars-endkunden-hypothesen-test-setups]]"]
---

# Lars: Endkunden-Hypothesen und Test-Setups

- **Typ:** Dokument (Testplan)
- **Datum:** undatiert, am 2026-11-25 von Lars geliefert (Dateidatum)
- **Beteiligte:** Taskforce Gruppe 5/6: Tabea ([[tabea-gruenbeck]]), "Fabi D." (Rolle unbekannt), [[lars-lubatschowski]], Claudia ([[claudia-haepp]]) beratend
- **Raw:** [[20261125-quelle-lars-endkunden-hypothesen-test-setups]]

## Zusammenfassung

Sechs Tests, jeweils mit Setup, Hypothese, Signal und Konsequenz bei Bestätigung/Widerlegung. Sie bilden den Teststrang hinter [[endkunden-journeys]]. "P2/P3" meint vermutlich Case 2 (Haus+PV) und Case 3 (OEM-Bundle) aus dem Gespräch mit Lars (unbestätigt). Im Dokument sind Produkt "EYOND V1G", "eyond Tarif", "Energiemanager" und "ChargeLine BiDi" genannt; es gibt ein Zielmaß "10.000" (Kunden, Zeitraum unbenannt).

## Die Tests

| # | Test | Setup (Kurz) | Schlüsselsignale |
|---|------|--------------|------------------|
| 1 | Webshop → V1G-Tarif | live, ohne Interviews: Banner Produktseite, Mail nach Wallbox-Kauf, Landingpage zum aktuellen eyond-Tarif, Tarifkalkulator (laut Dokument schon online) | Abschlussquote Mail > 0,5 %; Klickraten Mail→Landingpage→Kalkulator > 3 %; keine Shop-Beschwerden |
| 2 | Solarmanager-Upsell | Kampagne (Solarmanager-Newsletter, LinkedIn) auf Lead-Gen-Landingpage; Interesse an Tarif, ChargeLine BiDi oder beidem | Conversion Mail→Lead > 3 %; BiDi vs. Tarif; "keine neue Hardware" senkt Hürde (Vergleich mit Test 4) |
| 3 | Qualitativ: Offering + Calculator | 5–7 einstündige Interviews mit Leads (je 30 Min. Angebot/Landingpages, 30 Min. Kalkulator + Checkout mit eigenen Daten) | ≥ 4 von 5 verstehen Bausteine, Preis, Bonus-Logik; Baukasten vs. Pakete; Autarkie vs. Ersparnis; Vertrauen in BiDi (≥ 4/5); kostenlose kWh vs. Bonus (A/B) |
| 4 | Mercedes-Leads | erst 3–5 Interviews, später live: Tarif+HEMS+BiDi oder nur HEMS+BiDi mit eigenem Tarif | Mehrheit wählt HEMS+BiDi ohne Tarif?; Hardware vs. Tarif als Einstieg; Kompatibilität/Verschleiß als Blocker (3 von 5) |
| 5 | Direct Marketing | verbesserte Landingpage live, kleines Budget (Search + Social), 2–3 Wochen; Commitment-Treppe | Stufe 1 Warteliste mit Setup-Daten, 2 persönliches Angebot per Concierge in 48 h (Stromrechnung hochladen), 3 verbindliche Vormerkung (Zählernummer oder rückerstattbare Reservierungsgebühr); Ziel: 50 Leads/Monat auf Stufe ≥ 3 |
| 6 | Installateure (Pilot) | erst Demo und Pilotzusagen, dann Pilot mit 3–5 Betrieben mit Referral-Link | Empfehlungen vor allem für P3 (BiDi, Marge); wiederkehrende Provision vs. Hardware-Marge; Uni-Fall (Tarif+HEMS+fremde Wallbox); Ziel 100 relevante Partner-Leads/Monat |

## Neue Erkenntnisse / Prüfsteine

- Lars' Hypothese "Der Blocker ist Kompatibilität" taucht in Test 3 und 4 auf; passt zu H6 und zu [[2026-11-18-hgi-research-zusammenfassung]] (Kompatibilitätscheck als hilfreich).
- Test 5 ersetzt "Warteliste als Signal" durch eine Commitment-Treppe; rechtlich zu prüfen: Reservierungsgebühr, Datenschutz bei Zählernummer/Stromrechnung (Dokument).
- Test 2 stellt die Positionierung "Ruhe und Planbarkeit" (Festpreis) gegen "Autarkie und Optimierung" zur Wahl; stützt H21 als zu testende Annahme.
- Test 3 will zwei Bonusformen testen: 10 ct/kWh vs. "kostenlose kWh". HGI-Interviews: 7 von 14 für freie kWh, 2 für Euro-Bonus, 5 unentschieden ([[2026-11-18-hgi-research-zusammenfassung]]).
- Der Tarifkalkulator ist laut Dokument schon online, im Gespräch mit Käthe war er noch Lücke ([[20261117-quelle-kaethe-tarifrechner]]). Widerspruch offen: welcher Kalkulator ist gemeint?

## Offene Punkte

- Mehrere Zielwerte sind Platzhalter ("XX", "X %", "X €").
- Test 3 Zeile "kostenlose kWh vs. Bonus" hat noch keine Signal-/Konsequenzspalten.
- Verhältnis zum Sprint: Test 3 (Interviews mit Prototypen von Landingpages, Kalkulator, Checkout) ist nahezu deckungsgleich mit dem möglichen Sprint-Output ([[online-abschlussstrecke]]); Tests 1, 2, 4, 5, 6 folgen danach.

## Betroffene Seiten

[[endkunden-journeys]], [[hypotheses]], [[open-questions]], [[installateur-kanal]], [[solarmanager]], [[20261125-quelle-lars-installateur-hypothesen]], [[2026-10-15-eyond-home-test-landingpage]]
