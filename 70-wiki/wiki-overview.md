---
type: wiki
kind: synthesis
id: wiki-overview
owner: orchestration
title: Overview
updated: 2026-12-04
wiki-name: overview
sources: ["[[20261130-quelle-hypersprint-montag-nachmittag]]", "[[20261130-quelle-hypersprint-montag-vormittag]]", "[[20261020-quelle-research-foundation-b2c-installateur-gtm]]", "[[20261117-quelle-prep-meeting]]", "[[20261023-quelle-tech-absprache]]", "[[20261008-quelle-intro-briefing]]", "[[20261019-quelle-kickoff]]", "[[20261123-quelle-prep-lars]]"]
---

# Overview

**Stand:** 13 Quellen ingestet (6 Meeting-/Briefing-/Researchquellen siehe unten, dazu die Lars-Assets) ([[2026-10-08-intro-briefing]], [[26-10-19-kickoff-transcript]], [[26-10-23-tech-absprache]], [[26-11-17-prep-meeting]], [[26-11-23-prep-lars]], [[2026-10-20-research-foundation]]); die ersten drei mit Miro. Angebotstext liegt in `raw/sources/` (noch kein Summary).

**Update 2026-11-30:** Sprint-Tag 1 vormittags ([[26-11-30-hypersprint-montag-vormittag]]) und nachmittags ingestet ([[26-11-30-hypersprint-montag-nachmittag]]), siehe Abschnitte "Sprint-Auftakt" und "Interviews Tag 1".

## Ausgangslage

[[tmhe]] will von einem B2B-Flex-Trading-Geschäft ([[flex-trading]]) auch in B2C ([[hems]], Tarife, [[bidirektionales-laden]]) wachsen, getrieben von [[mispel]]. Das bestehende B2C-Produkt [[ladestrom]] läuft schwach (~1000 Kunden). Über [[solarmanager]] ist eine Kundenbasis von ~5000 erreichbar. [[claudia-haepp]] berät TMHE und bringt die [[hypersprint]]-Methode mit.

## Workshop-Rahmen (seit Kickoff 2026-10-19)

- **Termin:** 30.11.–4.12.2026, Mo–Fr, vor Ort, nicht hybrid.
- **Ziel** ([[niklas-hemberger]], [[valentin-kunkel]]): Product-Market-Fit des Home-Produkts am Endkunden und im [[installateur-kanal]] verproben; Ergebnis: Produktpositionierung, Offering und Prozess-Journey inkl. konkreter [[online-abschlussstrecke]] (Erstkontakt bis Energievertrag, Lead-Übergabe Installateur). Einordnung: [[testballon]].
- **Nicht Scope:** High-Level-Vision/Strategie (Strategiepapier läuft separat), B2B/OEM-Produkte, Business Case (nur Annahmen). Claudia sieht Bedarf an klarerem Überbau (abweichende Sicht).
- **Struktur:** 2-3 parallele Teams (Value Proposition, Strecken Installateur/Endkunde, ggf. Organisation); Teamvorschlag von TMHE steht aus.

## Tech-Rahmen (seit 2026-10-23)

Prototyp liegt seit 2026-11-02 bei iteratec (GitLab, AWS) (mündlich von [[kaethe]], 2026-11-02; Absender bei TMHE unbekannt); in der Tech-Absprache war noch TMHE-GitHub-Org und TMHE-AWS (Beta) vereinbart. Stack: Python/FastAPI, React/Next.js, bei Bedarf Flutter, LangChain/LangGraph auf AgentCore. Eine Solarmanager-White-Label-App im TMHE-Brand existiert bereits; [[valentin-kunkel]] erwartet den Sprint eher bei Landingpages, Pitches und Offering. TMHE will Ergebnisse (z. B. KI-Kundenmodell, Prototypen) weiterverwenden. Details: [[erwartete-loesung-tech-absprache]], [[prototyp-tech-setup]].

## Vorbereitung (Stand 2026-11-17, [[26-11-17-prep-meeting]])

