---
type: wiki
kind: source
id: 26-11-30-hypersprint-montag-vormittag
owner: orchestration
title: hyperSPRINT Tag 1 (Mo 2026-11-30), Vormittag
updated: 2026-11-30
sources: ["[[20261130-quelle-hypersprint-montag-vormittag-miro.pdf]]", "[[20261130-quelle-hypersprint-montag-vormittag]]"]
---

# hyperSPRINT Tag 1 (Mo 2026-11-30), Vormittag

- **Typ:** Transkript (Sprint-Auftakt, Präsenz, Mikrofone je Person)
- **Datum:** 2026-11-30, ca. 10:00–13:00 (Mittagspause folgt, Experteninterviews ab 14:00)
- **Beteiligte TMHE:** [[stefan-morscher]], [[niklas-hemberger]], [[valentin-kunkel]], [[frank-schwennemann]], [[tabea-gruenbeck]], [[lars-lubatschowski]], [[max-kirschning]], [[michael-hogebom]] ("Michi"), [[katharina-wagner]], [[emma-kochan]], [[andre-meining]], [[david-tmhe]], [[matthias-suttner]], [[fabian-eisemann]], [[cihan]], [[sabrina]], [[fabi-schaefer]], [[fabian-doeppler]]
- **Beteiligte iteratec / extern:** [[chris]] (Facilitator), [[kaethe]] (Builder), [[andi-strafner]], [[claudia-haepp]] (berät TMHE); KI-Agentin Athena (Video), KI-Podcast "Agent-Briefing"
- **Raw:** [[20261130-quelle-hypersprint-montag-vormittag]]; Miro-PDF `...-miro.pdf` im selben Ordner (siehe Nachtrag)

## Zusammenfassung

Auftakt des [[hypersprint]] ("Map Day"). [[chris]] erklärt Rhythmus, Spielregeln und die Aufzeichnung für die Agenten; alle ca. 22 Teilnehmenden stellen sich mit künftiger Rolle und "Superpower" vor. Danach: Athena-Video (Sprintauftrag), KI-generierter Podcast als "Agent-Briefing" (was die Agenten aus den Vorbereitungsunterlagen verstanden haben) und eine Korrekturrunde des Teams zum Briefing. [[valentin-kunkel]] gibt den Produkt-Impuls (Warum B2C jetzt, Produkte, Zeitplan). Chris zeigt eine KI-generierte Capability Map als Denkanstoß und lässt dann gemeinsam die "Landkarte" der Sprint-Themen bauen (Stakeholder, Customer Journey, Installer Journey, Operating Model, Offering/Brand, Viability). Zum Schluss Vorbereitung der Nachmittagsinterviews. Entscheidungen werden bewusst vertagt (Einkaufsweg, Human-/Agent-Line, Produktumfang).

## Neue Erkenntnisse

Alle Aussagen mit Sprecher; einzelne Personen vertreten keine TMHE-Position.

### Sprintrahmen und Arbeitsweise (Chris)
- Rhythmus täglich 10–13 und 14–17 Uhr; ab Dienstag Arbeitsgruppen, die immer wieder zusammenkommen. Gemeinsames Essen am Mittwoch (Plan, unsicher). Tagesmotto laut Athena: Di sketchen, Mi entscheiden, Do bauen, Fr validieren.
- Eine **Human Line / Agent Line** (was dürfen Agenten, was nicht; auch Frage nach Endkundendaten, [[lars-lubatschowski]]) wird erst **Mittwoch** gezogen, bewusst nicht vorher. Donnerstag Resilienzfrage (Plan B bei Modellausfall).
- Aufzeichnung: Einverständnis eingeholt (kein Widerspruch), Transkription mit eigenen Modellen in Azure bzw. Claude Code; Chris nimmt lokal parallel auf; Arbeitsgruppen müssen selbst aufnehmen und Transkripte abgeben.
- Chris will schon während des Tages Agenten einen "Zero-Shot"-Erstwurf der Lösung bauen lassen; ein TMHE-Teilnehmer (Sprecher unklar) zeigte einen ersten Entwurf, Ablage in der Hypersprint-App.
- Capability Map (Chris, KI-generiert für TMHE): Kernprozesse "Haushalte gewinnen und beraten, Installateurnetz führen, Systeme anbinden und betreiben, Energie liefern und abrechnen, Flexibilität vermarkten, Kunden betreuen und halten"; pro Zelle Schieberegler Mensch/Agent. Nur Inspiration, möglicherweise Wochenaufgabe.
- Offene Haltung zu KI: [[niklas-hemberger]] war zunächst skeptisch gegenüber KI-Telefonagenten (CEO-Idee, Leads qualifizieren), nach dem Wochenende offener.

