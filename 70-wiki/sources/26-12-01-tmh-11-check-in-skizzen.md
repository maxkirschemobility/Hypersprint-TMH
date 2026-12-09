---
type: wiki
kind: source
id: 26-12-01-tmh-11-check-in-skizzen
owner: orchestration
title: TMH 11 Check-in – Skizzen zu Offering, Customer Journey und Operations (Di 2026-12-01, 15:15)
updated: 2026-12-04
sources: ["[[20261201-quelle-tmh-11-check-in-skizzen-zu-offering-customer-journey-und-operations]]"]
---

# TMH 11 Check-in – Skizzen zu Offering, Customer Journey und Operations (Di 2026-12-01, 15:15)

- **Typ:** Transkript (hyperSPRINT-App-Export, Plenum Tag 2, Sketching-Tag, ca. 1:45 h bis ca. 17:00)
- **Datum:** 2026-12-01 (Tag 2, Dienstag; Zeitstempel 15:15:23; "16:35 Uhr, noch 25 Minuten")
- **Beteiligte (namentlich im Text):** Moderation (vermutlich [[claudia-haepp]], im Text nicht eindeutig; spricht von "ich habe das schon so oft gemacht"), [[niklas-hemberger]] (Offering-Team), [[valentin-kunkel]], [[lars-lubatschowski]] (Produkt "maximal drei Komponenten"), Jonas (Flex-Value-Rechner, nicht im Wiki), Fabian (Video, vermutlich [[fabian-eisemann]] oder [[fabi-schaefer]], unbestätigt), [[tabea-gruenbeck]], [[max-kirschning]] (Operations-Demo, im Text "Max, Nachname Kirschnick"), [[frank-schwennemann]], [[andre-meining]] (vermutlich), [[chris]], "Daniel" (Prototyp Installer Journey), Sabrina, Thorsten (Customer-Team), [[herbert-diess]] ("Herbert Challenge"), "Stefan" (Governance, vermutlich [[stefan-morscher]], unbestätigt), "Thomas" (zitiert, vermutlich [[thomas-raffeiner]]), "Leif", "Lars Ziegenbein" ([[leif-kimmerwich]], [[lars-ziegenbein]])
- **Raw:** [[20261201-quelle-tmh-11-check-in-skizzen-zu-offering-customer-journey-und-operations]]
- **Quellenqualität:** KI-Transkript ohne Sprecherlabels, verrauscht. Sprecher nur bei eindeutiger Nennung zugeordnet. Der Operations-Teil entspricht der Vorarbeit in [[26-12-01-tmh-10-ws-hems-customer-journey]].

## Zusammenfassung

Plenum-Check-in nach dem Sketching-Vormittag: Die vier Teams (Offering, Endkunde/Customer Journey, Installer Journey, Operating Model) zeigen Zwischenstände; Ziel des Tages ist Skizzieren, am Mittwoch folgen Entscheidungen. **Offering:** Fixtarif plus Bonus, individuelle Angebote, Bonus in Euro statt freier kWh, Flex-Value-Rechner, Konfigurator-Prototyp; Produkt = HEMS (zwingend) + optional BiDi-Charger + optional Tarif. **Endkunde:** Pain-Point-/Emotions-Kampagnen mit je eigener Landingpage, zentralem Kundenprofil ("Kundenpasswort", Single Source), Nurturing über App und gemeinsamem Call-to-Action. **Installer Journey:** Prototyp "Installer Programm" (Registrierung, schlanker Partnervertrag, kurze Mehrwertschulung, Premium-Siegel, 10 % Rabatt auf die ersten 10 Wallboxen, Leads). **Operating Model:** Knowledge Layer, Operations Autopilot, Dashboards, Governance. Danach Diskussion zu erstem Kunden (Ende Januar), "Herbert Challenge", Arbeitshypothese für die **Friday Validation Interviews** (5 Installateure, 5 Endkunden) und Prozess/Fahrplan für Mi bis Fr.

## Neue Erkenntnisse

Aussagen einzelner sind keine TMHE-Position. Zahlen und Begriffe unten stammen aus gesprochener Sprache und sind teils unsauber.

