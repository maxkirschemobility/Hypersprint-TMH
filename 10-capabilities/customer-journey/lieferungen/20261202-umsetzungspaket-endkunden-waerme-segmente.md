---
type: spec
kind: umsetzungspaket
id: 20261202-umsetzungspaket-endkunden-waerme-segmente
owner: customer-journey
author: "agent:claude-haiku-5-5 (für Fabian Schäfer)"
approved-by:
created: 2026-12-02
status: entwurf
from: customer-journey
co-owner: "creative-studio (Abnahme ausstehend, Inhalt noch leer)"
to: [asset-factory]
deliverable:
sources: "Notiz „Offene Punkte zur Lösung“ (30.11.2026); ChargeLine BiDi Datenblatt (DE) und Präsentation FE; Tarife & Competition (Metrify); Installer-Journey-Skizzen (TMH 11-Check-in, 01.12.2026); Marken-Doku „11-marke-und-copy“ (Quelle für Farben, Vorläufer des Creative Studio); CRM-Exporte Bidi-Liste und Web-2-Lead-Liste (02.12.2026)"
confluence: 6887964774
---

**In einem Satz:** Die Asset Factory baut je Wärme-Segment (Hot, Medium, Cold) einen deutschen E-Mailing-Text und eine Landingpage, die Endkund:innen zur Installateurvermittlung führt.

> **Fertig, wenn:** Je Segment liegen E-Mailing und Landingpage in zwei Varianten (mit und ohne Smart-Meter-Hinweis) als Entwurf vor, jede Preis- und Produktaussage ist belegt oder als Annahme markiert, und der CTA ist die Installateurvermittlung.

## Zielgruppe

Quelle: CRM-Export, Datei `alle-kontakte-waerme.xlsx`. Nur Endkund:innen in Deutschland, Spalte „Bidi Kundengruppe“ = Endkund:in oder leer. Installateur:innen, Hersteller und Sonstige sind ausgeschlossen. Alle Kontakte haben eine Einwilligung zur Werbung.

| Segment | Heim-Infrastruktur (Definition) | Mit Smart Meter | Ohne Smart Meter | Smart Meter unbekannt | Gesamt |
| --- | --- | --- | --- | --- | --- |
| Hot | PV + Heimspeicher, mit oder ohne Wallbox | 635 | 227 | 46 | 908 |
| Medium | PV + Wallbox, oder nur PV | 312 | 190 | 20 | 522 |
| Cold | Nur Wallbox, oder nichts installiert / sonstige | 77 | 104 | 6 | 187 |
| Summe |  | 1.024 | 521 | 72 | 1.617 |

> **Annahme:** Kontakte mit leerer Kundengruppe (109 im Segment Medium) zählen als Endkund:innen, weil sie Infrastruktur-Angaben haben.

## Angebot, das in den Texten vorkommt

- **Produkt:** ChargeLine BiDi (bidirektionale Wallbox) plus eyond HEMS (Heim-Energiemanagementsystem). Verkauft wird das Paket. Es gibt eine Variante mit ChargeLine BiDi und HEMS sowie eine Variante nur mit HEMS. Quelle: Präsentation ChargeLine BiDi, Notiz 30.11.2026.
- **Preise (UVP, Endkundenpreis, Quelle: Vorgabe Customer Journey):** ChargeLine BiDi 2.999 €. HEMS 799 €. Zusammen 3.798 €. Im Text immer als UVP ausweisen. Der Installateur setzt den finalen Preis mit eigener Marge und Installationskosten.
- **Keine Förderung nennen.** Herstellerbezogene Aussagen weglassen. Die Texte bleiben neutral und ohne Modellbezug.
- **Platzhalter V2G-/Tarifbonus:** Im Material steht ein Bonus von 12 Cent pro angesteckte Stunde im V2G-Modus und eine Einspeisevergütung zum Arbeitspreis + 15 %. Im Text als Platzhalter für einen späteren Tarifrechner vorsehen. Die Voraussetzungen sind noch offen (Quelle: Tarife & Competition).
- **Smart Meter (nur Variante „ohne Smart Meter“):** Der neue Partner Metrify baut den Smart Meter kostenfrei ein (0 € Installation). Messkosten ca. 99 € pro Jahr. Einbau innerhalb von 6 bis 8 Wochen. Quelle: Tarife & Competition und Vorgabe Customer Journey. Die 6 bis 8 Wochen sind eine Annahme und können später angepasst werden.

