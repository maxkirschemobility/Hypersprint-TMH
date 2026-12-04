---
type: wiki
kind: synthesis
id: tarifrechner-entwurf
owner: orchestration
title: Tarifrechner für das Solarmanager-Package (Entwurf, Hypothese)
updated: 2026-11-17
sources: ["[[20261117-quelle-kaethe-tarifrechner]]", "[[20261117-quelle-kaethe-produkt-kundenbeduerfnisse]]", "[[20261117-quelle-prep-meeting]]", "[[09-solarmanager-website]]", "[[10-solarmanager-kosten-perplexity]]"]
---

# Tarifrechner für das Solarmanager-Package (Entwurf, Hypothese)

**Status:** Arbeitsentwurf von Claude auf Basis der bisherigen Quellen, nicht mit TMHE abgestimmt. Alle Zahlen und Eingaben sind Hypothesen, bis [[lars-lubatschowski]] den vorhandenen Ersparnisrechner (HTML) liefert.

## Scope (Käthe, unbestätigt)
Der Rechner gehört zum Solarmanager-Package ([[hems]], [[solarmanager]]) und ist der im GTM am meisten fehlende Teil ([[20261117-quelle-kaethe-tarifrechner]]). Beispiel-Fall: Kunde hat **Auto und PV, aber noch kein HEMS** ([[20261117-quelle-kaethe-produkt-kundenbeduerfnisse]]: Kunden auf verschiedenen Ausbaustufen, H16 in [[hypotheses]]). Weitere Startpunkte aus derselben Quelle: bidirektionales Auto ohne Wallbox, ohne PV, ohne Speicher.

## Mögliche Eingaben (Hypothese)
- PV: vorhanden, Leistung (kWp), Wechselrichter-Hersteller (Kompatibilität, [[solarmanager]]).
- Speicher: ja/nein, Größe (kWh), Hersteller.
- Auto: Modell, bidirektionsfähig ja/nein, Jahresfahrleistung/Ladeverhalten.
- Wallbox: vorhanden, Hersteller, bidirektional ja/nein.
- Haushalt: Jahresverbrauch, Wärmepumpe ja/nein, aktueller Strompreis/Tarif, Einspeisevergütung.
- Ort/Netzbetreiber (Smart Meter, Netzfreigabe; [[mispel]]).
- Optional: Wunsch nach Installateur.

## Mögliche Ausgaben (Hypothese)
- Empfohlene Paketstufe, z. B. (a) HEMS, (b) HEMS + bidirektionale Wallbox, (c) plus Tarif; Stufen müssen mit Niklas' Zielgruppe-Produkt-Struktur abgestimmt werden ([[26-11-17-prep-meeting]]).
- Einmalkosten: Gateway (Händlerpreise ca. 591–699 €, Perplexity), Installation (kein belastbarer Preis), ggf. Wallbox/Zähler (offen).
- Laufende Kosten: Solar-Manager-Abo (Basic 48 €, Premium 72 €/Jahr laut Hersteller; im TMHE-Package unklar), Tarif.
- Nutzen: Ersparnis, Autarkie, ggf. Erlös aus Flex-Profit-Share ([[flex-trading]]); Käthe: Autarkie sei für den Fokus-Zielkunden wichtiger als Ersparnis (H6a). Belastbare Ersparniszahlen fehlen (Hersteller nennt keine).
- Hinweis auf Verfügbarkeit: Rückspeisung aus Auto und PV voll erst ca. Ende 2027 (Niklas, [[mispel]]).
- Nächster Schritt: Installateur finden oder Termin ([[installateur-kanal]], [[online-abschlussstrecke]]).

## Noch nicht bekannt
- Tarifdaten und Preisstruktur des TMHE-Package, Quelle der Daten, Solarmanager-API ([[26-11-17-prep-meeting]]).
- Wer zahlt Gateway, Abo, Installation; ob Gateway/Abo im Tarif enthalten sind ([[open-questions]]).
- Rechenmodell für Ersparnis und Profit-Share; Annahmen aus Business Case ([[tmhe]]).
- Ob Ersparnis- und Tarifrechner dasselbe Werkzeug sind.