### Athena-Auftrag (Video, KI-generiert)
Challenge: Wie wächst TMHE vom V2G-Player über OEMs zum erfolgreichen Flex-Player, der Hausbesitzer direkt und über Installateure erreicht? Freitag: kompletter Marktauftritt von eyond Home (Charger, Energy Management, Tarif als ein Angebot), Journey von Erstkontakt bis Service, Installateur-Kanal, Rollen/Prozesse/Arbeitsweise, testbar mit echten Kunden und Installateuren, danach Management-Support für den Launch. Nachmittag 14–16 Experten, 16 Uhr Target und Workstreams (Direktkunden, Installateur, AI-native Operating Model).

### Korrekturen am Agent-Briefing (Team)
Das Briefing stützte sich auf die Vorbereitungsdokumente; das Team korrigierte:
- **V1G vs. V2G ("H1G/H2G"):** [[frank-schwennemann]]: Sprint-Frage, welche Lösung gebaut wird. Nur Bezug flexibilisieren (ohne Einspeisung): heute regulatorisch machbar, nur iMSys nötig, keine [[mispel]]-Umsetzung, "morgen am Markt" mit den Systemen der Netzbetreiber. Einspeisung aus Speicher/Auto: braucht komplette MiSpeL-Umsetzung, laut Frank "frühestens Mitte des Jahres, Oktober" bei einem Teil der Netzbetreiber (Jahr im Transkript unklar; Niklas nannte früher Ende 2027, [[26-11-17-prep-meeting]]); große DSOs sagen laut Frank, im Oktober sei es nicht anbietbar. Niklas: H2G ist das **Flagship** (Fahrzeug als Asset, USP), H1G die Warte-/Einstiegsstufe. Frank: Wartezeit nicht beeinflussbar, klar erklären.
- **Smart Meter:** Frank: iMSys klappt laut Markt inzwischen in ca. 6 Wochen, nicht überbetonen. Valentin: bei seinen Stadtwerken Termin binnen 3 Wochen nach Anfrage. [[tabea-gruenbeck]]: Smart-Meter-Partner wurde gewechselt (vorher Blue Metering, jetzt [[metrify]]); das "1,5 Jahre"-Feedback ist vermutlich veraltet (Frage). [[cihan]]: 6 % ist nicht die Zielgruppe, Kunden können parallel beantragen. [[matthias-suttner]]: Markt nicht einschränken, jedem verkaufen (Hardware bewirtschaften). [[claudia-haepp]]: "den idealen Kunden schaffen", Smart Meter in die Journey einbauen. Niklas: ca. 50 % der Kundinnen und Kunden haben einen, viele verwechseln Display/Blinken mit Smart Meter, Journey muss das klären.
- **Heimspeicher und Wärmepumpe fehlten** im Briefing (Frank): Wert der Kombination Speicher + Auto erklären; die Wärmepumpe ist laut eigenen Simulationen großer Hebel, besonders bei V1G. Valentin: "Zielprodukt ist das Haus"; das Auto kann Türöffner sein. Claudia: V2Home/Wärmepumpe kam in den hochgeladenen Dokumenten kaum vor (Materiallücke).
- **Batterie und Individualisierung:** Valentin: Batterieängste adressieren, aber durch OEM-Kooperationen garantiert, daher "als gegeben" ansetzen; Kunden wissen mehr über Verbrauch/PV als gedacht, "pauschal" kann reichen. **Gegenposition** Lars: Techies erkennen ein pauschales hochgerechnetes Angebot als Red Flag, wollen sich mit hoher Konfidenz zu einem präzisen Angebot durchklicken; Rechner für Kompatibilität/Ersparnis sinnvoll. Siehe [[open-questions]].
- **Leasing:** Niklas: OEM-Integration technisch gelöst, **Leasing kommerziell nicht**; Leasinggeber kennen B2G kaum; Konzepte wie virtuelle Meilen noch nicht auf deren Schirm; Kunden fragen danach.
- **Kommunikation:** Valentin: intern "Solarmanager-Lösung", für den Kunden eine TMH-Lösung, Solarmanager raus aus der Kundenansprache; später (Impuls) differenziert: Name des HEMS ist "to be defined", es heißt nicht "Solar Manager HEMS", "geliefert von Solar Manager" kann man Installateuren gegenüber sagen. Er will, dass der Sprint den HEMS-Namen festlegt.
- **Preise (aktualisiert):** Cihan: Briefing-Preise (3.000–4.000 €, "4000 aufwärts") veraltet. Niklas: ChargeLine BiDi im eigenen Verkauf **2.999 € brutto Endkunde**; Installateure erhalten Einkaufspreis, TMHE darf den Endpreis als Hersteller nicht vorgeben (Marge im Installateur-Preis).
- **OEM-Subventionen (Niklas):** Zwei OEM-Partner, Mercedes-Benz und Elli (VW-Konzern). **Mercedes:** 1.000 € einmalig als Kickback bei **Abschluss des Energietarifs** (Listenpreis bleibt 2.999 €). **Elli:** subventioniert direkt den Preis, Ladestation **1.995 € brutto**, gerade per Press Release; Bedingungen (limitiert auf erste ca. 500 Kunden? an Stromvertrag gebunden?) unbekannt. TMHE braucht eine gute Antwort für Kunden und Installateure.
- **OEM-Abgrenzung (Niklas):** Mercedes-B2G-Produkt richtet sich an Kunden **ohne PV**; für Kunden mit PV/Speicher hat Mercedes kein eigenes Home-Produkt, sie kommen per **Referral** zu TMHE. Elli will selbst ein Home-Produkt: TMHE darf Elli-Kunden nicht aktiv ansprechen, obwohl die Ladestation mit allen VW-Fahrzeugen kompatibel ist; Leitplanke: B2B-Partner nicht gefährden.
- **Offenheit/Standards:** Valentin: Ladestation basiert auf offenen Standards, alle OEMs haben sich committed, EU-Regulierung kommt; BMW hat noch Lock-in, Ford nutzt den Standard voll; nächste 2–3 Jahre Early-Mover-Markt. Niklas: kein komplett offenes System, Early Mover mit OpenWB/Loxone werden nicht erreicht; Antwort nötig. Lars: Brownfield-Ansatz, ca. 90 % der Assets in Deutschland kompatibel (Quelle unbestätigt, vgl. [[solarmanager]]).
- **Wartestufe (Valentin):** Dauer vom Verteilnetzbetreiber abhängig, unbekannt. Ziel: Kunde merkt es kaum; Vergütungsabschlag ca. 30 % (Valentin; von Käthe als richtig verstanden bestätigt), weil nicht eingespeist werden darf; technisch voll ausgestattet inkl. V2H und Speicher-to-Home, nur ohne Einspeisung.
- **Fabian Döppler:** Hypothesen aus Claude/Google-Scholar-Recherche (lädt sie später in den Kontext): Funktion "Ad-hoc-Laden"/Kunde behält Hoheit über die Batterie klar herausstellen, Autarkie, "E-Auto-Interessierte teilnahmebereiter als Besitzer" (nur Hypothese).

