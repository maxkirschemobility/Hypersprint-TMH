---
type: wiki
kind: source
id: 2026-11-30-bidi-customer-journey-jumptech
owner: orchestration
title: BiDi Customer Journey in Jumptech (Ist-Prozess)
updated: 2026-11-30
sources: ["[[20261130-quelle-bidi-customer-journey-jumptech]]"]
---

# BiDi Customer Journey in Jumptech (Ist-Prozess)

- **Typ:** Mail von TMHE (Absender unbekannt), über [[kaethe]]
- **Datum:** 2026-11-30
- **Raw:** [[20261130-quelle-bidi-customer-journey-jumptech]]

## Zusammenfassung
TMHE beschreibt den bestehenden Ablauf für BiDi-Kunden (Produkt ChargeLine BiDi) in [[jumptech]]. **Nur der Begleittext liegt vor.** Die Journey-Grafik, die E-Mail-Texte (nur erster Reiter aktuell) und die Confluence-Seite "Jumptech: Workflow Description - BidiHome" (laut Absender nicht ganz aktuell) sind nicht im Wiki; die Details daraus fehlen und müssen nachgeliefert werden (als Datei oder Text).

## Neue Erkenntnisse (Ist-Prozess laut Text)
1. Kunde kauft im TMHE-Onlineshop den **digitalen Installationscheck** (kommt von externem Anbieter, separate Mail angekündigt).
2. Der Auftrag landet in [[jumptech]]: Projektabwicklung und Übergabe an den **Installationspartner**.
3. Installationspartner erstellt das **Angebot** und meldet nach Annahme beim **VNB** an.
4. Nach VNB-Genehmigung schickt TMHE dem Kunden zwei Links: (a) [[metrify]] für den Smart Meter (separate externe Customer Journey), (b) Onlineshop zur Bestellung der **ChargeLine BiDi** (Kunde bestellt selbst).
5. **Lücke:** Es fehlt eine Integration zwischen Shop und Jumptech für die Wallbox-Bestellung. Versand wird manuell gepflegt, danach werden die Installationen in Jumptech weiterverfolgt.
- Absender meint, die E-Mails seien von der Journey von [[lars-lubatschowski]] abgedeckt ([[endkunden-journeys]]); nicht geprüft, da die Mails fehlen.

## Nachtrag: Pipeline-Screenshot aus Jumptech (2026-11-30)
Datei: [[20261130-quelle-jumptech-bidi-pipeline.png]] (Bild vermutlich die "Journey"-Grafik; Stände aus dem Screenshot gelesen, Auflösung klein, Zahlen unbestätigt). Jumptech führt 20 Projektstatus mit Zähler je Status:

| # | Status | Anzahl |
|---|--------|--------|
| 1 | Projekt erstellt | 0 |
| 2 | Check gesendet | **21** |
| 3 | Check erhalten | 1 |
| 4 | V2G geprüft | 0 |
| 5 | Projekt an Installateur gegeben | 5 |
| 6 | Angebot an Kunde gesendet & hochgeladen | 3 |
| 7 | Angebot abgelehnt | 0 |
| 8 | Angebot angenommen | 4 |
| 9 | Antragsstellung geklärt | 0 |
| 10 | VNB-Antrag eingereicht | 3 |
| 11 | VNB-Absage | 0 |
| 12 | VNB-Zusage | 1 |
| 13 | Wallbox an Kunde | 0 |
| 14 | Installation geplant | 0 |
| 15 | Ladestation installiert | 0 |
| 16 | Smart Meter installiert | 0 |
| 17 | Installation abgeschlossen | 0 |
| 18 | V2G-Betrieb möglich | 0 |
| 19 | Installationsnachweis hochgeladen | 0 |
| 20 | Projekt abgeschlossen | 0 |

- **Lesart (Interpretation, unbestätigt):** Zähler = Projekte aktuell im jeweiligen Status (Summe 38), nicht kumuliert; ob Pilot- oder Echtdaten, ist unklar.
- Auffällig: 21 von 38 Projekten stehen bei "Check gesendet" (Kunde hat den Installationscheck noch nicht zurückgeschickt), nur 1 bei "Check erhalten". Hinweis auf größten Engpass am Funnel-Anfang (Rücklauf des Checks) bzw. auf Datenpflege-Rückstand.
- Die Tabelle ergänzt den Prozess um Schritte, die der Text nicht nennt: **V2G-Prüfung** vor Übergabe an den Installateur, **Antragsstellung geklärt**, **Installationsnachweis** und V2G-Betriebsfreigabe am Ende. Bisher weiter keine Projekte jenseits VNB-Zusage (1), Wallbox-Versand bei 0, passend zur fehlenden Shop-Integration.
- Smart-Meter-Installation steht nach der Ladestation, nicht davor.

## Einordnung (Interpretation)
- Der Ist-Prozess entspricht der Lars-Strecke (Konfigurator → Installationscheck → Angebot → Purchases mit Smart-Meter-Aktivierung und Netzbetreiber-Freigabe), nennt aber erstmals die Reihenfolge: **Smart Meter und Wallbox erst nach VNB-Genehmigung**, Kunde als aktiver Besteller ([[online-abschlussstrecke]], [[26-11-23-prep-lars]]).
- Passt zu Thema Smart-Meter-Partner metrify in [[loesungs-themen]]; Rolle des Installationspartners vor dem Smart-Meter-Kauf ist relevant für die zwei Einkaufswege (Direkt vs. Installateur).
- Medienbrüche (Shop → Jumptech, Link-Versand per Mail, manueller Versand) sind Kandidaten für den Sprint.

## Offene Punkte / Fragen
- E-Mails und Confluence-Workflow nachliefern (Pipeline-Screenshot liegt vor, Journey-Grafik ggf. identisch); danach diese Seite und [[jumptech]] ergänzen.
- Wer ist der Installationspartner in der Jumptech-Journey (TMHE-Installateursnetz oder Dienstleister)? Provision/Rolle?
- Wer sind Anbieter des digitalen Installationschecks, wie hoch sind Preis und Durchlaufzeit je Schritt (VNB-Genehmigung, Smart Meter)?
- Gilt der Prozess nur für BiDi oder auch für HEMS/Tarif (Case 1/2)?

## Betroffene Seiten
[[jumptech]], [[metrify]], [[endkunden-journeys]], [[online-abschlussstrecke]], [[open-questions]], [[loesungs-themen]], [[wiki-glossar]], [[wiki-index]], [[wiki-log]]
