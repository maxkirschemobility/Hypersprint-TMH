---
type: wiki
kind: source
id: 26-11-23-prep-lars
owner: orchestration
title: Vorbereitungsgespräch Käthe und Lars (Journeys, Kanäle, Org, Erwartungen)
updated: 2026-11-24
sources: ["[[20261123-quelle-prep-lars]]"]
---

# Vorbereitungsgespräch Käthe und Lars (Journeys, Kanäle, Org, Erwartungen)

- **Typ:** Transkript (Zweiergespräch, ca. 72 Min., Teams)
- **Datum:** 2026-11-23 (7 Tage vor Sprint-Start 30.11.)
- **Beteiligte:** [[kaethe]] ([[hypersprint]]-Team, iteratec), [[lars-lubatschowski]] ([[tmhe]], Produkt)
- **Raw:** [[20261123-quelle-prep-lars]]
- **Hinweis:** Das Transkript zeigt Lars' Miro-Board (Journeys) per Bildschirm. Die Inhalte des Boards sind nur über seine Beschreibung bekannt; das Board selbst liegt nicht vor (Export als MD wurde zugesagt). Aussagen von Lars sind seine Sicht, keine TMHE-Position.

## Zusammenfassung

Lars führt Käthe durch die aktuellen Endkunden-Journeys und Kanäle von [[tmhe]] und beantwortet ihre Fragen zu Produktbündel, Technik, Organisation und Erwartungen an den Sprint. Kernbotschaft: Das größte Problem ist die ungeklärte Produktbündelung ("Offering") und ihre Abstimmung firmenweit; Kunden verstehen das Angebot laut Kundeninterviews nicht. Priorität laut Lars: OEM-Kanal (Mercedes/VW) zuerst, danach Installateure. Käthe formuliert eigene Ideen (Foren-Agent, Wissensdatenbank für Org-Sync, Landingpage-Engine) und stellt klar, dass sie für interne Strukturierung ungern eine App baut. Verabredet: Lars schickt Assets (Hypothesen, Personas, Landingpage-HTML, Design-Prompt, Miro als MD, Installateur-Studie), Käthe gibt einen Teams-Ordner frei. Am 2026-11-24 hat Lars einen ganztägigen Produkt-Teamtag zur Bündelung.

## Neue Erkenntnisse

**Journeys und Produktlandschaft (Lars; Detail in [[endkunden-journeys]])**
- Vier Hauptcases: (1) reiner Stromtarif (V1G), (2) Haus + PV (+ E-Auto) mit [[solarmanager]]-HEMS und Tarif, optional BiDi-Charger, (3) OEM-Kanal (Mercedes/VW) mit Premium-Bundle, (4) Solarmanager-Bestandskunden. Dazu eine eigene Installateur-Journey (Schulung, Empfehlung). Lars nennt "4 Hauptcases"; die Zählung im Transkript ist nicht eindeutig (Kanäle und Cases laufen ineinander).
- Preisangaben (Lars, ungefähr): HEMS "ca. 750 € knapp 800 €" einmalig plus Abo; bidirektionale Wallbox "3000 Euro plus Installation". Vergleich: [[solarmanager]] nennt für das Gateway ca. 591–699 € (Perplexity, ungeprüft); Lars' Zahl ist wohl inkl. anderer Kosten oder anders gemeint (unklar).
- Tarifmodell: fixer Strompreis plus fixer Bonus für Auto, PV, Heimspeicher, monatlich verrechnet. Lars: "niemand will mehr einen dynamischen Stromtarif"; TMHE sei laut Lars der einzige Tarif mit Fixpreis plus Bonus, andere seien dynamisch (nicht geprüft; vgl. [[wettbewerb-hems-bidi]]).
- Ziel (Lars): 10.000 steuerbare Kunden bis Ende nächsten Jahres; Tarifkunden der Legacy-App zählen mit. Internes Ziel TMHE (Lars): möglichst viel Flexibilität aggregieren ([[flex-trading]]); die Brand dazu sei in Gestaltung, liegt bei [[niklas-hemberger]].
- Offene Produktentscheidungen "diese Woche": Ist [[solarmanager]]-HEMS auch mit fremden Tarifen als strategischer Eingang gewollt (Upgrade später)? Zeigt die eyond-Home-App neben dem TMHE-Tarif auch Solarmanager-Tarife? Wird PV-Direktvermarktung ein weiteres Modul (soll am 2026-11-24 geklärt werden)? Details der Tarife stehen laut Lars "leider" noch nicht fest.