### Produkt-Impuls (Valentin)
- **Nordstern:** von Fahrzeug- auf Gesamthaus-Optimierung (Gebäude, Speicher, Wärmepumpe); erstes Produkt "Home Grid Integration"; Mercedes gab laut Valentin letzte Woche grünes Licht (Wortlaut unklar, siehe [[nordstern]]).
- **Warum B2C jetzt:** OEMs skalieren zu langsam (seit drei Monaten ein Produkt mit Mercedes am Markt, **kein einziger Abschluss**); Utility-Partner langsam (British Gas: ca. 2,5 Jahre Vertragsverhandlung); EV-Absatz, Smart Meter verfügbar, Stromsteuer soll so weit sinken, dass sie quasi entfällt (Aussage, unbestätigt, vgl. [[bidi-steuern-und-netzentgelte]]), Run auf PV, Stress mit dynamischen Tarifen; Mercedes-Leads kommen ohne eigenes Marketing. Bisher knapp 1000 Kunden ([[ladestrom]]).
- **Produkte:** ChargeLine BiDi (Listenpreis laut Folie unleserlich im Transkript), HEMS "Größenordnung 699 €" (Frage aus dem Raum, ob man Solarmanager unterbieten und Elektriker-Marge wegnehmen soll), HEMS als Extra-Hardware/Hutschiene, später in die Ladestation integriert (dann günstiger); Tarif: eyond Drive am Markt, einzelne Abschlüsse, Preisanpassung nötig. B2G (Mercedes) ist nicht Sprint-Scope; Wachstumsfokus ist eyond Home.
- **Zeitplan (Valentin):** Seit Freitag (2026-11-27) darf TMHE die ChargeLine BiDi im Mercedes-Kontext verkaufen (live); Elli hoffentlich diese Woche (Installationscheck startet); eigene B2C-Produkte "dotted" Reseller-Go-live im **Januar**; bis **15.2.** soll alles stehen, dass ein Energietarif **verknüpft** werden kann und ein Payout fließt (bewusst "verknüpfen"; technisches Versprechen noch nicht komplett). Komplette Solarmanager-Integration der Box plus Solarmanager für andere Boxen/ohne Box. "Sehr ambitioniert."
- **App-Begriff ([[david-tmhe]], Valentin):** Mit "App" ist die Onboarding-Applikation gemeint, nicht die native Nutzungs-App (Valentin); Chris: wir brauchen die Customer Journey, alles Weitere zeigt sich.
- **Einkaufsweg offen (Valentin, Fabi, Cihan):** Valentins These: immer über einen Installateur, außer bei Mercedes. Frage, ob TMHE inkl. Installation online verkauft (One-Stop-Shop) oder der Installateur verkauft und kauft bei TMHE. Cihan: Wenn die HEMS-Integration so simpel ist wie bei eyond, kann der Endkunde selbst anschließen, Zielgruppe größer. Chris: vertagt auf Dienstag/Mittwoch. Niklas: Use Cases mit/ohne BiDi-Station unterscheiden. Passt zu [[loesungs-themen]] Thema 6.
- Valentin: Lars' Offerings-Baum hat zu viele Varianten, erst fokussieren; Tabea fragt nach Varianten (Solarmanager schon vorhanden, HEMS in der Station statt extern, Kosten).

