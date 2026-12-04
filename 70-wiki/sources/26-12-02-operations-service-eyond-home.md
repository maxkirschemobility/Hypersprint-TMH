---
type: wiki
kind: source
id: 26-12-02-operations-service-eyond-home
owner: orchestration
title: Operations & Service eyond Home (Miro-Board als PDF, Prozesslandkarte und Support-Zielbild)
updated: 2026-12-04
sources: ["[[20261202-quelle-operations-service-prozesse]]", "[[20261202-quelle-operations-service-prozesse]]", "[[20261203-quelle-tmh-operations-service.html]]"]
---

# Operations & Service eyond Home (Miro-Board als PDF, Prozesslandkarte und Support-Zielbild)

- **Typ:** Dokument, genauer **Board-Export (Miro-artige Prozesslandkarte mit Swimlanes, Entscheidungsrauten und Notizzetteln) als PDF**, kein Fließtext, keine Folien. Der PDF-Text ist durch das Layout stark zerhackt (Notizen, Prozessknoten und Legende stehen unsortiert); Zuordnungen unten sind teils rekonstruiert.
- **Datum:** im Dokument selbst nicht angegeben; liegt unter `Day_3` (Sprint-Mi 2026-12-02). Die spätere HTML-Fassung nennt als Stand des Miro-Boards "Operations & Service" den **03.12.** und die Review-Runden vom 03.12.2026 (siehe Abschnitt HTML-Abgleich). Die Datierung der PDF-Version bleibt damit (unbestätigt).
- **Autor/Sprecher:** im PDF **nicht genannt**. Einzige Personennennung: "Claudio" (BidiBox-Ansprechpartner im Support-Ablauf, siehe unten). Wer das Board erstellt hat (Operations-Team im Sprint, vgl. [[frank-schwennemann]]), ist nicht belegt.
- **Beteiligte:** keine Sprecher; betroffen: Operations ([[frank-schwennemann]]-Team), Customer-Journey-Team (Smart Meter), Partner [[solarmanager]], [[metrify]].
- **Raw:** [[20261202-quelle-operations-service-prozesse]] (+ `.pdf` daneben)

## Zusammenfassung

Das Board beschreibt den **Operations- und Service-Betrieb für eyond Home** (Produktkomponenten: ChargeLine BiDi, TMH HEMS-Box auf [[solarmanager]]-Basis, Stromtarif) als Landkarte von **mehreren Zielprozessen** (die HTML-Fassung zählt 9) mit einem klaren Leitziel: **so viel wie möglich mit KI automatisieren**, jedes Ticket soll die KI lernen lassen ("Continuous agentic learning"), wöchentlich liefert eine KI ein Briefing an Product und Ops-Management. Alle Prozesse sind ausdrücklich **Zielprozesse, "für kommende Woche einfach halten"**. Für den Start gilt ein schlanker manueller Supportprozess (Mail an support@mobilityhouse.com, Ticket in Salesforce, 1st Level, Weitergabe an BiDi-Box-Experten bzw. Solarmanager, Rückmeldung an den Kunden, ein KI-Agent dokumentiert im Hintergrund). Viele Stellen sind als **TBD / offener Punkt** markiert (SLAs, KI-Befugnisse, Retoure/Gewährleistung, Datenfluss SDK/Solarmanager nach Odoo, Installateur-Daten).

## Neue Erkenntnisse

Getrennt nach Fakt (steht so im Board) und Vorschlag/Annahme.

### Annahmen und Leitplanken (Read Me, Fakt im Sinne "so steht es auf dem Board")
- **Startpunkt:** "wir starten nach Auftragseingang"; Anfangspunkt der Prozesse ist "eine erste Anfrage eines Endkunden oder eines Installateurs".
- **Ziel:** "so viel wie möglich mit KI automatisieren"; die KI lerne "durch jedes Ticket und jede ..." (Satz im Text abgeschnitten).
- **Annahmen (Zielbild):** Endkunde, Installer und TMH-Support-Mitarbeiter haben ein **KI-gestütztes Portal/App**; ein **Asset-Management** erfasst alle Daten zu Kunde, Vertrag, verbauten Geräten und verknüpften Tickets (laut HTML auf Odoo basierend).
- **Noch zu definieren:** **SLAs**, "was die KI darf und was nicht", **Retoure- & Gewährleistungsprozess**.
- **MUST für Go-Live:** Produktschulung und Produktdokumentation für **HEMS, BiDi-Charger, Tarif**; **Solarmanager-Portal-Zugang im TMH-Branding inkl. Anleitung**.
- **Reporting:** wöchentliches KI-Briefing (welche Themen gab es, Auslastung, SLAs) an Product und Ops-Management; nach jedem Ticket automatische **NPS-/Zufriedenheitsumfrage**, automatisch ausgewertet (Zielbild).