## Lieferumfang je Segment

### 1. E-Mailing (Deutsch)

- Zwei Betreffzeilen, Preheader, Fließtext, CTA.
- Varianten: Segment × (mit Smart Meter | ohne Smart Meter). Das ergibt sechs E-Mailing-Texte.
- Der CTA ist immer die Installateurvermittlung („Angebot für mein Haus prüfen“).

### 2. Landingpage (Deutsch)

- Headline, Nutzenblöcke, Angebotsbausteine mit UVP-Preisen, Platzhalter für Tarifrechner, FAQ, CTA-Block (Installateurvermittlung), Danksagung nach dem Absenden.
- Variante „ohne Smart Meter“ mit eigenem Baustein zum Metrify-Einbau.
- Kernbotschaft je Segment:
    - **Hot:** Speicher und Wallbox als Heimsystem. Das Auto wird zum Teil des Heimspeichers.
    - **Medium:** Einstieg mit der vorhandenen PV-Anlage. Mit einer Wallbox wird das Auto zum Speicher. Sinnvoll als Ausbaustufe.
    - **Cold:** Wallbox als Einstieg. Die Anlage kann später um PV und Speicher erweitert werden.

## Gestaltung und Sprache

- Marke ist eyond bzw. The Mobility House, nicht Mercedes-Benz.
- Farben laut Marken-Doku: TMH Blue 0 `#000022`, TMH Blue 50 `#0066FF`, TMH Neutral 10 `#F3F3F3`, TMH Neutral 60 `#979797`, TMH Neutral 80 `#5B5B5B`. Navigation, Footer und Hero in TMH Blue 0. Weitere Abschnitte in Weiß oder TMH Neutral 10.
- **Offen:** Der Creative Studio hat noch keine Vorgaben in Confluence. Die Seite „Creative studio“ ist leer. Ob „11-marke-und-copy“ die richtige Grundlage ist, klärt sich mit dem Creative Studio. Bis dahin gilt die Marken-Doku als Annahme.
- **Offen:** Domain der Landingpage ist noch nicht festgelegt.

## Regeln für die Texte

- Jede Aussage zu Preis, Produkt, Smart Meter oder Tarif belegt sich über die Quellen oben. Fehlt eine Quelle, steht sie als `> Annahme:` im Text.
- Deutsch, klar, kurz. Jede Seite beginnt mit einem Satz „In einem Satz“.
- Entwurf zur Freigabe durch einen Menschen. Erst nach Freigabe Versand über HubSpot bzw. Veröffentlichung.

## Verkaufsargumente, Benefits und Conversion-Elemente

Die Elemente unten sollen den Weg von Kontakt bis Installateurvermittlung verkürzen. Jede Aussage ist aus den Projektdokumenten belegt oder als Annahme markiert.

### Kernargumente je Segment

| Segment | Hauptargument | Zweites Argument | Quelle |
| --- | --- | --- | --- |
| Hot (PV + Speicher) | Autarkie: das Auto als zusätzlicher Speicher, besonders im Winter und über Nacht | Absicherung bei Stromausfall (Backup für Licht und Basisversorgung) | TMH Projekt-Bericht, Anhang 4.3 und 4.7 |
| Medium (PV + Wallbox oder nur PV) | Vorhandene PV-Anlage nutzen: Solarstrom ins Auto laden und später zurückspeisen | Einstieg ohne Speicher, Ausbau später möglich | Annahme, bitte bestätigen |
| Cold (nur Wallbox oder nichts) | Wallbox als Einstieg, mit bidirektionaler Funktion für später | Die Anlage lässt sich um PV und Speicher erweitern | Annahme, bitte bestätigen |

