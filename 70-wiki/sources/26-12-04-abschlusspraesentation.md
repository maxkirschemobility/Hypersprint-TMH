---
type: wiki
kind: source
id: 26-12-04-abschlusspraesentation
owner: orchestration
title: Abschlusspräsentation hyperSPRINT (Fr 2026-12-04) – Ergebnisse, Operations, Roadmap, eyond Tribe
updated: 2026-12-04
sources: ["[[20261204-quelle-abschlusspraesentation]]"]
---

# Abschlusspräsentation hyperSPRINT (Fr 2026-12-04)

- **Typ:** Transkript (Management-/Company-Präsentation am letzten Sprint-Tag, Live-Demos, Schlussrunde)
- **Datum:** 2026-12-04 (laut Plan Management-Präsentation 14:00, [[26-12-03-tmh-25-26-praesentationsplanung]]; Uhrzeit im Transkript nicht genannt)
- **Beteiligte (bestätigt von [[kaethe]]):** [[chris]] (Moderator), [[niklas-hemberger]] (Ausblick/Tribe), [[katharina-wagner]] (Operations), [[thomas-raffeiner]] (Schlusskompliment). **Aus dem Transkript zugeordnet:** [[sabrina]] (Installer-Landingpage), [[matthias-suttner]] (Portal/Feedback, nur Vorname im Transkript, vermutet). **Unbekannt:** SPEAKER_00 (Intro-Text, Ich-Form der KI-Agenten), SPEAKER_08 (Customer Journey), SPEAKER_07 (Roadmap, vermutlich [[valentin-kunkel]], da von Chris angekündigt), SPEAKER_06 (Schlussrunde, vermutlich "Christian"), kurze Zwischenrufe SPEAKER_02/03/04.
- **Raw:** [[20261204-quelle-abschlusspraesentation]]

## Zusammenfassung

Abschlussveranstaltung der Sprint-Woche vor TMHE-Mitarbeitenden. Nach einem Eingangs-Impuls (Ich-Form der KI-Agenten: Autarkie ist der Einstieg, Ersparnis der Abschluss, Arbeitshypothese Marke eyond, im Januar live) erklärt Chris die Arbeitsweise (Zellen aus Menschen und KI, Mo/Di Kontext, Mi umsetzen, Do prototypisieren, Fr mit zehn echten Menschen validieren). Danach drei Ergebnisbereiche: (1) Customer Journey/Offering (Landingpage und Rechner für Mercedes-Wartelistenkunden), (2) Installer Journey (Landingpage, Registrierung, Partnerportal, Lead-Ansicht mit Kompatibilitätscheck), (3) Operations/Support (KI-Agenten, SLA, Prozesslandkarte). Es folgen die Roadmap bis Q4 (Ziel "ready for order" 31.01.), die künftige Organisation als eyond Tribe mit sechs Squads und Enablement-/Kommunikationsfragen. In der Schlussrunde loben Thomas (CEO) und ein weiterer Teilnehmer den Sprint.

## Neue Erkenntnisse

Aussagen sind Präsentationsaussagen der Teams, kein TMHE-Managemententscheid.

### Validierung (Freitag)
- **Gesamt:** "zehn echte Menschen" validiert (Chris), davon fünf Kunden (SPEAKER_08: "von den fünf") und Installateure (Matthias: "alle Interviewpartner"), vgl. [[26-12-04-kundeninterview-thorsten]], [[26-12-04-kundeninterview-philipp]], [[26-12-04-installateur-interview-portal]].
- **Autarkie ist der Opener, Ersparnis der Closer** (SPEAKER_08, bestätigt von SPEAKER_06 und SPEAKER_00); Euro- oder kWh-Wert der Ersparnis ist "sehr ausschlaggebend", bevor jemand weiterhandelt. Stützt H24, H62.
- Interesse an bidirektionalem Laden "relativ hoch", **wiederkehrende Fragen:** Kompatibilität über mehrere Marken, zwei E-Autos (beide anschließbar? zwei Boni?), Leasing-/Dienstwagenwechsel (SPEAKER_08, SPEAKER_00). Deckt sich mit [[26-12-04-kundeninterview-thorsten]] (Leasing) und Philipp (zwei Fahrzeuge).
- Kommunikations-Nachbesserung ("maximal zwei Tage") für Landingpage geplant; eher UX/Darstellung der Bonus-Zusammensetzung ([[bonuslogik]]).

