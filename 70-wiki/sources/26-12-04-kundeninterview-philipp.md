---
type: wiki
kind: source
id: 26-12-04-kundeninterview-philipp
owner: orchestration
title: Kundeninterview Philipp (Bäckerei, Gewerbe-/Wohnhaus) – Prototyp-Test mit Rechner und Angebot (Fr 2026-12-04)
updated: 2026-12-04
sources: ["[[20261204-quelle-kundeninterview-philipp]]"]
---

# Kundeninterview Philipp (Bäckerei) – Prototyp-Test (Fr 2026-12-04)

- **Typ:** Transkript (Endkunden-Usability-Interview, Think-aloud am Prototyp mit Bildschirmteilen, danach Fragen aus der Zuhörerrunde)
- **Datum:** 2026-12-04 (Tag 5, Kundeninterviews; Datum aus Ablauf abgeleitet, nicht im Transkript genannt; laut Lars "schon Mittag")
- **Beteiligte:** **Philipp** (externer Testkunde, Nachname unbekannt; Bäcker mit Backstube im Erdgeschoss und Wohnung darüber, ländlicher Raum), [[lars-lubatschowski]] (Interviewer, Zuordnung über Namensansprache), **Tian** (Zuhörer, stellt Preisfrage; Rolle unbestätigt), **Unbekannt (Sprecher 3)** (Zuhörer, stellt Fragen zur Preissteuerung und PV-Überschussladen, verabschiedet; Philipp nennt "Nico", Zuordnung offen), **Unbekannt (Sprecher 4)** (kurze Zwischenrufer/Echo, vermutlich teils Philipp selbst).
- **Raw:** [[20261204-quelle-kundeninterview-philipp]]

## Zusammenfassung

Lars lässt Philipp den Prototyp (Newsletter-Szenario, Zugang per Basic-Auth) mit geteiltem Bildschirm durchklicken. Philipp ist ein ausdrücklicher "Extremwert": Wohn-/Geschäftshaus mit Backstube, rund 60.000 kWh Zukauf plus knapp 25.000 kWh PV-Erzeugung pro Jahr, Dachständer-Anschluss mit 43 A pro Phase, zwei E-Autos (Smart und E-Vito Tourer mit rund 100 kWh Batterie), zwei Wallboxen, regionaler Stromanbieter mit PV-Direktvermarktung (ca. 34 ct/kWh) und seit 1. Dezember verfügbarem dynamischen Tarif. Sobald das Erdkabel mit 100 kW Anschlussleistung liegt (Glasfaser seit letzter Woche, Strom geplant), plant er einen großen stationären Speicher (mindestens 200 kWh); der Prototyp bringt ihm deshalb für den Betrieb "eher nichts". Als Privatszenario findet er das Angebot interessant, vermisst aber Steuerungsdetails, die Kompatibilität mit seinem Fahrzeug und das letzte Quäntchen Information ("Eierlegende Wollmilchsau" noch nicht erreicht). Zentrale Hürde: Er würde nur mit **seinem eigenen Vertrauens-Installateur** umsetzen. Den Preis (Wallbox, HEMS-Gerät, Tarif) findet er "fair", wenn alles funktioniert wie erhofft.

## Neue Erkenntnisse

Einzelner Kunde (n=1), bewusst untypisch (Gewerbe-Mischnutzung, Technikaffinität, großer Verbrauch); kein TMHE-Standpunkt. Aussagen sind Philipp zugeordnet, soweit nicht anders vermerkt.

### Profil und Ausgangslage
- **Setup:** PV-Anlage mit Hagelschaden (Ersatz 5→10 kW geplant), BHKW seit zwei Jahren stillgelegt (wirtschaftlich nicht mehr tragbar), kein Heimspeicher, Auto lädt tagsüber mit PV-Überschuss; Wallbox 1 ("NRGkick"-Typ, 4,4–11 kW in Stufen, **manuell** nach PV-Kurve gesteckt), Wallbox 2 mit Smart Meter und Überschussladen (seit rund 1,5 Jahren) ([[26-12-04-kundeninterview-philipp]]). Zwischen manueller Kontrolle und Automatik: "ich bin da schon dahinter".
- **Heimspeicher als Plan, nicht jetzt:** Netzanschluss (43 A/Phase) ist die Bremse; später 100 kW Anschlussleistung und 200 kWh+ Speicher, vollladen in zwei Stunden bei günstigem Strom, dann Verbrauch über den Tag ("dann das volle Paket"). Hinweis: Das Anschlussleistungsthema bei Gewerbe ist eine ganz andere Zielgruppe als das TMHE-B2C-Haushaltsangebot (Einordnung, nicht Aussage Philipps).
- **Dynamischer Tarif:** Sein Anbieter bietet ihn ab 1. Dezember; Philipp hat noch nicht gewechselt, weil ohne Speicher kein Sinn. Er erwartet, dass dynamische Tarife wegen Netzumbau und Wind/PV-Boom "zukünftig noch sehr viel interessanter" werden und man negative Preise "mitnehmen" muss. Bezug: [[bonuslogik]], [[bidi-steuern-und-netzentgelte]].

