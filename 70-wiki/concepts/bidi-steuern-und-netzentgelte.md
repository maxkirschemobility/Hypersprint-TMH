---
type: wiki
kind: concept
id: bidi-steuern-und-netzentgelte
owner: orchestration
title: BiDi, Stromsteuer und Netzentgelte
updated: 2026-11-17
sources: ["[[20261020-quelle-research-foundation-b2c-installateur-gtm]]"]
---

# BiDi, Stromsteuer und Netzentgelte

Drei getrennte Regelungsebenen, die im Marketing gern vermischt werden. Quelle für alles: [[2026-10-20-research-foundation]] (Kap. 2). Kein Rechtsrat.

## Definition / Fakten

| Ebene | Gesetz / Stand | Was gilt | Nicht verkürzen zu |
|---|---|---|---|
| **Stromsteuer** | 3. Gesetz zur Änderung des Energiesteuer- und Stromsteuergesetzes, BGBl. 2025 I Nr. 340 (verkündet 2025-12-22, grundsätzlich in Kraft 2026-01-01) | § 5a Abs. 3 StromStG: Wer beim bidirektionalen Laden Strom aus dem EV an einen Ladepunkt leistet, gilt insoweit **nicht als Versorger**; unmittelbarer Verbrauch am Ladepunkt ohne öffentliches Netz löst keine Steuer aus. Stationäre Speicher: eigene Definition (§ 2 Nr. 9), Fahrzeugbatterien ausdrücklich ausgenommen | "Stromsteuer ist weg" für jedes Vertragsmodell |
| **Netzentgelte** | Separates EnWG-Änderungsgesetz, BGBl. 2025 I Nr. 347 (§ 118 Abs. 6 Satz 3 EnWG, Verweis auf § 21 EnFG) | Freistellung "**soweit**" Speicherstrom zeitlich verzögert wieder ins selbe Netz eingespeist wird; BNetzA (2026-01-16): erfasst auch Speicher, die nur einen Teil zurückspeisen. MiSpeL begründet entsprechende Anwendung, entscheidet Netzentgelte aber nicht selbst | "Alle kWh fürs Auto sind netzentgeltfrei" / "V2G ist seit 2026 netzentgeltbefreit" |
| **EEG/EnFG-Umlagen, Marktprämie** | [[mispel]] | Mengenabgrenzung und Ansprüche | "MiSpeL befreit jedes EV" |

- **AgNes** (BNetzA, 2026-05-27): Reformüberlegungen zu Kapazitäts- und dynamischen Entgelten und Sonderbehandlung von Niederspannungs-Heimspeichern; Konsultation und Festlegungen stehen aus. Zukunftsmodell, heute nicht verbindlich.
- **BDEW-Positionspapier** (2026-01-30): sieht weiteren Konkretisierungsbedarf beim bidirektionalen Laden; Verbandsposition, kein Recht.

## Statusmatrix Produktbausteine (Bericht)

- **V2H:** Stromsteuer geklärt, aber Anschluss-/Schutzanforderungen (VDE-AR-N 4105:2026-03) und OEM-Freigabe bleiben. Notstrom/Inselbetrieb separat.
- **V2G:** braucht Vermarktungs-, Mess- und Bilanzierungspfad. "CCS2" oder "ISO-15118-ready" reicht nicht als Freigabe.
- **V2B (gewerblich):** Steuerregel knüpft an die Art des Verbrauchs, nicht an die Bezeichnung; Dritt-/Mehrparteienabrechnung eigenständig prüfen.
- **Stationärer Heimspeicher:** Netzstromladung und gemischte Einspeisung folgen eigenen Steuer-/Umlagelogiken; bestehende EEG-Abrechnung nicht durch einen Softwaremodus verändern.
- **Eichrecht:** MiSpeL verlangt eichrechtskonforme Viertelstundenmessung; App-Telemetrie ersetzt sie nicht. Ob geräteinterne DC-Messung ausreicht, ist offen.
- **IT-Sicherheit:** Nicht jedes HEMS ist eine BSI-zertifizierte CLS-Komponente.

## Relevanz für TMHE / Workshop
Aussagen zu "keine Steuer, keine Netzentgelte" im Offering müssen je Asset und Messkonzept belegt sein; sonst Pilotannahme markieren. Siehe [[erloesmodelle-hems-bidi]] und [[bidirektionales-laden]].

## Abweichung
`research/06` zitiert ADAC ("seit Januar 2026 keine Netzentgelte für zurückgespeisten Strom") und eine Stromsteuerbefreiung "nur mit eigener PV". Der Bericht belegt nur die engere "soweit"-Fassung; die ADAC-Aussage gilt bis zur Prüfung als zu weit.

## Offene Fragen
Individuelle Anwendung von § 118 Abs. 6 je Pilot-Setup (Inbetriebnahme, Rückspeisemenge, Fremdladung, Verluste); Stand verbindlicher AgNes-Entscheidungen vor Vertragsabschluss ([[open-questions]]).
