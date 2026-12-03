---
type: source
id: 20261203-quelle-service-operations-knowledge-base
owner: service-operations
author: "agent:claude-haiku-5-5"
created: 2026-12-03
origin: confluence:6892945431
confluence: 6892945431
confluence-version: 3
source-author: "Katharina Wagner (letzte Änderung)"
source-updated: "2026-12-03T11:38:06.728Z"
source-url: "https://mobilityhouse.atlassian.net/wiki/spaces/TV/pages/6892945431"
conversion-note: "Markdown-Konvertierung (lossy). Owner aus dem Seitentitel abgeleitet, nicht auf der Seite deklariert. Kein Lieferungsstatus auf der Quellseite vorhanden."
---

**In einem Satz:** Arbeitsentwurf Service & Operations: Launchprozess, Zielbild und KI-Agent für den Support.

# Service & Operations: Launchprozess, Zielbild und KI-Agent

**Arbeitsentwurf** – basiert auf den bisher bestätigten Leitplanken. Offene Entscheidungen und Annahmen sind ausdrücklich markiert; relative Phasen ersetzen noch nicht bestätigte Kalendertermine.

**Rahmenbedingungen:** Produktlaunch im Januar 2027. Odoo wird ab Januar schrittweise eingeführt; bis zur finalen Einrichtung werden voraussichtlich etwa sechs Monate benötigt. Bis dahin bleibt Salesforce das Ticketsystem. Der MVP basiert auf einem manuellen, anonymisierten Export. Der KI-Agent arbeitet zum Launch im Hintergrund und kommuniziert nicht mit Kund:innen oder Installateur:innen.

## 1. Vereinfachter Launchprozess – BPMN-2.0-Modell

Die Prozessspezifikation trennt externe Beteiligte, Salesforce, Support, Fachsupport und KI. Die KI ist ein nicht-blockierender Hintergrundpfad und darf Fallbearbeitung sowie Kundenrückmeldung nicht verzögern.

ChargeLine BiDi Charger: Ticket per E-Mail an Claudio Schmaus (claudio.schmaus.mobilityhouse.com) und Michael Göttlicher (michael.göttlicher.freelancer.mobilityhouse.com) weitergeben. HEMS: Übergabe per E-Mail an Solar Manager, Platzhalter-Domain solarmanager.com (genaue Adresse noch zu ergänzen).

| Nr. | Pool / Lane | BPMN-Element | Aktivität / Regel | Ergebnis / Übergabe |
| --- | --- | --- | --- | --- |
| 1 | Kund:in oder Installateur:in | Nachrichten-Startereignis | Anfrage über den vereinbarten Supportkanal senden. | Nachricht an den Support. |
| 2 | Salesforce | Service-Task | Eingang als Ticket erfassen; Angaben und Anhänge dem Fall zuordnen. | Ticket mit eindeutiger ID und Eingangsdaten. |
| 3 | 1st-Level-Support | User Task | Anfrage prüfen, Nutzergruppe und Produkt/Thema klassifizieren, Priorität nach festzulegender Regel setzen und zuständige Queue oder Person auswählen. | Klassifiziertes und geroutetes Ticket. |
| 4 | 1st-Level-Support | Exklusives Gateway | Kann der Fall mit freigegebenem Wissen und vorhandener Zuständigkeit sicher gelöst werden? | Ja: Bearbeitung im Support. Nein: an das passende Fachteam eskalieren; Ticketverantwortung bleibt beim Support. |
| 5a | Zuständige Support-Mitarbeitende | User Task | Fall untersuchen, Lösung dokumentieren und Antwort fachlich prüfen. | Geprüfter Lösungsvorschlag und Antwortentwurf. |
| 5b | Fachsupport (3rd Level) | User Task / Eskalation | Bei weiterführenden Fragen: ChargeLine BiDi/BidiBox an die benannten Fachkontakte, HEMS an Solar Manager über den noch zu bestätigenden Übergabekanal geben. Fachsupport untersucht den Fall und gibt die Empfehlung an die Ticketverantwortlichen zurück. | Fachliche Empfehlung, relevante Befunde und gegebenenfalls nächste Prüfschritte zurück an die Ticketverantwortlichen. Support bleibt bis zur Kundenantwort verantwortlich. |
| 6 | Ticketverantwortliche | User Task | Antwort finalisieren und über den bestehenden Supportkanal an die anfragende Person senden. | Menschlich verantwortete Kundenkommunikation. |
| 7 | Salesforce / Support | Service-Task | Lösung, Kategorie, Eskalation und Abschluss dokumentieren; nach Abschluss eine kurze, zielgruppengerechte Zufriedenheitsfrage vorsehen. | Abgeschlossener, auswertbarer Fall. |
| 8 | KI-Agent (Hintergrund, MVP) | Asynchrone Service-Task | Nachgelagert ausschließlich freigegebene, anonymisierte Ticket-Exporte analysieren; Fälle strukturieren, Themen clustern und Wissenskandidaten sowie interne Antwortentwürfe erstellen. Keine Live-Verarbeitung einzelner Tickets im MVP. | Interne Entwürfe und Berichte; keine externe Nachricht, Ticketänderung oder ungeprüfte Veröffentlichung. |
| 9 | Knowledge Steward / rotierende Fachperson | User Task | Neue, häufige oder risikorelevante Wissenskandidaten gebündelt prüfen, freigeben, überarbeiten oder verwerfen. | Freigegebener Eintrag in der Knowledge Base oder dokumentierte Ablehnung. |

