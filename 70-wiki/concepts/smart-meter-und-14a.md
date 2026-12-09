---
type: wiki
kind: concept
id: smart-meter-und-14a
owner: orchestration
title: Smart Meter, § 14a und dynamische Tarife
updated: 2026-11-30
sources: ["[[20261130-quelle-hypersprint-montag-vormittag]]", "[[20261020-quelle-research-foundation-b2c-installateur-gtm]]", "[[20261123-quelle-prep-lars]]"]
---

# Smart Meter (iMSys), § 14a und dynamische Tarife

Voraussetzungen, die bestimmen, **welche Haushalte** TMHE überhaupt bedienen kann. Quelle: [[2026-10-20-research-foundation]] (Kap. 2, 5, 7).

## Smart-Meter-Rollout (Fakt, BNetzA Stand 2026-06-30)

- Gesamt: **3.172.579 iMSys an 54.135.202 Messlokationen = 5,9 %**.
- Definierte Pflichtgruppe (Verbrauch 6-100 MWh, § 14a-Fälle): **1.259.270 / 4.831.178 = 26,1 %**. Gesetzliches Ziel Ende 2025: 20 %. Drei Zahlen, drei Nenner, nicht mischen.
- MsbG § 29 Pflichtgruppen u. a.: Verbrauch über 6.000 kWh, § 14a-Fälle, Erzeugungsanlagen über 7 kW. Pflicht heißt nicht "bereits eingebaut".
- Bitkom nennt 8 % selbstberichtete Smart-Meter-Nutzung (Haushalte); das ist eine andere Population als die BNetzA-Messlokationen. Im Interview Foto/Modell statt Ja/Nein abfragen.
- **Folge (Interpretation):** Smart-Meter-Verfügbarkeit je MSB/Adresse ist ein Selektionskriterium im Funnel ([[funnel-und-lieferantenwechsel]]).

## § 14a EnWG (Fakt, BNetzA)

- Neue steuerbare Verbrauchseinrichtungen seit 2024-01-01 mit mehr als 4,2 kW (u. a. private Wallbox, Wärmepumpe, Speicher-Netzbezug).
- **Modul 1:** pauschale Netzentgeltreduzierung; die oft zitierten 110-190 EUR/Jahr sind Stand 2023, für Pilot die **2026er Preisblätter des VNB** nehmen.
- **Modul 2:** Arbeitspreis auf 40 %, separater Zähler. **Modul 3:** zeitvariable Netzentgelte ab April 2025, nur mit Modul 1 kombinierbar, nicht mit Modul 2.
- HEMS muss Netzvorgaben **prioritär und nachweisbar** umsetzen (Logging).

## Dynamische Tarife (Fakt)

- Seit 2025 muss jeder Lieferant einen dynamischen Tarif anbieten; Abschluss ist freiwillig und setzt laut BNetzA ein iMSys voraus.
- Nutzung heute gering: Bitkom 2 % (alle Haushalte); BDEW 11,8 % bei Prosumern, 1,9 % bei Nicht-Prosumern (Kurzfassung, Methodik teils unklar).
- Verivox-Modell (Stand 2024-12-30, historisch): dynamisch 34,64 ct/kWh vs. Fixtarif 30,24-33 ct; **kein** 2026er HEMS-Test.

## Relevanz für TMHE / Workshop
- Tarifvertrag, iMSys, Datenlieferung und Steuerung **getrennt aktivieren**; eigene Tarifstrecke braucht Statusanzeige für MSB-Schritte.
- HEMS mit § 14a-Anbindung (EEBUS/Relais/Steuerbox) ist ein Differenzierungsthema; Consolinno nennt es explizit ([[wettbewerb-hems-bidi]]).
- Zusammenhang mit [[mispel]]: Pauschaloption und Abgrenzung brauchen Viertelstundenmessung, also praktisch iMSys.

## Offene Fragen
Smart-Meter-Einbauzeit je MSB in Pilotregionen; Anteil iMSys in der [[solarmanager]]-Kundenbasis (unbekannt, [[open-questions]]).

## Lars 2026-11-23 ([[26-11-23-prep-lars]])
- ca. 50 % der interessierten Haus-/PV-Kunden haben bereits einen Smart Meter (Lars, Quelle unklar); fehlende werden über einen wettbewerblichen MSB nachgerüstet, ca. 6 Wochen Zusatzzeit, kein Blocker. Abweichung zu Käthes "ca. 6 Monate" ([[20261117-quelle-kaethe-produkt-kundenbeduerfnisse]]).

## Ergänzung 2026-11-30 ([[26-11-30-hypersprint-montag-vormittag]])
Aus dem Sprint-Auftakt (alles Sprecheraussagen, unbestätigt): Smart-Meter-Einbau ca. 3 bis 6 Wochen laut Valentin und Frank (Valentin: eigene Anfrage bei Stadtwerken, Termin binnen 3 Wochen); Partnerwechsel zu [[metrify]]; ca. 50 % der Kunden besitzen laut Niklas schon einen (viele verwechseln Display mit iMSys). Zielgruppe nicht auf vorhandene iMSys einschränken (Cihan, Matthias, Claudia).