**Kanäle und Priorität**
- Lars: Wenn es nach ihm ginge, kommt zuerst der OEM-Kanal (Mercedes-Kunden "pennen uns die Bude ein", "Product Market Fit"), dann Installateure (Priorität "definitiv"); alles dahinter (Awareness/Foren, Webshop, Solarmanager-Kunden, SEO/Landingpage) sei "gesetzt ist OEM Kanal, Installer; alles dahinter weiß ich nicht". Käthe rekonstruiert eine Rangfolge (OEM, Installer, Awareness, Webshop, Solarmanager); Lars stimmt zu, relativiert aber, das Ranking sei Marketing-Frage und müsse getestet werden. Käthe ergänzt nachträglich (2026-11-24) Lars' Sicht vollständig: 1. OEMs, 2. Installateure, 3. generelle Awareness, 4. TMHE-Shop, 5. Solarmanager, 6. die per Google auffindbare Landingpage. Über OEM, Awareness, Shop und Solarmanager landen Kunden ohnehin auch auf der Landingpage ([[endkunden-journeys]]).
- Lars' Modus: "wie kriegen wir es jetzt auf die Straße", weniger explorativ; Mercedes-Kunden brauchen einen eigenen, gebrandeten Direktkanal ohne Alternativen (nur das kompatible Bundle). Das Konfigurator-Ergebnis soll je nach Einstiegs-Journey nur ein Angebot ausgeben.
- Awareness-Budget: laut Lars faktisch keins, "organisch" ([[nordstern]] nennt Marktauftritt von Awareness bis Support, siehe [[26-11-17-prep-meeting]]; Spannung).
- Solarmanager-Kanal: ein paar tausend Kunden direkt ansprechbar (Lars, Zahl unsicher; Wiki: ~5000 laut [[2026-10-08-intro-briefing]]); eher Kampagne (eine Mail, später noch eine), kein Dauerkanal.

**[[installateur-kanal]]**
- Lars: Installateure sollen Hauptkanal werden, "eine unserer größten Hypothesen"; im Sprint soll einigermaßen viel Zeit darauf gehen (Assets, Schulung, Empfehlung). Installateure seien die besten Vertrauensgeber, TMHE als Marke unbekannt. Das HEMS allein sei für sie "mittelmäßig attraktiv", spannend werde es mit dem Verkauf der 3000–4000-€-Wallbox samt Installation (Provision).
- Es gibt vielversprechende Interviews: Installateure wollen BiDi anbieten ("wie kann ich es meinen Kunden anbieten?"). Gleichzeitig begrenzte Ressourcen; Frage ist, wie man sie upskillt (Lars).
- Käthe (aus Bekanntenkreis): Installateure hätten viele Aufträge und wenig Interesse an mehr; **Gegenindiz** im Wiki: ZVEH-Befragung, nicht pauschal ausgebucht ([[installateur-kanal]]). Beides Einzelbeobachtungen.
- Käthe regt an, einen Installateur zu interviewen, der nicht schon von Solarmanager überzeugt ist; Lars stimmt zu. Käthe will bei Claudia (und "Frank", unklar wer) nachhaken.
- Lars: Netzbetreiber-Anträge regeln die Installateure; TMHE muss dort kaum Druck machen.
- Installateur-App (Solarmanager): Installateure sehen ihre Endkunden und Geräte, richten Assets ein, sodass beim ersten Login des Endkunden alles aufgesetzt ist. App-Verantwortung liegt bei Produkt (nicht bei Niklas).
- Installateurkanal selbst (Webinare, Flyer, Landingpage zum Weiterempfehlen) ist laut Lars Niklas' Bereich (Marketing); hier ist noch kein fertiges Konzept.

