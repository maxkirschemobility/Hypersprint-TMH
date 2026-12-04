---
type: wiki
kind: source
id: 26-12-03-tmh-21-prozessreview-operations
owner: orchestration
title: Prozessreview Operations-Support und KI-Zielbild (Do 2026-12-03, 14:20)
updated: 2026-12-04
sources: ["[[20261203-quelle-tmh-21-prozessreview-operations-support-und-ki-zielbild]]"]
---

# Prozessreview Operations-Support und KI-Zielbild (Do 2026-12-03, 14:20)

- **Typ:** Aufnahme (Review des Operations-Miro mit Chris/Heiko-Seite und Operations-Team), ca. 30 Min.; App-Titel "12-03 TMH 21 Prozessreview: Operations-Support und KI-Zielbild"
- **Datum:** 2026-12-03 (Tag 4)
- **Quelle:** hyperSPRINT-App-Export, **KI-Transkript ohne Sprecherlabels**, an einigen Stellen verrauscht. Namentlich genannt: Emma ([[emma-kochan]], "Retourenprozess hat Emma gerade eingepflegt"), Katharina ([[katharina-wagner]], Mailadresse des Agenten-Briefings; "Den Schuh ziehe ich mir als Katharina an" – die Sprecherin ist vermutlich Katharina, unbestätigt), Max (baut den Agenten bzw. das Dashboard), Fabi ("über den Fabi"), Daniel (Kontaktformular auf der Homepage), "Claudi/Claudio oder Michael" (BiDi-Box-Experten), Kathrin (Solar Manager), "Günter" (fiktiver Haus-und-Hof-Installateur als Beispiel). Alle anderen Aussagen: Sprecher unbekannt.
- **Raw:** [[20261203-quelle-tmh-21-prozessreview-operations-support-und-ki-zielbild]]

## Zusammenfassung

Das Operations-Team (Frank Schwennemanns Bereich, [[frank-schwennemann]]) führt Chris/den Moderator und weitere Teilnehmer durch sein Miro-Board "Operations-Support": Readme (Annahmen, Ziel, Must-haves für Go-Live), Wishlist, Prozesse (Hardware-/Bestell-, Installations-, Installer-Support-, Stromtarif-Abschluss-, Support- und Retouren-/Gewährleistungsprozess), Produktkomponenten, Tools, Eingangskanäle. Leitgedanke: **"Der beste Support ist der, den man nicht braucht."** Zielbild: Kunden und Installateure lösen Probleme per KI-Agent in ihrer jeweiligen App; ein Ticket entsteht nur, wenn das Problem dort nicht lösbar war. Für die Zeit **ab nächster Woche** wird bewusst ein schlanker, größtenteils manueller Prozess gewünscht (Eingang support@mobilityhouse.com, Ticket in Salesforce, First Level, Experten), plus ein **KI-Agent-MVP** (Tickets screenen, FAQ/Lösungen in Confluence-Knowledge-Base ablegen, wöchentliches Freitags-Briefing). Aufwand für den Agenten laut erfahrenem Teilnehmer: ca. **3 halbe Tage Konzept + 3 halbe Tage Bau**. Die Session endet mit der Bitte, aus Miro und Gespräch Prozessdiagramme (BPMN), Roadmap und KI-Agent-Spezifikation zu erzeugen (siehe Folgesession [[26-12-03-tmh-22-supportprozess-ki-agent]]).

## Neue Erkenntnisse

Gesprochene Aussagen sind Gruppen-/Einzelmeinungen des Operations-Teams, keine bestätigte TMHE-Position.