### Benefits (Kundensprache)

- **Eigenverbrauch steigern:** Solarstrom wird im Haus genutzt, nicht ins Netz verkauft.
- **Unabhängigkeit:** weniger Abhängigkeit vom Strompreis und vom Netz, besonders in den Wintermonaten.
- **Notstrom-Sicherheit:** Licht und Basisversorgung bei Stromausfall (Quelle: TMH Projekt-Bericht, Anhang 4.3).
- **Ein System statt Insellösungen:** Wallbox, HEMS und Speicher arbeiten zusammen. Das ist der Hauptvorteil des Komplettpakets (Quelle: ChargeLine BiDi Präsentation).
- **Bonus-Potenzial:** Vergütung pro angesteckter Stunde im V2G-Modus und Einspeisevergütung. Tarifdetails offen, siehe Platzhalter.

### Einwände und Antworten

| Einwand | Antwort im Text | Quelle |
| --- | --- | --- |
| „Zu teuer, die Wallbox kostet deutlich mehr als eine normale.“ | Komplettpaket aus Wallbox und HEMS, UVP 3.798 €. Der Installateur bietet passende Finanzierung oder Ratenmodelle an. *Annahme: Finanzierung ist verfügbar, bitte bestätigen.* | TMH Projekt-Bericht, Anhang 4.5.4; Preise laut Vorgabe |
| „Brauche ich einen Smart Meter?“ | Für Segmente ohne Smart Meter: Einbau über Partner Metrify, kostenfrei, innerhalb von 6 bis 8 Wochen. Messkosten ca. 99 € pro Jahr. | Notiz 30.11.2026, Tarife & Competition |
| „Passt das zu meinem Auto?“ | Hinweis auf Kompatibilität im Kontaktformular. Keine Modell- oder Herstellerangaben im Text. | Vorgabe: keine modellspezifischen Texte |
| „Was muss ich an meinem Haus ändern?“ | Der Installateur prüft die Infrastruktur (Zählerschrank, Netzanschluss) vor dem Termin. | Annahme, Installer-Journey-Skizze bitte prüfen |
| „Lohnt sich das wirklich?“ | Platzhalter für Tarifrechner: Ersparnis und Vergütung pro Jahr, auf Basis der Heimdaten. | Vorgabe: Platzhalter für späteren Tarifrechner |

### Conversion-Elemente Landingpage

- **Hero:** Ein Satz zum Nutzen, Preis als UVP und ein primärer CTA „Angebot für mein Haus prüfen“.
- **Vorteilsübersicht:** drei Kacheln (Eigenverbrauch, Unabhängigkeit, Notstrom).
- **Tarifrechner-Platzhalter:** Eingabe von Verbrauch und Standzeiten, Ausgabe von Vergütung und Ersparnis.
- **Vertrauenselemente:** Partnerliste, Installateur-Garantie (Annahme, bitte bestätigen), Zertifizierung der Installateure (Quelle: Installer Pass).
- **Kurzformular:** Postleitzahl, Wohnsituation, Smart-Meter-Status, Wallbox vorhanden ja/nein. Die Antworten gehen direkt an die Installateurvermittlung. Das verkürzt den Weg zum Termin.
- **Schnelle Antwort:** Hinweis „Rückmeldung innerhalb von 2 Werktagen“ (Annahme, bitte bestätigen).
- **FAQ:** die Einwände oben in Kurzform.

### Conversion-Elemente Newsletter und E-Mailing