**Regulatorik und Technik (Aussagen Lars, laienhaft; mit [[mispel]] abgleichen)**
- V2H geht laut Lars "vermutlich Anfang des Jahres" zunächst nur mit Mercedes und VW; V2G (Einspeisung ins Netz) werde "Mitte nächsten Jahres" relevant. Es ist unklar, ob "Anfang des Jahres" sich auf 2027 bezieht und ob V2H mit Mercedes bereits live ist (Lars: "schon gelauncht mit Mercedes"). **Abweichung** zu Niklas ([[26-11-17-prep-meeting]]): Rückspeisung aus Auto + PV erst ca. Ende 2027.
- Lars: Verteilnetzbetreiber müssten bidirektionale Einspeisung "seit diesem Jahr" rechtlich anbieten, täten es aber nicht. Das vereinfacht die Lage; laut [[mispel]] gilt im Übergang bis 2027-09-30 die Zustimmung von VNB und MSB (kein universeller Anspruch).
- Smart Meter: ca. 50 % der interessierten Haus-/PV-Kunden hätten bereits einen (Lars, Quelle unklar). Fehlende Zähler übernimmt ein wettbewerblicher MSB ("Metric", Schreibweise unsicher); das kostet ca. 6 Wochen Verzögerung, "kein Blocker". **Widerspruch** zu Käthe ([[20261117-quelle-kaethe-produkt-kundenbeduerfnisse]]: Partner in ca. 6 Monaten, unbestätigt). Siehe [[smart-meter-und-14a]].
- Lars: BiDi-fähige Wallboxen von Fremdherstellern sind meist nicht real BiDi-tauglich; moderne BiDi brauche DC-Wallbox; TMHE bietet kein Upgrade fremder Wallboxen an. Lars ist nach eigener Aussage nicht tief im technischen Detail (Käthe: AC-Wallbox, mutmaßlich).
- Purchases kommen bewusst spät: erst Smart-Meter-Aktivierung, Installationskosten, Netzbetreiber-Freigabe, dann Kauf (Lars).
- Installationscheck: Kunde prüft per Handy im Zählerschrank (inkl. Internet-Speed-Test), ein Handwerker bewertet online; kommt von einem externen Service Provider, eigene App. Käthe: Demo-Modus der HEMS-App dort einbauen; Lars: bisher zwei getrennte Journeys.
- Apps: **Legacy-App** (3–4 Jahre alt, für Tarifkunden, Kundenportal vorhanden), **White-Label-App** (Solarmanager im TMHE-Brand), **Haus-App für Mercedes** (eigene Entwicklung, gebrandet in Mercedes-Design, auf eyond-Design anpassbar; Nachfolger der Legacy-App; soll langfristig Solarmanager-Funktionen aufnehmen). Die White-Label-Variante wird gerade umgestaltet (Features raus, Business-Customizing, UX-Quick-Wins); Feature-Definition läuft, evtl. Teil des Sprints (Lars: große Themen liegen woanders). App mit Charger wurde getestet, laut Lars "holprig, theoretisch geht es".
- Endkundentests für erste Mock-ups: drei Tests am Mittwoch und Freitag dieser Woche (2026-11-25 und 2026-11-27).

