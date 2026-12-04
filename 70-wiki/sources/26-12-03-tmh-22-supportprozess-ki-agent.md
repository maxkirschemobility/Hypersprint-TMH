---
type: wiki
kind: source
id: 26-12-03-tmh-22-supportprozess-ki-agent
owner: orchestration
title: Review Supportprozess und KI-Agent für eyond Home (Do 2026-12-03, 14:52)
updated: 2026-12-04
sources: ["[[20261203-quelle-tmh-22-review-supportprozess-und-ki-agent-fuer-eyond-home]]"]
---

# Review Supportprozess und KI-Agent für eyond Home (Do 2026-12-03, 14:52)

- **Typ:** Aufnahme (Review eines KI-erzeugten Dokumentvorschlags/HTML zu Supportprozess und KI-Agent mit dem Operations-Team), ca. 30 Min.; App-Titel "12-03 TMH 22 Review: Supportprozess und KI-Agent für eyond Home"
- **Datum:** 2026-12-03 (Tag 4), direkt nach [[26-12-03-tmh-21-prozessreview-operations]]
- **Quelle:** hyperSPRINT-App-Export, **KI-Transkript ohne Sprecherlabels**. Namentlich genannt: Emma ([[emma-kochan]], wird im Gespräch angesprochen), Chris (soll Rückfragen beantworten bzw. Laptop entsperren), Marco (sichtet/weist Tickets in der BD-Queue zu), Ricardo (First Level), Max (Agent-Aufbau), Claudio/Michael, Kathrin, Katharina. Aussagen sonst: Sprecher unbekannt. Zu Beginn Anweisungen an den KI-Agenten ("höre uns bitte zu"), die Session wurde mehrfach durch Technikprobleme (Laptop gesperrt, Bildschirm) unterbrochen.
- **Raw:** [[20261203-quelle-tmh-22-review-supportprozess-und-ki-agent-fuer-eyond-home]]

## Zusammenfassung

Die Gruppe liest einen von Claude erzeugten Gliederungsvorschlag (A Überblick, B ab nächster Woche, C Zielbild und Ausblick, D Roadmap, E KI-Agent-Spezifikation, F offene Punkte) durch und gibt mündlich Korrekturen. Zentrale Festlegungen: **SLA** (8 Stunden qualifizierte Erstrückmeldung, 8 Stunden für Partner/Third Level, Lösung 2–3 Werktage angestrebt), **Eingang support@mobilityhouse.com**, **Salesforce-Queue für eyond Home / BD-Queue (BDQ)** als Go-Live-Must, **MVP des KI-Agenten in Langdock** auf anonymisierten Salesforce-Exporten, **Challenger-Agent in Stufe 1**, Antwortvorschläge Stufe 2. Außerdem werden Pflichtinfos pro Ticket und Rückfragen des KI-Entwurfs beantwortet.

## Neue Erkenntnisse

### SLA-Definition (Sprecher unbekannt, Gruppenentscheid des Operations-Teams)
- **Erste qualifizierte Rückmeldung innerhalb von 8 Stunden** (innerhalb Servicezeiten) bei Anfragen von Kunden/Installateuren im laufenden Betrieb; ausdrücklich noch keine Lösung.
- Bei Weiterleitung an den **Partner Solar Manager** ([[solarmanager]]) oder das Tech-Team (Third Level): Partner geben ebenfalls **innerhalb von 8 Stunden nach Ticketeingang qualifizierte Rückmeldung**; danach meldet TMHE das Ergebnis dem Kunden.
- **Time to Repair / Time to Solve** wird noch nicht verbindlich definiert, "sollte aber innerhalb von zwei bis drei Werktagen" erfolgen.

### Systemlandschaft (Korrekturen)
- **Salesforce** wird bei Operations derzeit **nur zur Ticketbearbeitung** genutzt (keine Auftragsabwicklung); es wird durch **Odoo** abgelöst, Odoo wird im neuen Jahr implementiert. **Sage** (Auftragsabwicklung) wird ebenfalls durch Odoo ersetzt.
- **Hardwarebestellungen** laufen zuvor über **Magento** (Webshop) und landen dann in Sage (Korrektur eines Satzes im Entwurf).
- **Retouren und Gewährleistung** sind getrennte Prozesse und im Dokument zu splitten.

### Go-Live-Must-haves und Queue-Modell
- Must-haves (Aussage einer Person aus dem Operations-Team): **Produktschulung und Produktdoku**, **Solar-Manager-Zugang im TMH-Branding** (mit Einsicht), **Kontaktformular auf der Support-Webseite**, **eyond-Home-Queue in Salesforce** (ursprünglich als neue Queue gewünscht).
- Ergebnis der Diskussion: **keine neue Mailadresse**. Alle Anfragen gehen an **support@mobilityhouse.com**; sie landen in der **BDQ** (BiDi-Queue in Salesforce, bisher für Mercedes/Renault-BiDi-Themen), dort sichtet **Marco** (Owner) und weist zu; der First-Level-Support (**Ricardo**) kann Tickets in andere Queues verschieben, z. B. HEMS- oder Hardware-Themen. Das Kontaktformular mit Produktauswahl (z. B. HEMS) soll später Routing erleichtern (mit "Ira" testen; Name unklar, Verhörer möglich).
- **KI-Agent läuft nicht ab Tag 1**: zunächst nur der Prozess, Agent im Hintergrund ab Tag 3 oder 4, wenn Max verfügbar ist.
- Solar Manager muss noch eine **Mailadresse/Hotline** für Partner-Rückfragen nennen (offen).