### Offering-Team (Sprecher unbekannt; Niklas moderiert Rückfragen, Jonas zeigt Rechner)
- **Festgelegte Richtung ("recht fix"):** Fixtarif plus Bonus; **kundenspezifische Angebote** (Speicher, PV, Wärmepumpe sind einzugeben, weil sie unterschiedliche Boni auslösen); Bonus wird **auf der Rechnung in Euro (Cash) statt in freien Kilowattstunden** ausgewiesen, mit noch zu prüfenden Edge Cases. Begründung: Freimengen müssen pro Kunde über den individuellen Strompreis umgerechnet werden (keine Vergleichbarkeit), zudem **Steuerrisiko**, "wie Daniel [Sonnen] gestern berichtet hat" (Umsatzsteuer korrekt abrechnen/abführen), siehe [[sonnen-tarif-learnings]]. Wettbewerber arbeiten teils ebenfalls mit Euro-Beträgen. Die UX-Storyline ("425 € Ersparnis entspricht 250 freien kWh") bleibt frei gestaltbar. Rückfrage aus dem Raum (Frage, ob man komplett von kWh auf Euro schwenkt, da Wärmepumpen-Wettbewerb oft Freimengen nutzt): wird so beantwortet; Valentin räumt später ein, er habe "wahrscheinlich zu viel hineininterpretiert", es sei ein erster Skribble-Tag.
- **Konvergenz** laut Sprecher für "nicht-einspeisende" Produkte; Einspeisung/Rückspeisung ("Future Problem") noch offen. Edukation: Roadmap/Bundles/"Wartestellen- oder Haltestellenprodukte" dazwischen (Verweis [[loesungs-themen]]).
- **Offering-Prototyp (Konfigurator):** Ziel: Installateurs- und Endkundenperspektive zusammenführen, "am Ende auf einen gemeinsamen Rechner". Endkundenseite zeigt eigene Produkte als Showcase (Flagship-Option; USP: **Brownfield**, großes Installateursnetzwerk), Installateurseite hebt Solar Manager hervor (Reputation, weitere Unterlagen, Vertrauen). Konfigurator fragt Assets schnell ab, zeigt dann **drei Bundles** (eines hervorgehoben, Key Metrics), **progressive disclosure** zum Verfeinern; Übergabe: Angebot an eigenen Installateur senden oder Installateur im Netzwerk finden. Inspiration: Dashboard "von npal" (Namensschreibung unsicher).
- **Flex-Value- und Energiekosten-Rechner (Jonas):** Eingaben: Szenario H1G (unidirektional) oder H2G (bidirektional), PV-Maximalleistung, Batteriespeicher, jährlicher Haushalts- und Wärmepumpenverbrauch, bei BiDi-Auto die Fahrleistung. Ausgaben: **Flex Value** (Ertrag intelligentes vs. nicht intelligentes Laden) und Energiekosten. Ergänzung zu [[tarifrechner-entwurf]]; Zahlen und Modelle sind Demo-/Hypothesenstand ([[erloesmodelle-hems-bidi]]).
- **Nächste Schritte laut Offering:** Gegendraft mit Hypothesen (z. B. konkreter Landingpage-Einstieg vs. pauschale Boni statt asset-genauer Cent-Boni), dann Kunden zeigen; "ab nächster Woche könnte man das so machen".
- **Produktdefinition (laut Sprecher, Lars-Zitat):** Produkt besteht aus **maximal drei Komponenten: HEMS, bidirektionaler Charger, Tarif**; **HEMS ist zwingend** (Plug-in-Gerät, sofort nutzbar, ohne Wartezeit); Tarif und Charger optional. Arbeitsbegriffe H1G/H2G/Flex Value sind **nicht** die Endkunden-Ansprache ([[hems]], [[bidirektionales-laden]]).
- Rückfrage Kundenperspektive: Kosten für HEMS und BiDi-Wallbox sollten neben Ersparnis/Verdienst sichtbar sein ("sehr gerne"; nicht beantwortet).