### Landkarte (gemeinsam, Chris moderiert)
- **Stakeholder:** Endkunde/Consumer B2C, Installer, TMH-Team, Partner (Systempartner/Großhandel, Abrechnungspartner "Kitech/Gitech", mittlerweile "DAM GmbH", unbekannter Sprecher; Affiliate/Facebook), Third-Party-Wallbox-Hersteller (Fabian Döppler: HEMS kann auch bei vorhandener Wallbox verkauft werden), interne Teams: **FISS-Team** (Frank: Value Generator, Flexibilität, Energiebeschaffung, Verhörer "FIS"), [[katharina-wagner]] bittet um eigene Tickets für Report-/Support-, Sales-, Operations- und Tech-/Entwicklungsteams.
- **Themenblöcke:** Customer Journey; Installer Journey; Operating Model; Offering; Brand/Selbstverständnis/USP; Viability; Ziele (Cihan: Hands-Produkte, Tarif oder Bundle?). Chris: Matrix/Metriken/Risiken kommen später; am Nachmittag wird die Karte gestrafft ("womit beschäftigen wir uns nicht").
- **Installer Journey (Frank):** zwei Journeys: (1) Installer-Partnerschaft aufsetzen/onboarden, (2) Fulfillment im Rahmen der Customer Journey. Valentin: Fulfillment auch als Bestellung/Aktivierung der Ladestation; Niklas: dritte Kategorie "was müssen wir selbst tun". Chris fasst das unter **Operating Model**.
- **Operating Model (Frank):** Order Fulfillment/Commissioning (Inbetriebnahme, Übergabe eines in Betrieb genommenen Produkts) und Usage-Phase (Support, Rechnung). Chris ergänzt Self-Improving/Self-Learning.
- **Customer Journey:** Awareness, Consideration, Purchase, Installation/Commissioning, Usage, Recommendation/After Sales (Frank, [[lars-lubatschowski]]); Lars: Journeys laufen in Folgeprodukte über, schwer abzubilden. Einstiegsimpuls offen (Fabi). Education begleitet den Funnel (Chris).
- **Offering (Valentin):** als eigener Block neben Operating Model: Warteprodukt/Stufen, Installation ja/nein, **Bonus-Scheme** finalisieren, Angebot im Detail; Brand/Selbstverständnis (Lars) darunter. Cihan: Einzelprodukte vs. Bundle.
- **Weitere Ideen:** Upselling nach Wechselzyklen (Niklas: Energievertrag teils 48 Monate gebunden, bei E.ON-Kunden), Nachkaufbestätigung (Fabi), aktive Weiterempfehlung (Niklas), Optimierungshinweise in der App (Claudia), always-on Agent/Digital Twin mit Next-Best-Action (Niklas, Chris), Gamification inkl. Installer (Niklas, Chris), Community/Vergleich von Home-Setups (Fabian Döppler, Anregung aus dem Solarmanager-Termin, [[26-11-13-solarmanager-interview]]).
- **USP-Kandidaten:** durchgehende Story Awareness bis Usage mit Autarkie-Nutzen und Bonus-Scheme (mehr freie kWh) (Lars); Simplicity (Fabi); Kunden an verschiedenen Punkten abholen/Trusted Berater (Tabea, Chris; Kunden fragen auch "welches Auto?"); "wir verstehen das Auto", OEM-Partner, gegenüber E3DC und Wettbewerbern (Frank). Segmentidee (Frank): voll ausgestatteter Bestandskunde vs. Piggyback beim Installateur (PV/Wärmepumpe wird gerade gekauft); Chris: eher feingranular agentisch statt Cluster.
- **Validierung (Valentin):** Test, ob 80–90 % abgedeckt wären, sodass Kolleginnen/Kollegen nach einer Schulung "greifbar" verstehen.