**Organisation (Lars)**
- B2C-Stream: [[niklas-hemberger]] (Sales, Marketing, Webshop, "einer der größten Wallbox-Shops Deutschlands", Installateurkanal). Produkt-Stream: [[valentin-kunkel]] (OEM/Partner/Utilities, Flex Engine, "B2C Beyond Home", Lars' Bereich). Operations (Support, CRM) unter Frank (Name im Transkript "Bennemann"; im Wiki Frank Schwennemann, vermutet). Development/Tech: [[stefan-morscher]] (Nachname im Transkript "Morschel").
- Zuständigkeiten (Käthe, nachträglich 2026-11-24, ergänzt und korrigiert Lars' Aussagen im Gespräch; Käthes Quelle ist nicht genannt):
  - [[frank-schwennemann]]: Operations (Support); dort hängt auch das CRM, wo "Carina" (Nachname unbekannt) Bescheid weiß.
  - [[valentin-kunkel]]: Produkt, dazu OEM-Management, Tarif-Management (mit GETEC), Flex Engine sowie das B2C-Produkt eyond Home und eyond; demnächst eyond Drive und die Installer-App.
  - [[niklas-hemberger]]: das gesamte B2C-Business: Vertrieb, Marketing, Wallbox-Shop und Installer-Kanal.
  - [[stefan-morscher]]: Tech, Partner, eyond White Label und CCSMS.
- Lars' ursprüngliche Aussagen zur Verteilung (Tarifdefinition bei Valentin, Bonusberechnung/technisches System bei Stefan, "Michi"/Michael für das Tarifsystem) bleiben als Gesprächsstand stehen; Käthes Zusammenfassung gilt als bessere Sicht, Abweichungen (z. B. Rolle von [[michael-hogebom]]) sind unbestätigt. Tech-Teams: agile Unterteams, kein dediziertes Team für Home (Lars, unsicher).
- Käthe kennt die Struktur aus früherer Zusammenarbeit; sie kommentiert, dass bei vielen Experten die gemeinsame Sprache zu "Produkt" Herausforderung sei (Käthe, keine TMHE-Aussage).

**Schmerzpunkte und Erwartungen (Lars)**
- Lars' vorrangige Frage (Käthe, nachträglich): Wie baut man eine Brand? Die Antwort kennt [[niklas-hemberger]] vermutlich gut; hier ist Lars' Sicht darauf.
- Größter Schmerz: unklare Produktbündelung, daraus die Funnels abzuleiten; noch nicht firmenweit gesynct. Alle Kundeninterviews zeigen laut Lars, dass Kunden das Angebot nicht verstehen, nicht wissen, wann es für sie passt, und es nicht attraktiv genug finden (seine eigene Landingpage "checken die Leute überhaupt nicht").
- Klarheit entsteht für ihn, wenn Endkunden/Installateure das Angebot zeigen bekommen und es verstehen ("Ah, das baut ihr"), nicht durch Edge-Case-Listen; sein Instrument ist die Landingpage.
- Wünsche an den Sprint (Lars): interne Klarheit über das Offering, ausgestaltet und mit Endkunden validiert; schnelleres Arbeiten als Team mit KI und Teamsync. After Sales mitdenken, aber noch nicht dringend (Produkt soll modular upgradebar sein; Upgrade-Pfad ist Mehrjahres-Thema). Operations werde sehr wichtig (Support, Selbstbedienungsportal, Community der PV-Foren-Nutzer "müssen wir ownen").
- Konkrete Ideen/Need (Lars): "Marketing-Engine", die Content und Bildmaterial liefert; Landingpage pro Anwendungsfall, iterierbar; Marketing sei untergewichtet. CEO [[thomas-raffeiner]] war laut Lars "mittel begeistert" vom Landingpage-Entwurf.
- Lars nutzt laut Käthe "Open Code" (Desktop) und führt Fragen in Obsidian (Lars: "noch nicht ausformuliert"); er sammelt am 2026-11-24 im Produkt-Teamtag offene Fragen.

**Ideen von Käthe (keine TMHE-Positionen)**
- KI-gestützte Foren-Antworten (Vorschläge, Freigabe durch Mensch, Account eines TMHE-Mitarbeiters), Support-Kontakte der Netzbetreiber sammeln und im Funnel anzeigen, Demo-Modus im Installationscheck, QR-Code-Handover Web zu Mobile, Channel-Switch im Konfigurator, Wissensdatenbank/Agenten zum Org-Sync (Transkripte gegen TMHE-Wiki gegenprüfen), CRM mit zufriedenen Kunden (Referenzen), Support-Prompts für Store-Bewertungen, Community-Präsenz.
- Käthe: für interne Strukturierung keine App ("so etwas maintained danach keiner"); eher Tarifrechner/Seite plus Agenten-Ansatz. Lars: eigentlicher Bedarf sind Org-Sync, Bundle-Klarheit und attraktives Offering; Features seien aktuell nachrangig. Das stützt [[hypotheses]] H7 und verschiebt den Sprint-Output Richtung Offering/Marketing (siehe H18–H20).
- Käthe zitiert das Sprintziel ("Marktauftritt von Ion für BD-Charger, Solarmanager und Tarif für zwei Zielgruppen ... Klick-Dummy ... After-Sales-Prozesse geklärt") und sagt, es gehe weniger ums Explorieren als um "auf die Straße bringen" ([[nordstern]]).

## Offene Punkte

- Lars schickt: Hypothesen je Stream mit Test-Setups, Personas, MDs, Design-Prompt, Landingpage-HTML, Miro-Export (als MD), Installateur-Studienprojekt, Design-Asset-Ordner (große Bilder). Mail ohne Bilder, falls Teams-Ordner nicht rechtzeitig. Käthe gibt einen Teams-Ordner frei. Lars schickt ggf. zuerst an [[claudia-haepp]] (Konsolidierung, Hypersprint-App); Käthe will die Dateien direkt, weil sie nur zwei Tage Vorbereitungszeit hat.
- Käthe: Installateur ohne Solarmanager-Bindung in die Interviews aufnehmen (bei Claudia nachhaken).
- Lars/Produkt: Entscheidungen zu Tarif-Kombination (fremde Tarife), PV-Direktvermarktung, Anzeige fremder Tarife in der App; Produkt-Teamtag 2026-11-24.
- Nach dem Teamtag Lars' gesammelte offene Fragen erfragen.
- Klären: Ist Michael ("Michi") im Sprint dabei (Tarifsystem, Tarif-Management mit GETEC bei Valentin)? Lars hat darauf hingewiesen, ob Valentin entschieden hat, weiß er nicht.
- Käthe nimmt mit: Tarifdetails müssten für das Offering feststehen (stehen laut Lars nicht), Brand-Fragen an Niklas.

## Kernpunkte

1. Offering/Bündelung ist der Engpass, nicht Feature-Entwicklung.
2. OEM-Kanal vor Installateuren; Rest unpriorisiert und ungetestet.
3. Fixpreis-Tarif mit Bonus plus [[solarmanager]]-HEMS plus optional BiDi-Charger ist das Flagship-Bundle.
4. Mehrere Apps und Journeys existieren parallel (Legacy, White-Label, Mercedes-Haus-App, externer Installationscheck).
5. Org-Zuständigkeiten für Tarif/Bonus/CRM/Support sind verteilt; Sync ist ein Pain.

## Entscheidungen / Zusagen

- Keine Entscheidungen. Zusagen: Lars schickt Assets (siehe Offene Punkte); Käthe gibt Ordner frei, hakt wegen Installateur-Interview nach, probiert Agenten-Ansatz für Org-Sync aus (Absichtserklärung).

## Offene Fragen

Siehe [[open-questions]], Abschnitt "Gespräch Käthe/Lars 2026-11-23".

## Erwähnenswerte Zitate

- Lars: "Wenn wir unsere innere Klarheit haben, wie es anhört, dann schreibt sich die Landingpage von alleine."
- Lars: "Das ist, glaube ich, so fühlt sich Product Market an" (zu Mercedes-Kunden, die TMHE die Tür einrennen).
- Lars: "Gesetzt ist OEM-Kanal, Installer, alles dahinter weiß ich nicht."
- Lars: "Ein richtig attraktives, geiles Offering wäre ein Game Changer für uns."

## Verhörer (neu normalisiert, Details im [[wiki-glossar]])

V1G, V2H, V2G, HEMS, BiDi, Solarmanager (Varianten Soma/Summa/Sulla/Zooma), Wechselrichter, Smart Meter, White Label, Klarheit, PV, Produktbündelung, Wissensdatenbank. Namen: Stefan Morscher, Frank Schwennemann (vermutet). Nicht aufgelöst: "Minecraft", "Tobias Kost", "Nils ist Stefan Morschel", "Metric", "DAM".

## Betroffene Seiten

[[lars-lubatschowski]], [[stefan-morscher]], [[michael-hogebom]], [[frank-schwennemann]], [[valentin-kunkel]], [[niklas-hemberger]], [[solarmanager]], [[tmhe]], [[installateur-kanal]], [[online-abschlussstrecke]], [[bidirektionales-laden]], [[hems]], [[endkunden-journeys]], [[wiki-glossar]], [[open-questions]], [[hypotheses]], [[stakeholders]], [[wiki-overview]]
