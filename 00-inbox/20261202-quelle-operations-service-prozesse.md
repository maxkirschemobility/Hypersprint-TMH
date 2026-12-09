---
type: source
id: 20261202-quelle-operations-service-prozesse
owner: service-operations
author: "agent:claude (für Daniel Stahr)"
created: 2026-12-02
origin: upload
---

<!-- Rohmaterial unverändert. Nicht interpretieren. -->

**Quelle:** Miro-Board „Operations & Service – EYOND HOME“ des Operations-Teams, als PDF exportiert (`Operations & Service - EYOND HOME.pdf`, 1 Seite, 02.12.2026). Text aus der Textebene des PDFs übernommen, Wortlaut unverändert. Gegliedert nach den Bereichen und Swimlanes des Boards.

> **Hinweis zur Übernahme:** Die Reihenfolge der Schritte in den Abläufen ist aus der Anordnung auf dem Board abgeleitet. Pfeile und Verzweigungen sind im PDF nicht als Text enthalten. Wo die Reihenfolge unsicher ist, steht „(Reihenfolge abgeleitet)“. Bitte vom Operations-Team (Katharina, Emma) prüfen lassen.

## Read Me

- Annahme: wir starten nach Auftragseingang
- Ziel: so viel wie möglich mit KI automatisieren
- SLAs müssen noch definiert werden
- wir gehen davon aus, dass ein Endkunde, ein Installer und ein TMH Support-Mitarbeiter ein AI gestütztes Portal/App zur Nutzung hat
- wir gehen davon aus, dass ein Assetmgmt alle Daten erfasst zu Kunde, Vertrag, verbaute Geräte, verknüpfte Tickets etc
- es muss noch definiert werden, was die KI darf und was nicht
- es muss der Retoure & Gewährleistungsprozess noch definiert werden
- MUST für GoLive: Produktschulung und Produkt Doku für HEMS, Bidi Charger, Tarif!!! Solarmanager Portal Zugang in TMH Branding inkl. Anleitung
- sämtliche Prozesse sind Zielprozesse; für kommende Woche einfach halten

## Wishlist

- die KI lernt durch jedes Ticket und jede Kommunikation
- die KI bringt wöchentlich eine Art Briefing raus: welche Themen gab, Auslastung, SLAs, … → Reporting an Product aber auch Ops Mgmt.
- nach jedem Ticket wird beim Kunden eine NPS/Zufriedenheitsumfrage gestellt und automatisch ausgewertet

## Überblick

### Zu betrachtende Prozesse

- Bestell- & Abwicklungsprozess inkl. Abrechnung Installateur
- Bestell- & Abwicklungsprozess inkl. Abrechnung Endkunde
- IBN Prozess Installateur
- Support Prozess Installateur
- Support Prozess Endkunde
- Onboardingprozess Installateur
- FAQ Solarmanager Support
- Mahnwesen

### Produktkomponenten

- ChargeLine Bidi
- TMH HEMS Box
- Stromtarif

### System Landschaft (Aktuelle und neue Tools?)

- sage
- Salesforce
- SDK
- odoo
- Solarmanager
- TMH Portal
- Kundenportal
- TMH Bidi Backend?

### Eingangskanäle

- Bestehend: Mail, Hotline, Kontaktformular
- Installateur Kontaktformular
- B2C Kontaktformular
- Installateurs Portal
- B2C Endkunden Portal
- zentrales Ticketsystem

### Sammelsorium für relevante Themen, die noch zu betrachten sind

- Abwicklung Smart Meter
- Bestandsinstallateure & Partner
- FAQ Solarmanager Support
- Garantie/Gewährleistung Prozess
- Assetmanagement
- wo dokumentiert der Installateur wo er das aufbaut?
- IBN Protokoll?
- Registrierung Solarmanager für Installateure
- Retouren Prozess
- Agentic Briefing Ri. Product
- NPS
- welche Infos kann man vom Installateur verlangen?
- Smart Meter Prozess kommt über Eyond Onboarding Journey → Customer Journey Team

### Legende des Boards

externer DL · systemseitig automatisiert · KI Agent · TMH (manuell) · benötigte Daten · Entscheidung · Themen die noch zu klären sind

## 1. Hardware Bestell- & Abwicklungsprozess inkl. Abrechnung Installateur & Endkunde (Prozess existiert)

**Ablauf (Reihenfolge abgeleitet):**