- **Betreffzeile mit Nutzen:** konkret, ohne Fachbegriffe (z. B. „Dein Solarstrom im Auto“).
- **Ein CTA pro Mail:** „Angebot für mein Haus prüfen“. Kein zweiter CTA.
- **Segmentierter Einstieg:** der Text greift den Heim-Infrastruktur-Bezug im ersten Absatz auf.
- **Smart-Meter-Baustein:** nur in der Variante „ohne Smart Meter“.
- **Erinnerung:** eine Folge-Mail nach 7 Tagen für Kontakte ohne Klick (Annahme, Versand über HubSpot bestätigen).

### Tools, die den Verkauf beschleunigen

- **Tarifrechner** (Platzhalter, siehe oben): erhöht das Interesse, weil der Nutzen in Euro sichtbar wird.
- **Installateur-Auswahl** nach Postleitzahl und Verfügbarkeit: kürzt den Weg zur Installation. Die Auswahl selbst passiert im nächsten Schritt der Journey.
- **Smart-Meter-Check:** Frage im Formular, ob ein Smart Meter vorhanden ist. Bei „nein“ wird der Metrify-Einbau direkt angeboten.
- **Kompatibilitätsprüfung:** Kurzcheck, ob Auto und Haus passen. Keine Herstellerangaben im Text.

> **Annahme:** Die Tools und Vertrauenselemente oben sind Vorschläge. Ob sie umgesetzt werden, entscheidet die Customer Journey in Abstimmung mit der Asset Factory.

## Abschlussstrecke: vom Einstieg bis zur Installateur-Anfrage

Die Strecke startet mit einem einzigen Pflichtfeld (Postleitzahl) und führt Schritt für Schritt zur Anfrage an einen Installateur. Alle Eingaben laufen in den Kundenpassport. Der Passport ist die Datenbasis für Angebot, Simulation, Installateur-Briefing und Nurturing.

> **Designprinzip:** Kontaktdaten kommen erst am Ende, wenn der Nutzen schon sichtbar ist. Jeder Schritt hat maximal fünf Pflichtfelder. Optionale Felder sind klar markiert. Ein Fortschrittsbalken zeigt die Schritte.

### Schritt 0: Einstieg von der Landingpage und Mail

- **CTA:** „Angebot für mein Haus prüfen“ (ersetzt in Landingpage und E-Mailing den CTA „Angebot für mein Haus prüfen“). Der CTA führt direkt in die Strecke.
- **Pflichtfeld:** Postleitzahl. Ein Feld, ein Button.
- **Vorbelegung:** Wenn der Browser den Standort freigibt, wird die PLZ vorausgefüllt. Die Freigabe ist optional.
- **Begründung:** Die PLZ ist die niedrigste Hürde und braucht die Installateur-Suche (Schritt 6) ohnehin. Das Angebot ist damit regional sichtbar, bevor persönliche Daten nötig sind.

### Schritt 1: Objekt und Installationsort

| Feld | Typ | Pflicht | Zweck |
| --- | --- | --- | --- |
| Wohnsituation | Einfamilienhaus, Mehrfamilienhaus, Wohnung, Sonstiges | ja | Bestimmt Installationsweg und Zählerschrank-Prüfung |
| Eigentum oder Miete | Eigentümer:in, Mieter:in | ja | Bei Miete: Zustimmung der Eigentümer:in nötig (*Annahme, rechtlich prüfen*) |
| Wird das Objekt aktuell mit Strom versorgt? | ja, nein, unsicher | ja | Bei „nein“ (z. B. Neubau, Garage ohne Anschluss): Hinweis, dass ein Netzanschluss nötig ist. Der Installateur prüft das vorab. |
| Installationsort | Garage, Carport, Stellplatz, Hauswand, Sonstiges | ja | Bestimmt Wallbox-Platz und Leitungsweg |
| Eigener Stellplatz | ja, nein | ja | Im Tarifdokument ist ein eigener Stellplatz Voraussetzung |
| Ort | aus PLZ vorbelegt | ja | Standort für Installateur-Suche |

### Schritt 1b: Fotos der Einbausituation

Die Fotos zeigen dem Installateur die Einbausituation vorab. Das senkt die Zahl der Vor-Ort-Termine und macht das Angebot genauer.