### Leitbild und Zielbild
- **"Der beste Support ist der, den man nicht braucht"**: gutes FAQ, gut erklärte Produkte, Support per **Installer-App** bzw. **Kunden-App** mit **KI-Agent auf einheitlicher Wissensdatenbank**. Tickets sollen "kein To-do" mehr sein, werden aber zur Auswertung erfasst.
- **Eingehende Tickets nur, wenn das Problem im Eingangskanal (Chatbot) nicht lösbar war.** Ticket soll vollständig sein (Chatbot hat alle Infos eingeholt); danach KI-Klassifikation (HKT/Energiethema etc.), Lösungsvorschlag, ggf. Selbstlösung (z. B. Remote-Neustart), Routing zum richtigen Support, parallel Antwortvorschlag; Ticket wird geschlossen.
- **Sprachbot statt Hotline** im Zielbild: erfasst Daten, versucht zu lösen, bewertet Dringlichkeit nach einer **noch nicht definierten** Definition; gelöste Anrufe werden als geschlossenes Ticket fürs Reporting erfasst. Rückruf-Zusage im Gespräch: "Ticket eingegangen, wir melden uns" oder **Rückruf innerhalb von 8 Stunden** (könnte nach vorn verbessert werden).
- **Continuous Agentic Learning** als Querschnitt: ein Agent läuft bei jeder Kundenkommunikation (Anruf, Chat, Ticket) mit, baut Wissensdatenbank auf, liefert Briefing in Richtung Product und Reporting an das Operations Management.
- **Wishlist (Miro):** KI lernt aus jedem Ticket; wöchentliches Briefing (Themen, Auslastung, SLAs); Reporting an Product und Operations Management; Zufriedenheitsumfrage.

### Hotline-Problem
- Aktuell hat nur das Energy-Team von Katharinas Seite (laut Aussage "mein Energy Team") noch eine Hotline, sonst niemand; eine bemannte Hotline für die neuen Produkte sei **nicht stemmbar**, müsste ggf. **ausgelagert** werden. Zeitpunkt der Entscheidung gehört auf die Roadmap (Sprecher unbekannt).

### Systemlandschaft
- **Odoo** ist Zielsystem ("Leading System"; CRM, ERP, Support, Kundenassets), Implementierung ab **Januar**; ersetzt **Sage** (Hardware-/Bestellabwicklung, derzeit relativ automatisiert). Salesforce (Ticketsystem) wird später ebenfalls abgelöst (siehe Folgesession).
- **Stromtarif-Abschluss** ist vollständig systemseitig automatisiert über einen externen Dienstleister (im Transkript "DAM", vgl. [[wiki-glossar]]); **Smart-Meter-Prozess** wird über die Abschlussstrecke getriggert und läuft über [[metrify]]; kein Bedarf für TMHE-Operations.
- **Hardware-/Bestellprozess** und Tarifabschluss: "passt schon", automatisiert; **Installationsprozess** ist noch Vision/Zielprozess (bisher kein Austausch mit Installateuren zur Installationsunterstützung).
- **KI-Agent-Plattform:** Rückfallebene "externer Agent in Langdock", Exporte aus Salesforce einspielen; Ablage in Confluence-Knowledge-Base, die bei der nächsten Anfrage wieder eingebunden wird.

### Support ab nächster Woche
- **Support-Prozess:** Eingang **support@mobilityhouse.com**, Ticket in **Salesforce**, **First Level** klassifiziert und routet, Bearbeitung durch zuständigen Mitarbeiter; bei weiterführenden Fragen Experten: **BiDi-Box: "Claudi oder Michael"**, **HEMS: Solar Manager** ([[solarmanager]]). Rückmeldung an den Kunden läuft über First Level, nicht über den Experten.
- **Installer-Pilot-Support:** Pilotinstallateure sollen ihren Installationstermin per E-Mail an Katharina schicken, damit sie intern Experten als **Backup** vorhält (Michi/Claudio) und sich selbst Grundwissen aneignet; analog Backup beim Solar Manager (Kathrin). Erwartung: nach 2–3 gemeinsamen Installationen **kein Privatsupport** mehr; sonst könne man die Qualifikation des Installateurs hinterfragen (Bezug zu [[installateur-kanal]]).
- **Annahme für den Installer:** Endkunde ruft zuerst seinen "Haus- und Hofinstallateur" an; dieser nutzt Installer-Portal/-App (Asset-Verwaltung) und ggf. Remote-Zugriff; TMHE wird bewusst spät eingebunden. Eine **Installer-Hotline** kann TMHE für die ChargeLine BD vielleicht, für HEMS **nicht** (Verweis an Solar Manager).
- **Basisanforderung an das Installer-Portal** (Team Installer): eigene Support-Sektion; wurde mit dem anderen Team noch nicht synchronisiert ("die kamen auch nicht auf uns zu"). Das Dashboard von Max vom Dienstag wird erwähnt.
- **Retouren/Gewährleistung:** werden von Emma gerade aufgesetzt; Wunsch: **in bestehende Hardware-Retouren- und Überlassungsprozesse einbetten**, statt neu zu bauen. Offene Hypothesen etwa zu Retouren nach China (unklar, Rohtext verrauscht).
- **Kontaktformular auf der Homepage** (von Daniel zu bauen): Auswahl Produkt (Tarif/HEMS/Wallbox) und Absender (Installateur/Endkunde), Ziel: entsprechender Kanal in Salesforce. Gewünscht für "morgen" präsentierbar.
- **Ergebnisse gewünscht:** BPMN-Diagramm in Confluence ("wir verpflichten uns darauf, dass es so gelebt wird"), Zielprozesse visualisiert, Roadmap.