**Gateway-Regeln und SLA:** Erreichbar ist der Support ausschließlich Montag bis Freitag, 09:00–17:00 Uhr, ausgenommen Feiertage. Samstags, sonntags, an Feiertagen sowie außerhalb dieses Servicefensters wird nicht gearbeitet und es besteht keine Erreichbarkeit; außerhalb der Servicezeiten werden keine sofortigen Antworten oder Reaktionen zugesagt. Das Reaktionsziel beträgt ein Arbeitstag bzw. 8 Supportstunden innerhalb der Servicezeit. Die SLA-Uhr läuft nur während der Servicezeit und pausiert außerhalb davon sowie an Wochenenden/Feiertagen; bei Übergabe beginnt für das empfangende Level ein eigener Lauf ab dessen Eingang. Kritische/sicherheitsrelevante Fälle, Gewährleistung/Retoure oder fehlende sichere Antwort erfordern menschliche Prüfung. KI macht keine verbindlichen Zusagen.

### Ticketkategorien und Taxonomie

| Produktfamilie | Kategorie | Unterkategorie / Thema |
| --- | --- | --- |
| ChargeLine BiDi | Hardware | Zähler; Stecker; Platine |
| ChargeLine BiDi | Software | Schnittstelle; Funktionsweise |
| HEMS | — | Schnittstelle; Software; Funktionsweise |

Oberste Klassifizierung: ChargeLine BiDi oder HEMS. Für HEMS sind die genannten Themen derzeit als Unterkategorien zu verstehen; eine zusätzliche Hardware-Aufteilung ist nicht angegeben.

## 2. Service-Zielbild inklusive KI-Einsatz

| Baustein | Zielbild | Leitplanke |
| --- | --- | --- |
| Kontakt und Portale | Getrennte, zielgruppengerechte Zugänge für Endkund:innen, Installateur:innen und TMH-Mitarbeitende. | Klare Zuständigkeit, sichere Identifikation und passender Kontext. |
| Fall- und Stammdaten | Odoo soll schrittweise Salesforce und Sage ablösen. Kunden-, Vertrags-, Asset-/Geräte- und Ticketdaten sollen verknüpfbar sein. | Launch-Support hängt bis zur geprüften Datenqualität nicht von Odoo-Vollständigkeit ab. |
| KI vor dem Support | Langfristig Anfragen und Kontext analysieren, freigegebenes Wissen nutzen, sichere Standardfälle vorab klären und Fälle strukturiert übergeben. | Unklare, risikoreiche, Gewährleistungs-/Retouren- und nicht ausreichend belegte Fälle an Menschen übergeben; keine automatisierte verbindliche Wissensbildung aus ungeprüften Tickets. |
| Supportbetrieb | Klassifizierung, Queue-/Fachrouting, Eskalation, Vertretung und Rückmeldung. | SLA: 8 Stunden innerhalb 09:00–17:00 Uhr; Zeitlauf je Level ab dessen Eingang. Solar-Manager-Übergabeweg, Wochenend-/Feiertagsregel und Fristberechnung sind offen. |
| Wissensmanagement | Confluence als kuratierte Wissensbasis; KI schlägt Artikel, Lücken und Antwortentwürfe vor. | Gebündelte Freigabe durch Knowledge Steward/rotierende Fachperson; Entwürfe klar kennzeichnen. |
| Servicequalität und Reporting | Wiederkehrende Themen, Wissenslücken, Auslastung, SLA-Erfüllung und Zufriedenheit auswerten. | Frage zielgruppengerecht; NPS nicht vorausgesetzt; Datenumfang und Zugriff minimieren. |

