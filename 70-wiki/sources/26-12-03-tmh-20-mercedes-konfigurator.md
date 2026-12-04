---
type: wiki
kind: source
id: 26-12-03-tmh-20-mercedes-konfigurator
owner: orchestration
title: Arbeitssitzung Mercedes-Benz-Kundenreise und Installateur-Konfigurator (Do 2026-12-03, 12:41)
updated: 2026-12-04
sources: ["[[20261203-quelle-tmh-20-arbeitssitzung-mercedes-benz-kundenreise-und-installateur-konfigurator]]"]
---

# Arbeitssitzung Mercedes-Benz-Kundenreise und Installateur-Konfigurator (Do 2026-12-03, 12:41)

- **Typ:** Transkript (KI-erzeugt, App-Titel "12-03 TMH 20 Arbeitssitzung: Mercedes-Benz-Kundenreise und Installateur-Konfigurator"), ca. 19 KB, vor der Mittagspause an Tag 4
- **Datum:** 2026-12-03 (Tag 4, Vortag der Kundeninterviews)
- **Beteiligte:** Sprecher **unbekannt** (keine Labels). Namentlich erwähnt: Matthias (Lead des Installer-Teams, siehe [[matthias-suttner]], laut Text "Matthias ist der Lead, er wird entscheiden"), Cihan (im Text "Tihan", hat "mit ION viel gelernt, wo Kundinnen abbrechen"; vermutlich [[cihan]], unbestätigt), Daniel (Feedback-Weg für Landingpage-Anmerkungen), Lars, Peter (Nebenaussage zu einer App), Jan (Fahrzeugliste Q3)
- **Raw:** [[20261203-quelle-tmh-20-arbeitssitzung-mercedes-benz-kundenreise-und-installateur-konfigurator]]

## Zusammenfassung

Moderierte Arbeitssitzung mit Teams für Endkunden-/Mercedes-Journey und Installateur-Journey kurz vor der Mittagspause. Es werden drei Dinge geklärt: (1) Die Mercedes-Mail führt **auf eine Landingpage, nicht direkt in den Konfigurator**, weil das Produkt erklärungsbedürftig ist. (2) Architektur: **zwei Landingpages** (Endkunde, Installateur) plus **ein gemeinsamer Konfigurator** auf gleicher Basis, aber unterschiedlichem Output. (3) **Arbeitshypothese für den Sprint: der Installateur führt** das Kundengespräch und nutzt das Tool vor Ort bzw. bringt ein vorbereitetes Angebot (PDF/Print) mit. Danach Diskussion über das Konfigurator-Ergebnis (2-Seiten-PDF mit drei Optionen, "mittlere" Lösung als Empfehlung) und über die Mercedes-Lead-Pipeline.

## Neue Erkenntnisse

Sprecher nicht zuordenbar; Aussagen sind Einzelstimmen im Sprint, keine TMHE-Position.

### Architektur und Entscheidungen
- **Mail an Mercedes-Kunden:** Landingpage statt direkter Sprung in den Konfigurator. Begründung (Sprecher unbekannt, Rolle Moderation/Beratung vermutet): "erklärungsbedürftiges Produkt". Klick-Minimierung sei morgen nicht nötig, später möglich. Beschluss: "Dann machen wir das."
- **Zwei Landingpages + ein Tool:** Landingpages für Installateur und Endkunde "halbwegs general"; der **Konfigurator** ist ein eigenes Tool, in dem die Abfragen stattfinden.
- **Installer-Team-Stand:** Absprung in die Partnerregistrierung (enthält noch Fehler), Absprung ins Installer-Portal, das ebenfalls in der Registrierung mündet; im Portal soll ein **Kompatibilitätscheck** liegen (Intention des Teams). Die beiden Konfiguratoren (Endkunde/Installateur) sollen **auf der gleichen Basis** laufen und ähnliche Ergebnisse liefern, "sonst wird es wirr".
- **Offene Teamentscheidung:** Was liegt hinter der **Registrierungsschranke**, was ist vorab auf der generischen Seite sichtbar? Matthias ist als Lead dafür bestimmt (Real-Life-Simulation).
- **Input identisch, Output zweifach:** Kritik, die Ausgabe sei "zu tariflastig, überfordert den Installateur, der will die Technik sehen"; Lösung: gleiche Eingabeseite, zwei Ausgaben. Zudem: Was ist das Offering für Endkunde vs. Installateur, hängt vom Setup ab; "der Verkauf eines Tarifs für uns" muss entschieden werden, dann Installateurreaktion testen (Tag 5).
- **Feedback-Prozess:** Anmerkungen zu Assets laufen "über Daniel" in die Überarbeitung (Daniel als Feedback-Kanal; Rolle unklar).