### Endkunden-Team (Sprecher unbekannt)
- **Struktur:** Pain Points/emotionale Faktoren definieren, je Pain Point eigene **Kampagne** und emotionsbasierte **Landingpage**; dort Offer-Abfrage (was hast du zu Hause, was ist dir wichtig) → zentrales Kundenprofil ("Kundenpasswort", Single-Source-Tool), das an Installateure weitergegeben und für **Nurturing** (Mailings, organische/Paid Ads) genutzt wird. Alle Pfade enden im **gleichen Call-to-Action**: direkt online abschließen oder Installateur in der Nähe finden.
- Gezeigt wird ein **Kampagnenvideo von Fabian** ("Parker" vs. "Stratege": Auto steht 23 Stunden am Tag still; mit bidirektionaler AC-Wallbox und HEMS "lass dein Asset für dich arbeiten, je nach Tarif und Markt"; Emotion: Rechtfertigung des BiDi-Kaufs). Bezeichnung "Energie-Kompass" (Assets zur Standortbestimmung, Wortlaut unsicher) existiert als weiteres Asset.
- **Fokusfrage:** erst ein Pain Point durchexerzieren oder alles gleichzeitig? Ein Sprecher: Teile der Journey lassen sich nicht auslassen; ein Framework von oben nach unten müsse auf jeder Ebene bedient sein. Ergänzend: **Musterhauspark** als physischer Erstkontakt, "menschlicher Faktor".
- **Call-to-Action differenzieren:** für Tarif reiche Online-Abschluss, für Wallbox/HEMS-Installation brauche man den Installateur; Rückfrage, ob "Direct Sales" in der Journey gestrichelt blieb (Antwort: Unwissen, was der finale CTA sein soll; Installationscheck selbst und erst dann zum Installateur?). Ein Sprecher deutet den Ablauf als zwei Zyklen (Hardware, dann Upsell Tarif) bzw. Kompass-Logik: je nach Ausgangslage Empfehlung Tarif oder erst Wallbox/HEMS beim Installateur.
- **App als Touchpoint** (Sales/Marketing-Perspektive): (a) eine **TMH-gelabelte Solar-Manager-App** (laut Sprecher "eine E.ON-App" als Vergleich; Wortlaut verrauscht) kann **schon vor dem Abschluss** heruntergeladen werden und ist selbst Sales-Kanal; (b) bei bestehenden ChargeLine-BiDi-/HEMS-Kunden gezielte Ansprache ("im letzten Monat hättest du X € gespart, Vertragsabschluss in 2 Minuten, nächsten Monat wechseln"). Nurturing nach Pain Point (Preis/Autarkie). Eine Gegenstimme warnt, in die Usage-Phase abzurutschen, bevor die Purchase-Phase geklärt ist. **Zwei Kaufentscheidungen** (HEMS/Hardware beim Installateur, Stromtarif): spannend ist, an welchen Punkten man den Tarifabschluss ins Komplettangebot bekommt; Rückspiel an das Journey-Team ([[endkunden-journeys]], [[funnel-und-lieferantenwechsel]]).
- **Budget/Realismus (Sprecher aus Marketing, vermutlich Niklas, unbestätigt):** begrenztes Budget, Ziele fürs nächste Jahr, bereits vorhandene Kanäle ("liegen auf der Straße"); nicht "Wünsch dir was".

### Feedback eines externen Partners (Sprecher unbekannt, vermutlich Solar Manager, unbestätigt)
- Beim Verabschieden: bislang "nichts, wo ich das Gefühl hatte, die Rollen laufen in die falsche Richtung"; Solar Manager habe **acht Jahre Erfahrung** im Geschäft und biete an, sich "challengen" zu lassen (nicht kopieren, eigene Story bauen). Manpower: aktuell **4 Vertriebler, nächstes Jahr wahrscheinlich 8**, die TMHE unterstützen können ([[solarmanager]]).
- **Messetest:** Sprecher fährt auf die **"Sustainable Solution" (Handwerkermesse), Düsseldorf**, Mittwoch und Donnerstag; am Stand wird mit TMHE-**"Lidibox"** (gemeint BiDi-Box; Name unsicher) getestet; ein Kollege soll Feedback ("was sagen die Leute") in den Sprint zurückspielen. Damit erstes Live-Feedback aus Installateurs-Umfeld (Name der Messe und Organisation unbestätigt).