### Customer Journey (SPEAKER_08)
- **Zielgruppe:** bestehende Mercedes-Benz-Interessenten, Warteliste **ca. 500** (Kommunikation und Rechner nur für Mercedes-Fahrzeuge); Ziel der Landingpage: Leads mit Daten gewinnen ([[26-12-03-tmh-20-mercedes-konfigurator]], [[oem-kanal]]).
- **Bundle aus drei Komponenten:** Energiemanager, BD-Box (ChargeLine BD), Tarif; Erklärvideo ("kam sehr gut an"); Rechner mit Autarkiegrad (einem Tester war der Wert höher vermutet, "deutlich weniger"), Amortisation (Message: unter fünf Jahren; "semi-semi" angekommen, soll prominenter werden), Wechselzeitpunkt (nächste sechs Monate, Smart Meter ja/nein).
- **Preis erstmals sichtbar:** von fünf Testern waren zwei mit dem Preis der ChargeLine BD einverstanden, einer fand ihn zu teuer, zwei waren am Produkt nicht interessiert; beim HEMS ähnlich; einzelne würden einen **teureren Energiemanager bei günstigerer BD-Box** akzeptieren (SPEAKER_08). Quelle der Preise nicht genannt.
- **Drei CTAs:** Angebot beim eigenen Installateur holen / TMH beauftragt einen Installateur / in Ruhe nachrechnen; bei den ersten beiden werden E-Mail-Adresse und alle eingegebenen Daten gespeichert und an die Installer Journey übergeben.
- "Shift to the app" (Produkt/App statt reinem Produkt) erwähnt, sprachlich unklar (Transkript stark gestört).

### Installer Journey und Portal (Sabrina, Matthias)
- Landingpage: ähnlich der Kunden-Landingpage; **keine Preise vor Anmeldung** (Preise erst als Partner), **Kompatibilitätscheck hinter der Anmeldeschranke**; "Partnerschaft kostenlos" soll stärker herausgestellt werden (Feedback) (Sabrina).
- Ausblick: Installer-App, verknüpft mit Account, die Daten der Inbetriebnahme ins Portal zurückspielt; zusammen mit [[solarmanager]] geplant, Journey derzeit ausgeklammert (Sabrina; "Eon-Home-App" = eyond Home, siehe [[wiki-glossar]]).
- Registrierung mit Erfahrungsangaben und Gewerbeschein-Upload, manuelle Prüfung/Freischaltung; Trainings (Videos) als Qualifizierung vor Verkauf und Lead-Erhalt; Begleitung beim ersten Projekt "auf Wunsch gemeinsam" (positiv bewertet) (Matthias).
- Lead-Ansicht: externer Endkundenlead kommt vorbefüllt (Daten aus dem Kundenrechner); Installateur ergänzt fehlende Angaben (z. B. Wechselrichter, evtl. per Typenschild-Foto). Empfehlung "BD-Wallbox plus Energiemanager", **Endkundenpreis 3.780 €**; Variante nur eyond Home: Ersparnis **483 €/Jahr**, Amortisation **knapp 8 Jahre**; mit eyond-Stromtarif **unter 5 Jahre**, **+300 €/Jahr**; PDF für das "Küchentischgespräch"; Kommunikationshilfen (Smart Meter, MiSpeL), Inbetriebnahme-Dokumentation, Absprung in den Partnershop (Matthias). Der Test-Leadinhalt ist ein Demo-Datensatz.
- **Feedback der Installateure** (Matthias): Lead-Vermittlung hoch geschätzt ("Partnerschaft auf Augenhöhe"), Kompatibilitätscheck enorm wichtig und muss richtig und breit sein, Simulationen/Ergebnisse für den Kunden = Mehrwert. **Solar Manager als Marke herausstellen**, weil im Markt bekannt; ein neues HEMS kann verunsichern. Kritik: Kompatibilität im Bestand (Alter der Geräte, "SMA ist nicht gleich SMA"), Preise/Margen (hohe Erwartung), **Abos (monatliche/jährliche HEMS-Kosten) schwer vermittelbar**, vereinzelt Gebietsschutz bei der Lead-Weitergabe, kein Drittangebot sein wollen. Produktschulung und Unterstützung bei der Erstinstallation werden geschätzt.
- Chris: die Installateure "würden alle mit uns starten, schon im Januar" (Wertung, nicht durch Verträge belegt).