| Foto | Zeigt | Pflicht |
| --- | --- | --- |
| Installationsort | Garage, Carport, Stellplatz oder Hauswand, aus etwa 2 Metern Abstand | ja |
| Zählerschrank | geöffnet, Zähler und Sicherungen gut sichtbar | ja |
| Leitungsweg | Strecke vom Zählerschrank zum Installationsort (Wand, Keller, Garage) | optional |
| Typenschild PV-Wechselrichter | Hersteller und Modell lesbar (nur bei PV-Anlage) | optional |
| Typenschild Speicher oder Wallbox | Hersteller und Modell lesbar (nur bei vorhandenem Gerät) | optional |

- **Upload:** Kamera oder Galerie am Smartphone. Mehrere Fotos je Feld möglich. Format JPG, PNG oder HEIC, max. 10 MB je Bild.
- **Anleitung im Formular:** Kurzer Hinweis „Foto von Abstand 2 m, bei gutem Licht“ mit einem Beispielbild je Feld.
- **Keine Pflicht:** Ohne Fotos kann der Kunde weitermachen. Der Installateur bekommt dann den Hinweis „Fotos fehlen, Vor-Ort-Termin nötig“.
- **Zugriff:** Die Fotos gehen nur an den gewählten Installateur (Einwilligung aus Schritt 6). Sie landen im Kundenpassport.
- **Datenschutz:** Hinweis im Upload, dass keine Personen oder Kfz-Kennzeichen im Bild sein sollen. Die Asset Factory prüft die Upload-Funktion auf Löschung nach Abschluss (*Annahme: Löschfrist bitte festlegen*).
- **Passport:** Jedes Foto bekommt Feld, Zeitstempel und Status (hochgeladen, geprüft vom Installateur).

### Schritt 2: Installationscheck (Rahmenparameter)

Der Check fragt alles ab, was für ein belastbares Angebot nötig ist. Die Felder sind so geordnet, dass der Kunde mit den einfachen Ja/Nein-Fragen beginnt und nur bei „ja“ Details eingibt.

| Block | Feld | Typ | Pflicht |
| --- | --- | --- | --- |
| **Zähler und Netz** | Smart Meter vorhanden | ja, nein, unbekannt | ja |
| Platz im Zählerschrank | ja, nein, unsicher | optional |  |
| Hausanschlussleistung (kW) | Zahl oder „unbekannt“ | optional |  |
| **Photovoltaik** | PV-Anlage vorhanden | ja, nein | ja |
| Peak-Leistung (kWp) | Zahl, nur bei „ja“ | ja, bei PV |  |
| Wechselrichter-Hersteller und Modell | Text oder Auswahl | optional |  |
| Inbetriebnahme (Jahr) | Jahr | optional |  |
| Foto Typenschild | Upload | optional |  |
| **Speicher** | Heimspeicher vorhanden | ja, nein | ja |
| Speicherkapazität (kWh) und Hersteller | Zahl und Text, nur bei „ja“ | ja, bei Speicher |  |
| Nennleistung (kW) | Zahl | optional |  |
| **Wallbox** | Wallbox vorhanden | ja, nein | ja |
| Hersteller, Modell und Leistung (kW) | Text und Zahl, nur bei „ja“ | ja, bei Wallbox |  |
| Kompatibilität mit bidirektionaler Wallbox | Prüfung durch den Installateur | automatisch |  |
| **Heim-Energie** | HEMS vorhanden | ja, nein | ja |
| Wärmepumpe oder Großverbraucher | Auswahl, Mehrfach | optional |  |
| **Verbrauch** | Jahresstromverbrauch (kWh) | Zahl oder Schätzung über Personenzahl | ja |
| Aktueller Strompreis (ct/kWh) | Zahl | optional, für Ersparnis |  |
| Stromanbieter | Text | optional |  |
| **Fahrzeug** | Bidirektional fähiges Fahrzeug | ja, nein, geplant, unbekannt | ja |
| Batteriekapazität (kWh) oder Fahrzeugklasse | Zahl oder Auswahl | optional |  |
| Typische Standzeit zu Hause (Stunden pro Tag) | Zahl | optional, für Simulation |  |