### Installer Journey (Präsentation "Installer Programm HTML", Daniel schickte Prototyp; Sprecher meist unbekannt)
- Leitsatz (Sprecher unbekannt): "**Wir machen dich BiDi-ready**: erstes BiDi-Projekt setzen wir gemeinsam, danach läuft er selbst" ([[26-12-02-installer-journey-1101]] gleiche Linie). Ziel: **skalierbares System**, effizientes Onboarding, wenig Personalinteraktion, trotzdem geführte Journey; die ersten 10 werden enger betreut.
- **Ansprache:** aus dem Bestand ("300.000 Installateure" laut Raw, **sehr wahrscheinlich Verhörer/Fehlzahl**, vgl. 3.500 bzw. 1.500 in [[installateur-kanal]]; unbestätigt) und zusätzlich Selbstregistrierung. **Registrierung:** möglichst kurz, **Gewerbenachweis** als Minimum, **schlanker Partnervertrag**; später kurze Videos plus Fragebogen als Qualifizierungsschritt, ab dem Leads fließen. Bei der ersten Anlage intensiver Support (evtl. Remote-Support in Installation/Kundenberatung). Bewährte Partner erhalten **Premium-Siegel** in der Installateurssuche für Endkunden (Anfragen werden dorthin geroutet).
- **Konditionen:** Marge primär aus **Hardware**; Idee **10 % Rabatt pro Wallbox für die ersten 10 Wallboxen** ("quasi eine Wallbox geschenkt", bei realisierten Projekten); Leads als echter Benefit; First-Mover-Status bei BiDi; Social-Media-Referenzen (Installateure schicken Fotos, Teilen auf Instagram); Service-Paket (Dokumente, Schulungsvideos, persönlicher Telefon-Support). **Vorqualifizierte Leads** (Vorabfrage zu Anlage etc.).
- **Qualifizierung/Schulung:** keine Hardcore-Schulungen; **Mehrwertschulungen** (Regulatorik, Vertrieb), 5–10 Minuten Video plus fünf Fragen. Anfang: **50–200 Vorreiter-Installateure**, später breite Masse (genannt "30–40–50.000" Installateure in Deutschland, ungeprüft). Einwand: Schulungsaufwand HEMS (inkl. Wärmepumpe) ist größer als nur Charger, wird unterschätzt.
- **Qualitätssicherung/Partner-Management:** Frage "Trustpilot-Minus" (Dorfelektriker); Vorschläge: Kennzahlen (Zeit bis Kundenbesuch), Ranking/Gamification, Nachverfolgung wie in der **Mercedes-Journey** (Reminder nach 14 Tagen, Kontrollinstanz zur Aussortierung von Nicht-Performern, "Next-Level-Installationspartner-Management"); **Lead-Staffelung nach Wert** analog Autohandel (gute Partner dürfen Premium-Leads abgreifen).
- **Installationskosten:** Frage, ob gedeckelt oder frei; ein Sprecher ist "starker Promoter von Laissez-faire" (billigster für Kunden, keine übergeordnete GU-Marge); Datenbank-Idee: drei Anfragen, drei Angebote.
- **Hauselektriker** grundsätzlich zulassen ("wir schließen keinen aus", anders als in OEM-Prozessen).
- **Idee "Null-Marge-Hardware" für Elektriker zum Einbau im eigenen Haus** (Empfehlung aus Eigenerfahrung, Sprecher unbekannt).

### Operating Model (Max, Frank, weitere)
- Wiederholung der Architektur aus [[26-12-01-tmh-10-ws-hems-customer-journey]]: Knowledge Layer, Operations Autopilot, **vier Dashboards** (Customer, Installer inkl. Karte/Hotline/Getting-Started-Guide, TMH operativ, TMH-KPI/Management mit NPS und Feedback-Karten). Zusätzlich: Installer-Agent, der nach Installation "System approved" meldet; Anruf bei der Hotline entfällt dann ggf.
- **Challenge aus dem Raum:** Werden Kunden ein Dashboard überhaupt nutzen ("selbst ich gucke da nicht rein")? Besser in der App unmittelbare Aktionen und Chatbot. Antwort: Dashboard-Logik auch in der App abbildbar; manche Nutzer wollen direkt Kontaktdaten ändern. Frank ergänzt Papier-Skizze: Kunde zurück ins Portal/Self-Service leiten; Sprachagent legt Ticket an oder stellt kritisches Ticket direkt durch. Niklas fehlt die **Installationsphase** als Iterationsstufe; Hinweis, dass nicht viel Support nötig sei ("sich auf andere fokussieren"), aber alle sollten **eine Installation miterleben** (Valentin zeigt es in der Garage).
- **Governance:** Fordert ein Governance-Guidebook für KI-Agenten in Kunden-/Installateurskontakt (was dürfen sie, wann greift ein Mensch, wer entscheidet zwischen Agenten); gehört zur Umsetzung, wird nicht im Sprint gelöst (Sprecher unbekannt; "mit Max und Stefan", [[stefan-morscher]] unbestätigt).
- Die zweite Operations-Lösung (Gesamtprozesslandkarte/Capabilities/KI-Potenzial) wird **bewusst zurückgestellt**, "nicht relevant für eyond Home/HEMS/BiDi", um sich nicht mit Transformationsthemen zu überladen.