### Wishlist / zu betrachtende Themen (Sammelsurium)
- **Zu betrachtende Prozesse:** Bestell- & Abwicklungsprozess inkl. Abrechnung (Installateur und Endkunde), Onboardingprozess Installateur, Abwicklungsprozess inkl. Mahnwesen, **IBN-Prozess Installateur**, Support-Prozess Installateur und Endkunde, Abrechnung Installateur, Abwicklung Smart Meter, Garantie/Gewährleistung, Retourenprozess, "Registrierung Solarmanager für Installateure".
- **Produktkomponenten:** ChargeLine BiDi, TMH HEMS-Box, Stromtarif.
- **Aktuelle und neue Tools (genannt):** Salesforce, Odoo, Sage (im Prozess), SDK (GETEC/DAM), zentrales Ticketsystem, Kundenportal, Installateurs-Portal, B2C-Endkunden-Portal, "TMH BiDi Backend?", Partnershop, FAQ Solarmanager Support, Grafana (zur Fehleranalyse, als Frage).
- **Eingangskanäle (Ist):** Mail, Hotline, Kontaktformular, SDK; ergänzt um "B2C Kontaktformular" und "Installateur Kontaktformular".
- **Offene Fragen auf dem Board:** "wo dokumentiert der Installateur, wo er das aufbaut?", "IBN-Protokoll?", "welche Infos kann man vom Installateur verlangen?", "sind alle Installer bei TMH registriert? Befähigung????".

### Prozess 1: Hardware-Bestell- & Abwicklungsprozess inkl. Abrechnung (Prozess existiert)
- **Kanäle:** Installateur über **Partnershop**, Endkunde über **Webshop**; Abwicklung in **Odoo/Sage**, Versand durch **DSV**. Auftragsbestätigung automatisch; Prüfung "einzige Komponente?"/"Verfügbarkeit gleich?"; bei Nicht-Verfügbarkeit **ruht der Auftrag, bis alle Teile verfügbar sind**; **Versand der Komponenten erfolgt immer zusammen**; Versand Lieferschein/Rechnung, Lieferung.
- **Erforderliche Daten (Fakt):** Stückzahl, Artikelnummer, Lieferadresse, Rechnungsadresse, Zahlungsart, Umsatzsteuer-ID (nur Installer), Kontaktdaten, Seriennummer, Sendungsnummer.
- **TBD (Vorschläge/Fragen):** **Abrechnungsmethoden challengen, keine Vorkasse; Zielbild: Rechnung, Kreditkarte, PayPal, Apple/Google Pay, Überweisung**; "kann jeder eine BiDi-Box bestellen?"; Umgang mit unterschiedlichen Lieferzeiten; Auftragsbestätigung anpassen; HEMS muss in den Prozess.

### Prozess 2: Installationsprozess (Installer-Seite)
- Ablauf laut Board: Hardware geliefert, Installation, **Dateneingabe im Installer-Portal/App**, Prüfung "Installation erfolgreich?", bei Problemen **FAQs bzw. Support Solarmanager**, Ende wenn "Installation abgeschlossen, Lösung in Betrieb"; "Solarmanager muss im Namen von TMH im Installationsprozess agieren".
- **TBD:** Installer-Portal/App zur Datenübermittlung an TMH und Doku zur erfolgreichen IBN; **Integration Solarmanager und TMH-Portal?**; Verknüpfung HEMS und BiDi-Box?; wie und wo Updates?; Fehlercodes?; Checkliste "definieren".
- **Annahme:** Der Endkunde hat seinen Installateur bereits gefunden. Zur Ticketbearbeitung benötigte Infos: Standort, Seriennummer Gerät, Kontakt, Fehleranalyse, Fehlerlogs, Fehlercodes. Ticket geht an support@mobilityhouse.com, API zu Solarmanager, Salesforce/Odoo, Bearbeitung durch TMH-Support. Ideen: Grafana oder andere Tools zur Analyse integrieren; **Support-Chat in der App "analog Trade Republic"**; "Remote???".