- Zielbild [[nordstern]]: Marktauftritt von Awareness bis Support, konkrete Deliverables, Entscheidungsvorlagen für Budget; Leitplanken zur Produktpalette noch offen (ein Flagship-Produkt plus Zielgruppe-Produkt-Struktur laut Niklas).
- Ablauf Mo–Fr und Montags-Interviews in [[agenda-drafts]]; Pre-Briefing optional Mi 2026-11-25, 11:00.
- Geschäftsmodell aus TMHE-Sicht: Flex-Vermarktung, Hardware und Tarif als Enabler ([[flex-trading]]). Regulatorik verzögert das Flagship bis ca. Ende 2027 ([[mispel]]); Ziel-Launch idealerweise Januar.

## Produktlandschaft und Kanäle (Lars, 2026-11-23, [[26-11-23-prep-lars]])

Aus Sicht von [[lars-lubatschowski]] gibt es vier Hauptcases (reiner Tarif, Haus+PV mit HEMS/Tarif/optional BiDi-Charger, OEM-Bundle Mercedes/VW, Solarmanager-Bestandskunden) plus eine eigene Installateur-Journey ([[endkunden-journeys]]). Priorität: OEM-Kanal, dann Installateure. Größter Engpass ist die firmenweit nicht gesyncte Produktbündelung (Kunden verstehen das Angebot laut Interviews nicht), weniger fehlende Features; Lars erwartet vom Sprint ein validiertes, greifbares Offering und mehr Teamsync mit KI. Das passt zu H7 und verschiebt den Output Richtung Landingpages/Marketing-Engine statt App ([[hypotheses]] H18–H22). Zeitachse V2H/V2G weicht zwischen Lars und Niklas ab (siehe [[open-questions]]).

## Installateur-Mechanik (Solarmanager-Schulung 2026-11-13, [[26-11-13-solarmanager-interview]])

Erstmals belegter Ablauf für den [[installateur-kanal]] (Herstellersicht von [[kathrin-rust]]): Freigabe der Installateure durch TMH auf der Solarmanager-Plattform, Installation per QR-Scan und Kunden-E-Mail, Anleitung pro Gerät, First Level bei TMHE und Second Level bei Solarmanager. Provision, Schulungsträger und TMHE-Support bleiben offen ([[open-questions]]).

## Teststrang und Kundenevidenz (Lars-Assets, 2026-11-25)

Lars hat einen Testplan (sechs Tests von Webshop bis Installateur-Pilot, [[20261125-quelle-lars-endkunden-hypothesen-test-setups]]), Installateur-Hypothesen mit MVP-Tests ([[20261125-quelle-lars-installateur-hypothesen]]), eine Test-Landingpage ([[2026-10-15-eyond-home-test-landingpage]]), die Brand-Guideline ([[20260720-quelle-tmh-web-brand-design-guideline]]) und Research geliefert: HGI Q2 2026 ([[2026-11-18-hgi-research-zusammenfassung]]), V2X ([[2025-q4-v2x-research]]), V2G-Studie ([[2026-10-teltscher-v2g-project-study]]). Für den Sprint heißt das: Test 3 (Interviews mit Prototypen von Landingpages, Kalkulator, Checkout) entspricht dem möglichen Sprint-Output; die Research stützt Rechner mit eigenen Werten als Vertrauensinstanz und Kompatibilitätscheck, warnt vor dem Claim "keine Stromkosten" und spricht für Einmalzahlung statt Abo. Noch nicht ausgewertet: Projektbericht, GTM-Präsentation, Personas-PDF, HGI-Folien.

## Regulatorik und Markt (Research-Bericht 2026-10-20, [[2026-10-20-research-foundation]])

[[mispel]] ist beschlossen (BNetzA 618-25-02, 2026-10-01), aber keine universelle V2G-Zulassung: Im Übergang bis 2027-09-30 braucht jeder Anspruch das Einverständnis von VNB und MSB, die Pauschaloption steht unter Beihilfevorbehalt. Der Bericht empfiehlt zwei getrennte Produktspuren (HEMS/V1G/§ 14a früh, BiDi/V2G als eigener Pilot) und misst ökonomische Kernvariablen (Zahlungsbereitschaft, Erlöse, Installateurmargen, CAC) erst im Sprint, weil sie öffentlich nicht belegbar sind. Einstieg und Fragenkatalog: [[mispel-hems-themenlandkarte]].

## Zielrahmen bei TMHE (Firehorse-OKRs, 2026-11-30)

