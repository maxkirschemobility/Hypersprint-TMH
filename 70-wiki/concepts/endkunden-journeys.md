---
type: wiki
kind: concept
id: endkunden-journeys
owner: orchestration
title: Endkunden-Journeys und Kanäle
updated: 2026-11-30
sources: ["[[20261130-quelle-hypersprint-montag-vormittag]]", "[[20261123-quelle-prep-lars]]"]
---

# Endkunden-Journeys und Kanäle

Aktuelle Sicht von [[lars-lubatschowski]] auf die TMHE-Endkundenangebote, wie er sie am 2026-11-23 beschrieben hat ([[26-11-23-prep-lars]]). Quelle ist sein Miro-Board (liegt nicht vor, Export zugesagt). Eine Sicht, keine abgestimmte TMHE-Position; Lars sagt selbst, die Bündelung sei firmenweit noch nicht gesynct.

## Die Cases

| # | Case | Zielkunde | Bestandteile | Einstieg/Kanal | App |
|---|------|-----------|--------------|----------------|-----|
| 1 | Nur Stromtarif (V1G) | fast alle mit eigener Wallbox/Stellplatz und Zugang zum Zähler | Tarif | Werbung, Foren, Wallbox-Webshop-Kunden; Landingpage, Abschluss, Wechsel zum nächstmöglichen Zeitpunkt | Legacy-App, Stromportal, Customer Support |
| 2 | Haus + PV (+ E-Auto) | Hausbesitzer mit PV, ggf. Speicher | [[solarmanager]]-HEMS (ca. 750–800 € plus Abo) + TMHE-Tarif (Fixpreis, fixer Bonus je Auto/PV/Speicher); optional bidirektionale Wallbox (ca. 3000 € plus Installation) | Installateure (Provision), Foren/Awareness; Landingpage, Konfigurator | White-Label-App ("eyond Home") |
| 3 | OEM-Kanal (Mercedes, VW) | Kunden mit BiDi-fähigem Auto | Komplettbundle: BiDi-Charger, Tarif, HEMS | gebrandete OEM-Landingpage, ein Angebot ohne Alternativen | Haus-App (Mercedes-Design, auf eyond-Design anpassbar) |
| 4 | Solarmanager-Bestandskunden | ein paar tausend Solarmanager-Kunden | Tarif, ggf. Charger | Direktansprache (Kampagne per Mail) | bleiben in der Solarmanager-App im TMHE-Design |
| zusätzlich | Installateur-Journey | Installateure | Schulung (HEMS, BiDi-Charger), Empfehlungs-Assets, Provision | TMHE-Installer-Taskforce, Webinare, Flyer, Landingpage | Solarmanager-Installateur-App |

(Quelle für alle Zeilen: [[26-11-23-prep-lars]]; die Zählung "4 Cases" im Transkript ist uneindeutig, die Tabelle ist eine Rekonstruktion.)

## Strecke für Case 2/3 (Lars)

Landingpage (grobe Ansprache: "viel Geld sparen") → Konfigurator (Wohnsituation, Auto, Wechselrichter, Smart Meter ja/nein, vorhandenes HEMS, ggf. zweiter Zähler) → passendes Produkt → Installationscheck (extern, per Handy im Zählerschrank, Handwerker prüft online, Speed-Test) → Angebot → Purchases (Smart-Meter-Aktivierung, Installationskosten, Netzbetreiber-Freigabe für Rückspeisung) → White-Label-App. Purchases liegen bewusst hinten, damit Kunden erst kaufen, wenn es bei ihnen sicher geht. Konfigurator soll je nach Einstieg nur ein, gebrandetes Angebot ausgeben (Lars). Verhältnis zur [[online-abschlussstrecke]]: Lars' Konfigurator/Landingpage ist die Arbeitshypothese dafür.

## Ist-Prozess BiDi in Jumptech (TMHE, 2026-11-30)

Im Betrieb ist bereits eine BiDi-Journey: Shop-Kauf des digitalen Installationschecks → [[jumptech]] → Installationspartner (Angebot, VNB-Anmeldung) → nach Genehmigung Links zu [[metrify]] (Smart Meter) und Shop (ChargeLine BiDi) → manueller Versand, Installationstracking in Jumptech. Fehlende Integration Shop–Jumptech. Details und Lücken: [[20261130-quelle-bidi-customer-journey-jumptech]].

## Priorität der Kanäle (Lars, Käthe nachträglich bestätigt 2026-11-24)

1. OEMs (Kunden kommen schon).
2. Installateure.
3. Generelle Awareness (Foren, Werbung; kein Budget, organisch).
4. TMHE-Shop (Wallbox-Webshop).
5. Solarmanager (Kampagne an Bestandskunden).
6. Landingpage, die man per Google findet.

Über OEM, Awareness, Shop und Solarmanager gelangen Kunden immer auch auf die Landingpage; sie ist also Zielpunkt aller Kanäle, nur als eigener Einstieg (SEO) am wenigsten wichtig. Lars selbst sagt, das Ranking jenseits von OEM und Installateuren müsse getestet werden ([[26-11-23-prep-lars]]).

## Offen

- Fremde Tarife mit dem Solarmanager-HEMS kombinieren (strategischer Eingang)? Entscheidung "diese Woche".
- PV-Direktvermarktung als weiteres Modul?
- Tarifdetails und Brand stehen nicht fest.
- Timing V2H/V2G: Lars (Anfang bzw. Mitte nächsten Jahres) vs. Niklas (Rückspeisung ca. Ende 2027), siehe [[26-11-17-prep-meeting]] und [[mispel]].

Verwandt: [[installateur-kanal]], [[hems]], [[bidirektionales-laden]], [[testballon]].

## Ergänzung 2026-11-25: Testplan
Zu jedem Case und Kanal liegt jetzt ein Testplan mit Hypothesen, Signalen und Entscheidungsregeln vor: [[20261125-quelle-lars-endkunden-hypothesen-test-setups]] (Test 1 Webshop→V1G, 2 Solarmanager-Upsell, 3 Interviews Offering+Calculator, 4 Mercedes-Leads, 5 Direct Marketing, 6 Installateure). Die Test-Landingpage dazu: [[2026-10-15-eyond-home-test-landingpage]].

## Ergänzung Sprint-Auftakt 2026-11-30 ([[26-11-30-hypersprint-montag-vormittag]])
- Customer-Journey-Phasen laut Team: Awareness, Consideration, Purchase, Installation/Commissioning, Usage, Recommendation/After Sales; Education begleitend; Upselling und Wechselzyklen (Niklas); Nachkaufbestätigung (Fabi); Agent als Begleiter (Niklas, Chris).
- Segmentidee Frank: voll ausgestatteter Bestandskunde vs. Kunde im Kauf von PV/Wärmepumpe (Installateur-Piggyback). Niklas: Use Cases mit und ohne BiDi-Station trennen.
- Zwei Produktstufen: Warteprodukt (V1G/H1G) vor Flagship (V2G/H2G) und Smart-Meter-Aufklärung (echter iMSys vs. Display) gehören in die Strecke. Preis-/Subventionserklärung für Mercedes und Elli: [[oem-kanal]].
- Einkaufsweg weiter offen (Direkt, Installateur, Selbstinstallation); Tag-1-Landkarte siehe [[26-11-30-hypersprint-montag-vormittag]].