### Prozess 3: Support-Prozess Installateur im Betrieb
- Variante "Endkunde ruft seinen Installer an": Störung, Installer nutzt bereitgestellte FAQs / Support Solarmanager, sonst Ticket an support@mobilityhouse.com mit denselben Pflichtinfos; Ende "Lösung in Betrieb". Gleiche Ideen (Grafana, Chat in der App).

### Prozess 4: Abschluss Stromtarif (Prozess existiert)
- Tarifabschluss über eyond-Bestellstrecke; Kunde wird im **SDK der GETEC/DAM** angelegt; **Abwicklung alles durch die DAM**; Ziel "Kunde hat aktiven Stromvertrag". **TBD: Wie kommen die Daten vom SDK in Odoo?** Der **Smart-Meter-Prozess** läuft über das eyond-Onboarding, Zuständigkeit **Customer-Journey-Team** (vgl. [[smart-meter-und-14a]], [[metrify]]).

### Prozess 5: Support-Prozess allgemein (Zielbild, "so viel AI/Automatisierung wie möglich")
- Ablauf: **Störungseingang** (per App/Portal durch Installer oder Endkunde gemeldet) -> **Klassifizierung** (Energy oder Hardware; Kategorien tbd) -> **Beurteilung der Dringlichkeit/Priorisierung** (Informationsbereitstellung, erforderliche Daten) -> Analyse des Problems (Zugriff auf Drittsysteme: Odoo, SDK, Solarmanager, TMH-BiDi-Portal) -> Lösungsvorschlag und nächste Schritte an Anfragesteller -> Ticket schließen. Alle Schritte laufen in **Odoo**.
- **Eskalationsstufen:** (1) TMH 1st/2nd Level, (2) **Weiterleitung an TMH Tech Support**, Rückleitung an 1st/2nd Level, (3) **Weiterleitung an den Hersteller (Solarmanager, EVTec)**, Rückmeldung an TMH; jeweils "Lösung gefunden? ja -> Rückmeldung an Kunde, nein -> nächste Stufe". Wenn nirgends Lösung: **Start Retouren- oder Gewährleistungsprozess** (beide **tbd**).
- **KI im Prozess:** "Formulierung von Antwortvorschlägen", "Überprüfung diverser Backendsysteme & Analyse", **automatische Info an Kunde über Ticketbearbeitungsstatus nach definierten Regeln**, "Routing zum richtigen Support bei TMH" (Annahme: Kunde hat mit Chatbot geschrieben), **Continuous agentic learning**.

### Hotline-Support (Zielbild, Vorschlag)
1. Kunde ruft Hotline an, 2. **Sprachbot** fragt Pflichtdaten ab (Name, PLZ, Vertrags-/Kundennummer, HEMS/BiDi/Vertrag, Seriennummer/Vertragsnummer, Problem), 3. Sprachbot versucht per gezielten Fragen zu lösen, 4. gelöst: Anruf endet, geht als Ticket ein, wird geschlossen und im Reporting erfasst, 5. nicht gelöst: Dringlichkeit nach Definition; dringend -> **Weiterleitung an die richtige Hotline-MA**, nicht dringend -> Info, dass Anliegen aufgenommen und **zurückgerufen** wird (Handynummer aufnehmen), danach normaler Ticketprozess.

### "Prozess Support für ab nächste Woche" (Startprozess, manuell)
1. Mail an support@mobilityhouse.com, 2. Ticketeingang in **Salesforce**, 3. Klassifizierung und Routing durch **1st Level Support**, 4. Bearbeitung durch entsprechenden MA, 5. bei weiterführenden Fragen: **BiDi-Box -> Claudio; HEMS -> Solarmanager**, 6. Rückmeldung an Kunde, 7. **AI-Agent erfasst Input und strukturiert Doku im Hintergrund** (in Confluence? - mit Fragezeichen im Text). Zusatz: **Installationssupport enger abstimmen**: die ersten Installateure senden Termine an eine definierte MA-Gruppe, damit MA bei Fragen erreichbar sind. Ziel: **leichter KI-Einsatz im Hintergrund** zur Doku und Auswertung, welche Themen bei Kunden und Installateuren noch unklar sind.

### Legende (Fakt)
Farbcodes: externer Dienstleister, systemseitig automatisiert, KI-Agent, TMH (manuell), benötigte Daten, Entscheidung, Themen die noch zu klären sind.