### Erster Kunde, Rollout, "Herbert Challenge"
- **Erster Kunde: Ende Januar** (Antwort auf "Wann haben wir den ersten Kunden?"; Zeitachse deckt sich mit [[26-12-02-installer-journey-1101]]). Offene Definition: "Kunde" = Bestellung/Angebot angenommen oder Wallbox hängt und Stromvertrag läuft? Erste Kunden: über [[lars-ziegenbein]] und [[leif-kimmerwich]] (Installateure) oder über **1000 Mercedes-Leads**, "da fährt garantiert einer raus". These: Installationsjourney beginnt mit HEMS plus BiDi-Wallbox, nicht mit Tarif; VW-Fahrzeug "noch im Februar" mit Hürden ("zehnmal schießen, einmal durchkommen", Wortlaut unsicher). Konsequenz laut einem Sprecher: klare **fixe Versprechen mit Datum** und Roadmap kommunizieren.
- **"Herbert Challenge":** [[herbert-diess]] wird für TMHE posten (Social Media); laut Sprechern "braucht keine perfekte Lösung, nur etwas, das funktioniert", aber viele Kunden beziehen sich auf seine Worte; "wenn er postet, muss es cool sein". Er hatte erst "2 Wochen", dann "3 Monate" gesagt (Wortlaut). Er wird Premium-Kunde mit Premium-Support; vorher Outcome definieren. Entscheidung, ob man die Challenge annimmt, am Mi/Do/Fr.

### Planung der Woche und Interview-Strategie (Moderation)
- Mittwoch = **Decision Day**: vormittags in den Teams "erster verbesserter Wurf", dann Synchronisation (Vormittag/Nachmittag), Festzurren und Vorbereitung für **Donnerstag** (Prototyp bauen). **Offene Punkte brauchen eine Arbeitshypothese** für den Sprint (nicht für das langfristige Business); Entscheidungen können am Freitag revidiert werden. Freitag: **alle Interviews vormittags**, Nachmittag Reflexion, Roadmap-Check, Iteration (Roadmap startet nächste Woche und läuft "bis zum ersten Kunden und darüber hinaus"). Tabea vermisst einen Tag zur Auswertung; wird mit Freitagnachmittag beantwortet.
- **Koordination:** MCP-Server zur hyperSPRINT-App kommt (Zugriff aus Agents), einheitlicher Standard/CI für Prototypen morgen Mittag (nicht "10 unterschiedliche Prototypen"); Valentin: Austausch Offering/Customer Journey muss schneller werden. Teilnehmer sollen Transkripte und Prototyp-HTMLs in der App ablegen (Moderation verarbeitet sie nachts mit KI).
- **Interview-Profile (Arbeitshypothese heute):** 5 Installateure, 5 Endkunden, Ziel **80 % Bestätigung** (Frage-/Hypothesenvalidierung). Streitpunkt: bei gewogenen Early Adopters lernen vs. breiten Markt testen. Vorschlag Moderation: Zielzahl **1000 Kunden** definieren und passende Installateure ableiten, später 10.000. Argumente: Startup-Logik "Kern-Community", ein Sprecher (Marketing, OKR-Bezug): TMHE ist "nicht E.ON", begrenztes Budget, **3500 Installer** als Basis, **2000 Mercedes-Fahrer(innen)** warten ("kompatibel mit Mercedes"), kleine Erfolge nutzen, um intern mehr Budget zu begründen (Gegenargument "Thomas: wir brauchen kein Marketing, Tesla macht auch keins"); keine Illusion von "20.000 Gruppen[?] am Jahresende". Gegenstimme (Tabea): Lars Ziegenbein und Leif seien "die oberen 10 % der Elektriker", der Mittelstand müsse mit abgeholt werden.
  - **Arbeitshypothese Installateure (heute):** **4 gewogene Installateure eher im oberen Bereich + 1 kritischer, kleiner, untypischer Typ** (als Gegenprobe); Differenzierung der vier z. B. PV / Wärmepumpe / Kombi, Region offen; Typen laut Sprecher: normaler Elektriker, klassischer PV-Installateur, Wärmepumpe(+PV); offen: Betriebsgröße (30+ Mitarbeiter vs. Einzelkämpfer). Lars und Leif "auf jeden Fall einplanen" (hatten im Vorfeld abgesagt?, Wortlaut unklar; "Freitag Vormittag besser machen"). Entscheidung morgen 9:45 Uhr.
  - **Endkunden:** Unterscheidung: ohne Installateur / mit bekanntem / mit unbekanntem Installateur; neue Investition vs. Upgrade eines Bestands. Lars (>50 Kundeninterviews, segmentiert) und Chris sollen eine Arbeitshypothese vorschlagen; das Clustering fragt "Hat Haus-/Hofinstallateur" nicht ab; morgen früh ca. 20 Mails (üblicherweise responsiv), vorhandene Interviews nachfiltern. Treffen morgen **9:45 Uhr**.