### Rechner/UX (Think-aloud)
- **Fahrzeugkompatibilität:** Sein Fahrzeug (E-Vito/EQV) ist nicht unterstützt; "Ah, geht nicht" – Schade; Lars lenkt auf Ersatzszenario Mercedes GLC um. Der Prototyp zeigt Kompatibilität als Schwelle schon in der Strecke ([[26-12-03-tmh-20-mercedes-konfigurator]]).
- **Ergebnis ohne Nutzbarkeitsangaben:** Philipp vermisst, **wie viel der Fahrzeugbatterie tatsächlich genutzt wird** (z. B. nur 40 % bei Kurzstrecken, 60 kWh "zum Spielen") und fordert Eingaben für: erlaubte Entladetiefe/Reserve für Notstrom ("Auto muss immer halb voll dastehen, die anderen 50 % versorgen das Haus"), **Zeitfenster/Standzeit** (z. B. 2–4 Uhr laden, Spitzen 6–9 und 16–18 Uhr nutzen), **zwei Fahrzeuge** mit unterschiedlichen Standzeiten, Preisschwelle für Laden ("lade nicht um jeden Preis"), bei Preisspitzen ("600 €/MWh gestern, 60 ct/kWh") Auto zur Gänze als Speicher nutzen. Bezug: [[bidirektionales-laden]], [[hems]].
- **Voreinstellung wirkt pauschal:** "Wenn es nur so in Anführungszeichen Pauschalwerte werden würde …" – er will sehen, was möglich ist, und nachsteuern. Lars (Interviewer) weist darauf hin, dass dies im App-Konzept über "sofort laden" vs. "intelligentes Laden", Abfahrtszeit sowie Min-/Max-Ladezustand teilweise abgedeckt ist, aber nicht an der Rechnerstelle sichtbar.
- **Ein Auto pro Wallbox:** Zwei Fahrzeuge einbinden erfordert zwei Wallboxen (Lars); ein Sprecher (4) ergänzt "3000 Euro einmalig" pro Wallbox. Philipp fände es "mega interessant", zwei Autos an einem Gerät zu betreiben.
- **Preis- und Börsensteuerung unklar:** Er fragt nach viertelstündlicher Börsenpreissteuerung des Geräts und nach automatischem Zeitfenster-Suchen der Wallbox (Wärmepumpen-Ansteuerung unbekannt). Lars: Tarif ist **fixer Arbeitspreis** ohne dynamisches Risiko; Optimierung läuft im System. Philipp möchte die Preisgrenze selbst festlegen ("einmal gerne selbst festlegen, du kannst ja nicht alle Viertelstunde gucken") und danach automatisieren. Frage von Sprecher 3 zur Hoheit (selbst festlegen vs. System macht) bejaht das Mitspielen-Wollen: "wenn ich Geld in die Hand nehme, will ich mitspielen" (und sein Bruder "Lukas" wolle jedes Rädchen drehen, sonst kaufe er nicht).
- **Steuerung ohne App:** Philipp fragt zweimal, ob Steuerung nur per App geht; Wunsch: Browser/Rechner/WLAN und **Hauptseite der App auf der Website** erklären ("dass man gleich sieht, wie man das Ganze steuert"), weil Handy-Apps außer Haus "nicht tun". Lars: theoretisch auch großes Display; Umsetzungsfrage offen. Bezug: [[hems]].

### Bonus/Tarif (Aufklärung durch Lars)
- **Bonuslogik wird auf der Seite nicht kommuniziert:** Lars erklärt, der Tarif sei ein fixer Arbeitspreis, dazu gibt es einen **Bonus je angeschlossenem Gerät** (PV, Speicher, E-Auto) und **10 ct je zu Hause geladener kWh** zurück; er bemerkt selbst: "einer der wichtigsten Punkte, aber wird vorne gar nicht sehr kommuniziert" (Lars). Bestätigt eine Lücke in der Kommunikation der Bonuslogik; vgl. [[bonuslogik]].
- Philipps Reaktion ("Ah, okay") ist nur Kenntnisnahme, keine Bewertung.

### Preis
- **Preisakzeptanz bedingt:** Auf Tians Frage zu den drei Preisblöcken (Wallbox, HEMS-Gerät, Stromtarif): Preis sei "fair", wenn das Gerät alles kann, was er sich vorstellt; Referenz für eine "vernünftige Wallbox" rund 900–1000 € ("NRGkick … ich glaube 900 Euro aktuell"); Ersparnis "tausende pro Jahr" im Rechner plus bei voller Akkunutzung mehr; Amortisation "eher anderthalb Jahre als drei" (unsichere Transkription). Wörtlich "hat mir sehr schockiert" – vermutlich "nicht geschockt" gemeint (Transkript unklar, unbestätigt). **Gegenstimme zu [[26-12-04-kundeninterview-thorsten]]** (dort 3.000 € Wallbox und 6 €/Monat als Hürde), aber unterschiedliche Referenzpreise und Verbräuche (Philipp: 60.000 kWh; die Ersparnis ist bei ihm absolut höher). Genannte Zahl im Transkript ("das waren 2-9") nicht sicher.
- **Rechner rechnet mit 9.000 kWh statt seiner 60.000 kWh:** Philipp merkt selbst an, dass die gezeigte Ersparnis bei seinem realen Verbrauch deutlich kleiner ausfällt. Das deutet auf ein Angebotsproblem für **Gewerbe-/Mischverbraucher**: Rechner trägt nur Haushaltswerte. (Interpretation.)