### Interviews am Nachmittag
- Reihenfolge laut Chris: [[herbert-diess]] (14:00, 30 min, mehr Luft möglich), zwei Installateure, Daniel von Sonnen; **Lars Ziegenbein 14:45, nur bis 15:00** (Claudia; Verhörer "Ziebein"); danach ein tieferes Endkunden-Gespräch mit Lars ([[lars-lubatschowski]]) 15:30–16:00 (auf Davids Wunsch nach mehr Endkundensicht). Chris leitet ca. 15 Minuten, dann Fragen aus dem Team; Chris zeigt keine Map. [[andi-strafner]] besorgt Getränke und Süßes.
- Diess: Niklas: Aufsichtsratsvorsitzender, repräsentiert Shareholder, Industriegröße mit Netzwerk, hat Sprint und Workshops mitgetrieben; Valentin: "Chef des Verwaltungsrats", Viability-Treiber. Fragen: Positionierung/Marktbild (Niklas), Wettbewerberlandschaft auch international (Claudia), was ein gutes Team auszeichnet (Chris), Dinge, die ihm wichtig sind (Valentin). [[fabi-schaefer]] sieht ihn als zu weit weg vom Endkunden. Siehe Interviewleitfaden Herbert (gelöscht).
- Daniel (Sonnen): laut Valentin leitet er den Energiebereich/Energietarife bei Sonnen, Pionier bei Flex-Vermarktungsprodukten; Nachname im Transkript "Schmerz" (Verhörer; korrekt laut Käthe: Schwärzler, siehe [[daniel-schwaerzler]]; Nachmittag: [[26-11-30-hypersprint-montag-nachmittag]]).

