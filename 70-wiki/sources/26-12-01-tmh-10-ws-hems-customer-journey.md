---
type: wiki
kind: source
id: 26-12-01-tmh-10-ws-hems-customer-journey
owner: orchestration
title: TMH 10 Workshop – HEMS-Customer-Journey mit Support und Smart Meter (Di 2026-12-01, 14:08)
updated: 2026-12-04
sources: ["[[20261201-quelle-tmh-10-workshop-hems-customer-journey-mit-support-und-smart-meter]]"]
---

# TMH 10 Workshop – HEMS-Customer-Journey mit Support und Smart Meter (Di 2026-12-01, 14:08)

- **Typ:** Transkript (hyperSPRINT-App-Export, Tag 2, Teamarbeit Operating Model / Support, ca. 70 Min.; Zeitstempel 2026-12-01 14:08:09)
- **Datum:** 2026-12-01 (Tag 2, Dienstag)
- **Beteiligte:** laut Text [[claudia-haepp]] (direkt angesprochen), Max ([[max-kirschning]] oder [[max-fassbender]], nicht eindeutig; Prototyp "Operations Autopilot" und "open code"), [[tabea-gruenbeck]] (Mittagessen mit Katrin), [[fabian-eisemann]] ("Feisi", nur zitiert), [[kathrin-rust]] ("Katrin", nur erwähnt), "Thomas" (nur erwähnt, vermutlich [[thomas-raffeiner]], unbestätigt), "André" (Smart-Meter-Parallelisierung, siehe Hinweis)
- **Raw:** [[20261201-quelle-tmh-10-workshop-hems-customer-journey-mit-support-und-smart-meter]]
- **Quellenqualität:** KI-Transkript ohne Sprecherlabels, stark verrauscht (Spracherkennung). Zuordnungen unten nur, wo der Text Namen nennt. Direkt vor dem Plenum um 15:15 ([[26-12-01-tmh-11-check-in-skizzen]]); die hier gezeigten Skizzen werden dort im Plenum vorgestellt.

## Zusammenfassung

Das Support-/Operating-Model-Team (zwei bis drei Personen mit Skizzen, plus Sprecher aus Operations und Marketing) stellt sich reihum seine Lösungsideen für Support und Operations des HEMS-Produkts vor. Zentrale Skizze: ein **Knowledge Layer** als Mittelpunkt, auf den Endkunde, Installateur und TMH(E) zugreifen, darunter ein Agentensystem **"Operations Autopilot"** (Telemetrie-, Hardware-, Ticket-Agent), oben **drei Dashboards** (Customer, Installer Network, TMH-Cockpit). Parallel diskutiert die Runde Kanäle (Portal zuerst, Hotline/Sprachbot als Fallback), Effizienz vor Kundennähe, NPS/Satisfaction, Installer-Hotline über Solar Manager, ein zusätzliches Support-Dashboard sowie einen Vorschlag zur **Parallelisierung von Smart-Meter-/wMSB-Prozess und Installation** (laut Sprecher bis zu sechs Wochen Ersparnis). Am Ende gibt es einen Ausblick auf eine Capability-Map mit KI-Potenzial und die Abstimmung, was im Plenum gezeigt wird.

## Neue Erkenntnisse

Aussagen sind Einzelmeinungen aus der Gruppe, keine TMHE-Position.

### Support-/Operations-Architektur (Skizze Max)
- Ziele: Mitarbeiter arbeiten möglichst effizient mit den Informationen, "wenn sie sie brauchen"; beim Kunden dasselbe, plus **schnelle Hilfe**. Prinzipien: "automate whenever we can", "thinking in skills", "no support need is the best support" (Sprecher unbekannt, Max zugeordnet über Kontext).
- **Knowledge Layer** (Verträge, Gesetzesänderungen, Assets, Schulungsmaterial, "ein komplettes Company"): der Aufbau läuft laut einem Sprecher bereits "bei einem anderen Thema" als größeres Projekt; eine weitere Person will ihre Inhalte nur noch andocken. Ticketing soll "wahrscheinlich in Zukunft bei **Odoo**" (ERP, wird eingeführt) laufen und integriert sein (Sprecher unbekannt, unbestätigt).
- **Operations Autopilot:** Beispiel Battery Fault: Telemetrie-Agent holt Daten, Hardware-Agent prüft, Ticket-Agent legt angereichertes Ticket an. Ziel: wenn das System läuft, "müssen wir nichts tun"; sonst Alert oder Selbstbehebung. Zusatzwünsche (andere Sprecher): Agentic Monitoring (laut Sprecherin das komplexeste und zunächst unwichtigste), Learning/Self-Improvement mit automatischer Doku, Support Intelligence/Analytics (Muster in Anfragen, z. B. unverständliche Rechnung), Workforce Management.
- **Drei Dashboards** ("Menschen mögen Visualisierung, keinen Chat"): (1) Customer Dashboard mit Assistant und Eskalation ("Get Help" mit vorbefülltem Ticket, z. B. Hybrid Converter), (2) Installer Network mit **Karte** (lokale vs. Netzausfälle), Kundenübersicht, Status, Hotline und Eskalation, (3) **TMH-Cockpit** mit mehr Details; im Plenum später ergänzt um Support/KPIs und NPS. Alles Weitere über Chat abfragbar.
- **Nachträge im Workshop:** Self-Service als Prinzip ergänzt; Inbound Support Channel (Autopilot-Hotline) für Endkunde und Installateur; Feedback Score, Vertragsbearbeitung, Troubleshooting-Guide, "Get Help"-Button; beim Installer Solar-Manager-Hotline und "Getting Started"-Guide; Smart-Meter-/wMSB-Schritt als geblockter Zustand mit Eskalation ("Escalate an Team", Demo-Content).