- Hinweis zum Format: Der Dienstag sei "wahrscheinlich der schwierigste Tag"; Moderation bittet um Delegation von Entscheidungen in kleinere Teams (Effizienz).

## Entscheidungen / Zusagen

- **Offering (Richtung, laut Team):** Fixtarif plus Bonus; Bonus auf der Rechnung **in Euro**; **kundenspezifische Angebote**; "Cash in the Tasche" statt freier kWh. Status: Team-Richtung, nicht bestätigt durch TMHE-Entscheider.
- Operations-Gesamtprozesslandkarte (Capability-Map/KI-Potenzial) zurückgestellt; Fokus eyond Home.
- Friday Validation Interviews: 5 Installateure, 5 Endkunden; **Arbeitshypothese: 4 gewogene (obere Gruppe) + 1 kritischer**; Entscheidung und Akquise ab Mittwoch früh (Treffen 9:45).
- Mittwoch = Decision Day; Freitag alle Interviews vormittags, Nachmittag Reflexion/Iteration; Roadmap beginnt nächste Woche.
- Transkripte und HTML-Prototypen in der hyperSPRINT-App ablegen; MCP-Server und gemeinsamer Standard folgen.
- Erster Kunde: Ziel **Ende Januar**.
- Messefeedback (Düsseldorf, Mi/Do) wird in den Sprint zurückgespielt (Zusage des Partnerkollegen laut Sprecher, unbestätigt).

## Offene Punkte

- Definition "erster Kunde" (Bestellung vs. Inbetriebnahme + Stromvertrag) und Wahl des Startkanals (Lars/Leif-Netz vs. Mercedes-Leads).
- "Herbert Challenge": annehmen? Welches Outcome? Termin?
- Endkunden-Profile für Freitag; wie Erreichbarkeit in zwei Tagen.
- Finaler Call-to-Action je Produktteil (Tarif online, Hardware via Installateur?) und Rolle der App vor dem Abschluss.
- Euro statt kWh: Steuer-/Rechnungsdetails und Edge Cases; Kommunikation der Boni; Preisangaben HEMS/Wallbox im Konfigurator.
- Installationskosten: gedeckelt, frei oder Richtpreis; Lead-Staffelung und Qualitätsmanagement.
- Governance für KI-Agenten im Kundenkontakt.
- Aufwand Knowledge Layer/Portal-Hosting (siehe [[26-12-01-tmh-10-ws-hems-customer-journey]]).
- Zahlen prüfen: 300.000 Installateure (vermutlich verhört), 3500 Installer, "30–40–50.000" Installateure in Deutschland, 2000 Mercedes-Fahrer, 1000 Mercedes-Leads.

## Erwähnenswerte Zitate

- "Heute ist Sketching-Tag. Morgen müssen wir Entscheidungen treffen." (Moderation, Sprecher nicht gesichert)
- "Der eine arbeitet für sein Auto. Der andere lässt sein Auto für sich arbeiten." (Kampagnenvideo, Fabian)
- "Wir machen nicht BiDi-ready und stehen hier mit vollem Support zur Seite … erstes BiDi-Projekt setzen wir gemeinsam, danach sollen wir selber laufen." (Installer-Journey-Präsentation, sinngemäß, Sprecher unbekannt)
- "Wenn der postet, dann muss es cool sein." (Sprecher unbekannt, zur Herbert Challenge)
- "Wir sind nicht E.ON, wir haben begrenztes Budget." (Sprecher unbekannt, Marketing/OKR)

## Betroffene Seiten

[[installateur-kanal]], [[endkunden-journeys]], [[hems]], [[bidirektionales-laden]], [[erloesmodelle-hems-bidi]], [[funnel-und-lieferantenwechsel]], [[oem-kanal]], [[solarmanager]], [[sonnen-tarif-learnings]], [[tarifrechner-entwurf]], [[loesungs-themen]], [[nordstern]], [[26-12-01-tmh-10-ws-hems-customer-journey]], [[26-12-01-installer-journey-1356]], [[26-12-02-installer-journey-1101]], [[26-11-30-hypersprint-montag-nachmittag]], [[hypotheses]], [[open-questions]], [[agenda-drafts]], [[stakeholders]], [[wiki-glossar]]