## 3. Roadmap und Abhängigkeiten

Roadmap relativ zum bestätigten Produktlaunch im Januar 2027. Odoo-Einführung und Support-Launch laufen parallel; Launch ist nicht von vollständiger Odoo-Einrichtung abhängig.

| Phase | Umsetzung | Abhängigkeiten / Gate | Ergebnis |
| --- | --- | --- | --- |
| Vor Launch – Vorbereitung | Supportkanal und Salesforce-Prozess bestätigen; Nutzergruppen, Kategorien, Prioritäten, Zuständigkeiten und Vertretungen festlegen; Produktdokumentation/Schulung für HEMS, BidiBox, Charger und Tarif bereitstellen; HEMS-Retouren-/Gewährleistung sowie Datenschutz-/Anonymisierungsregeln klären. | Fachverantwortliche benennen; Mindestinformationen und Launch-Must-haves freigeben. | Manuell betreibbarer Prozess, geprüfte Unterlagen und freigegebener Exportweg. |
| Launch – Januar 2027 | Salesforce als führendes Ticketsystem; Menschen klassifizieren, bearbeiten, eskalieren und antworten; Zufriedenheit/Baseline-Reporting starten; Agent zunächst mit manuellem anonymisiertem Export im Hintergrund erproben. | Betriebsfähigkeit mit Salesforce und vorhandenen Informationen; kein KI-Kundenkontakt. | Stabiler Support und erste geprüfte Erkenntnisse. |
| Parallel zur Odoo-Einführung – ab Januar, etwa sechs Monate | Odoo schrittweise konfigurieren; Portale/Datenobjekte je Nutzergruppe planen; Datenqualität, Migration und Reporting testen; Ticket-, Asset- und Kundendaten berücksichtigen. | Umfang, Datenmodell, Migration, Berechtigungen, Schnittstellen und Verantwortlichkeiten entscheiden. | Schrittweise überführte Funktionen; finale Einrichtung voraussichtlich nach etwa sechs Monaten, Zieltermin zu bestätigen. |
| Nach stabiler Daten- und Prozessbasis | Manuellen Export durch kontrollierten Datenfluss ersetzen; Wissenssuche und KI-gestützte Vorqualifizierung/Antwortvorschläge mit menschlicher Freigabe evaluieren. | Übergang Salesforce/Odoo, Berechtigungen, Auditierbarkeit, Datenqualität, Wissensfreigabe und Pilotkriterien. | Kontrollierter Ausbau zum Support-Copiloten. |
| Langfristiges Zielbild | KI klärt geeignete, risikoarme Standardanfragen vor und übergibt ungelöste/unsichere Fälle samt Kontext an Menschen. | Nur nach belegter Antwortqualität, Grenzen, Eskalation und Freigabe externer Kommunikation. | Schnellere Selbstklärung bei sicherer menschlicher Unterstützung. |

## 4. Agenten-MVP: manueller, anonymisierter Export

### Zweck und Umfang

Aus gelösten Supportfällen wiederkehrende Themen, Wissenslücken, Wissenskandidaten und interne Antwortentwürfe ableiten. MVP ist Analyse- und Dokumentationsassistent, keine autonome Supportkanal- oder automatische Salesforce-/Confluence-Integration.

### Ablauf

1. Ein berechtigtes Teammitglied exportiert eine vereinbarte Stichprobe gelöster Tickets aus Salesforce.
2. Vor Übergabe Namen, E-Mail-Adressen, Telefonnummern, Adressen, Vertrags-/Kundennummern und nicht erforderliche Freitext-/Anhangsinformationen entfernen oder pseudonymisieren; nur notwendige Felder behalten.
3. Agent erstellt Fallzusammenfassungen, Themencluster, Häufigkeiten im Export, Wissenslücken, Quellenreferenzen auf anonymisierte Ticket-IDs und interne Antwort-/Artikelentwürfe.
4. Ergebnisse als Entwurf in der Confluence-Ablage „Knowledge Base - Service & Operations“ bereitstellen oder manuell übertragen; keine automatische Veröffentlichung.
5. Knowledge Steward/rotierende Fachperson prüft gebündelt Kandidaten; Freigabe, Rückfrage oder Ablehnung dokumentieren.
6. Wöchentlich internes Briefing zu Themen, offenen Fragen und – sofern verlässlich – Auslastungs-/SLA-Signalen; keine belastbaren Kennzahlen aus unvollständigen Daten ableiten.

