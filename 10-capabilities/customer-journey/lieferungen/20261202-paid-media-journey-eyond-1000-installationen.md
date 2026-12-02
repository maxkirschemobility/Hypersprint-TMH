---
type: spec
kind: umsetzungspaket
id: 20261202-paid-media-journey-eyond-1000-installationen
owner: customer-journey
author: "agent:claude-haiku-5-5 (für Fabian Schäfer)"
approved-by:
created: 2026-12-02
status: entwurf
from: customer-journey
to: [asset-factory]
deliverable:
sources: "Umsetzungspaket Endkunden (Confluence 6887964774); Research-Dokument (Marktzahlen, nur Kontext); Vorgaben Customer Journey (Preise, Einkauf, Zielzahl)"
confluence: 6887440490
---

**In einem Satz:** Diese Seite beschreibt die Paid-Media-Journey, mit der eyond über externe Kanäle Leads für bidirektionales Laden und HEMS gewinnt, und zeigt, welche Assets, Quoten und Budgets dafür nötig sind. Die Zielzahl von 1.000 Installationen in drei Monaten ist mit den heute bekannten Quoten nicht erreichbar. Die Quote und der CPL müssen zuerst in einer Testphase gemessen werden.

> **Annahme:** Owner `customer-journey` ergibt sich aus dem Bezug zum Umsetzungspaket Endkunden. Bitte bestätigen.

> **Fertig, wenn:** Die Asset Factory kann Kanäle, Formate, Texte, Abschlussstrecke, Konfigurator und Tracking ohne Rückfrage bauen. Die Zielzahl und das Budget sind freigegeben.

**Marke:** eyond (The Mobility House). Kommunikation im eigenen Namen, keine Herstellerbezüge.

**Bezug:** Umsetzungspaket Endkunden (Seite 6887964774), Abschlussstrecke und Argumente werden hier wiederverwendet. Installateur-Kapazität läuft im eigenen Workstream.

## 1. Ziel und Status

| Punkt | Stand |
| --- | --- |
| Zielzahl (Vorgabe) | 1.000 Installationen in den ersten drei Monaten |
| Kanäle | Nur Paid- und externe Kanäle. Eigene Kanäle bringen keine zusätzliche Reichweite. |
| Quote Lead → Installation | Vorgabe 1 bis 2 %. Nicht belegt, muss gemessen werden. |
| CPL (Kosten pro qualifiziertem Lead) | Nicht belegt. Keine verlässliche Quelle gefunden. |
| Zahlungsweg | Kunde zahlt die Hardware per Rechnung an den Installateur. eyond erhält den Anteil über den Hardwareverkauf (Resale). |

## 2. Preise und Deckungsbeitrag

| Position | Betrag | Status |
| --- | --- | --- |
| UVP ChargeLine BiDi (unverbindlich) | 2.999 € | Vorgabe |
| UVP HEMS (unverbindlich) | 799 € | Vorgabe |
| UVP Bundle | 3.798 € | berechnet |
| Einkauf ChargeLine BiDi | 2.090 € | Vorgabe |
| Einkauf HEMS | 798 € | Vorgabe |
| Hardware je Installation | 2.888 € | berechnet |
| Deckungsbeitrag vor Media je Installation | 910 € | berechnet (Annahme: voller Anteil über Resale) |
| Installation | nicht beziffert | Installateur trägt die Kosten (Annahme) |

Die Preise sind unverbindliche Orientierung für den Installateur. Der Endpreis kann je Installateur abweichen.

## 3. Rechnung: Leads und maximaler CPL

**Annahme:** Quote Lead → Installation 1 % oder 2 %. Assets, Tarifrechner, Passport und Ops sind ein Platzhalter von 150.000 € (150 € je Installation bei 1.000 Installationen).

| Quote Lead → Installation | Leads für 1.000 Installationen | Puffer für Media je Installation | Maximaler CPL |
| --- | --- | --- | --- |
| 2 % | 50.000 | 760 € | ca. 15 € |
| 1 % | 100.000 | 760 € | ca. 8 € |

**Media-Bedarf nach CPL:**

| CPL | Media bei 2 % | Media bei 1 % |
| --- | --- | --- |
| 15 € | 750.000 € | 1.500.000 € |
| 30 € | 1.500.000 € | 3.000.000 € |

