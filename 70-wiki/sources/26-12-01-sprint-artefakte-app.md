---
type: wiki
kind: source
id: 26-12-01-sprint-artefakte-app
owner: orchestration
title: Sprint-App-Artefakte (Lightning Demos, Solution Sketches, Roadmap, Prototyp-Link)
updated: 2026-12-04
sources: ["[[20261130-quelle-app-artefakt-link-zum-prototyp]]", "[[20261201-quelle-app-artefakt-ws-installer-lighting-demos-zusammenfassung]]", "[[20261201-quelle-app-artefakt-ws-offering-lighting-demos-zusammenfassung]]", "[[20261201-quelle-app-artefakt-ws-operation-model-lighting-demos-zusammenfassung]]", "[[20261201-quelle-app-artefakt-ws-customer-lightning-talks-zusammenfassung]]", "[[20261201-quelle-app-artefakt-ws-customer-solution-sketches-zusammenfassung]]", "[[20261201-quelle-app-artefakt-ws2-installer-sketching-your-big-bet-summary]]", "[[20261201-quelle-app-artefakt-ws-operation-model-sketching-your-big-bet]]", "[[20261203-quelle-app-artefakt-product-roadmap-kanban-board]]"]
---

# Sprint-App-Artefakte (Export vom 2026-12-04)

- **Typ:** Dokumente (9 Artefakte aus der hyperSPRINT-App, `artefakte/`)
- **Datum:** 2026-11-30 bis 2026-12-03
- **Beteiligte:** Namen nur an einzelnen Karten (siehe Abschnitte); Lars, Valentin, Frank, David, Jonas Münz, Michi H. (Offering); Feisi, Matthias, Cihan, DAniel, Sabrina, Kathrin (Solar Manager) (Installer); Claudia, Katharina, Max Kirschning, Chris Ehl, André (Operation Model)
- **Herkunft:** Kopfzeile jedes Artefakts nennt Phase, Version und **origin (user/agent)**. Die vier Lightning-Demo-Zusammenfassungen und die zwei "Big bet"-Summaries sind **KI-erzeugt (origin agent)** aus Karten-Sammlungen, zwei Customer-Zusammenfassungen sowie Prototyp-Link und Roadmap sind **von Nutzer:innen** angelegt (Customer-Texte vermutlich KI-gestützt, Origin "user"). Die Summaries sind **Zusammenfassungen, keine Rohkarten**: Stimmenzahlen und Auswahlentscheidungen fehlen weitgehend ausdrücklich.
- **Raw:** [[20261130-quelle-app-artefakt-link-zum-prototyp]], [[20261201-quelle-app-artefakt-ws2-installer-sketching-your-big-bet-summary]], [[20261201-quelle-app-artefakt-ws-customer-lightning-talks-zusammenfassung]], [[20261201-quelle-app-artefakt-ws-customer-solution-sketches-zusammenfassung]], [[20261201-quelle-app-artefakt-ws-installer-lighting-demos-zusammenfassung]], [[20261201-quelle-app-artefakt-ws-offering-lighting-demos-zusammenfassung]], [[20261201-quelle-app-artefakt-ws-operation-model-lighting-demos-zusammenfassung]], [[20261201-quelle-app-artefakt-ws-operation-model-sketching-your-big-bet]], [[20261203-quelle-app-artefakt-product-roadmap-kanban-board]]

## Zusammenfassung

Die Artefakte bilden Dienstag (Lightning Demos, Sketching, Solution Sketches) und Donnerstag (Roadmap) des Sprints ab. Inhaltlich am gewichtigsten sind die **Customer Solution Sketches** (neun Lösungen entlang der Journey-Stages) und die **Produkt-Roadmap** (konkrete Termine 31.1., 15.2., Q1-Q4 2027). Die Lightning-Demo-Seiten sind Ideenlisten ohne Priorisierung, außer einer Stimme im Offering-Team.

## Neue Erkenntnisse (je Artefakt)