> **Annahme:** Die Fahrzeugangaben sind neutral (Klasse oder Batteriekapazität). Es gibt keine Modell- oder Herstellerauswahl, damit die Texte herstellerunabhängig bleiben.

### Schritt 3: Angebot (Bundle)

Das Bundle richtet sich nach dem Check aus Schritt 2:

| Ausgangslage | Angebot | UVP |
| --- | --- | --- |
| Keine Wallbox oder nicht kompatibel | ChargeLine BiDi plus HEMS | 2.999 € + 799 € = 3.798 € |
| Kompatible Wallbox vorhanden | nur HEMS | 799 € |

- **Preishinweis:** „UVP. Der Endpreis kann je Installateur abweichen. Installationskosten sind nicht enthalten.“
- **Smart Meter ohne Angabe oder „nein“:** Option „Smart Meter über Partner Metrify“. Einbau kostenfrei, innerhalb von 6 bis 8 Wochen, Messkosten ca. 99 € pro Jahr (Quelle: Tarife & Competition, Vorgabe Customer Journey).
- **Tarif:** Hinweis auf Fixpreis mit 12 Monaten Preisgarantie (Quelle: Tarife & Competition). *Annahme: Tarifwahl ist beim Abschluss Pflicht oder optional, bitte bestätigen.*

### Schritt 4: Tarif- und Ersparnissimulation

Die Simulation rechnet mit den Angaben aus dem Passport. Sie zeigt, was theoretisch möglich ist, abhängig von der Konfiguration des Kunden.

| Eingabe (aus Passport) | Ausgabe |
| --- | --- |
| Jahresverbrauch, Strompreis, PV-kWp, Speicher-kWh, Wallbox, Standzeit, Fahrzeug-Batterie | Schätzung Eigenverbrauch (%), Ersparnis Bezug (€/Jahr) |
| Wallbox-Konfiguration und Tarifwahl | Vergütung pro angesteckter Stunde im V2G-Modus (Platzhalter: 12 ct, Quelle Tarifdokument) |
| Einspeisung | Einspeisevergütung zum Arbeitspreis plus 15 % Effizienzausgleich (Quelle Tarifdokument) |

- **Hinweis unter der Simulation:** „Unverbindliche Schätzung. Die Werte hängen von Tarif, Nutzung und Installation ab.“
- **Platzhalter:** Die Formeln kommen aus dem Offering Studio (Preislogik). Bis dahin ist die Simulation ein Platzhalter.

### Schritt 5: Installateur-Auswahl (Geotargeting)

1. **Standort ermitteln:** Browser-Standort (nach Freigabe) oder vorausgefüllte PLZ aus Schritt 0. Ohne Freigabe fragt das Formular die PLZ ab.
2. **Liste:** die fünf nächsten *aktiven* Partner aus dem Installer Network. Nur Partner mit Status „Aktiv“ erscheinen (Quelle: Installer Network, Schritt 4).
3. **Sortierung:** Partner mit Premium-Siegel zuerst, danach nach Entfernung. *Annahme: Premium-Kriterien (Pro Score, Schwellen) sind noch nicht festgelegt. Sie kommen aus dem Installer-Programm.*
4. **Anzeige je Partner:** Name, Entfernung, Kompetenzen (PV, Speicher, Wallbox, Wärmepumpe), Siegel, Reaktionszeit (*Annahme*).
5. **Kein Partner im Umkreis:** Hinweis plus Anfrage ohne Vorauswahl. TMH vermittelt dann. *Annahme, bitte bestätigen.*

### Schritt 6: Kontakt und Anfrage