**Ergebnis:** Bei 1 % Quote und 30 € CPL entstehen 3 Mio. € Media. Dem steht ein Deckungsbeitrag von 910.000 € für 1.000 Installationen gegenüber. Mit diesen Werten ist das Ziel nicht wirtschaftlich. Die Zielzahl, die Quote oder der Deckungsbeitrag müssen sich ändern.

**Was der Deckungsbeitrag bei 30 € CPL mindestens sein müsste:** ca. 1.650 € je Installation bei 2 % Quote, ca. 3.150 € bei 1 %.

## 4. Pfad zur Entscheidung: Testphase

1. **Test (2 Wochen, Testbudget):** Start mit einem kleinen Budget über Meta, Google und ein Native-Format. Ziel: echte CPL- und Quotenwerte für jeden Kanal.
2. **Auswertung:** CPL je Kanal und Motiv, Quote je Stufe (Klick, Start, Konfigurator fertig, Anfrage, qualifiziert, installiert).
3. **Entscheidung:** Budget nur für Kanäle und Motive freigeben, die unter dem Maximal-CPL liegen. Zielzahl und Zeitraum neu festlegen.

Das Testbudget ist noch offen. Vorschlag: 50.000 € Media in den ersten zwei Wochen (*Annahme, nicht belegt*).

## 5. Zielgruppe und Targeting

- **Keine Modellfilter:** Meta und Google erlauben kein Targeting nach Fahrzeugmodell. Die Ansprache läuft über Interessen und Suchbegriffe zu Elektromobilität, PV, Wallbox und Speicher.
- **Modellfrage im Konfigurator:** Das Fahrzeug wird im Konfigurator erfasst, nicht im Targeting.
- **Enges Targeting** (z. B. nur Mercedes-Fahrer) reduziert das Volumen. Das ist bei der Zielzahl zu berücksichtigen.
- **Segment-Logik:** Hot (PV und Speicher), Medium (PV oder PV und Wallbox), Cold (nur Wallbox oder nichts). Smart Meter ist ein Merkmal, kein Segment.

## 6. Kanäle und Formate

| Kanal | Format | Spezifikation | Varianten |
| --- | --- | --- | --- |
| Meta Feed | Einzelbild | 1080 × 1350 (4:5) und 1080 × 1080 (1:1) | je 3 Motive |
| Meta Stories und Reels | Video | 1080 × 1920 (9:16), 15 s, Untertitel eingebrannt | 3 Videos |
| Meta Carousel | 3 bis 5 Karten | je 1080 × 1080, je eine Eigenschaft | 2 Carousels |
| Meta Instant Form (Test) | Lead-Formular | PLZ als erstes Feld, Rest über Landingpage | 1 Test |
| Google Search | Responsive Suchanzeige | 15 Headlines (max. 30 Zeichen), 4 Descriptions (max. 90 Zeichen) | je Keyword-Cluster |
| Google Display | Responsive Display | 1200 × 628, 1200 × 1200, 300 × 250, 728 × 90, 300 × 600, 320 × 50; Logo 1:1 und 4:1 | je Motiv |
| YouTube | In-Stream | 30 s, Cut-downs 15 s, 6 s Bumper | 3 Videos |
| Native Ads | Teaser | Bild 1200 × 628, Headline max. 60 Zeichen | 4 Teaser |
| Advertorial (externe Newsletter und Portale) | Textanzeige | 120 bis 150 Wörter, ein Bild, ein CTA | 2 Texte |
| Retargeting | Display und Video | Zielgruppen: Landingpage-Besucher, Konfigurator-Abbrecher | je 2 Motive |

## 7. Texte und Argumente

**Kernbotschaft:** Das E-Auto wird zum Stromspeicher für das Haus. Solarstrom fließt ins Auto und bei Bedarf zurück ins Haus.

**Benefits in Kundensprache:** Eigenverbrauch steigern, Unabhängigkeit vom Netz und Strompreis, Notstrom-Sicherheit für Licht und Basisversorgung, ein System statt Insellösungen, Bonus-Potenzial (Platzhalter, Tarif offen).

**Headlines (Beispiele):**

- „Dein E-Auto speist Strom zurück ins Haus“
- „Angebot für dein Haus in wenigen Minuten prüfen“
- „Wallbox, Speicher und Energiemanagement aus einer Hand“

**CTA:** „Angebot für mein Haus prüfen“. Ein CTA pro Anzeige.

**Preis in Anzeigen:** Nicht in der Anzeige nennen. Der UVP steht auf der Landingpage mit dem Hinweis „unverbindliche Preisempfehlung, Installationskosten nicht enthalten“.