### 1. Link zum Prototyp (2026-11-30, Phase Map, user, v4)
- Verweist auf den Prototyp-Host bei CloudFront (`https://d2skews8mv4kld.cloudfront.net`), Basic-Auth mit Nutzer und Passwort im Raw (hier bewusst nicht kopiert). Das Passwort ist im Raw im Klartext hinterlegt; Zugangsdaten in der Sprint-App weitergegeben (siehe [[prototyp-tech-setup]]).

### 2. WS Installer - Lightning Demos (2026-12-01, agent, v1)
- Ideenkarten ohne Votes. Ergänzt [[26-12-01-installer-ideen-1214]]; die Karten sind Quelle dieser Ideensammlung (Namen an den Karten). Inhalte:
  - **Schulung/Einstieg:** Trainingsportal mit Videos, mögliche **Zertifizierungspflicht** (Feisi); Einrichtungsassistent mit Installationsvideos in der Installer-App ([[kathrin-rust]], Solar Manager); YouTube-Channel ([[matthias-suttner]]).
  - **Sichtbarkeit/Vermittlung:** Partnerseiten wie Aroundhome, Werkfinder ([[cihan]]); Installer-Network (Feisi); Planungstool nach PV-Vorbild (Matthias); Produktübersicht mit Kompatibilitäten, bei BiDi-Wallboxen Fahrzeuge und Softwarestände (Feisi); Landingpage für Installateure (DAniel); Prozesse vor Ort vereinfachen ([[sabrina]]).
  - **Kapazität/Vertrauen:** **Octopus Energy** bildet Gas-Techniker in **zehn Tagen** zu Wärmepumpen-Installateuren aus, betreibt Trainingszentrum und "Cosy Accredited Installer"; Heat Geek schult externe Betriebe (DAniel). **Heat Geek:** über **2.000** Heizungsbauer nutzen die Plattform; Garantie nur bei Plattformbuchung (DAniel). Installationsreferenzen, Testgerät/Showroom, **Referrerprogramm** mit eigenen UTM-Parametern wie Tesla (Cihan), Zertifizierungslabel "by Mobilityhouse" (Feisi), digitaler **Produktflyer** als Visitenkarte mit QR (Feisi).
  - **Vorbereitung/Support:** Vorab-Checkliste per App oder KI-Agent (Feisi); **Tesla One** zeigt "Training Required" bis Tesla-Academy-Prüfung; **ServiceTitan Pricebook Pro** (Festpreis-Leistungen, drei Stufen, Finanzierung) (DAniel); Remote-Support (Matthias); **VNB-Anmeldevorlagen** (Feisi); **Testinstallation** zum kleinen Preis, danach B2C-Testpartner (Kathrin, Solar Manager).
- Bezug: [[installateur-kanal]]; "Zertifikat" passt zur Hypothese "Schulung durch TMH mit Zertifikat". Namen: "Feisi" und "DAniel" sind im Wiki nicht als Entity geführt (Zuordnung offen).

### 3. WS Offering - Lightning Demos (2026-12-01, agent, v1)
- **Einzige Stimme:** **SonnenVPP** (Story rund um die Vorteile communitybasierter Energie) (Lars).
- Weitere Beispiele (Name der Karte -> Beitragende): 1KOMMA5 Positionierung/Value Proposition konsistent (Valentin); Sonnen: rein modular aus Energy Supply, Flex, PV (Frank); **NeoGrid AI von Ostrom** (einfaches kWh-Preis-Offering, "nur Uni") (Valentin); Enode, Tibber, eon home comfort ("Sternchenhinweise als Nachteil", Valentin), SpotMyEnergy-Bonuskommunikation, Ladetarif als Bonus-Analogie (EnBW; David), Clever PV (Free Trial, einfaches HEMS), **Enpal**-Komplettpaket und **Progressive Disclosure**, EnBW Mavi, E3DC, Apple One, **Luox-Erlösrechner**, Tesla Energy Solutions (Selbstkonfiguration), tado, Flow Power, Yellow HEMS, Octopus zero energy homes.
- Details der mündlichen Diskussion in [[26-12-01-lightning-demo-offering]]. Wettbewerbs-Bezug: [[sonnen]], [[spot-my-energy]], [[heartbeat-ai]] ("1KOMMA5").