TMHE hat eine Zielkaskade "Firehorse" mit sechs Business Objectives geliefert (Kundenbasis skalieren, Marktführer dezentrale Flex, zufriedene Kunden/Partner, skalierbares Operating Model, Profitabilitätspfad inkl. profitablem Webshop, Team) ([[20261130-quelle-firehorse-goal-cascade-okr]], [[firehorse]]). Sie stützt die Lesart, dass Hardware und Tarif Enabler für Flex-Aggregation sind; das Sprint-Ergebnis kann auf Objective A (Kunden) und C (Zufriedenheit/Support) einzahlen. Key Results und Bedeutung von Firehorse/F-ISS sind offen ([[open-questions]]).

## Sprint-Auftakt (Mo 2026-11-30, [[26-11-30-hypersprint-montag-vormittag]])

Der Sprint läuft mit 22 TMHE-/iteratec-Teilnehmenden. Das Team versteht das Produkt als **Gesamthaus** (HEMS, Speicher, Wärmepumpe, Auto, Tarif), mit V1G-Warteprodukt zuerst und V2G/H2G als Flagship ([[loesungs-themen]]). Zeitachse laut [[valentin-kunkel]]: ChargeLine BiDi seit 2026-11-27 im Mercedes-Kontext verkaufbar, Elli diese Woche, eigene B2C-Produkte Januar, Tarif-Verknüpfung/Payout bis 15.2. Smart Meter gilt jetzt als Wochen-, nicht Monatsthema (mehrere Stimmen, Abweichung von früheren Annahmen), Preise haben sich verschoben (BiDi 2.999 € brutto, OEM-Subventionen siehe [[oem-kanal]]). Die gemeinsame Landkarte (Miro-Board, fünf Blöcke: Customer Journey, Installer Journey, Offering, Operating Model plus Stakeholder/Outcome; "Human in the loop" im Core; Customer Journey, Installer Journey, Operating Model, Offering/Brand, Viability, Ziele) steht; Einkaufsweg, Human-/Agent-Line und Produktumfang sind bewusst vertagt. Tag-1-Fragen: [[open-questions]].

## Interviews Tag 1 (Mo 2026-11-30 nachmittags, [[26-11-30-hypersprint-montag-nachmittag]])

Vier Gäste: [[lars-ziegenbein]] und [[leif-kimmerwich]] ([[volpro]]) als Installateur-/Integratorsicht, [[herbert-diess]] als Board-Sicht, [[daniel-schwaerzler]] ([[sonnen]]) als Tarif-/Flex-Praktiker. Gemeinsame Linie: **einfaches, zuverlässiges Produkt, einfacher Tarif, Werkzeuge statt Provision**; der Installateur bleibt Vertrauensposition, braucht aber **Kompatibilitätsgarantie, Rechner, Dashboard und Support-Entlastung** ([[installateur-kanal]], H38–H43). Sonnen empfiehlt Tarif/Flex-Entkopplung und einen Online-Parallelkanal ([[sonnen-tarif-learnings]]). Das Team entschied sich für **beide Pfade (Installateur und B2C) mit gemeinsamer, breit gefächerter Journey** und vier Blöcken ab Dienstag (Customer Journey, Installer Journey, Operating Model, Offering). Offen: Mercedes-Leads (ca. 2.000?) vs. Abschlüsse, Marge/Incentive, HEMS auf der Box, Viability. Wettbewerber laut Leif: 1Komma5°/Heartbeat AI.

## Installer Journey, Tag 2/3 (Di/Mi 2026-12-01/02, [[26-12-01-installer-journey-1356]], [[26-12-02-installer-journey-1101]])

Das Installer-Team fokussiert auf **Gewinnung, Onboarding und Skalierung von Installateuren** ("Begeistern, binden und skalieren") mit einer weitgehend digitalen Strecke (Registrierung, Mini-Schulung, Zertifizierung, Testinstallation, Leads über Prozess-Tool) und einem Installer-Portal samt Kompatibilitätscheck ([[26-12-02-installer-journey-challenge-1420]]). Gruppenkonsens zum Scope: **MVP unidirektional** (BiDi-Wallbox + HEMS, Tarif folgt), Installation und Akquise beim Installateur, Offering-Fokus auf Varianten mit Tarif, Verkaufsstart Ende Januar, H2G nicht vor Oktober 2027. **Support per Telefon ohne Warteschleife** und ein Test-/Showroom-Netz gelten als Schlüssel für Bindung ([[26-12-01-installer-ideen-1214]], [[installateur-kanal]], H44–H51). Die Aufnahmen haben keine Sprecherlabels, Aussagen sind deshalb als Gruppenmeinung zu lesen; offene Punkte in [[open-questions]].