### Fakten vs. Vorschläge (Kurzübersicht)
- **Fakten (Ist-Stand laut Board):** Prozesse "Hardware-Bestellung" und "Tarifabschluss" existieren; Tools Salesforce, Odoo/Sage, SDK (GETEC/DAM), DSV, Partnershop/Webshop; Kanäle Mail/Hotline/Kontaktformular; Eskalation zu Solarmanager/EVTec.
- **Vorschläge/Zielbild:** KI-Agent (Antwortvorschläge, Statusinfos), Sprachbot-Hotline, App-Chat, NPS-Umfrage, Zahlungsarten, Installer-Portal, wöchentliches Briefing.
- **Zahlen:** im PDF **keine** SLA-Werte, Fristen oder Mengen; SLAs ausdrücklich "müssen noch definiert werden".
- **Rollen:** im PDF nur "1st Level Support", "TMH Tech Support", "Hersteller", "Hotline-MA", "Claudio" (BiDi-Box-Fragen); keine Namensliste.

## HTML-Abgleich (Day_4, kurz)

Vier HTML-Varianten des "eyond Operations & Service" liegen in `Day_4`; die **größte (neueste) ist `287e7c-TMH_Operations-Service.html` (186.934 Byte)**, nicht die unpräfixierte `TMH_Operations-Service.html` (165.498 Byte). Grobstruktur laut Überschriften: Management Summary, Leitgedanke, Servicelevel, Prozesslandkarte (9 Prozesse), Produkte/Kanäle/Systemlandschaft, Rollen & Ansprechpartner, Must-haves, Zielbild, Retoure & Gewährleistung, Continuous Agentic Learning, Roadmap (Stufe 0-3), Spezifikation Service-Agent v0.1, Wissensbasis/Freigabe, Beispiel-Briefing (synthetische Daten), Leitplanken des Agenten, Abnahmekriterien MVP, offene Entscheidungen. Als Quelle nennt die HTML das Miro-Board "Operations & Service" (Stand 03.12.) und Prozessreview/Review Supportprozess vom 03.12.2026; Stand der HTML: 03.12.2026, "Entwurf zur Abstimmung im Team".

**Abweichungen / Ergänzungen der HTML gegenüber dem PDF (Vorschläge der HTML sind nicht automatisch TMHE-Position):**
- **SLA:** PDF "SLAs müssen noch definiert werden"; HTML "Servicelevel beschlossen am 03.12.": **8 Stunden** qualifizierte Rückmeldung an den Kunden/Installateur, 8 Stunden Rückmeldung von Partner (Solarmanager) bzw. Tech (3rd Level) an TMH, **Zielkorridor 2-3 Werktage** für die Lösung (keine verbindliche Time-to-Solve), Servicezeiten **Mo-Fr 9-17 Uhr**.
- **Startzeitpunkt:** PDF "Prozess Support für ab nächste Woche" (Sprint-Folgewoche), HTML **Kommunikationsstart voraussichtlich 31.01.2027** (Bestellstart Partnershop 31.01., erster Kunde installiert 15.02.). Der KI-Agent laufe nicht ab Tag 1 mit (Aufbau ab Dezember, Regelbetrieb ab Januar 2027).
- **Namen/Rollen:** HTML nennt 1st Level **Ricardo Anzano**, BDQ-Owner **Marco Jelic**, 3rd Level eyond Wallbox **Claudio und Michael** (TMH Tech, Michael Göttlicher laut To-do), Hersteller **EVTec**, Installations-Pilotsupport und KB-Owner **Katharina**, Kontaktformular und KI-Agent **Max** (ggf. mit **Ferby**), Retoure/Gewährleistung beschreibt **Emma**. Das PDF nennt nur Claudio.
- **Systeme:** Salesforce nur für Ticketbearbeitung (Queue **BDQ** für BiDi-Themen), künftig durch **Odoo** abgelöst (Implementierung ab **Januar 2027**), Sage ebenfalls; **Langdock** als KI-Plattform; **Confluence** als Wissensbasis. Im PDF ist Odoo/Sage/Salesforce nur lose nebeneinander genannt.
- **Vier KI-Agenten** (Service-Analyst, Challenger, Briefing, Installation-Analyst) mit Stufen 1-3 (Dokumentieren & berichten, Unterstützen, Selbst handeln); MVP-Aufwand geschätzt auf ca. 3 halbe Tage Konzept + 3 halbe Tage Bau (von Max/Ferby zu challengen). Im PDF nur "KI-Agent" generisch.
- **Hotline Ist-Stand:** HTML: eyond-Hotline wird **direkt an Mitarbeitende weitergeleitet, ohne Sprachbot**; Sprachbot mit Rückruf nur Zielbild und "Entscheidung offen". Im PDF steht der Sprachbot-Ablauf ohne diesen Vorbehalt.
- **Produkte:** HTML ergänzt **Stele** als Zusatzprodukt (ohne Seriennummer, relevant für Installateur bei Montage) und gibt als Roadmap-Produktdaten "~2.000 Mercedes-Wartelisten-Leads" und "Q2: eyond HEMS auf eyond Wallbox, automatische Bonus-Auszahlung" (alle (unbestätigt) hier, nur HTML).
- **Endkunden-Hardware:** HTML: Partnershop (Magento) bestelleingang **ausschließlich von Installateuren**, "Endkunden bestellen bei uns keine Hardware"; das PDF nennt dagegen zusätzlich "Endkunde: Webshop" im Hardware-Prozess (Widerspruch zwischen PDF und HTML, in beiden Quellen so formuliert).
- **Datenschutz:** HTML: Agent verarbeitet **keine personenbezogenen Daten**, Export mit Feldfilter und Freitext-Bereinigung; im PDF nicht erwähnt.