### 4. WS Operation Model - Lightning Demos (2026-12-01, agent, v1)
- Inspirationen für Kundenerlebnis, KI und Abläufe, **keine Stimmen**. Besonders relevant: **LichtBlick** als KI-natives Operating Model (**80 % aller Kundeninteraktionen und Prozesse KI-gestützt**, "Intent Studio") (Chris Ehl); Octopus Customer Support (Daten vorab per KI; aktiver Anruf beim Wechsel) ([[katharina-wagner]]); **Getting-Started-Guide in der App** ([[max-kirschning]]); **Capability Map für Mensch und KI** (Chris Ehl); **KI-Agent für 1st-/2nd-Level-Support** mit vorhandenen Tickets, Varianten "kein KI-Feeling" vs. offener KI-Umgang (André, Referenz P3); **parallele statt sequenzielle Installationsprozesse** (VNB und Smart Meter) ([[andre-meining]]); flexibles **Workflowtool** für Installer- und Customer Journey (Referenzen installer.com, Flexiflow, Reonic) (André); KI-Trafo-Team bei iteratec; "Thinking in Skills" (Max Kirschning); Amazon/PayPal/Terminbuchung/Nuki/Thermomix-Beispiele (Claudia).
- "Claudia" (Karten Amazon, PayPal, Nuki, Thermomix, Tesla-Navigation): Rolle unklar, möglicherweise [[claudia-haepp]] (unbestätigt).

### 5. WS Customer - Lightning Talks (2026-12-01, Phase Sketch, user, v3)
- **Fünfzehn Ideen in fünf Clustern** (A Erlebbar/einfach erklären, B Personalisierung/durchgängige Journey, C Kernbotschaften, D Zielgruppen/Vertriebslogik, E Content/Vertrauen/Community). **Sprecherzuordnung fehlt.** Kernaussagen:
  - **Erlebbar:** Demo-Installationen in den **10-20 größten Media Märkten** und in Musterhausparks; **Konfigurator** nach IKEA-PAX/Enpal-Muster, Start mit ChargeLine BiDi und HEMS, speicherbar, Demo-Link vom Installateur an Kunden, Basis: vorhandener Wallbox-Konfigurator und V2G-Strecke für Mercedes-Benz/Jumptec ([[jumptech]]); Erklärer auf "Drittklässler-Niveau"; **Installateur-Matching per PLZ** (SodaStream-Händlersuche), Fallback bundesweit **Service4Charger und ElektroEU**, vorqualifizierte Leads.
  - **Personalisierung:** **Home Passport** ab erstem Touchpoint mit KI-Agenten für Personas und Ansprache; Repository mit Skills (CI, Designguide) und Agenten für Landingpage-Tests/Git-PRs; **ein Painpoint von der Anzeige bis zum CTA**.
  - **Botschaften:** Unabhängigkeit (Geopolitik, schwankende Strom-/Spritpreise) als emotionaler Einstieg, V2H/BiDi als "Einstiegsdroge" zum Bundle; Auto als **Asset statt Kostenfaktor**; Autobatterie (70-90 kWh) als großer Hausspeicher, Klimaanlagen-Aufhänger; Hinweis aus der Runde: ein **kleiner Hausspeicher bleibt nötig**, weil Autos Grundlasten von wenigen hundert Watt nicht effizient liefern; 10 kWh Stationärspeicher kosten ca. **8.000 EUR**.
  - **Vertriebslogik:** Low-Entry und "**Ready Path**"-Upselling ("Mit Charger XY sparst du weitere 400 EUR"); erst bestehende Leads bedienen und lernen, dann Menschen vor Auto-/Haus-/PV-Entscheidung erreichen; OEM-Know-how (offene Kompatibilitätsliste wie Elli); "Petrolheads" (Tuning-Szene, Autogalerie Dresden) als Fürsprecher.
  - **Content/Vertrauen:** Kundenserie über mehrere Wochen, Paid-Social-Verstärkung; Testimonials, Bewertungsmanagement mit Ziel **mindestens 4,3 Sterne Trustpilot**; Community nach sonnenCommunity-/Sonnen-VPP-Vorbild, Kunden werben Kunden, Spar-Challenges, Gamification.