### Kanäle und Haltung zu Support
- **Endkunde:** alles, was ohne Anruf möglich ist, online/24h; Telefon "erwarte ich zum Schluss immer noch einen Menschen" (Sprecher unbekannt, Marketing-/Kundenperspektive). Ein anderer Sprecher: Entscheidung **Kundennähe versus Effizienz zugunsten Effizienz**, "weil wir wirtschaftlicher werden müssen"; E-Mails sollen automatisch aufs Portal zurückgeführt werden. Claudia hatte offenbar gesagt, sie lege bei einem Sprachbot sofort auf (Zitat im Text mit "du, Claudia"); Max' Gegenposition: Mit guter KI legt man nicht auf.
- **Zwei Cases** (Sprecherin, Prozess-Skizze): Endkunde geht ins Portal oder ruft an; Portal hat KI-Suche in der App, Self-Service für Vertragsdaten; 2nd/3rd Level; Voranalyse/Routing durch KI inkl. Zugriff auf Grafana und Solar Manager; Sprachagent mit Kritikalitäts-Einstufung (C1–C4) entscheidet zwischen Weiterleitung und "Ticket eingegangen, Rückruf in 24 Stunden".
- **Installateur** auf der Baustelle will keinen Chat-/Sprachbot, sondern **Hotline in Echtzeit**; keine großen Schulungen, "das Ding, was funktioniert, muss einfach sein"; Schulungsmaterial kurz und schnell greifbar. Hotline über **Solar Manager** (laut Tabea berichtet Katrin, die Hotline "läuft heiß"). Idee **Installer-Agent als Plugin** auf dem Rechner, der nach der Installation prüft und ein "Approve" gibt; Fehler werden gemeldet (Vorbild: Entlastung der Hotline).
- Frage an Solar Manager, ob das Kundenportal selbst gehostet wird oder über Solar Manager kommt, bleibt offen (Sprecherin unbekannt). Abhängigkeit vom Dienstleister und "Windows-System-Gefühl" des Bestandssystems werden beklagt (Name des Systems im Raw verstümmelt: "Dump").

### Ist-Zustand TMH laut Teilnehmern
- Eine Teilnehmerin (Sprecher unbekannt, Operations) hat **alle TMH-Hotlines** angerufen: bei einigen geht niemand ran, ein Kontaktformular "funktioniert gar nicht mehr". Ein **Support-Projekt** zur Kanalisierung startet. **14 E-Mail-Adressen** und **35 Kontaktformulare** laut Excel-Liste von Eingangskanälen.
- Split **Charging vs. Energy** bei TMH führt zu Silos ("Charging kocht sein Süppchen, Energy genauso"); 360-Grad-Kundensicht fehlt, Stromvertrag und Hardware in verschiedenen CRM-Systemen. Website ChargeLine BiDi/Privatkunden/Gewerbe wird als unübersichtlich beschrieben ("dasselbe bei E.ON"), das Kontaktformular verlange unnötige Pflichtfelder (Anrede, Adresse); Kundennummer und Name reichten.
- NPS/Customer Satisfaction wird bei TMH laut einem Sprecher "viel zu wenig und nicht richtig" getrackt; Satisfaction ist laut anderem Sprecher **schon in den OKRs** (Workshop mit den Leads) ([[20261130-quelle-firehorse-goal-cascade-okr]]).
- Produkt-Know-how intern "ganz wenig vorhanden"; Wunsch nach interner Produktschulung via Knowledge Layer.
- Installateur als erster Ansprechpartner: laut Aussage von [[fabian-eisemann]] (indirekt zitiert) rufen Kunden bei Störungen zuerst ihren Installateur an; deshalb solle das Installer-Dashboard auch Online-/Offline-Status zeigen (nicht nur der Installation dienen).