## Offene Punkte
- Welcher Weg (Direktkauf mit Installation vs. Installateur) im Start? ([[loesungs-themen]] Thema 6; vertagt bis ab Dienstag/Mittwoch).
- Produktumfang/Leitplanken: V1G-Warteprodukt zuerst, Flagship V2G später; Einzelprodukte vs. Bundle (Cihan).
- Wo ist die Human-/Agent-Line (Mittwoch)?
- Elli-Subventionsbedingungen und Konsequenz für Preisargumentation.
- Leasing/virtuelle Meilen: keine Antwort.
- HEMS-Name final festlegen (Valentin).
- ~~Miro-Board-PDF einpflegen~~ erledigt, siehe Nachtrag.
- To-dos: Fabian Döppler lädt seine Hypothesen in den Kontext; Chris/Agenten Zero-Shot-Entwurf; Erstwurf in die Hypersprint-App.
- Offene Frage zur Identität: Ist "Fabi" im Installer-Team (Ansprechperson Claudia, [[stakeholders]]) [[fabian-eisemann]] (Key Account, berät Elektriker), [[fabi-schaefer]] oder [[fabian-doeppler]]?

## Kernpunkte
- Tag 1 baut Kontext und Landkarte, keine Lösungsentscheidungen.
- Das Team will V1G sofort anbieten (Warteprodukt) und V2G als Flagship danach; die Wartezeit hängt von Netzbetreibern ab.
- Das Produkt wird als **Haus** (HEMS, Speicher, Wärmepumpe, Auto, Tarif) verstanden, nicht als Auto-Produkt.
- Zeitplan TMHE (Valentin): BiDi Mercedes live, Elli diese Woche, Reseller-Go-live Januar, Tarif-Verknüpfung/Payout bis 15.2.
- Preislogik: 2.999 € brutto BiDi plus OEM-Subventionen (Mercedes 1.000 € tarifgebunden, Elli 1.995 € Direktpreis) erzeugt Erklärbedarf.

## Entscheidungen / Zusagen
- Keine inhaltliche Entscheidung getroffen. Chris vertagt die Einkaufsweg-Frage und die Human-/Agent-Line.
- Zusagen: [[andi-strafner]] Getränke; Fabian Döppler Hypothesen laden; Chris/Agenten Erstwurf; Diess-Interview ab 14:00.