- **Abgleich:** HGI: Claim "keine Stromkosten" in allen Interviews unglaubwürdig, **Gamification Rang 6** ([[2026-11-18-hgi-research-zusammenfassung]]); die Community-/Gamification-Ideen (15) sind daher als Hypothese zu prüfen. Die V2X-Research sieht Gamification bei der Persona "Optimizer" ([[2025-q4-v2x-research]]). Das Autarkie-Narrativ (7) widerspricht der Aussage im Offering-Team, BiDi bringe kaum Autarkiegewinn ([[26-12-01-ws-offering-review-decide]], einzelne Aussage).

### 6. WS Customer - Solution Sketches (2026-12-01, Phase Sketch, user, v3)
- Neun Lösungen, nach Journey-Stage zugeordnet ("Conversion = Entscheidung"). **Abdeckung ungleich:** Awareness 1-3, Consideration 4-6, Consideration -> Entscheidung 7, Entscheidung nur teilweise durch 7, **Umsetzung und Nutzung: keine Lösung**, Empfehlung 8, stage-übergreifend 9.
  1. **E-Auto als aktiver Vermögenswert** (Video, zwei Nachbarn; Tagline "Der eine arbeitet für sein Auto, der andere lässt sein Auto für sich arbeiten").
  2. **Musterhauspark als Erlebnisort** (herstellerunabhängiger Demonstrator, z. B. Poing; auch im Media Markt).
  3. **Stromausfall-Spot** ("Plötzlich Stromausfall. Bei dir bleibt das Licht an."); Hinweis: **Notstromfunktion kommt erst nächstes Jahr**.
  4. **Installateursuche mit vorqualifizierter Lead-Übergabe** (PLZ, Geräte-/Kompatibilitätscheck, Karte mit PV/WP/Wallbox-Kompetenz, ElektroEU als Fallback; zwei HTML-Seiten Kunden-/Lead-Sicht); in der Diskussion eher **unterer Funnel**.
  5. **Content-Serie mit echten Kund:innen** (Instagram-Mock-up, Ersparnisrechner-Schieberegler "Auto steht 20 h zu Hause -> 2.000 EUR pro Jahr", Countdown), Verbreitung über Installateurkanäle.
  6. **Energiewelten, Datenstorytelling** ("Am Anfang etwas mehr, ab Jahr 4 im Plus"; **belastbare Zahlen fehlen**).
  7. **Energiekompass (Ready Pass)**: Fragebogen -> Angebot mit Kosten/Ersparnis und **Briefing für den Installateur**.
  8. **eyond Villages, das Dorfkraftwerk** (sonnenCommunity-Vorbild; Treuebonus, Gold/Silber, QR-Code für Nachbarschaftsempfehlungen, Wettbewerb "autarkstes Dorf Deutschlands").
  9. **Pain-Point-Journey-Framework**: ca. **zehn Pain Points** testen, die **vier** mit Traction skalieren; Antworten in den **Home Passport**; gemeinsamer CTA (online kaufen oder Installateur finden); Nurturing-Schleife.
- **Erkenntnis der Runde:** Wirkung nur bei verifizierten Pain Points; offen, ob aus bestehenden Leads (**ca. 2.000**), Umfragen/Studien oder neuen Kampagnen. Verlinkte Artefakte (Videos, HTML) liegen in den hyperSPRINT-Dateien (liegen teils unter `dokumente/Day_2_-_Customer/` im Export).
- **Abgleich:** Die V2X-/HGI-Research bewertet "Rechnung/Beispielrechnung" und Sicherheit als zentral ([[26-12-02-bidi-kunden-insights-eyond]]); Lösung 6 (Break-even Jahr 4) benötigt belastbare Zahlen. Notstrom (3) ist laut V2X-Research ein Treiber des "Safety Pragmatist", aber erst nächstes Jahr verfügbar. Nähe zu [[endkunden-journeys]] (Cases) und [[funnel-und-lieferantenwechsel]].

### 7. WS2 Installer - Sketching "your big bet" (2026-12-01, agent, v1)
- **Leer:** eine Karte "Zusammenfassung", **kein inhaltlicher Output**, keine Konzepte, keine Votes (DAniel). Der Installer-Sketch-Inhalt ist nur in den Aufnahmen belegt ([[26-12-01-installer-journey-1356]]).