### Smart-Meter-/wMSB-Parallelisierung (Sprecher "André", nicht gesichert)
- Vorschlag: den **Smart-Meter-/wMSB-Prozess nicht hinten anhängen, sondern parallel zum VNB-Prozess und zur Installation anstoßen**. Rechnerisch spare das laut Sprecher "auf einen Schlag sechs Wochen", genannt auch "22 Wochen auf 16" (Zahl im Raw unsauber; unbestätigt). Nebeneffekt: Der Smart-Meter-Partner vor Ort kann früh Tests machen (z. B. Empfangsproblem, grob "25 %" im Raw, unbestätigt) und wirkt als Quality Check. Kostenrisiko sieht der Sprecher nicht. Restrisiko: ein Smart Meter, den man für die BiDi-Wallbox nicht nutzen kann ("Wahrscheinlichkeit überschaubar", Formulierung "Tennisproblem" im Raw, vermutlich Verhörer für Empfangs-/Technikproblem).
- **Rollen:** Der **VNB-Prozess liegt immer beim Installateur**, auch in OEM-Journeys (VW/Mercedes) oder im Installer-Sales-Funnel. Beim Antrag der BiDi-Station beim Netzbetreiber wird üblicherweise Zählersetzung/-tausch mit beantragt (Portalvorgang); der Installateur muss mit dem Kunden "wMSB" als Option wählen. Eine andere Person betont, dass geklärt sein muss, **wer den wMSB-Prozess anstößt**, sonst funktioniere die Journey "hundertprozentig nicht"; Leif habe am Vortag gesagt, [[spot-my-energy]] kümmere sich um Zählerbeantragung und Tarif ("der Installateur macht nur die Wallbox und den Energieteil"). Den Zähler braucht man laut Sprecher "nur für unser Produkt" (nicht zum E-Auto-Laden). Vgl. [[smart-meter-und-14a]], [[20261130-quelle-bidi-customer-journey-jumptech]].
- Hinweis zur Kundenkommunikation: Kunde kann sequenziell oder parallel wählen; "Testbase" laut Kontext Test-/Pilotphase (Wortlaut unsicher).

### Capability-Map und KI-Potenzial (Sprecher: Moderation, vermutlich Claudia, nicht gesichert)
- Ausblick: pro Journey-Schritt benötigte **Capabilities** (Beispiele: "Installateur-Zwilling" für Awareness, Co-branded Content mit Installateur, Steuerung der Eingangskanäle, OEM-Partner als Impuls), mit roten/grünen Punkten für Lücken und Bewertung von **KI-Potenzial** (Expertenschätzung, nicht validiert). Die Runde stuft das für das HEMS-Produkt als nachrangig ein, "grundsätzlich super wichtig für TMH/TMHE", aber "zwei verschiedene Übungen"; wird im Plenum nicht gezeigt.
- Forderung/Anregung: **KI-Transformationsteam** wandert von Abteilung zu Abteilung, mit Business-Bereich als Partner; Zweifel, ob die aktuellen Ressourcen genügen; Idee, Studierende/Praktikanten einzusetzen.

## Entscheidungen / Zusagen

- Keine formellen Beschlüsse. Absprache für das Plenum (ca. 8–10 Minuten): Die Operating-Model-Lösung (Max) wird gezeigt, ergänzt um Self-Service, Support-Kanal/Hotline, Feedback/NPS und die Parallelisierungs-Skizze; die End-to-End-/Capability-Übung wird nur erwähnt ("Ausblick"). Das Produkt-Team beginnt im Plenum.
- Max legt eine **Wissensbibliothek** an (Artefakte aus der hyperSPRINT-App herunterladen und in die Entwicklungsumgebung laden, Open Code), damit das Team lokal damit arbeiten kann.
- Support-Dashboard als eigener Tab oder Teil des TMH-Cockpits: **offen** (zwei Meinungen, keine Resolution).

## Offene Punkte

- Wer stößt den wMSB-/Smart-Meter-Prozess an (Installateur oder TMHE), und gilt die Parallelisierung für Installer-Sales und OEM gleichermaßen?
- Wer hostet das Kundenportal (TMHE oder Solar Manager)? Wie wird die Abhängigkeit vom bestehenden Dienstleister (Self-Service für Vertragsdaten) aufgelöst?
- Bleiben Chat-/Sprachbot-Fallbacks (Weiterleitung vs. Rückruf-Ansage) bei Kritikalität C1–C4 so?
- Wie viel Aufwand ist der Knowledge Layer realistisch, und was ist bis Ende Januar nötig?
- Zahlen zur Zeitersparnis (6 Wochen, 22 auf 16 Wochen) prüfen.

## Erwähnenswerte Zitate

- "Menschen mögen Visualisierung und keinen Chat." (Sprecher unbekannt, vermutlich Max; Begründung der drei Dashboards)
- "Kundennähe versus Effizienz und ich habe mich für Effizienz entschieden, weil wir wirtschaftlicher werden müssen." (Sprecher unbekannt)
- "Wir haben 14 E-Mail-Adressen … [und] 35 Kontaktformulare." (Sprecher unbekannt, zu den Eingangskanälen)
- "Der VNB-Prozess ist immer Sache des Installateurs, egal ob wir eine OEM-Journey … oder … Installer Sales Funnel haben." (Sprecher unbekannt, nicht gesichert André)

## Betroffene Seiten

[[installateur-kanal]], [[smart-meter-und-14a]], [[hems]], [[bidirektionales-laden]], [[solarmanager]], [[spot-my-energy]], [[jumptech]], [[metrify]], [[firehorse]], [[20261130-quelle-bidi-customer-journey-jumptech]], [[26-12-01-tmh-11-check-in-skizzen]], [[26-12-01-installer-ideen-1214]], [[26-12-01-installer-journey-1356]], [[hypotheses]], [[open-questions]], [[wiki-glossar]]