**Suchbegriffe (Google):**

- Bidirektional: „bidirektionale Wallbox“, „V2G Wallbox“, „Auto als Stromspeicher“
- Speicher: „Wallbox mit Speicher“, „Solarstrom ins Auto laden“
- Energiemanagement: „HEMS Installation“, „Energiemanagementsystem Heimspeicher“
- Negativ: Marken anderer Hersteller, Gebrauchtangebote, Ausbildung und Jobs

## 8. Videos

- **Erklärvideo 30 s:** Problem, Lösung, CTA. Vorlage liegt im Projektordner.
- **Cut-downs:** 15 s und 6 s Bumper.
- **Installateur-Statement (optional):** Vertrauen und Ablauf.
- **Ton-aus-Version:** mit Untertiteln für Social.

## 9. Landingpage

- **Hero:** ein Satz zum Nutzen, UVP-Hinweis, CTA „Angebot für mein Haus prüfen“.
- **Zwei Hero-Varianten im Test:** Nutzen-Botschaft gegen Bundle-Preis.
- **PLZ-Feld:** einziges Pflichtfeld vor dem Start der Strecke.
- **Vorteilskacheln:** Eigenverbrauch, Unabhängigkeit, Notstrom.
- **Tarifrechner-Platzhalter:** Ersparnis und Vergütung, bis die Formeln aus dem Offering Studio vorliegen.
- **Vertrauen:** Installateur-Zertifizierung (Installer Pass), Partnerliste, Anzahl Installationen erst nach Nachweis.
- **FAQ:** Einwände aus dem Umsetzungspaket.
- **Technik:** mobile first, Ladezeit unter 2 Sekunden (*Annahme, prüfen*), Consent-Banner für Tracking.

## 10. Abschlussstrecke mit Konfigurator

Die Reihenfolge ist: erst erfassen, was vorhanden ist, dann das Angebot bauen. Alle Eingaben laufen in den Kundenpassport. Jeder Schritt hat höchstens fünf Pflichtfelder.

| Schritt | Inhalt | Pflicht |
| --- | --- | --- |
| 0 Einstieg | PLZ (Browser-Standort optional, vorausgefüllt) | ja |
| 1 Objekt | Wohnsituation, Eigentum oder Miete, Stromversorgung ja/nein, Installationsort, eigener Stellplatz | ja |
| 2 Bestand (Konfigurator) | Pro Gerät: vorhanden ja/nein, danach Hersteller, Modell, Leistung, Kapazität | ja bei Gerätefragen |
| 3 Fahrzeug | Fahrzeugklasse oder Batteriekapazität, bidirektional ja/nein/geplant, typische Standzeit | ja |
| 4 Fotos | Installationsort (aus ca. 2 m), geöffneter Zählerschrank; optional Leitungsweg und Typenschilder | Pflicht nur Installationsort und Zählerschrank |
| 5 Angebot (Bundle) | ChargeLine BiDi plus HEMS (Keine kompatible Wallbox) oder nur HEMS (kompatible Wallbox). UVP mit Hinweis. | Bestätigung |
| 6 Simulation | Ersparnis, Vergütung, Eigenverbrauch aus den Passport-Daten | Anzeige |
| 7 Installateur | Fünf nächste aktive Partner, Premium-Kennzeichnung zuerst, Auswahl | Auswahl |
| 8 Anfrage | Name, E-Mail, Telefon, Adresse der Installation; Einwilligungen je Zweck | ja |

**Ausstieg ohne Anfrage:** Der Passport speichert den Stand. Der Kunde bekommt einen Link per E-Mail, um weiterzumachen (*Annahme, Datenschutz prüfen*).

**Rückruf:** Zweit-CTA „Rückruf vereinbaren“ auf der Landingpage für Kund:innen, die nicht sofort starten.

## 11. Konfigurator: Datenfelder und Nachhaltung

Begriffe werden vereinheitlicht, damit die Daten auswertbar sind. Beispiel: „Batteriespeicher“, „Heimspeicher“, „Speicher“ und „Batterie“ werden zu einem Feld `speicher`.