### Mindestfelder für den Pilot-Export

Anonymisierte Ticket-ID, Erstellungs-/Abschlusszeitraum soweit erforderlich, Nutzergruppe, Produkt (z. B. HEMS/BidiBox), grobe Kategorie, Priorität/SLA-Status soweit verfügbar, anonymisierte Problembeschreibung, dokumentierte Lösung, Eskalationsart und Zufriedenheitsfeedback falls vorhanden. Freitext und Anhänge besonders sorgfältig auf Personen- und Vertragsdaten prüfen.

### Kontrollen und Erfolgskriterien

- Datenschutz: Zweck, minimale Felder, Zugriff und Lösch-/Aufbewahrungsfrist festlegen.
- Qualität: Stichprobenprüfung von Zusammenfassungen, Kategorien und Lösungsvorschlägen.
- Sicherheit: Bei Risiko, Gewährleistung/Retoure, fehlendem Beleg oder Widerspruch keine Lösung als verlässlich ausgeben; Prüfung/Eskalation markieren.
- Wissensqualität: Problem, geprüfte Lösung, Geltungsbereich/Produktversion, Einschränkungen, anonymisierte Quelle und offene Fragen aufführen.
- Nutzen: Wiederholungsthemen, angenommene/abgelehnte Kandidaten, Wissenslücken und Review-Aufwand beobachten; Zielwerte nach Baseline festlegen.
- Externe Wirkung: im MVP keine Antwort an Kund:innen/Installateur:innen, keine Ticketänderung und keine ungeprüfte Veröffentlichung.

## 5. Supportprozess – Ticket von Eingang bis Rückmeldung

Geltungsbereich: Tickets von Endkund:innen oder Installateur:innen über support.mobilityhouse.com. Salesforce ist das Ticketsystem. Die Grafik soll den Ist-/Pilotablauf zeigen, nicht den langfristigen KI-Zielprozess.

1. Anfrage über support.mobilityhouse.com eröffnen; Salesforce erfasst die Anfrage als Ticket und ordnet Eingangsangaben/Anhänge zu.
2. 1st Level prüft Vollständigkeit und Dringlichkeit, klassifiziert Nutzergruppe sowie Produkt/Thema, priorisiert nach der festzulegenden Regel und routet an zuständige Queue oder Person.
3. Zuständige Support-Mitarbeitende untersuchen den Fall, nutzen freigegebenes Wissen und dokumentieren Befunde sowie Bearbeitung im Ticket.
4. Kann der Support sicher lösen, wird eine Antwort fachlich geprüft, über das Supportportal versendet und die Lösung dokumentiert. Bei fehlender Zuständigkeit oder weiterführenden Fragen wird fachlich eskaliert; der Support bleibt Ticketverantwortlicher.
5. ChargeLine BiDi/BidiBox: Fachfrage an die benannten Fachkontakte weitergeben (Namen/Erreichbarkeit vor operativer Nutzung bestätigen). HEMS: an Solar Manager über einen noch zu bestätigenden Kontakt- und Übergabeweg eskalieren. Außerhalb der Servicezeit erfolgt keine Bearbeitung oder Erreichbarkeit.
6. Fachsupport untersucht den Fall und gibt Befunde, Empfehlung und gegebenenfalls nächste Schritte an die Ticketverantwortlichen zurück; Support finalisiert und sendet die Kunden-/Installateurantwort.
7. Support dokumentiert Antwort, Lösung, Kategorie, Eskalation und Abschluss in Salesforce und kann nach Abschluss eine kurze, zielgruppengerechte Zufriedenheitsfrage stellen.
8. Getrennter Hintergrundpfad im MVP: Ein berechtigtes Teammitglied erstellt einen vereinbarten Export gelöster Fälle, anonymisiert ihn vor Übergabe und lässt den Agenten Themen/Wissenskandidaten strukturieren. Ergebnisse bleiben interne Entwürfe und werden durch eine Fachperson geprüft; keine Live-KI-Kommunikation mit Kund:innen oder Installateur:innen.