1. Eingang Bestellung. Installateur: Partnershop. Endkunde: Webshop. (Odoo/Sage)
2. auto. Auftragsbestätigung (Odoo/Sage)
3. Entscheidung: Bestellung einer einzigen Komponente?
   - ja → Weitergabe an Lager
   - nein → Entscheidung: Verfügbarkeit gleich?
     - ja → Weitergabe an Lager
     - nein → Auftrag ruht, bis alle Teile verfügbar
4. Weitergabe an Lager (Odoo/Sage)
5. Versand HW (DSV, externer DL), Versand Lieferschein, Versand Rechnung (Odoo / Sage)
6. Eingang Lieferung

- Versand der Komponenten erfolgt immer zusammen

**Erforderliche Daten:**

- Stückzahl
- Artikelnummer
- Lieferadresse
- Rechnungsadresse
- Zahlungsart
- Umsatzsteuer ID (nur Installer)
- Kontaktdaten
- Seriennummer
- Sendungsnummer

**TBD:**

- Abrechnungsmethoden challengen → keine Vorkasse; Zielbild: Rechnung, Kreditkarte, Paypal, Apple/Google Pay, Überweisung
- kann jeder eine Bidi Box bestellen?
- Umgang mit unterschiedl. Lieferzeiten
- Auftragsbestätigung anpassen?
- HEMS etc muss noch rein

## 2. Installationsprozess (IBN Installateur)

**Ablauf (Reihenfolge abgeleitet):**

1. Hardware ist geliefert. Kann bei Installateur oder direkt beim Endkunden ankommen.
2. Installation
3. Entscheidung: Installation erfolgreich & Komponenten online?
   - ja → Dateneingabe in Installer Portal (Installer App/Portal) → Installation abgeschlossen, Lösung in Betrieb
   - nein → Support Prozess Installateur (Abschnitt 3)

- Checkliste definieren (Installer App/Portal)

**TBD:**

- Installer Portal / App zur Datenübermittlung an TMH & Doku zur erfolgreichen IBN
- Integration Solarmanager & TMH Portal?
- Wie Verknüpfung HEMS und Bidi Box?
- wie machen wir wo Updates?
- Fehlercodes?

## 3. Support Prozess Installateur – Installation

**Ablauf (Reihenfolge abgeleitet):**

1. Betroffene Komponente?
   - HEMS → Support Solarmanager (Solarmanager Portal)
   - Chargeline Bidi → Fehleranalyse & Prüfung (Installer App/Portal)
2. Nutzung bereitgestellte FAQs (Installer App/Portal)
3. Entscheidung: Lösung gefunden?
   - ja → Installation abgeschlossen, Lösung in Betrieb
   - nein → Ticket an support@mobilityhouse.com → Bearbeitung TMH Support (API zu Solarmanager, Salesforce/Odoo) → general Supportprozess TMH (Abschnitt 6)

**Erforderliche Informationen generell:**

- Produktschulung
- Produkthandbücher
- Unterlagen für Installer und Kunde
- FAQs

**Infos zur Ticketbearbeitung:**

- Standort
- Seriennummer Gerät
- Kontakt
- Fehleranalyse
- Fehlerlogs
- Fehlercodes

**Notizen am Prozess:**

- Support Chat in der App analog Trade Republic
- Grafana oder Tools?
- Solarmanager muss im Namen von TMH agieren
- Annahme: der Endkunde hat seinen Installateur bereits bekommen/gefunden
- sind alle Installer bei TMH registriert? Befähigung????
- Endkunde → Installer

## 4. Support Prozess Installateur – Betrieb

**Ablauf (Reihenfolge abgeleitet):**

1. Störung. Endkunde ruft seinen Installer an.
2. Betroffene Komponente?
   - HEMS → Support Solarmanager (Solarmanager Portal)
   - Chargeline Bidi → Fehleranalyse & Prüfung (Installer App/Portal)
3. Nutzung bereitgestellte FAQs (Installer App/Portal)
4. Entscheidung: Lösung gefunden?
   - ja → Installation abgeschlossen, Lösung in Betrieb
   - nein → Ticket an support@mobilityhouse.com → Bearbeitung TMH Support (API zu Solarmanager, Salesforce/Odoo)

**Infos zur Ticketbearbeitung:** Standort, Seriennummer Gerät, Kontakt, Fehleranalyse, Fehlerlogs, Fehlercodes

**Notizen am Prozess:**

- Support Chat in der App analog Trade Republic
- Grafana oder andere Tools für Analyse integrieren?
- Remote???

## 5. Abschluss Stromtarif (Prozess existiert)