## Offene Fragen
- Gilt "pauschal" (Valentin) oder "präzises Angebot mit Kompatibilitätsrechner" (Lars) im Funnel? Beide Aussagen sind Einzelmeinungen.
- Smart-Meter-Durchlauf: 3 Wochen (Valentin), ca. 6 Wochen (Frank, Markt, Lars), 6 Monate (Käthe 2026-11-17) oder 1,5 Jahre (alter Partner?): welcher Wert ist aktuell?
- Welche Preisbezugsgrößen gelten (2.999 € mit/ohne Installation; HEMS 699 € vs. Lars 750–800 €)?
- Stimmt "Stromsteuer quasi entfällt" und ab wann?

## Erwähnenswerte Zitate
- [[frank-schwennemann]]: "Wir denken immer an beides" (Speicher und Auto).
- [[valentin-kunkel]]: "Lasst uns das komplette Haus anschauen als Produkt." (sinngemäß, Transkript lückenhaft)
- [[claudia-haepp]]: "Wir müssen halt den idealen Kunden schaffen."
- [[niklas-hemberger]]: "Wir haben kein komplett offenes System."
- [[fabi-schaefer]]: Simplicity / "Keep it simple" als Secret Source.
- [[chris]]: "Wir ziehen die Linie am Mittwoch."

## Betroffene Seiten
[[wiki-overview]], [[endkunden-journeys]], [[installateur-kanal]], [[oem-kanal]], [[loesungs-themen]], [[open-questions]], [[hypotheses]], [[stakeholders]], [[agenda-drafts]], Interviewleitfaden Herbert (gelöscht), [[wiki-glossar]], [[smart-meter-und-14a]], [[hypersprint]]

## Verhörer und Normalisierung
Neue Einträge im [[wiki-glossar]]: u. a. "Earn Home/EOND/Eon Home" = eyond Home, "Ellie/Ally" = Elli, "Langraph" = LangGraph, "Doug Code" = Claude Code, "Herbert Deese" = Diess, "Lars Hai" = Lars (vermutet), "Gian" = Cihan, "Lammkarte" = Landkarte, "Superbowl" = Superpower, "World House" = Mobility House, "Logzone/Loksone" = Loxone, "Imsys/ImSIS" = iMSys.

## Nachtrag: Miro (2026-11-30)

Das Board ist die Landkarte, die [[chris]] live mit dem Team gebaut hat (ein Bild, eine PDF-Seite, kein Textlayer). Es wurde visuell gelesen; Seitenfolge/Layout entspricht dem Board.

### Board-Struktur
- Drei dunkelblaue Spalten: links **Stakeholders**, Mitte **Core / Discovery**, rechts **Outcome**.
- Farblegende (von Käthe bestätigt, 2026-11-30): orange = Stakeholder, rosa/magenta = Customer-Journey-Schritte, hellgrün = Installer-Journey, blau = TMHE Journey/Offering, lila = TMHE Journey/Operating Model; gelb = Zusatznotizen ("eigene seiten", leere Karte unter Outcome).
- Mitte oben: grüne Karte **Human in the loop** neben dem Titel "Core"; darunter Trennlinie und "Discovery".

### Inhalt (Original-Wortlaut, Pfeile wie gezeichnet)
- **Stakeholders (orange):** B2C Customer; Partner; OEMs; System Partner; Installer; Abrechnungspartner; Netzbetreibr; TMH Shareholder; FISS Team; Marketing / Affiliate Partner; Medien. Winziger Text über "B2C Customer" nicht lesbar.
- **Pfeile Stakeholder -> Journey:** B2C Customer -> Customer Journey; Partner, OEMs, System Partner -> **Partner Einstieg** (orange) <- ... und von dort -> **eigene seiten** (gelb) -> **Landing Page**; Installer -> Installer Journey (links); TMH Shareholder -> **TMHE Journey / Offering** und -> **TMHE Journey / Operating Model**.
- **Customer Journey (rosa Kopfzeile):** Landing Page -> verzweigt in [Awareness, Consideration, Purchase] und [Warte Produkt]; Installation & Commissioning (Pfeil von dort zu **Installer Journey**, grün); Usage; Recommendation; After Sales; Geld für Flexi; darunter Nachkaufbestätigung; Optimierung und Bestätigung in der App.
- **Installer Journey (hellgrün):** zwei Kopfkarten "Installer Journey" (links, mit **Setup Installer Setup**) und rechts (mit **Fulfillment Journey**, **Commission = Inbetriebnahme**); dazwischen eine leere graugrüne Fläche.
- **TMHE Journey / Offering (blau):** Story; Offering; Bonus scheme; Brand / selbstverständnis / USP; Produkte; Tarif; Gamification.
- **TMHE Journey / Operating Model (lila):** Mitlaufende Agenten zum validieren / iterieren; Order / Fulfillment und Comissioning; Usage Phase; Mehrere ineinander greifende Journeys; Business Case und Viability; Ziele.
- **Outcome:** nur eine leere gelbe Karte.