- **Zusammenfassung:** Bundle, Simulation, gewählter Installateur. Der Kunde kann jeden Punkt noch ändern.
- **Kontaktdaten (Pflicht):** Vorname, Nachname, E-Mail, Telefon, Straße und Hausnummer des Installationsorts.
- **Einwilligungen getrennt je Zweck:**
    - Weitergabe an den gewählten Installateur (Pflicht für die Anfrage)
    - Datenverarbeitung für Vertrag und Angebot (Pflicht)
    - Newsletter und Nurturing (optional)
    - Abgleich für Werbung, z. B. Ads (optional)
- **Button:** „Anfrage senden“. Danach entsteht der Lead für den gewählten Installateur.
- **Danksagung:** Bestätigung per E-Mail, Hinweis auf die nächsten Schritte. Der Installateur meldet sich innerhalb von *\[Annahme: 2 Werktagen\]*.

### Kundenpassport (Datenbasis)

Der Passport sammelt alle Daten aus den Schritten 0 bis 6 und ist die Basis für Angebot, Simulation, Installateur-Briefing und Nurturing.

- **Inhalt:** Kontakt, Objekt, Installationsort, Installationscheck, Bundle, Simulation, gewählter Installateur, Einwilligungen.
- **Je Feld:** Status (vollständig oder offen), Quelle (Kunde, Simulation, Installateur), Zeitstempel.
- **Einwilligungen:** je Zweck gespeichert, mit Zeitstempel.
- **Übergabe:** an den Installateur als Briefing, an HubSpot für Nurturing, an die Simulation und das Angebot.
- **Offen:** Speicherort des Passports (Quelle: Customer-Journey-Board).

### Pflichtfelder bis zur Anfrage: Überblick

| Schritt | Pflichtfelder | Zweck |
| --- | --- | --- |
| 0 Einstieg | PLZ | Erster Schritt mit minimaler Hürde |
| 1 Objekt | Wohnsituation, Eigentum, Strom ja/nein, Installationsort, Stellplatz, Ort | Installationsweg |
| 2 Check | Smart Meter, PV, Speicher, Wallbox, HEMS, Jahresverbrauch, Fahrzeug bidi | Bundle und Simulation |
| 3 Angebot | keine (Bestätigung) | Bundle festlegen |
| 4 Simulation | keine (Anzeige) | Nutzen zeigen |
| 5 Installateur | Auswahl eines Partners | Lead-Empfänger |
| 6 Anfrage | Name, E-Mail, Telefon, Adresse, Einwilligungen | Lead senden |

### Offene Punkte für diese Strecke

- **Mercedes-Referral:** Im Material steht ein Referral für Kund:innen mit PV (TMH- bzw. eyond-Tarif). Im Text fehlt es bewusst, weil Herstellerbezüge ausgeschlossen sind. Soll es im Funnel als allgemeiner Partnerbonus vorkommen?
- **Premium-Kriterien:** Pro Score und Schwellen für das Premium-Siegel sind noch nicht festgelegt.
- **Einwilligungstexte:** rechtlich prüfen lassen, je Zweck.
- **Tarifpflicht:** ob der TMH-Tarif beim Abschluss Pflicht ist.
- **Speicherort Passport:** offen (HubSpot oder eigener Dienst).
- **Reaktionszeit der Installateure:** Wert für die Anzeige festlegen.

## Nicht im Scope

- Zielwerte und Tracking-Vorgaben (UTMs).
- Segmentlisten mit Personendaten. Die Asset Factory bekommt nur die Segmentbeschreibung oben.
- Textvarianten für Installateur:innen, Hersteller und Sonstige.
- Die Auswahl des konkreten Installateurs. Das passiert im nächsten Schritt der Journey.

## Abnahme

| Wer | Ergebnis | Anmerkungen |
| --- | --- | --- |
| Customer journey (Tabea, Fabi) | ☐ |  |
| Creative studio (Fabi) | ☐ | Inhalt der Capability-Seite noch leer |

## Rückmeldung