### Zielbild (C)
- Es fehlt im Entwurf die **Endkunden-App** als Eingangskanal. Zielbild: zunächst **keine bemannte Hotline**, sondern Sprachbot + Rückrufmöglichkeit.
- **Offene Hotline-Frage:** Hotline auslagern, weil TMHE durch ein Gesetz ("NWG", Verhörer-Verdacht EnWG, unbestätigt) zu Hotline-Support verpflichtet sei, oder Sprachbot mit Rückruf genügt.
- Bestehende **Hotline für die eyond-Produkte/Stromtarife** (auf Homepage und Stromtarifrechnungen kommuniziert) ist Ist-Stand: Weiterleitung an Mitarbeiter, kein Sprachbot, "entspricht nicht annähernd meinem Zielbild".
- Installationsprozess als Zielbild über **Installer-App**, **KI-gestützt**; Installer-Hotline und Support im laufenden Betrieb müssen diskutiert werden (nicht diese Woche). Infos für den Support sollen in der App abgefragt werden.
- Odoo als Plattform für KI-gestützten Supportprozess; KI-Tools via **Langdock** o. Ä.

### KI-Agent-Spezifikation
- **Stufen:** erst dokumentieren und berichten, dann selbst handeln (Konsens). Product Roadmap existiert (Chris); die Support-Roadmap ist "uns voraus".
- **Aufwand:** 3 halbe Tage Konzept + 3 halbe Tage Bau (Konsens).
- **Pflichtfelder pro Ticket:** Seriennummer, Ort, Kontaktdaten, Fehlerbeschreibung; Zuruf: **Auftragsnummer**.
- **Beantwortete Rückfragen des KI-Entwurfs:** Support-Mail support@mobilityhouse.com; Kontaktformular existiert ab nächster Woche; First-Level-Namen im HTML: **Claudio, Michael und Solar Manager** nennen, **nicht Kathrin und nicht Katharina** (Katharina nur im Installateur-Prozess); namentlich, um Commitment der Personen oder ihrer Chefs zu erhalten; Formular/HTML plus **BPMN-Datei** gewünscht; Branding des gesamten eyond-Home-Produkts; MVP in **Langdock**, Wissensbasis **Confluence**; **Exporte statt API** nächste Woche; **Briefing immer an die Katharina-Mailadresse** (Postfach Katharina, siehe [[katharina-wagner]]); Kennzahlen: Tickets pro Thema, Auslastung, Bearbeitungsgeschwindigkeit (Machbarkeit unklar); Beispiel-Reporting mit **synthetischen Daten**; Themen-Klassifikation soll der Agent selbst vorschlagen.
- **MVP-Umfang:** Antwortvorschläge in **Stufe 2**; **Challenger-Agent in Stufe 1**, sobald die Knowledge Base befüllt wird (ein Sprecher fragt, ob jemand widerspricht; kein Widerspruch).
- **Datenschutz:** Kundentickets enthalten personenbezogene Daten; sie sollen **anonymisiert** exportiert werden, relevant sind nur **Ticketinhalt, Eingangsdatum, Liegezeit, Status**. Offen: wer bringt Datenschutz-/Compliance-Know-how ein (vermutet Input über Max).
- Spezifikation als **eigene HTML-Datei**, Ziel: gemeinsames Verständnis.

## Entscheidungen / Zusagen
- **SLA** (8 Stunden qualifizierte Erstrückmeldung; Partner/Third Level ebenfalls 8 Stunden; Lösungsziel 2–3 Werktage, nicht verbindlich) – Aussage aus dem Operations-Team, wird in den Dokumentenentwurf aufgenommen.
- **Support-Eingang** support@mobilityhouse.com, kein neues Postfach; Routing über BDQ/Marco bzw. First Level (Ricardo).
- **Kontaktformular** auf Support-Webseite existiert nächste Woche (Go-Live-Must).
- **Salesforce-Export statt API** in der ersten Woche; Agent in **Langdock**.
- **Challenger-Agent Stufe 1**, Antwortvorschläge Stufe 2.
- Namen im Dokument: Claudio, Michael, Solar Manager im Support; Katharina nur im Installateur-Prozess.
- Hotline-/Installer-Hotline-Entscheidung auf später verschoben.

## Offene Punkte
- Solar-Manager-Kontaktweg (Mail/Hotline) für Partner-Rückfragen.
- Wer verantwortet Datenschutz/Compliance der Ticket-Exporte?
- Dringlichkeitsdefinition für Sprachbot; Hotline auslagern oder Rückruf.
- Endkunden-App als Support-Kanal ergänzen.
- Routing aus dem Kontaktformular nach Produkt (Test nötig).
- Welche Kennzahlen (Auslastung, Bearbeitungszeit) aus Salesforce überhaupt lieferbar sind.

## Erwähnenswerte Zitate
- "Salesforce ist aus der Operations-Perspektive aktuell lediglich für die Ticketbearbeitung zuständig und wird hierdurch von Odoo abgelöst." (Sprecher unbekannt)
- "Ich würde ungern noch eine neue E-Mail-Adresse verwenden." (Sprecher unbekannt)
- "Noch haben wir keine bemannte Hotline oder können es aktuell nicht bewerkstelligen." (Sprecher unbekannt)

## Betroffene Seiten
[[solarmanager]], [[hems]], [[installateur-kanal]], [[katharina-wagner]], [[emma-kochan]], [[frank-schwennemann]], [[tmhe]], [[26-12-03-tmh-21-prozessreview-operations]], [[26-12-03-tmh-service-sessions]]