| Gerät | Felder | Hinweis |
| --- | --- | --- |
| Netz und Zähler | Smart Meter (ja, nein, unbekannt), Platz im Zählerschrank, Hausanschlussleistung (kW) | Merkmal, kein Segment |
| PV | vorhanden, Peak-Leistung (kWp), Wechselrichter-Hersteller und Modell, Inbetriebnahme (Jahr) | Hersteller als Auswahl, damit die Kompatibilität geprüft werden kann |
| Speicher | vorhanden, Kapazität (kWh), Hersteller, Nennleistung (kW) | Synonyme zusammenführen |
| Wallbox | vorhanden, Hersteller, Modell, Leistung (kW), bidirektional ja/nein | Kompatibilität prüft der Installateur |
| HEMS | vorhanden ja/nein |  |
| Verbraucher | Jahresverbrauch (kWh), Wärmepumpe oder Großverbraucher ja/nein, Strompreis (ct/kWh), Stromanbieter | Verbrauch kann über Personenzahl geschätzt werden |
| Fahrzeug | Fahrzeugklasse oder Batteriekapazität, bidirektional, Standzeit | Keine Modell- oder Herstellerauswahl (Annahme) |

**Nachhaltung im Passport:** Jedes Feld hat einen Status (vollständig, offen, unbekannt), eine Quelle (Kunde, Simulation, Installateur) und einen Zeitstempel. Der Vertrieb sieht sofort, was fehlt. Der Installateur bekommt ein vollständiges Briefing.

## 12. Tracking und Messung

- **Events:** Klick, Einstieg (PLZ), Konfigurator fertig, Angebot gesehen, Anfrage, qualifiziert, installiert.
- **Tags:** Meta Pixel und Conversions API, Google Ads Tag, GA4-Events.
- **Kampagnen-ID:** je Kanal, Motiv und Segment, damit jede Stufe messbar ist.
- **Passport-Anbindung:** Segment und Smart-Meter-Status je Anfrage.
- **Consent:** DSGVO-konformes Banner vor dem Tracking.

Die Quoten werden nach der Testphase gesetzt, nicht vorher angenommen.

## 13. Abhängigkeiten

- **Installateur-Kapazität:** läuft im eigenen Workstream. Ohne bestätigte Kapazität sollten keine Ads starten. Bei 333 Installationen pro Monat und etwa 10 je Partner braucht es rund 34 aktive Partner (*Annahme*).
- **Tracking:** muss vor dem Start stehen, sonst ist der CPL nicht steuerbar.
- **Tarif:** Bonus und Tarifrechner erst nach Freigabe des Tarifs nennen.

## 14. Budget

| Position | Betrag | Status |
| --- | --- | --- |
| Testphase Media (2 Wochen) | 50.000 € (Vorschlag) | Annahme |
| Assets, Tarifrechner, Passport, Ops | 150.000 € einmalig | Platzhalter, Schätzung von Asset Factory und Vertrieb nötig |
| Monatliches Media-Budget | offen | Entscheidung nach Testphase, Richtwert aus Abschnitt 3 |

## 15. Rechtliches und Freigaben

- Einwilligungstexte je Zweck (Weitergabe an Installateur, Vertrag, Newsletter, Werbeabgleich) rechtlich prüfen lassen.
- Löschfrist für Fotos festlegen.
- Werbeaussagen und Bonus-Hinweise mit Recht und Tarif abstimmen.

## 16. Offene Entscheidungen

1. **Zielzahl und Zeitraum:** 1.000 in drei Monate, oder längerer Zeitraum?
2. **Quote und CPL:** Testphase vor der Budgetfreigabe?
3. **Testbudget:** 50.000 € in zwei Wochen?
4. **Erlösmodell:** bestätigt, dass der Anteil über den Hardwareverkauf läuft (Deckungsbeitrag 910 €)?
5. **Zielgruppe:** nur Fahrzeug-Interessierte oder auch PV- und Speicher-Haushalte ohne Fahrzeugbezug?

## 17. Annahmen und Quellen

- Preise: Vorgabe Customer Journey (UVP 2.999 € und 799 €, Einkauf 2.090 € und 798 €).
- Quote Lead → Installation 1 bis 2 %: Vorgabe, nicht belegt.
- CPL: nicht belegt. Keine verlässliche Quelle.
- Installation: Kosten trägt der Installateur (Annahme).
- Assets 150.000 €: Platzhalter.
- Bidirektionale Mercedes-Modelle und Marktzahlen aus dem Research-Dokument, nur als Kontext. Sie fließen nicht in die Zielgruppe ein.

> **Annahme:** Diese Seite ist ein Entwurf. Zahlen und Quoten werden nach der Testphase aktualisiert.