### 8. WS Operation Model - Sketching "your big bet" (2026-12-01, agent, v1)
- Eine Idee: **sequenzielle -> parallele Installer-Journey** (André, vermutlich [[andre-meining]]). Passt zur "parallele Installationsprozesse"-Karte (VNB/Smart Meter) in Abschnitt 4 und zu [[20261130-quelle-bidi-customer-journey-jumptech]].

### 9. Product roadmap, Kanban Board (2026-12-03, Phase Building, user, v1)
- Termine/Meilensteine (Export 2026-12-03 10:37, Themen-Spalte ohne Zuordnung zu Teams):
  - **31.1.:** Kunde übergibt Lead an Elektriker; Installateur kann separates **eyond HEMS** kaufen; Installateur kann **ChargeLine BiDi im Webshop** kaufen.
  - **15.2.:** **Erster Kunde ist installiert** (eyond Wallbox, eyond HEMS und eyond HEMS App); Kunde kann **eyond HOME Energietarif** abschließen.
  - **Q1 Rest:** Kunde bekommt ersten **Flex Bonus ausgezahlt** (manuell, siehe Q2 "automatisiert").
  - **Q2:** eyond HEMS auf eyond ChargeLine BiDi; Flex Bonus automatisiert; **eyond Tarif für Solarmanager HEMS**.
  - **Q3:** Kundenflex wird im Portfolio vermarktet.
  - **Q4:** **Einspeisung durch Speicher und Fahrzeug funktioniert (H2G)**.
- **Abgleich:** Das Jahr ist nicht genannt (2027 angenommen, unbestätigt). 31.1. deckt sich mit "Ende Januar verkaufbar" in [[26-12-02-installer-journey-1101]]; H2G "nicht vor Oktober 2027" (ebenda) passt zu Q4. Die Roadmap stellt den **Tarif** erst auf 15.2. (nach Hardware); dagegen stehen Prios "Einstieg: HEMS, V2H" ([[26-12-02-prios-business]]). Die Roadmap-Details (Verantwortliche, Quelle der Termine) sind unklar; Termine sind Arbeitsplanung, kein Beschluss der TMHE-Führung (unbestätigt). Die vier Einträge für 31.1./15.2. weichen leicht von "vier Produkte Ende Januar" ab (nur drei Einträge zum 31.1.).

## Entscheidungen / Zusagen
- Keine formellen Entscheidungen in den Lightning-Demo-/Sketching-Artefakten (Zusammenfassungen betonen: keine Votes/Auswahlen), außer **eine Stimme** für SonnenVPP im Offering-Team.
- Roadmap-Termine 31.1., 15.2., Q1-Q4 als Planungsstand vom 2026-12-03.

## Offene Punkte
- Echte Pain Points: Quelle (2.000 Leads, Umfragen, Kampagnen); Zahlen für Energiewelten-Story.
- Lücken in der Journey: Umsetzung und Nutzung ohne Lösung; Entscheidung nur teilweise.
- Rollen von "Feisi", "DAniel", "Claudia" zuordnen; Karten-Rohdaten/Votes liegen nicht vor.
- Roadmap: Jahr, Verantwortliche, Abhängigkeiten (Smart Meter, VNB, MiSpeL).

## Erwähnenswerte Zitate
- "Der eine arbeitet für sein Auto, der andere lässt sein Auto für sich arbeiten." (Tagline Lösung 1, Customer)
- "Zehn Pain Points testen, vier skalieren, und nie wieder die falsche Landingpage." (Tagline Lösung 9)

## Betroffene Seiten
[[26-12-01-installer-ideen-1214]], [[26-12-01-lightning-demo-offering]], [[26-12-01-ws-offering-review-decide]], [[26-12-02-prios-business]], [[26-12-02-bidi-kunden-insights-eyond]], [[installateur-kanal]], [[endkunden-journeys]], [[oem-kanal]], [[funnel-und-lieferantenwechsel]], [[prototyp-tech-setup]], [[loesungs-themen]], [[hypotheses]], [[solarmanager]], [[sonnen]]