**SLA / Servicezeiten:** Montag bis Freitag, 09:00–17:00 Uhr, ausgenommen Feiertage. Samstags, sonntags, an Feiertagen und außerhalb dieses Fensters wird nicht gearbeitet und es besteht keine Erreichbarkeit. Ziel: Antwort innerhalb eines Arbeitstags bzw. 8 Supportstunden; die SLA-Zeit läuft nur während der Servicezeit und pausiert außerhalb davon. Pro Level beginnt eine eigene SLA-Zeit mit Eingang bei diesem Level.

## 6. Pilot-Installationskoordination – temporärer Bereitschaftsprozess

Für Pilotinstallationen von ChargeLine BiDi oder HEMS meldet der Installateur den vereinbarten Termin mindestens etwa eine Woche vorher per E-Mail an Katharina Wagner unter katharina.wagner.mobilityhouse.com (vom Nutzer so angegeben; Adresse vor Versand technisch verifizieren, da kein @ enthalten ist). Termine sind Montag bis Freitag innerhalb der Servicezeiten 09:00–17:00 Uhr, ausgenommen Feiertage.

1. Installateur meldet eine geplante ChargeLine-BiDi- oder HEMS-Pilotinstallation ungefähr eine Woche vorher per E-Mail an Katharina Wagner. Die konkrete E-Mail-Adresse ist vor Versand zu verifizieren, da die bisher angegebene Zeichenfolge kein @ enthält.
2. Katharina bzw. die koordinierende Person prüft die Meldung auf Produkt, Installationsort, gewünschten Termin und benötigte Unterstützung; fehlende Angaben werden innerhalb des Servicefensters nachgefragt.
3. Interne Abstimmung mit den betroffenen Fachpersonen: Termin und verfügbare Unterstützung bestätigen oder einen alternativen Termin abstimmen. Eine Ressourcenzusage gilt erst nach interner Bestätigung.
4. Installateur erhält die Terminbestätigung und den vereinbarten Kontakt-/Eskalationsweg. Termine liegen ausschließlich Montag bis Freitag, 09:00–17:00 Uhr, ausgenommen Feiertage; außerhalb dieser Zeit wird nicht gearbeitet und es besteht keine Erreichbarkeit.
5. Installation wird zum bestätigten Termin durchgeführt. Bei Fragen oder Problemen nutzt der Installateur den abgestimmten Eskalationsweg; verfügbare Fachressourcen unterstützen während der Servicezeit. Es wird keine individuelle Bereitschaft außerhalb des Servicefensters zugesagt.
6. Ergebnis, Fehlerursache, Lösung und offene Punkte dokumentieren; Erkenntnisse für Produkt-/Prozessverbesserung und Wissenserweiterung nutzen.

**Charakter und Zielbild:** Dieser manuelle Koordinationsprozess ist temporär und dient dem schnellen Lernen in Pilotprojekten. Perspektivisch ist eine individuelle Vorab-Bereitschaft pro Installation nicht skalierbar und soll entfallen. Ziel ist ein standardisierter Installations-/Supportprozess mit klarer Dokumentation, verfügbarem Wissen und normalem Eskalationsweg; ein konkreter Ersatzprozess ist noch zu definieren. Keine Ressourcenzusage ohne interne Bestätigung.

## 7. Offene Entscheidungen / nächste Schritte

- Launch-Datum/-Woche Januar 2027 und Verantwortliche für Launch-Abnahme bestätigen.
- Odoo-Zieltermin, Rolloutumfang und Abnahmekriterien präzisieren.
- Fachzuständigkeiten, Stellvertretung und erreichbare Eskalationswege für BidiBox/HEMS bestätigen.
- Retouren-/Gewährleistungsanforderungen für HEMS vervollständigen.
- Datenschutzverantwortliche, erlaubte KI-Umgebung, Exportfreigabe und Löschfrist bestätigen.
- Knowledge-Steward-Modell und Review-Takt bestimmen.
- Zufriedenheitsfrage und Auswertungszugriff für Kund:innen/Installateur:innen definieren.
- Pilot-Abdeckung/Vertretung, Rückmeldeweg und Kriterien zum Beenden des manuellen Bereitschaftsprozesses festlegen.
- Zielprozess nach Pilotphase definieren, der schnelle Hilfe ohne individuelle Vorab-Bereitschaft ermöglicht.

**Quelle des vereinfachten Ist-Prozesses:** Miro-Board „Operations & Service - EYOND HOME“; skizziert Supporteingang, Salesforce, Klassifizierung/Routing durch 1st Level, Bearbeitung, BidiBox-/HEMS-Eskalation, Rückmeldung und KI-Hintergrunddokumentation.
