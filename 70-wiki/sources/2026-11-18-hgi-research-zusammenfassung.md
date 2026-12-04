---
type: wiki
kind: source
id: 2026-11-18-hgi-research-zusammenfassung
owner: orchestration
title: HGI Customer Research Q2 2026 (Zusammenfassung)
updated: 2026-11-25
sources: ["[[20261118-quelle-hgi-research-zusammenfassung]]", "[[20260611-quelle-hgi-customer-research-results.pdf]]"]
---

# HGI Customer Research Q2 2026 (Zusammenfassung)

- **Typ:** Dokument (TMHE-interne Research-Synthese, Stand 2026-11-18, laut Dokument am 2026-11-19 freigegeben)
- **Raw:** [[20261118-quelle-hgi-research-zusammenfassung]]; Original-Folien [[20260611-quelle-hgi-customer-research-results.pdf]] (noch nicht gegengelesen, nur die Zusammenfassung wurde ausgewertet)
- **Thema:** Home Grid Integration (HGI), eyond HEMS auf Basis [[solarmanager]], ChargeLine BiDi, V1G/V2G/V2H

## Zusammenfassung

Die Zusammenfassung wertet Interviews (Mai 2026), eine Mercedes-HEMS-Studie und drei externe Studien aus und trennt Fakt, Interpretation und Offenes. Sie ist die belastbarste vorliegende Kundenevidenz für den Sprint, aber klein und nicht repräsentativ.

**Aussagegrenzen (bestätigt durch Lars):** 12 qualitative Interviews (überwiegend Mercedes-Mitarbeitende/-Kontakte, 3 aus dem TMH-Testing-Pool); Mercedes-HEMS-Studie n = 270. Zahlen wie 14/15 Interviews oder 240/269 stehen nur als historische Folienangaben. Keine Kaufabsicht, keine Marktgröße, keine V2G-Erfahrene in der Stichprobe.

## Kernpunkte (alle aus der Zusammenfassung, Folien-/Zeilenbelege dort)

- **Motive:** Kosten sparen (71 % Top-3) und Eigenverbrauch (66 %) vorn, Nachhaltigkeit nachrangig (Mercedes-Ranking). Simon-Kucher (n = 486): finanzieller Vorteil und "kein Nachteil für Batterie" je 22 %. Das stützt H12 teilweise und widerspricht H6a (Autarkie vor Ersparnis) in der Rangfolge der Studie; im Interview ist Autarkie/Nachhaltigkeit teils Erstmotiv.
- **Claim "keine Stromkosten":** zieht Aufmerksamkeit, wird aber in allen 12 Interviews als unglaubwürdig genannt oder hinterfragt; Assoziation mit Enpal/1K5 wirkt negativ.
- **Zahlung:** 73 % bevorzugen Einmalzahlung, 6 % monatlich (Mercedes-Studie). Abo klar abgelehnt, gilt aber nur für das isolierte HEMS, nicht für einen Tarif mit Grundpreis.
- **Bonusform:** 7 von 14 für freie kWh, 2 für Euro-Bonus, 5 unentschieden.
- **Rechner = zentrale Vertrauensinstanz.** Interviewte wollen eigene Werte eingeben und jährlich rechnen. Der Angebots-Mockup rechnet monatlich (416/250 kWh) mit kleinen Rundungsabweichungen (128,12 vs. 127,92 EUR; 76,78 vs. 76,88 EUR): direkter Widerspruch zu Nutzererwartung, bei einem Vertrauensprodukt relevant.
- **Amortisation:** 3–5 Jahre Wallbox, 5–8 Jahre Gesamtsystem (wenige Interviews). Wallbox-Tausch nur Einzelaussagen, Preisspanne 3.000–4.500 EUR.
- **Vertrauen/Kanal:** über Fachleute, Empfehlung, Erfahrungsberichte; 85 % recherchieren selbst, 64 % fragen im Umfeld. Elektriker allein genügen nicht, wenn sie als Verkäufer eigener Marken gelten (zwei Interviews, Hypothese).
- **Kontrolle:** Must-haves der App: Einsparungen sichtbar, Prioritäten, Mindest-SoC/Entnahmegrenzen, Moduswahl/Override, Fernsteuerung. Angst "morgens Auto leer"; Abfahrtszeiten werden als einschränkend empfunden. Fraunhofer: Rang 1 Batteriedegradation überwachen; Gamification Rang 6 (widerspricht Persona "Optimizer", siehe [[2025-q4-v2x-research]]).
- **Stimuli:** "Virtual Battery" interessant, aber erklärungsbedürftig; "HEMS" unbekannt; "Grid" zu technisch; Kompatibilitätscheck besonders für weniger tech-affine Nutzer hilfreich; kein klarer Favorit unter den drei Comms-Varianten.
- **Hürde Bestand:** vorhandene Investitionen (PV, Speicher, Heimautomation) stärker als fehlendes Interesse; 12 von 14 interessiert, 4 von 14 konkret relevant für "Basic" in 12 Monaten.

## Implikationen laut Dokument (Interpretation, nicht Befund)

Claim mit nachvollziehbarer Rechnung verbinden; Einstieg mit bestehender Hardware (V1G/HEMS ohne BiDi); Einmalzahlung statt Abo; Rechner jährlich, mit eigenen Werten und Kompatibilitätscheck; Virtual Battery erklären und Winterbilanz zeigen; Kontrolle ("Du setzt Regeln") als Kernfunktion; Elektriker nur mit Partnerprogramm; BiDi mit langem Vorlauf.

## Widersprüche und Abgleich mit dem Wiki

- Interviewzahl 12 (bestätigt) vs. 14/15 in Folien, siehe oben.
- Autarkie vs. Kosten: [[20261117-quelle-kaethe-produkt-kundenbeduerfnisse]] (Autarkie vor Ersparnis, Zielgruppe 60) vs. Rangfolge Mercedes-Studie.
- Die Interviewten sind überwiegend technikaffin und vorhandene PV-/Heimautomations-Besitzer; das spricht gegen eine Verallgemeinerung auf die Massenmarkt-Zielgruppe.

## Offene Fragen (aus dem Dokument)

F5 Status-Quo-Vertest, F7 Maßnahmen für Claim-Glaubwürdigkeit, F8 Wallboxtausch, F11 Kaufbereitschaft, F15 Suchort BiDi-Box; Rechtsfragen (Steuer, Firmenwagen, Leasing); Zuordnung der Archetypen- und Kano-Folien; Winterbilanz der Freikilowattstunden.

## Betroffene Seiten

[[kundenbeduerfnisse-b2c]], [[hems]], [[hypotheses]], [[open-questions]], [[20261125-quelle-lars-endkunden-hypothesen-test-setups]], [[2026-10-15-eyond-home-test-landingpage]]