### Arbeitshypothese: Installer-Led
- Der Installateur arbeitet mit dem Kunden und "führt"; er geht mit einem **Angebot auf Papier/Printout** zum Kunden, sammelt nicht am Küchentisch Wechselrichterdaten. Bei Bestandskunden kennt er das Setup. Als **Arbeitshypothese für diese Woche** akzeptiert; später feingliedriger (andere Fälle existieren). Der Installateur muss dafür vorbereitet sein; Vorbereitung durch TMHE nötig.
- **Call to Action liegt oft wieder beim Endkunden** (Tarif-Upsell): Kunde schließt abends, wenn "endlich alles installiert ist", den Tarif ab; der Installateur geht den Tarifabschluss eher nicht mit durch. Vgl. [[26-12-03-tmh-28-produktreview-installateurportal]] (Upselling fehlt in Journey).

### Konfigurator-Output (Idee eines Sprechers)
- **Zweiseitiges PDF** aus Kompatibilitätscheck und Wirtschaftlichkeitsrechnung: auf Basis des Fahrzeugs Uni- oder BiDi-Lösung, **HEMS "wahrscheinlich immer Bestandteil"**, Technikkosten, Ersparnis allein durch Vehicle-to-Home, plus Add-ons.
- **Drei Stufen (Basic/Standard/Premium, Decoy-Effekt):** "Mitte" = unidirektional mit Tarif als empfohlene Lösung; "full Monty" (volle BiDi/V2G) könne man **im Moment noch nicht**; die Einstiegsstufe sei die Alternative. Für den Sprint wird die **Hypothese "immer das mittlere Produkt"** vorgeschlagen, nur die Werte (Bonus) variieren je Setup. Tarif-Bonus ("noch mehr Bonus ab nächstem Jahr") als Zukunftsargument. Einwand: "Du holst 200 € mehr raus, wenn du den Tarif nimmst; sonst bucht er den Tarif bei Monetär aus" (Wortlaut unklar, siehe Verhörer).
- **Offene Logikfrage:** Welche Kombinationen führen zu welcher Version, und ob das TMHE selbst definiert oder der **KI-Agent** (was der Installateur dem Kunden übermittelt). Es fehlt eine **Legende** "welches Setup bedeutet was, wie viel Ersparnis"; sie soll hinterlegt werden, damit der Agent darauf zugreifen kann. Framework/PDF-Draft wird nachträglich von einem Teilnehmer geliefert ("lass die halbe Stunde investieren, Mockup").
- **QR-Code** auf dem Angebot: Kunde scannt, landet individualisiert (Daten vorbefüllt) in der Strecke und kann den Tarif abschließen, ohne dass der Seller nochmal eingibt.
- **Trade-off BiDi-Box:** "Du kannst im Moment noch nicht bidirektional. Wenn du eine bidirektionale Wallbox kaufst, ist es zum Anfang eine unidirektionale Lösung, die sehr teuer ist." Beispielzahl eines Sprechers: **4.000 € investieren für 200 € Benefit jetzt**, mehr erst wenn ein Auto integriert ist; muss **transparent** erklärt werden (zwei Qualitätskriterien offen).