## Entscheidungen / Zusagen
- **Im PDF:** keine formalen Entscheidungen. Als **Festlegungen/Leitplanken** stehen dort: Start nach Auftragseingang; Prozesse sind Zielprozesse, für die Folgewoche einfach halten; Must-haves für Go-Live (Schulung/Doku, Solarmanager-Zugang im TMH-Branding); Startprozess Support (Mail -> Salesforce -> 1st Level -> Experte -> Kunde -> KI-Doku).
- **Nur in der HTML (Day_4):** SLA-Beschluss vom 03.12. (8 h, siehe oben).

## Offene Punkte
Aus den TBDs/Fragen im PDF:
- **SLAs** (im PDF nicht definiert; HTML nennt 8 h).
- **Was darf die KI, was nicht?**
- **Retouren- und Gewährleistungsprozess** für eyond-Produkte.
- **Zahlungsarten/Vorkasse**, Bestellberechtigung der BiDi-Box ("kann jeder bestellen?"), unterschiedliche Lieferzeiten, Auftragsbestätigung, HEMS im Bestellprozess.
- **Installer-Portal/App** für Datenübermittlung und IBN-Doku, IBN-Protokoll, welche Infos vom Installateur verlangt werden können, Registrierung/Befähigung der Installateure, wo der Installateur den Aufbau dokumentiert.
- **Integration Solarmanager und TMH-Portal**, Verknüpfung HEMS und BiDi-Box, Updates, Fehlercodes, Remote-Zugriff, Grafana/Analysetools.
- **Datenfluss SDK (GETEC/DAM) nach Odoo.**
- **Ticket-Kategorien und Dringlichkeitsdefinition.**
- Wo wird die KI-Doku abgelegt (Confluence, mit Fragezeichen)?

## Kernpunkte
- Operations-Zielbild: **KI zuerst, Self-Service, Wissensaufbau ab Tag 1**; Start bewusst manuell und schlank.
- Support läuft über **eine Adresse (support@mobilityhouse.com)** und Salesforce, Eskalation BiDi-Box -> TMH Tech, HEMS -> [[solarmanager]], Hersteller als letzte Stufe.
- Der Prozess "Tarifabschluss" hängt komplett am **GETEC/DAM-SDK**; Smart Meter liegt beim Customer-Journey-Team.
- **Solarmanager muss im Namen von TMH auftreten** (Branding, Installationsprozess).

## Offene Fragen
Siehe Offene Punkte; zusätzlich: Wer ist Autor des Boards? Wie verhalten sich PDF-Stand (Startprozess "ab nächste Woche") und HTML-Stand (Kommunikationsstart 31.01.2027) zueinander?

## Erwähnenswerte Zitate
- "Ziel: so viel wie möglich mit KI automatisieren" (Read Me, Autor unbekannt)
- "sämtliche Prozesse sind Zielprozesse; für kommende Woche einfach halten"
- "Support Chat in der App analog Trade Republic" (Idee im Installationsprozess)
- "Solarmanager muss im Namen von TMH im Installationsprozess agieren"

## Betroffene Seiten
- [[hems]], [[solarmanager]], [[smart-meter-und-14a]], [[installateur-kanal]], [[endkunden-journeys]], [[metrify]], [[frank-schwennemann]], [[katharina-wagner]], [[emma-kochan]], [[max-kirschning]], [[26-12-02-installer-journey-1101]], [[26-11-13-solarmanager-interview]]