### KI-Agent: Wunschbild (MVP nächste Woche)
- **MVP:** Agent screent bearbeitete Tickets, baut FAQ/Lösungen, legt sie automatisch in Confluence ab; **Owner der Knowledge Base** als Mensch nötig (damit "kein Quatsch dokumentiert" wird); Mensch prüft Vorschläge ("passt"), später ggf. **Challenger-Agent**, der Änderungen gegen Strategie prüft.
- **Separater Reporting-Agent:** freitags automatisiertes Briefing ins Postfach (häufigste Themen der Woche, Trends, Vorschläge); wird für Product und Management genutzt. Antwortvorschläge an Mitarbeitende wären "nicht unbedingt nötig", später sinnvoll (nie automatisch versendet).
- **Roadmap-Stufen (mündlich):** 1) dokumentieren/Reporting/Review/Handlungsfelder, 2) Agent handelt selbst, Supportmitarbeiter massiv entlastet ("nicht mehr 80 % der Zeit"). Ziel gilt "overall bei TMH", nicht nur fürs Homeprodukt.
- **Aufwandsschätzung:** ca. 3 halbe Tage Diskussion/Optimierung + 3 halbe Tage Bau durch einen Ingenieur; Daten aus Salesforce ziehen, Briefing per Mail/Confluence. Umsetzung durch Max (über Fabi/Furby, siehe Folgesession); in die Roadmap eintragen, damit Kapazität eingeplant wird.
- **Schnittstelle Feedback:** Erkenntnisse aus dem Support müssen zurück ins Offering-/Journey-Team fließen, "sonst verpufft das".

## Entscheidungen / Zusagen
- Leitgedanke "bester Support ist der, den man nicht braucht" (Gruppe, Operations-Team).
- Support-Eingang: support@mobilityhouse.com, Salesforce, First Level, Experten; Backup-Modell für Pilotinstallationen (Termin per Mail an Katharina). Ab-nächster-Woche-Prozess bleibt "relativ einfach", teilweise manuell.
- Retouren/Gewährleistung: vorerst bestehende Hardwareprozesse nutzen.
- Aufgaben: Kontaktformular (Daniel), BPMN + Roadmap + KI-Agent-Spezifikation (KI-gestützt, siehe Folgesession).
- Noch nicht entschieden: Hotline auslagern vs. Sprachbot/Rückruf; Dringlichkeitsdefinition; Knowledge-Base-Owner.

## Offene Punkte
- Hotline-Modell (bemannt, ausgelagert, Sprachbot + Rückruf) und Zeitpunkt der Entscheidung.
- Definition der Dringlichkeit für den Sprachbot.
- Owner der Knowledge Base; Datenschutz/Compliance für den Agenten (hier nicht beantwortet).
- Abstimmung des Installer-Portals mit dem Portal-Team (bisher nicht erfolgt).
- Retouren nach China / Gewährleistungsprozess für neue Produkte (Hypothesen unklar).
- Wann Retouren-/Überlastungs-/Hotline-Prozess final definiert werden.

## Erwähnenswerte Zitate
- "Der beste Support ist der, den man nicht braucht." (Sprecher unbekannt; Operations-Leitgedanke)
- "Wir haben noch gar keine Roadmap erstellt, also nur hier noch ein Sammelsurium." (Sprecher unbekannt, zum Operations-Miro)
- "Wenn der Installateur zwei- oder dreimal mit uns etwas installiert hat, dann kriegt er diesen Privatsupport nicht mehr." (Sprecher unbekannt)

## Betroffene Seiten
[[frank-schwennemann]], [[katharina-wagner]], [[emma-kochan]], [[installateur-kanal]], [[hems]], [[solarmanager]], [[metrify]], [[tmhe]], [[26-12-03-tmh-22-supportprozess-ki-agent]], [[26-12-03-tmh-service-sessions]], [[26-12-02-installer-journey-1101]]