**Ablauf:**

1. Abschluss Tarif über Eyond Bestellstrecke
2. Kunde wird in SDK angelegt
3. Abwicklung alles durch die DAM, alles im SDK der GETEC/DAM abgebildet
4. Kunde hat aktiven Stromvertrag

**TBD:**

- wie kommen die Daten vom SDK in das Odoo?

## 6. Support Prozess allgemein (general Supportprozess TMH)

**Anfangspunkt:** eine erste Anfrage eines Endkunden oder eines Installateurs.

**Störungseingang:** Störung kann per App/Portal durch Installer oder Endkunde gemeldet werden. Annahme: der Kunde hat mit Chatbot geschrieben.

**Ablauf, Swimlane „Continuous agentic learning“ (Reihenfolge abgeleitet):**

1. Klassifizierung Energy oder HW Thema und Installer/Endkunde (weitere Kategorien tbd)
2. Informationsbereitstellung erforderlicher Daten
3. Analyse des Problems: Überprüfung diverser Backendsysteme & Analyse (Odoo und SDK? Zugriff auf Drittsysteme? Installer? Solarmanager? TMH Bidi Portal?)
4. Lösungsvorschlag & next Steps zur Analyse durch MA, Formulierung von Antwortvorschlägen
5. Beurteilung der Dringlichkeit → Priorisierung
6. Routing zum richtigen Support bei TMH
7. Entscheidung: Lösung gefunden?
   - ja → Lösung an Anfragesteller kommunizieren → Ticket schließen → Ticket geschlossen
   - nein → Weiterleitung Ticket an TMH Tech Support → Analyse durch TMH Tech
8. Entscheidung: Lösung gefunden?
   - ja → Rückmeldung an Kunde, Zurückleitung an TMH 1st/2nd Level
   - nein → Weiterleitung an Hersteller (Solarmanager, EVTec) → Analyse & Lösung durch Hersteller → Rückmeldung an TMH
9. Entscheidung: Lösung gefunden?
   - ja → Rückmeldung an Kunde
   - nein → Start Retouren oder Gewährleistungsprozess

- System an den Schritten: Odoo
- Automatische Info an Kunde über Ticketbearbeitungsstatus nach definierten Regeln

**Infos zur Ticketbearbeitung:** Standort, Seriennummer Gerät, Kontakt, Fehleranalyse, Fehlerlogs, Fehlercodes

## 7. Hotline Support

1. Kunde ruft Hotline an
2. Sprachbot fragt alle erforderlichen Daten ab (Name, PLZ, Vertrags/Kundennummer, HEMS/BIDI/Vertrag, Seriennummer/Vertragsnummer, Problem)
3. Sprachbot versucht durch gezielte Fragen, das Problem zu lösen
4. wenn Problem gelöst, Anruf beendet, Anruf geht als Ticket ein aber wird geschlossen und im Reporting erfasst
5. wenn Problem nicht gelöst: Sprachbot bewertet Dringlichkeit nach Definition. Wenn dringlich → Weiterleitung an richtige Hotline-MA, wenn nicht dringlich, dann Info an Kunde, dass Anliegen aufgenommen und er zurückgerufen wird (Handynummer aufnehmen!)

→ dann geht der normale Ticketbearbeitungsprozess oben los

- so viel AI/Automatisierung wie möglich

## 8. Gewährleistungsprozess und Retourenprozess

- Gewährleistungsprozess: tbd
- Retourenprozess: tbd

## 9. Prozess Support für ab nächste Woche

1. Mail an support@tmh…
2. Ticketeingang in Salesforce
3. Klassifizierung und Routing durch 1st Level Support
4. Bearbeitung durch entsprechenden MA
5. bei weiterführenden Fragen: BidiBox → Claudio; HEMS → Solarmanager
6. Rückmeldung an Kunde
7. AI Agent erfasst Input und strukturiert Doku im Hintergrund in Confluence?

- Installationssupport sollte enger abgestimmt werden, dass die ersten Installateure an definierte MA Gruppe Termine senden, sodass MA erreichbar sind, falls Fragen kommen
- Ziel: leichter Einsatz der KI im Hintergrund zur Doku und Auswertung welche Themen noch unklar sind bei Kunden und Installer

## 10. Ohne eigenen Ablauf auf dem Board

Diese Prozesse stehen nur in der Liste „zu betrachtende Prozesse“, ohne eigenen Ablauf:

- Onboardingprozess Installateur
- Mahnwesen
- FAQ Solarmanager Support