### Installateur-Schritt
- **Kernhürde Fremd-Installateur:** Zum Button "an den Installateur senden": Philipp würde das Gerät **selbst kaufen** und mit **seinem langjährigen Installateur des Vertrauens** anschließen; viele seiner Partner (Lieferanten, Strom) seien langjährig, "nicht der Preis ist entscheidend, sondern die Verlässlichkeit"; ein ihm unbekannter Installateur sei "eine große Hürde". Er möchte vorab wissen, wer kommt. Stützt H38/H73 (Bestandsinstallateur) und widerspricht dem Vorrang eines TMHE-Netzwerk-Installateurs; vgl. [[installateur-kanal]], [[26-12-04-kundeninterview-thorsten]].
- **Details mit dem Installateur klären:** "Alles weitere möchte ich mit deinem Installateur ausmachen", also Ladezeiten, Standort, Leistung: Philipp erwartet eine **Beratung vor Ort** statt reiner Online-Strecke.

### Weiteres
- **Zugang zur Zielgruppe:** Sprecher 3 hat Philipps Bruder Lukas bewusst nicht befragt, weil er kein "Repräsentant für eine Kundengruppe" sei (reiner PV-Lader ohne Stecker/Steppels zu Hause). Hinweis auf Auswahllogik der Interviews, nicht zu verallgemeinern.
- Sprecher 3 verweist auf bestehenden Kontakt ("hast ja meine Nummer"); weitere Fragen an Philipp sind erwartet, ein formales Einverständnis ist nicht belegt.

## Offene Punkte
- Wer ist Philipp (Nachname, Kontakt, Einwilligung)? Von wem kam der Kontakt (Sprecher 3 / "Nico")? Tian und Sprecher 3: Rollen bestätigen.
- Werden Eingaben für Nutzbarkeit der Fahrzeugbatterie (Reserve, Zeitfenster, Preisschwelle, zwei Fahrzeuge) im Rechner und/oder App vorgesehen? (H74, H75)
- Wo und wie wird die Bonuslogik (10 ct/kWh Heimladen, Gerätebonus) im Funnel kommuniziert? (H77)
- Steuerung ohne Smartphone-App (Web-Dashboard, Display) – Entscheidung offen. (H78)
- Zielgruppenabgrenzung: Gewerbe-/Mischbetrieb (Anschlussleistung, 60.000 kWh) vs. B2C-Haushalt; wie geht der Rechner mit solchen Werten um? (H80)
- Welche Preise sah Philipp genau (Zahl im Transkript unsicher: "2-9")?
- Zuordnung "Sprecher 3/Nico", "Tian", Namen "Lukas/John", "Jim" ungeklärt.

## Kernpunkte
- Philipp ist keine Zielgruppe für das B2C-Angebot im Moment (Gewerbe, Großspeicher geplant), liefert aber hilfreiche Detailerwartungen eines technikaffinen PV-/E-Auto-Nutzers.
- Ergebnisseite zeigt nicht, wie viel Batterie nutzbar ist und welche Zeitfenster/Preisgrenzen gelten; er will mitsteuern.
- Bonuslogik fehlt vorn auf der Seite (Lars selbst).
- Eigener Vertrauens-Installateur ist die größte Hürde.
- Steuerung per App allein reicht ihm nicht.
- Preis wird als fair empfunden, falls alle Funktionen stimmen.

## Entscheidungen / Zusagen
- Keine Entscheidungen. Lars nimmt Feedback mit ("nehme ich mit"). Kontakt zu Sprecher 3 für weitere Fragen vereinbart.

## Offene Fragen
Siehe Offene Punkte; ergänzt in [[open-questions]].

## Erwähnenswerte Zitate
- „Wenn ich Geld in die Hand nehme, dann möchte ich mit Spielen.“ (Philipp, sinngemäß; Transkript verrauscht)
- „Nicht der Preis ist das Entscheidende, sondern einfach die Verlässlichkeit.“ (Philipp, zum Installateur)
- „Das ist schon große Hürde, das wäre eine große Hürde für mich.“ (Philipp, fremder Installateur)
- „Das ist einer der wichtigsten Punkte, aber wird vorne gar nicht sehr kommuniziert.“ (Lars, zur Bonuslogik, Transkript verrauscht)
- „Warum muss man immer alles mit einer App steuern?“ (Philipp, sinngemäß)

## Betroffene Seiten
[[kundenbeduerfnisse-b2c]], [[hypotheses]], [[open-questions]], [[wiki-glossar]], [[wiki-overview]], [[installateur-kanal]], [[bonuslogik]], [[hems]], [[bidirektionales-laden]], [[26-12-04-kundeninterview-thorsten]], [[lars-lubatschowski]], [[wiki-index]]