### Abgleich mit Transkript
- **Bestätigt:** Stakeholderliste (Consumer, Installer, Systempartner/Großhandel, Abrechnungspartner, FISS-Team, Affiliate, Teams); Customer-Journey-Phasen und Nachkaufbestätigung (Fabi), Empfehlung (Lars), Optimierung/Bestätigung in der App (Claudia); Installer Journey als Setup plus Fulfillment (Frank), Commissioning = Inbetriebnahme (Frank); Offering-Block mit Bonus-Scheme, Brand/Selbstverständnis/USP, Gamification (Niklas); Operating-Model-Karten Mitlaufende Agenten (Niklas/Chris), Order Fulfillment/Commissioning, Usage Phase (Frank), ineinander greifende Journeys (Lars), Business Case/Viability (Lars), Ziele (Cihan); Warte Produkt (Valentin/Frank).
- **Ergänzt:** Verknüpfung der Stakeholder mit Journeys per Pfeil (Partner/OEMs/Systempartner -> "Partner Einstieg" -> eigene Landingpages); **Netzbetreiber, Medien, TMH Shareholder** als Stakeholder; Karte **Geld für Flexi** (Flex-Vergütung als Journey-Schritt nach After Sales); **Human in the loop** als Kernleitplanke; Gliederung in Core/Discovery/Outcome; Customer Journey verweist ab "Installation & Commissioning" in die Installer Journey (Übergabe); TMH Shareholder zeigt auf Offering und Operating Model, nicht auf Customer Journey.
- **Nicht im Board, aber besprochen:** Third-Party-Wallbox-Hersteller (Fabian Döppler), Education/Upselling (Niklas), Community, Segmentierung (Frank), Einkaufsweg und V1G/V2G-Frage; Matrix/Risiken.
- **Abweichend:** keine; "Operating Model" enthält hier auch Order Fulfillment/Usage, wie von Frank vorgeschlagen, Valentins Wunsch "Offering daneben" ist umgesetzt (eigener Block).
- **Unklar:** der leere Streifen in der Installer-Zeile, die leere Outcome-Karte, der Text über B2C Customer.

### Erkenntnisse aus dem Board
- Die Landkarte hat **fünf inhaltliche Blöcke**: Customer Journey, Installer Journey, TMHE Journey/Offering, TMHE Journey/Operating Model, dazu Stakeholder links und Outcome rechts (noch ohne Inhalt, also keine festgelegten Sprint-Ergebnisse).
- **Human in the loop** steht prominent im Core; konsistent mit der Human-/Agent-Line am Mittwoch, aber die Zeile selbst ist keine Entscheidung.
- Partner-Zugang (Partner/OEMs/Systempartner) läuft über eigene Landingpages, nicht über die B2C-Customer-Landingpage: passt zu [[oem-kanal]] (gebrandete Landingpage) und [[loesungs-themen]] Thema 6.
- Shareholder-Perspektive wird dem Offering und Operating Model zugeordnet (Viability, Ziele), passt zur Diess-Rolle.