### Mercedes-Lead-Pipeline
- Frage der Moderation: Wo finden wir weitere Mercedes-Kunden außer den bereits angeschriebenen? Social-Media-Streuung wird abgelehnt (Streuverlust).
- **B2T** macht/plant einen **Flyer für die Autohäuser** (Ergebnis des Meetings "letzte Woche"), muss erweitert werden (Verhörer? siehe unten). Mercedes ist **Lead-Generator**, kostengünstig, proaktiv anfragbar; **ca. 20.000 Kunden** seien noch nicht aktiviert/incentiviert (bisher nur Pressemeldung). Schätzung "50 % der hier Fahrenden" ist im Text unklar (unbestätigt).
- **Pipeline-Prognose:** Sie lasse sich "noch zwei Monate füllen, danach rapide nach unten"; Mercedes wollte bereits im Oktober Autohäuser bewerben, ist **bislang nicht passiert**. Autohaus-Kanal sei wahrscheinlich nötig; Autohäuser wollen "keine Leadliste verlängern, sondern Lösungen liefern", Bewerbung bewusst erst mit **Vehicle-to-Home-Operator**. Im hypothetischen Projekt ab Montag; realistisch erst nach Pilot, **"Mitte Februar"** bis operativ.
- **Fahrzeugliste:** Im Roadmap-Kontext (CUBA Q3, Wortlaut unklar) muss intern geklärt werden, welche Autos angeboten werden sollen.

### Ablauf und Technik
- Kein Plenum um 17 Uhr; Teams arbeiten Feedback ein; **Plenum um ca. 16 Uhr** zum Durchspielen, "wie der Kunde morgen das erleben wird".
- Technik-Nebenthema: gemeinsamer HTML-Ordner/Repo für Landingpages; neue Version wird per Push in einen neuen Ordner ohne Branch abgelegt, Zurückkopieren ist ein **manueller Prozess**.

## Entscheidungen / Zusagen
- Mercedes-Mail verlinkt auf **Landingpage**, nicht direkt in den Konfigurator.
- Architektur: zwei Landingpages + gemeinsamer Konfigurator mit identischem Input, zwei Outputs.
- **Matthias ist Lead** und entscheidet im Installer-Team (Registrierungsschranke, Offering-Darstellung).
- **Arbeitshypothese Sprint:** Installateur führt den Kundenkontakt (Printout/Angebot).
- Sprint-Hypothese: Empfehlung immer die **mittlere Stufe** (Uni + Tarif).
- Plenum ca. 16 Uhr zum Durchspielen der Kundenerfahrung.

## Offene Punkte
- Inhalt vor/hinter der Registrierungsschranke.
- Welche Konfigurator-Kombination ergibt welche Variante; Legende/Framework (Lieferung ungeklärt).
- Wer erweitert/liefert den Autohaus-Flyer; weitere Mercedes-Kanäle (E-Mail, Autohäuser).
- Fahrzeugliste, Bedeutung "20.000 nicht aktivierte Kunden", "50 %"-Schätzung.
- Tarif als Teil des Installateur-Offerings (entscheiden, dann Reaktion testen).

## Offene Fragen
- Wann wird das Angebot vom Installateur auf B2C (Endkundenstrecke) übergeben (Aussage: "von wann muss er das B2C übernehmen?")?
- Wie viele Mercedes-Kunden sind tatsächlich erreichbar, und was passiert nach den ersten zwei Monaten?

## Erwähnenswerte Zitate
- "Direkt in den Konfigurator reingeschickt, macht überhaupt keinen Sinn, weil es sich um ein letztlich erklärungsbedürftiges Produkt handelt." (Sprecher unbekannt)
- "Du investierst 4000 Euro für 200 Euro Benefit jetzt, damit du in einem Jahr, wenn ein Auto integriert ist, mehr rausholst." (Sprecher unbekannt)
- "Die wollen nicht unsere Leadliste verlängern, sondern Lösungen liefern." (Sprecher unbekannt, über Autohäuser)

## Betroffene Seiten
[[installateur-kanal]], [[oem-kanal]], [[online-abschlussstrecke]], [[endkunden-journeys]], [[hems]], [[bidirektionales-laden]], [[funnel-und-lieferantenwechsel]], [[matthias-suttner]], [[cihan]], [[26-12-02-installer-journey-challenge-1420]], [[26-12-03-tmh-28-produktreview-installateurportal]]