### Operations/Support (Katharina)
- Leitgedanke "der beste Support ist der, den man nicht braucht"; qualifizierte Erstrückmeldung binnen 8 Stunden, Lösung in 2–3 Werktagen als Zielkorridor, bestätigt [[operating-model-support]].
- Prozesslandkarte (ab Kommunikationsstart/Produktlaunch vs. Zielbild nach "ODU/ODO" = vermutlich Odoo, siehe [[wiki-glossar]]), BPMN-Diagramme verlinkt, Must-haves für den Go-Live definiert.
- **Vier KI-Agenten:** Service Analyst (Tickets sichten, dokumentieren, kategorisieren nach HEMS/BiDi-Charger/Tarif/Sonstiges, FAQ in Confluence), Challenger (hinterfragt Analyst, flaggt Widersprüche, Mensch prüft; Mensch-Schritt später vielleicht entbehrlich), Briefing-Agent (jeden Freitag E-Mail mit Ticketaufkommen, Bearbeitungszeit, Trends, Verbesserungsvorschlägen an das Produkt), Installation Analyst (Wissensdatenbank aus Pilotinstallationen).
- Beispiel-Briefing (Demo, vermutlich synthetische Daten, unbestätigt): 41 geschlossen, 23 offen, Ø Rückmeldung 5,4 h; Produkt/Kompatibilität mit höherem Aufwand. Pilotphase: Menschen lösen, Agenten erfassen im Hintergrund; später Lösungsvorschläge durch Agenten, Odoo.
- "Im Januar lieferfähig" (Chris); Crashkurs "wie man Agenten baut" mit Max geplant (Katharina), vgl. [[max-kirschning]].

### Roadmap (SPEAKER_07, vermutlich Valentin)
- **Fokus 31.01. "ready for sales", besser "ready for order"**: 31.01.2027 ist ein Sonntag, also faktisch Montag (01.02.); ein Installateur kann die ChargeLine BD bestellen, der Kunde sich bis zum Energietarif durchklicken und abschließen; **Deutschland zuerst**, Schweiz/Österreich folgen.
- **Q1:** Ende-zu-Ende validieren (erste Kunden, erste Installationen), Vertrieb wird nicht gebremst. **Q2:** TAM vergrößern (mehr E-Autos/Marken, Tarif-Upgrade auf Solar Manager u. a.), outcomegetrieben; vermutlich **drei bis fünf Kunden mit ausgezahltem Flexbonus**, manuell abwickelbar; Trading-Anbindung dauert in Deutschland trotzdem zwei bis drei Monate bis live. **Q3:** Operational Improvements/Automatisierung. **Q4:** MiSpeL integriert, Einspeisen, "ready for scale", danach Produktiterationszyklus ([[roadmap-und-tribe]], [[mispel]]).

### eyond Tribe und Zusammenarbeit (Niklas)
- Tribe mit **sechs Squads**, Lernprinzip **"agentic first"** (Agent als Unterstützer/Challenger oder übernimmt die Aufgabe, Mensch validiert):
  1. **Awareness & Creative Studio** (Awareness neu ergänzt; Leadvorschlag "Babi" — vermutlich Fabi, [[fabi-schaefer]], unbestätigt).
  2. **Customer Journey** (von Awareness-Übergabe bis Nutzung, Touchpoints zu Installateuren; Lead [[lars-lubatschowski]]).
  3. **Commercial Offering** (Bündel, Preis, Cashflow/GuV; Lead: **B2C Product Lead, Stelle ausgeschrieben, nicht besetzt**). Begründung: Installateure und Kunden schreckt die hohe Einmalzahlung (Ladestation); Kosten in den laufenden Betrieb zu verlagern hat Cashflow-/GuV-Effekte.
  4. **Installer & Multiplier** (auch weitere Sales-Partner, z. B. **Fertighausbauer: mindestens drei wollen "morgen unterschreiben"**, unbestätigt).
  5. **Product Building** (ersetzt nicht das Produktmanagement; Charger, Solar-Manager-Kooperation, Flex Engine; Vertreter "Nico", Rolle unbestätigt).
  6. **Customer Excellence** (Operations plus Gesamtbetrachtung; **Customer Passport**: zentraler digitaler Ort für Assets, Tarife, Wechselzeitpunkt des Stromvertrags, um Nurturing vor dem Wechseldatum zu ermöglichen; vgl. H61).
- Leads sind Vorschläge; Rollen können sich ändern, Gespräche folgen nächste Woche. **Management Steering: Valentin, Frank und Niklas**, zunächst aktiv, danach on demand; Daily der Leads. Vor Ort arbeiten (z. B. Di–Do), **Workshop-Zone im zweiten Stock** mit Büros je Squad und "Escape Area" für Lead-Entscheidungen.
- **Enablement ist der Engpass** (Ampel noch nicht grün): viele haben noch keinen Agenten gebaut; Max und Team sorgen für Enablement; Business sammelt Anforderungen, iteriert, schärft; Builder (KI/Agenten) setzen um; die Schnittstelle muss noch geschärft werden.
- **Kommunikation:** Gefahr "ihr sprintet, wir nicht"; Firehorse-Workshop ([[firehorse]]) für den Transfer, ein kurzer **Sprint-Video** nächste Woche (nach Vorbild des Tag-1-Podcasts), Unterstützung durch Stefan ([[stefan-morscher]]).