## Nächste Schritte

Teilnehmerliste TMHE, Kalenderblocker, Kontextmaterial und Zugang zur Sprint-App, IT-Termin, externe Interviewpartner (Mo 30.11., 14–16 Uhr). Offene Punkte: [[open-questions]].

## Sprint Tag 2–4 (Di–Do 2026-12-01 bis 12-03)
Quellen: App-Export mit 25 Source-Seiten, Einstieg [[26-12-01-tmh-08-planung-eyond-home]], [[26-12-03-tmh-19-roadmap-planung]], [[26-12-03-tmh-service-sessions]].
- **Fokus:** Flagship-Paket BiDi-Wallbox + HEMS + Tarif unter der Endkundenmarke **eyond** ([[marke-eyond]]); Installateur-Pfad mit Portal, Kompatibilitätscheck und Mercedes-Lead-Pipeline ([[installateur-kanal]]); Verkaufsstart/Lead-Übergabe **31.01.** ([[roadmap-und-tribe]]).
- **Offering:** noch Vorschläge, keine Entscheidung; fixer Strompreis, fixe Boni für Speicher/Wärmepumpe, dynamischer Fahrzeug-Bonus, Euro statt kWh ([[bonuslogik]]). MVP unidirektional, BiDi-ready.
- **Operating Model:** schlanker manueller Support, 8-h-SLA, KI-Agent-MVP in Langdock, Salesforce/BDQ ([[operating-model-support]]).
- **Organisation:** ab 07.12. eyond Tribe mit Squads statt Taskforces; Freitag Interviews 08:30, Management-Präsentation 14:00.
- **Spannungen:** Tarif-Termin 31.01. vs. 15.02.; Installateur-Zahl (1.500/3.500/200); SLA und Hotline-Modell; Markenstreit "Home" gefährdet den App-Namen. Offene Punkte in [[open-questions]], Hypothesen H44–H80.

## Kundeninterviews Tag 5 (Fr 2026-12-04, [[26-12-04-kundeninterview-thorsten]])
Erstes Freitagsinterview im Wiki: Think-aloud-Test des Mercedes-Rechners mit einem PV-Kunden. Kernbefund (n=1): Herleitung der Ersparnis fehlt an der Zahl, Hardware- und Gerätegebühren (3.000 € Wallbox, 6 €/Monat) wirken überteuert, Amortisation unter fünf Jahre gewünscht, Bestandsinstallateur zuerst. Hypothesen H68–H73; weitere Interviews (`Fr_Kundeninterviews.xlsx`) noch nicht ingestet.

Zweites Interview ([[26-12-04-kundeninterview-philipp]], Bäcker/Gewerbe, n=1): will Batterie-Nutzbarkeit (Reserve, Zeitfenster, Preisschwelle) und Steuerung ohne App, vermisst die Bonuslogik vorn auf der Seite, hält den Preis bei vollem Funktionsumfang für fair (Gegenstimme zu Thorsten) und würde nur mit eigenem Vertrauens-Installateur umsetzen. Hypothesen H74–H80.


## Abschlusspräsentation Fr 2026-12-04 ([[26-12-04-abschlusspraesentation]])
Das Team präsentierte drei Ergebnisse (Mercedes-Kundenjourney mit Rechner, Installer-Portal, KI-gestützter Support) und den Ausblick: Ziel **31.01. "ready for order"** (Deutschland zuerst), danach Q1 validieren, Q2 TAM, Q3 Automatisierung, Q4 Scale, organisiert als **eyond Tribe mit sechs Squads** (agentic first; Enablement ist der Engpass). Kernbotschaft aus zehn Freitagstests: Autarkie öffnet, Ersparnis schließt; offene Punkte sind Preis/Abo, Bestandskompatibilität, Solar-Manager-Sichtbarkeit bei Installateuren und ein unbesetzter B2C Product Lead. Hypothesen H82–H88.