### Schlussrunde
- **Thomas (CEO):** war in der Woche nicht dabei (Familien-/Hofgründe genannt), lobt den Beweis, wie KI und Menschen zusammenarbeiten ("nicht entweder oder"), will "jeden Tag nachfragen". Wertung, kein Entscheid.
- **SPEAKER_06:** früher als Hardware-/Software-Produkt vertriebenes Lade-Energiemanagement war "wahrscheinlich der falsche Ansatz"; Richtung **Lösung statt Produkt**; bezieht sich auf die Aussage von Lars Ziegenbein (Montag) "es muss einfach sein" ([[26-11-30-hypersprint-montag-nachmittag]]). Operations-KI-Agenten beeindruckten am meisten.

### Widersprüche und Spannungen
- **Solar Manager sichtbar vs. verdeckt:** Installateure empfehlen, die Marke Solar Manager als Vertrauensanker hervorzuheben (Matthias, Feedback); die Markenhypothese eyond will Solarmanager dem Endkunden nicht nennen ([[marke-eyond]], [[26-12-03-tmh-20-mercedes-konfigurator]]). Ausdrücklich nur für die Installateur-Seite relevant, aber noch nicht entschieden.
- **Preis und Abo:** Installateure sehen HEMS-Abos als schwer vermittelbar, Commercial Offering will Kosten gerade ins laufende Entgelt verlagern. Kundentests: Preis fair vs. zu hoch (H69, H79).
- **Steering-Besetzung:** [[roadmap-und-tribe]] nannte bisher "Valentin plus ein weiterer Sprecher"; hier Valentin, Frank, Niklas.

## Offene Punkte
- Squad-Leads und Teamzuschnitt sind Vorschläge, Gespräche nächste Woche; **B2C Product Lead** nicht besetzt.
- Sprecher SPEAKER_00, _07, _08, _06 bestätigen (Vorschläge siehe Abschnitt Beteiligte); "Babi" und "Nico" klären.
- Solar-Manager-Sichtbarkeit gegenüber Installateuren entscheiden.
- Fertighausbauer/Sales-Partner: Namen, Stand der Verträge ("morgen unterschreiben" unbestätigt).
- Kosten in den laufenden Betrieb verlagern (Miete/Abo) vs. Installateurkritik an Abos.
- Enablement-Plan (Max/Team), Sprint-Video, Firehorse-Workshop-Termin.
- Demo-Zahlen (3.780 €, 483 €, 300 €, 41/23/5,4 h) mit Quelle belegen; im Transkript nur gesprochen, keine Folien.
- Folien/Video zur Präsentation liegen nicht vor (ggf. im App-Export Day 5).

## Kernpunkte
- Autarkie öffnet, Ersparnis schließt; Preis und Herleitung bleiben die Hürde.
- Drei Ergebnisse: Kunden-Landingpage/Rechner (Mercedes-Warteliste), Installer-Portal, KI-gestützter Support.
- Ziel 31.01. "ready for order", DE zuerst; Q1 validieren, Q2 TAM, Q3 Ops, Q4 Scale.
- eyond Tribe mit sechs Squads, agentic first, Enablement als Engpass.

## Entscheidungen / Zusagen
- Keine formalen Entscheidungen; Zusagen/Absichten: Januar lieferfähig (Ops, Chris/Katharina), Squad-Gespräche nächste Woche, Sprint-Video nächste Woche, Thomas will täglich nachfragen.

## Offene Fragen
Siehe [[open-questions]] (Abschnitt Abschlusspräsentation).

## Erwähnenswerte Zitate
- "Der Autarke ist der Opener und die Ersparnis ist der Closer." (SPEAKER_06, wiedergebend, Sprint-Team)
- "Der beste Support ist der, den man nicht braucht." ([[katharina-wagner]])
- "Agentic first." ([[niklas-hemberger]])
- "Weg vom Produkt und hin zur Lösung." (SPEAKER_06)

## Betroffene Seiten
[[roadmap-und-tribe]], [[operating-model-support]], [[marke-eyond]], [[bonuslogik]], [[installateur-kanal]], [[oem-kanal]], [[hypotheses]], [[open-questions]], [[wiki-glossar]], [[wiki-overview]], [[wiki-index]]
