---
type: source
id: 20261020-quelle-research-foundation-b2c-installateur-gtm
owner: installer-journey
author: "agent:claude (Übertrag aus dem Wiki, Käthe)"
created: 2026-12-04
origin: dokument
date: 2026-10-20
sprint-tag: vorbereitung
original: "TMHE hyperSPRINT Research-Foundation für B2C und Installateur-GTM(1).md"
---

<!-- Rohmaterial unverändert (Übertrag aus dem Wiki). Nicht interpretieren. Zusammenfassung: siehe 70-wiki. -->

# TMHE hyperSPRINT: Research-Foundation für B2C und Installateur-GTM

**Recherchestichtag: 20. Oktober 2026.** Deutschland steht im Mittelpunkt; Österreich und die Schweiz dienen gezielten Vergleichen. Der Bericht ist eine Recherchegrundlage für Produkt-, Vertriebs- und Pilotentscheidungen, keine Rechtsberatung.

## Navigation und Leseschlüssel

[Executive Summary](#1-executive-summary) · [Regulierung](#2-regulierung-mispel-speicher-und-bidirektionales-laden-höchste-priorität) · [Installateur-GTM](#3-installateur-gtm-markt-bedürfnisse-und-partnerprogramme) · [Kunden](#4-kundenwünsche-zahlungsbereitschaft-und-vertrauensbarrieren) · [Primärdaten](#5-marktsegmente-und-primärdaten) · [Geschäftsmodelle](#6-erlöse-und-geschäftsmodelle-flexibilität-dynamische-tarife-und-bidi) · [Funnel](#7-funnel-leadgen-und-wechselprozess) · [Technologie](#8-anbieter--und-technologie-lücken) · [Lücken](#9-widersprüche-und-evidenzlücken) · [Quellen](#10-quellenverzeichnis).

Die Kennzeichnungen **Belegte Fakten**, **Interpretation für TMHE** und **Offene Fragen / nicht belastbar belegbar** sind bewusst getrennt. „Anbieterangabe“ belegt eine öffentlich kommunizierte Leistung oder Kondition, nicht deren tatsächliche Realisierung bei Kund:innen. Alle verwendeten Quellen wurden am **20.10.2026** recherchiert beziehungsweise abgerufen; das Quellenverzeichnis enthält zusätzlich Veröffentlichungs- oder Dokumentdaten, soweit feststellbar.

Für die Evidenzbewertung bedeutet „hoch“ einen belastbaren Befund für die jeweilige eng definierte Aussage, nicht automatisch allgemeine Übertragbarkeit. Repräsentative Einstellungsbefragungen belegen keine Kaufconversion; Registerbestände belegen keinen adressierbaren Bundle-Markt. Ein fehlender öffentlicher Beleg ist kein Beleg dafür, dass eine Leistung oder Kondition nicht existiert.

# 1. Executive Summary

Kurzfazit: Für einen frühen Test empfehle ich ein eng definiertes Retrofit-Angebot und eine getrennte BiDi-Pilotspur. Die rechtliche und operative Freigabe muss je Messkonzept und Netzgebiet erfolgen, nicht allein anhand einer Hardware-Kompatibilitätsliste. Die folgende Zusammenfassung verdichtet belegte Befunde und ausdrücklich gekennzeichnete Empfehlungen; insbesondere darf aus einem verabschiedeten Regelwerk kein sofort bundesweit lieferbares Angebot abgeleitet werden.

- **Fakt: MiSpeL ist beschlossen.** Die finale Festlegung trägt das Az. **618-25-02**, datiert auf **01.10.2026**, und enthält eine Übergangsregel bis **30.09.2027** mit Einverständnis sowohl des Netz- als auch des Messstellenbetreibers; die Pauschaloption steht zusätzlich unter Beihilfevorbehalt. [BNetzA, MiSpeL-Tenor, 01.10.2026][S01]
- **Offener stichtagskritischer Punkt: Bekanntgabe ist nicht Beschlussdatum.** Der Tenor lässt die Wirkung mit Bekanntgabe eintreten; das Amtsblatt vom 07.10.2026 nennt die öffentliche Zustellfiktion nach zwei Wochen, die am Recherchestichtag noch nicht abgelaufen sind. [BNetzA, Amtsblatt 19/2026, Vfg. 73/2026, 07.10.2026][S02] **Interpretation:** Keine pauschale Zusage „seit 1. Oktober allgemein wirksam“ ohne Prüfung der konkreten Bekanntgabe.
- **Fakt: BK6-24-210 ist nicht das alte MiSpeL-Aktenzeichen.** Es gehört zu MaBiS-Hub, einem separaten Bilanzierungsverfahren; MiSpeL und MaBiS-Hub sind fachlich verwandt, aber nicht identisch. [BNetzA, MaBiS-Hub-Verfahrensseite, Abruf 20.10.2026][S06]
- **Fakt: Stromsteuer und Netzentgelte wurden über unterschiedliche Gesetze verändert.** BGBl. 2025 I Nr. 340 enthält die Stromsteueränderungen einschließlich § 5a Abs. 3 StromStG; BGBl. 2025 I Nr. 347 ändert separat § 118 Abs. 6 Satz 3 EnWG und verweist dort auf § 21 EnFG. [Bundesgesetzblatt, Nr. 340 und Nr. 347, jeweils 22.12.2025][S07] [Bundesgesetzblatt, Nr. 347, 22.12.2025][S09]
- **Interpretation: Nicht alle Haushalte sollten dasselbe Produkt erhalten.** HEMS, PV-Eigenverbrauch, V1G und § 14a können eine erste Produktspur bilden; V2G mit Marktvermarktung braucht eine eigenständige Freigabe- und Abrechnungsstrecke. Die zugrunde liegenden unterschiedlichen Mess- und Marktrollenvoraussetzungen sind in MiSpeL und den §-14a-Regelungen dokumentiert. [BNetzA, MiSpeL-Anlage 1, 01.10.2026][S04] [BNetzA, Steuerbare Verbrauchseinrichtungen, Abruf 20.10.2026][S16]
- **Fakt: Das TMHE-Ausgangsbild ist bereits konkreter als ein Greenfield-HEMS.** TMHE und Solar Manager haben am 18.06.2026 eine Home Energy Solution mit HEMS, ChargeLine BiDi, FlexibilityAggregator und FlexibilityTrader angekündigt; sie wird als in Entwicklung beschrieben, ohne veröffentlichten allgemeinen Verkaufsstart. [TMH/Solar Manager, gemeinsame Pressemeldung, 18.06.2026][S57]
- **Fakt: Smart Meter bleiben ein Selektionskriterium.** Zum 30.06.2026 meldet die BNetzA **3.172.579 iMSys an 54.135.202 Messlokationen, entsprechend 5,9 %**, gegenüber **26,1 %** in einer definierten Pflichtgruppe; das sind verschiedene Nenner. [BNetzA, Roll-out intelligenter Messsysteme, Aktualisierung 21.09.2026][S14]
- **Fakt: Installateurkapazität ist nicht einfach „ausgebucht“.** ZVSHK meldet für 2025 rückläufige Aufträge bei weiterhin strukturellem Fachkräftebedarf; die ZVEH-Herbstbefragung 2025 nennt 12,3 Wochen durchschnittlichen Auftragsvorrat und 46,5 % Betriebe mit offenen Stellen. [ZVSHK, SHK-Handwerk 2025: Bilanz, 04.05.2026][S23] [ZVEH, Herbstkonjunktur 2025, n=1.562][S22]
- **Fakt: Interoperabilität und Fachwissen sind empirisch sichtbare GTM-Hürden.** Eine Veranstaltungsbefragung im Oktober 2024 mit knapp 300 Teilnehmenden, überwiegend Elektroinstallationsunternehmen, nennt diese Themen ausdrücklich; die Stichprobe ist nicht repräsentativ für alle Betriebe. [HTW-Beitrag, Home Energy Management Systems, 2025][S20]
- **Fakt: Interesse ist nicht Zahlungsbereitschaft.** Bitkom findet 2026 hohe Bereitschaft zu automatisierter Verbrauchsverlagerung, aber nur 2 % selbst berichtete Nutzung dynamischer Tarife; die Studie belegt keinen akzeptierten HEMS-Abo-Preis. [Bitkom Research, Die Digitalisierung der Energiewende, Juni 2026, CATI n=1.002 Haushalte][S37]
- **Fakt: Kommerzielle V2G-Angebote sind konkreter als reine Potenzialstudien, aber stark eingeschränkt.** E.ON nennt bis zu 720 Euro jährlichen Ansteckbonus in einem BMW-spezifischen Setup; Octopus nennt ein Ford-/Ambibox-Setup und schließt derzeit PV-Überschusseinspeisung am selben Zähler aus. [E.ON, BiDi BMW iX3, Abruf 20.10.2026][S52] [Octopus, PowerDrive, Abruf 20.10.2026][S53]
- **Fakt: Unabhängige Realprojekte widerlegen eine automatische Rentabilitätsannahme.** V2X Suisse nutzte 50 Fahrzeuge an 40 Ladestationen über 18 Monate; laut Bundesamt für Energie waren bis zu 600 CHF je Fahrzeug und Jahr möglich, die Testphasenkosten wurden damit nicht gedeckt. [BFE, V2X-Projekt, 14.10.2024][S55]
- **Interpretation: Das Partnerprodukt muss Betriebsaufwand reduzieren.** Priorität sollten verifizierte Geräte-/Firmwarekombinationen, ein geführtes Messkonzept, bezahlte Inbetriebnahme, klarer Second-Level-Support und sichtbarer Prozessstatus erhalten. Eine Provision allein ersetzt diese Leistungen nicht.
- **Offen vor Pilotfreigabe:** Schriftliche VNB-/MSB-Zustimmung, Datum und Umfang der Beihilfefreigabe, OEM-Garantie für den konkreten V2G-Betrieb, Messwert- und Abrechnungsfähigkeit sowie verfügbare Nettoerlöse nach allen Kosten sind nicht durch eine allgemeine Produktankündigung belegt. Hierfür sind fallbezogene Nachweise erforderlich.
- **Offen vor Skalierung:** Installateurdeckungsbeiträge, echtes HEMS-/BiDi-WTP, PV-/HEMS-spezifische CAC und Funnelconversion sowie reale Haushaltsauszahlungen sind mit der geprüften öffentlichen Evidenz nicht belastbar quantifizierbar. Der Sprint sollte diese Variablen messen statt Branchenbenchmarks zu übernehmen.

# 2. Regulierung: MiSpeL, Speicher und bidirektionales Laden (höchste Priorität)

Kurzfazit: MiSpeL ist ein beschlossenes Regelwerk zur Mengenabgrenzung und zu Ansprüchen auf Umlagereduzierung beziehungsweise Marktprämie, keine universelle V2G-Zulassung. [BNetzA, MiSpeL-Tenor, 01.10.2026][S01] Beschlussdatum, Bekanntgabe, Beihilfegenehmigung und praktische Umsetzung sind getrennte Voraussetzungen; im Übergang bleiben Netz- und Messstellenbetreiber entscheidend. [BNetzA, MiSpeL-Tenor und Amtsblatt, 01./07.10.2026][S01] [BNetzA, Amtsblatt 19/2026][S02] Für TMHE folgt daraus als Interpretation eine Freigabematrix je Kunde und Messkonzept statt eines einzigen „regulatorisch bereit“-Flags.

## Belegte Fakten

### MiSpeL: Dokumentenhierarchie und Stichtagsprüfung

| Prüffeld | Belastbarer Recherchebefund |
|---|---|
| Entscheidende Primärquelle | Finale Festlegung **618-25-02 vom 01.10.2026**, Tenor mit Begründung sowie finale Anlagen 1 und 2; maßgeblich für Aussagen zu Anforderungen ist nicht der Konsultationsentwurf. [BNetzA, MiSpeL-Tenor, 01.10.2026][S01] |
| Verfahren und Konsultation | Eröffnet am **31.07.2025**; die Verfahrensseite nennt für die Konsultation der Eckpunkte den **18.09.2025**, mit Stellungnahmefrist **24.10.2025**. Die Ausgangsaussage „19.09.2025“ ist deshalb als Veröffentlichungsdatum nicht gesichert; das Konsultations-PDF bestätigt das Az. 618-25-02 bereits für 2025. [BNetzA, MiSpeL-Verfahrensseite, Stand 06.10.2026][S03] [BNetzA, Konsultationsaufruf 2025][S80] |
| Beschluss und Wirkung | Beschlossen am 01.10.2026; Tenorziffer 8 lautet: „Die Wirkung der Regelungen dieser Festlegung tritt mit der Bekanntgabe ein.“ [BNetzA, MiSpeL-Tenor, Ziff. 8, 01.10.2026][S01] |
| Öffentliche Bekanntgabe | Amtsblatt vom **07.10.2026**, Vfg. 73/2026, nennt die Zustellfiktion, sobald seit dem Tag der Bekanntmachung zwei Wochen verstrichen sind. Am **20.10.2026** ist diese Zeit noch nicht verstrichen; eine individuelle frühere Bekanntgabe wird dadurch nicht ausgeschlossen, ist hier aber nicht nachgewiesen. [BNetzA, Amtsblatt 19/2026, 07.10.2026][S02] |
| Übergang | Bis einschließlich **30.09.2027** sind Ansprüche nach Ziff. 1–4 und Zuordnungen nach Ziff. 5 nur im Einverständnis mit dem jeweiligen VNB **und** MSB anwendbar. [BNetzA, MiSpeL-Tenor, Ziff. 9a][S01] |
| Zeit nach dem Übergang | Ziff. 7 verpflichtet VNB/MSB, die Inanspruchnahme im Rahmen ihrer energiewirtschaftlichen Aufgaben zu ermöglichen; die zeitlich befristete Zustimmungsvoraussetzung aus Ziff. 9a entfällt nach ihrem Wortlaut nach dem 30.09.2027. Das ist kein Beleg, dass jede IT-Umsetzung schon heute funktioniert. [BNetzA, MiSpeL-Tenor, Ziff. 7 und 9][S01] |
| Beihilfevorbehalt | **Beide Pauschal-Tenorziffern 2 und 4** sind frühestens für Einspeisungen ab dem ersten Kalendertag des Monats nach der EU-Genehmigung zu § 19 Abs. 3c EEG anwendbar. Der Vorbehalt betrifft damit nicht nur die Auszahlung der Marktprämie, sondern auch die dort geregelte pauschale Umlagesaldierung. [BNetzA, MiSpeL-Tenor, Ziff. 9b][S01] |
| Netzentgelte | Die Festlegung behandelt Netzentgelte nicht unmittelbar; die Begründung erläutert die entsprechende Anwendung über den gesetzlichen Verweis in § 118 Abs. 6 Satz 3 EnWG auf § 21 EnFG. [BNetzA, MiSpeL-Tenor mit Begründung][S01] |

Die BNetzA-Pressemitteilung beschreibt die Entscheidung bereits am 01.10.2026 als beschlossen und bekannt gegeben, während der rechtliche Tenor die Wirkung an Bekanntgabe und das Amtsblatt die öffentliche Zustellung an die Zweiwochenfrist knüpft. [BNetzA, Pressemitteilung MiSpeL, 01.10.2026][S81] [BNetzA, Amtsblatt 19/2026][S02] **Offene Frage:** Der exakte Wirksamkeitszeitpunkt gegenüber dem jeweiligen Beteiligten muss vor einem Rechtsanspruch geprüft werden; dieser Bericht setzt Presseveröffentlichung und rechtswirksame Zustellung ausdrücklich nicht gleich.

### Verhältnis zu BK6-24-210

**BK6-24-210 bezeichnet MaBiS-Hub**, das Verfahren zur Fortentwicklung der Bilanzierung beziehungsweise zum Bilanzierungs-Hub, nicht MiSpeL. [BNetzA, MaBiS-Hub-Verfahrensseite][S06] Die öffentlich dokumentierte MiSpeL-Konsultation führte dagegen bereits 2025 das Az. **618-25-02**; es gibt damit keinen Beleg für eine Umnummerierung von BK6-24-210 in 618-25-02. [BNetzA, Konsultationsaufruf MiSpeL][S80] Ein alter 404-Verweis sollte im Arbeitsmaterial durch den passenden Verfahrenslink ersetzt werden, ohne ihn als Vorläuferbeschluss von MiSpeL auszugeben.

### Optionen, Messlogik und Marktrollen

| Option | Was sie ermöglicht und voraussetzt | Abgrenzung |
|---|---|---|
| Ausschließlichkeitsoption | Die bisherige Logik für ausschließlich aus erneuerbaren Quellen geladenen Speicherstrom bleibt als eigener Pfad bestehen; MiSpeL ergänzt sie um Mischspeicheroptionen. [BNetzA, MiSpeL-Verfahrensseite][S03] | Nicht mit einer generellen Erlaubnis verwechseln, Netzstrom zu laden und weiterhin jede Einspeisung als EEG-geförderten PV-Strom abzurechnen. [BNetzA, MiSpeL-Anlagen 1/2][S04] [BNetzA, Anlage 2][S05] |
| Abgrenzungsoption | Viertelstündliche eichrechtskonforme Messung von Bezug und Einspeisung, rechnerische Zuordnung gemischter Strommengen; Umlageprivilegien können auch ohne marktprämiengeförderte EE-Anlage relevant sein. [BNetzA, Tenor Ziff. 1 und Anlage 1][S01] [BNetzA, Anlage 1][S04] | Standardfälle erfordern zusätzliche Speicher-/Ladepunktmessung; einzelne vereinfachte Fälle arbeiten mit einem Netzanschlusszähler, sind aber nicht beliebig auf jedes EFH übertragbar. [BNetzA, Anlage 1, A1–A11][S04] |
| Pauschaloption | Pauschale Bestimmung förder- und saldierungsfähiger Strommengen für die beschriebenen kleinen Solaranlagenkonstellationen; viertelstündliche Netzanschlussmessung bleibt erforderlich, „pauschal“ bedeutet nicht „ohne Smart Meter“. [BNetzA, Anlage 2][S05] | Genehmigungsvorbehalt; Fördergrenze grundsätzlich **500 kWh je kW installierter Solarleistung und Kalenderjahr**, ergänzende Saldierungsgrenzen nach dem jeweiligen Formelsatz. Das ist keine Vergütung von 500 Euro und keine Speichergröße. [BNetzA, Anlage 2][S05] |

Bei der Abgrenzungsoption werden Stromflüsse **nicht physisch rückverfolgt**, sondern je Viertelstunde nach definiertem Speichervorrang zugeordnet; die Berechnung saldierungsfähiger Netzeinspeisung erfolgt monatlich, die Jahresabrechnung aggregiert die Monatswerte. [BNetzA, Anlage 1][S04] Ein Beispiel ist A1 mit Z1 für Netzbezug/-einspeisung und Z2 für Speicherverbrauch/-erzeugung; andere Fälle behandeln Ladepunkt, mehrere Anlagen und vereinfachte Konstellationen gesondert. [BNetzA, Anlage 1][S04]

Für die Pauschaloption ist dagegen die **kalenderjährliche** nachträgliche Einordnung auf Basis von Viertelstundenwerten vorgesehen; die Solaranlagen hinter der Einspeisestelle dürfen grundsätzlich zusammen höchstens **30 kWp** aufweisen und die dortigen Anlagen müssen denselben Betreiber haben. [BNetzA, Anlage 2, Abschnitte 2.1.4 und 3.1.1][S05] Die Fördergrenze von 500 kWh/kWp ist von einer weiteren Saldierungsgrenze mit Indifferenzbereich zu unterscheiden; für Umlagesaldierung werden nur Einspeisungen in Viertelstunden mit nicht negativem Spotpreis berücksichtigt, für Förderung gelten die gesonderten AW>0-Zeiten. [BNetzA, Anlage 2, Abschnitte 2.1.4–2.1.8][S05] Konstellationen ohne Solaranlage fallen nicht unter die P-Formelsätze der Anlage 2; dafür verweist diese unter den jeweiligen Voraussetzungen auf den vereinfachten A11-Pfad der Anlage 1. [BNetzA, Anlage 2, Abschnitt 8][S05]

Auch ein als „V2H“ vermarktetes Setup kann im MiSpeL-Sinn einen bidirektionalen Ladepunkt enthalten, wenn eine gleichzeitige Netzeinspeisung mit Fahrzeug-/Speichererzeugung technisch nicht ausgeschlossen ist. [BNetzA, Anlage 2, Abschnitt 3.2.4, Fußnote 18][S05] **Interpretation:** Eine bloße Softwarepräferenz „nur Haus versorgen“ sollte nicht ohne technischen Nachweis als Ausschluss des netzrelevanten Messpfads behandelt werden.

Für die marktprämiengeförderten Pfade müssen EE-Anlage, Speicher und bidirektionaler Ladepunkt entsprechend zugeordnet werden; die gesamte Einspeisung ist einheitlich in einem gesonderten Bilanz- oder Unterbilanzkreis zu bilanzieren. [BNetzA, Tenor Ziff. 5 und Anlage 1][S01] [BNetzA, Anlage 1][S04] Die in Anlage 1 beschriebene Marktprämienkonstellation ist nicht mit fortlaufender Einspeisevergütung oder Mieterstromzuschlag kombinierbar; daraus folgt nicht, dass diese anderen Modelle generell verboten wären, sondern dass sie andere Pfade bilden. [BNetzA, Anlage 1][S04]

| Marktrolle | Dokumentierte Aufgabe | Für die TMHE-Umsetzung zu klären |
|---|---|---|
| Anlagenbetreiber:in | Anspruch und Nachweis der förderfähigen Einspeisung sowie Anlagenzuordnung nach Ziff. 3–5. [BNetzA, Tenor][S01] | Wer unterstützt den Haushalt bei Zuordnung, Wechsel und Vollmachten? |
| Netznutzer, regelmäßig Lieferant | Geltendmachung der Umlagereduzierung und korrekte Zuordnung des verbleibenden belasteten Bezugs nach Ziff. 1/2. [BNetzA, Tenor/Begründung][S01] | Wer erhält den Vorteil zunächst und wie wird er weitergegeben? |
| Direktvermarkter/Bilanzkreisverantwortlicher | Gesonderte Bilanzierung der Einspeisung im Marktprämienpfad. [BNetzA, Anlage 1][S04] | Wer übernimmt Prognose-, Bilanzierungs- und Abrechnungsfehler? |
| VNB | Energiewirtschaftliche Ermöglichung und bis 30.09.2027 erforderliches Einverständnis. [BNetzA, Tenor Ziff. 7/9][S01] | Freigegebenes Messkonzept, Zuständigkeit und schriftliche Zustimmung je Netzgebiet. |
| MSB | Geeignete Messung/Messwerte und bis 30.09.2027 erforderliches Einverständnis. [BNetzA, Tenor Ziff. 7/9 und Anlage 1][S01] [BNetzA, Anlage 1][S04] | Zusatzmessung, Datenlieferung, Ersatzwerte, Tarifierung und Servicefrist. |
| Aggregator/HEMS | Die Produktarchitektur von TMHE/Solar Manager verbindet lokale Optimierung und Flexibilitätsvermarktung; eine universelle gesetzliche Rolle „HEMS = Lieferant“ ergibt sich daraus nicht. [TMH/Solar Manager, 18.06.2026][S57] | Vertragliche Rollen, Steuerprioritäten, Datenschutz und Eskalation ausdrücklich festlegen. |

**Offen:** Die Recherche belegt keine zum 20.10.2026 erteilte EU-Genehmigung samt Beginn des Folgemonats für die Pauschaloption. Ebenso ist die allgemeine operative Bereitschaft aller VNB/MSB nicht öffentlich belegbar; eine erklärte Bereitschaft in einem Netzgebiet ersetzt nicht die Zustimmung im konkreten Fall.

### Stromsteuer: Was wurde am 13.11.2025 beschlossen und danach Gesetz?

Der Bundesrat bestätigt, dass der Bundestag am **13.11.2025** das **Dritte Gesetz zur Änderung des Energiesteuer- und des Stromsteuergesetzes** verabschiedete; am **19.12.2025** beschloss der Bundesrat, keinen Vermittlungsausschuss anzurufen. [Bundesrat, Drs. 694/25(B), 19.12.2025][S08] Das Gesetz wurde am **22.12.2025** im BGBl. 2025 I Nr. 340 verkündet und trat nach Art. 7 im Grundsatz am **01.01.2026** in Kraft; einzelne andere Änderungen sind auf 01.01.2027 verschoben. [Bundesgesetzblatt, Nr. 340, Art. 7][S07]

- **Stationäre Speicher:** Die Definition in § 2 Nr. 9 StromStG verlangt einen ortsfesten Speicher und schließt den Fahrzeugbestandteil ausdrücklich aus; § 5 Abs. 4 enthält Regeln zur Behandlung von Speicherstrom, unter anderem zur Vermeidung erneuter Besteuerung bereits versteuerten Stroms unter den dortigen Voraussetzungen. [Bundesgesetzblatt, Nr. 340, Änderungen StromStG][S07]
- **E-Autos:** § 5a Abs. 3 lautet: „Wer Strom im Rahmen des bidirektionalen Ladens aus einem aufladbaren elektrischen Energiespeicher von Elektrofahrzeugen an einen Ladepunkt leistet, gilt insoweit nicht als Versorger.“ Unmittelbarer Verbrauch am Ladepunkt ohne Nutzung des Netzes der allgemeinen Versorgung löst nach dem Folgesatz keine Steuer aus. [Bundesgesetzblatt, Nr. 340, § 5a Abs. 3 StromStG][S07]
- **Was das nicht sagt:** Die Norm formuliert keine pauschale Netzentgeltfreiheit für V2G; Netzentgelte sind gesondert in EnWG/Netzentgeltregeln und der praktischen Mengenabrechnung zu prüfen. [Bundesgesetzblatt, Nr. 340][S07] [Bundesgesetzblatt, Nr. 347, Änderung § 118 Abs. 6 EnWG][S09]

**Interpretation für TMHE:** Die stromsteuerrechtliche Vereinfachung reduziert eine wichtige Markteintrittshürde. Sie ist dennoch weder eine vollständige steuerliche Bewertung von Eigenverbrauch, Rückspeisung und Fremdtankstrom noch eine Freigabe für jedes Vertragsmodell.

### Netzentgelte: § 118 Abs. 6 EnWG, MiSpeL und AgNes

Das separate **Gesetz zur Änderung des Energiewirtschaftsrechts zur Stärkung des Verbraucherschutzes im Energiebereich sowie zur Änderung weiterer energierechtlicher Vorschriften**, vom 18.12.2025, verkündet am 22.12.2025, ersetzte § 118 Abs. 6 Satz 3 EnWG; nach Art. 29 trat es am Folgetag der Verkündung in Kraft. [Bundesgesetzblatt, Nr. 347, Art. 1 und 29][S09] Der geänderte Satz gewährt die Freistellung „**soweit**“ Speicherstrom zeitlich verzögert wieder in dasselbe Netz eingespeist wird und ergänzt „**§ 21 des Energiefinanzierungsgesetzes gilt entsprechend**“. [Bundesgesetzblatt, Nr. 347, Art. 1 Nr. 112][S09]

Die BNetzA erläutert im Januar 2026, dass die Regelung dadurch auch Speicher erfasst, die **nur einen Teil** des ausgespeicherten Stroms in dasselbe Netz zurückspeisen; sie beschreibt zugleich die zeitlichen Voraussetzungen und die Abweichungskompetenz der Behörde. [BNetzA, Orientierungspunkte Speichernetzentgelte, 16.01.2026][S11] Die MiSpeL-Begründung versteht den Verweis auf § 21 EnFG einschließlich dessen Konkretisierung durch MiSpeL als Grundlage der entsprechenden Mengenbestimmung im Netzentgeltbereich, erklärt diesen aber ausdrücklich nicht zum unmittelbaren Entscheidungsgegenstand. [BNetzA, MiSpeL-Tenor mit Begründung][S01]

| Ebene | Stand | Nicht zulässige Verkürzung |
|---|---|---|
| § 118 Abs. 6 EnWG | Gesetzlicher Befreiungstatbestand mit Voraussetzungen, Zeitbezug und Rückspeisemengenbezug; kein genereller Wegfall des Haushaltsnetzentgelts. [Bundesgesetzblatt Nr. 347][S09] [BNetzA, Orientierungspunkte][S11] | „Alle kWh fürs Auto sind netzentgeltfrei.“ |
| MiSpeL | Konkretisiert Mengen und Nachweise im EEG-/EnFG-Bereich; entsprechende Anwendung im Netzentgeltbereich wird begründet. [BNetzA, Tenor/Begründung][S01] | „MiSpeL selbst beschließt eine Vollbefreiung jedes EV.“ |
| BDEW | Das Positionspapier vom 30.01.2026 sieht beim bidirektionalen Laden weiteren Konkretisierungs-/Umsetzungsbedarf; es ist eine Verbandsposition, kein Rechtssatz. [BDEW, Positionspapier bidirektionales Laden, 30.01.2026][S10] | „BDEW fordert“ bedeutet nicht „gilt bereits“. |
| AgNes | Die Mitteilung vom 27.05.2026 beschreibt Reformüberlegungen zu Kapazitäts- und dynamischen Entgelten sowie Sonderbehandlung von Niederspannungs-Heimspeichern; der Text kündigt Konsultation und spätere Festlegungen an. [BNetzA, AgNes-Mitteilung, 27.05.2026][S12] | Zukunftsmodell und konsultierte Überlegungen nicht als heute verbindliche Abrechnung übernehmen. |

**Offen:** Ein allgemeiner Anspruch „V2G ist seit 2026 netzentgeltbefreit“ ist mit diesen Quellen zu weitgehend. Zu prüfen sind das konkrete Asset, Inbetriebnahme-/Befreiungstatbestand, Rückspeisemenge, Fremdladung, Verluste, Lieferanten-/VNB-Abrechnung und Veränderungen durch die endgültigen AgNes-Regeln.

### Statusmatrix für die Produktbausteine

| Baustein | Belastbarer Status | Konsequenz für die Freigabe |
|---|---|---|
| V2H | § 5a Abs. 3 StromStG adressiert unmittelbaren Verbrauch ohne öffentliches Netz ausdrücklich; die technische Rückspeisefähigkeit unterliegt dennoch Anschluss-/Schutzanforderungen. [BGBl. Nr. 340][S07] [VDE FNN, TAR Niederspannung, Fassung 2026-03][S18] | OEM-Freigabe, Lade-/Entladeeinheit, Hausanlage und Messkonzept prüfen; Notstrom/Inselbetrieb separat behandeln. |
| V2G | Öffentliche Netzeinspeisung erfordert einen passenden Vermarktungs-, Mess- und Bilanzierungspfad; MiSpeL regelt zusätzliche Optionen für Mischstrom. [BNetzA, MiSpeL][S01] | Keine Freigabe allein aufgrund von CCS2 oder „ISO-15118-ready“. |
| V2B | Die Stromsteuerregel knüpft an die Art des Verbrauchs am Ladepunkt an, nicht an die Marketingbezeichnung V2H/V2B; Geschäftsmodelle mit Dritten brauchen eigenständige Prüfung. [BGBl. Nr. 340, § 5a Abs. 3][S07] | Gewerbliche Nutzung, Mehrparteienabrechnung und Lastmanagement nicht aus einem Privatkundentarif ableiten. |
| Stationärer Heimspeicher | Netzstromladung und gemischte Einspeisung sind durch eigene Steuer-/Förder-/Umlagelogiken zu behandeln; die neue stationäre Stromsteuerdefinition schließt Fahrzeugbatterien aus. [BGBl. Nr. 340][S07] [BNetzA, MiSpeL-Anlagen][S04] [BNetzA, Anlage 2][S05] | Bestehende EEG-Abrechnung nicht unbemerkt durch einen Softwaremodus verändern. |
| Dynamischer Tarif | Seit 2025 müssen alle Lieferanten einen dynamischen Tarif anbieten; Abschluss ist nicht verpflichtend und setzt laut BNetzA ein iMSys voraus. [BNetzA, Dynamische Stromtarife][S15] | Tarifvertrag, iMSys, Datenlieferung und sichere Steuerung getrennt aktivieren. |
| § 14a | Neue steuerbare Verbrauchseinrichtungen seit 01.01.2024 mit mehr als 4,2 kW Anschlussleistung, unter anderem private Wallbox, Wärmepumpe und Speicher-Netzbezug, fallen grundsätzlich unter die Regeln. [BNetzA, Steuerbare Verbrauchseinrichtungen][S16] | HEMS muss Netzvorgaben prioritär und nachweisbar umsetzen können. |
| Zeitvariable Netzentgelte | Modul 3 ist seit April 2025 vorgesehen und nur mit Modul 1 kombinierbar; Modul 2 reduziert den Arbeitspreis auf 40 % und verlangt einen separaten Zähler. [BNetzA, Steuerbare Verbrauchseinrichtungen][S16] | Optimierung mit lokalen Netzentgeltzeitfenstern, nicht nur Börsenpreis. |
| Smart-Meter-Pflichten | MsbG § 29 nennt unter anderem Verbrauch über 6.000 kWh, §-14a-Fälle und Erzeugungsanlagen über 7 kW; Pflichteinbau und tatsächlicher Einbauzeitpunkt sind nicht dasselbe. [Gesetze im Internet, MsbG § 29, Abruf 20.10.2026][S13] [BNetzA, Roll-out][S14] | Verfügbarkeit je MSB/Adresse prüfen, kein sofortiges Lieferbarkeitsversprechen aus der Pflicht ableiten. |
| Eichrecht/Messkonzept | MiSpeL verlangt mess- und eichrechtskonforme Viertelstundenmessung; App-Telemetrie allein ersetzt diese Abrechnungsmessung nicht. [BNetzA, Anlage 1][S04] | Abrechnungssignal, Steuerungstelemetrie und Kundendisplay getrennt kennzeichnen. |
| Netztechnische Nachweise | VDE FNN führt VDE-AR-N 4105:2026-03 als aktuellen Standard und Hinweise zu Nachweisen für bidirektionale Ladeeinrichtungen. [VDE FNN, TAR-Seite][S18] | Exakte Geräte-/Firmwarekombination, Zertifikate und VNB-Akzeptanz prüfen. |
| Informationssicherheit | BSI unterscheidet SMGW und ergänzende CLS-Komponenten für Steuerung; dafür gelten spezifizierte Sicherheits- und Zertifizierungsanforderungen. [BSI, Smart Metering Systems][S19] | Nicht jedes HEMS ist automatisch eine zertifizierte CLS-Komponente; Architektur konkret überprüfen. |

Bei § 14a ist **4,2 kW** eine wichtige Mindestleistungsgröße, aber nicht pauschal die Gesamtleistung für ein Haus mit mehreren Anlagen: EMS-Steuerung und größere Wärmepumpen haben differenzierte Berechnungen. [BNetzA, Steuerbare Verbrauchseinrichtungen][S16] Die häufig zitierte Modul-1-Entlastung von 110–190 Euro jährlich wird auf der BNetzA-Verbraucherseite als Stand 2023 bezeichnet; für einen Pilot sind deshalb die **2026er Preisblätter des konkreten VNB** zu verwenden. [BNetzA, Steuerbare Verbrauchseinrichtungen][S16]

## Interpretation für TMHE

### Freigabecheck für HEMS + Tarif + PV + Speicher + EV + BiDi

Die folgende Liste ist ein vorgeschlagenes operatives Kontrollsystem, keine Liste zusätzlicher gesetzlicher Pflichten. Jeder Punkt soll einen dokumentierten Verantwortlichen, Nachweis und Status erhalten.

| Gate | Vor Kundenfreigabe zu dokumentieren |
|---|---|
| Asset und Garantie | OEM-Modelljahr, VIN-/Softwarefähigkeit, freigegebene Wallbox/Wechselrichter, Speicher-/EV-Garantie, zulässige Zyklen/virtuelle Kilometer, Vermarktungsarten und Ersatzstromgrenzen. |
| Anschluss | Installationsbetrieb und Konzession, Zählerschrankzustand, Netzanschlussleistung, NA-Schutz, Zertifikate, bidirektionale Betriebserlaubnis. |
| Messpfad | Zugeordneter MiSpeL-/EEG-Pfad, Zählerpositionen, Viertelstundenwerte, signierte Freigaben, Steuer- versus Abrechnungstelemetrie. |
| Marktrollen | Lieferant, Direktvermarkter, BKV, Aggregator und MSB mit geklärten Verträgen, Vollmachten, MaLo-/Messlokationszuordnung und Datenrechten. |
| Übergang | Schriftliche Zustimmung VNB + MSB bis 30.09.2027, Beihilfestatus der Pauschaloption sowie geklärter Bekanntgabe-/Anwendungszeitpunkt. |
| § 14a | Anmeldung, ausgewähltes Modul, Steuerbox/EMS-Anbindung, lokale Entgeltzeitfenster, Vorrang von Netzsignalen und Logging. |
| Wirtschaftlichkeit | Kundennetto nach Tarif-/Mess-/HEMS-Gebühren, Wirkungsgrad, zusätzlichem Hardwareaufwand, Verschleiß und entgangener Alternative. |
| Betrieb | Offline-Fallback, Mobilitätsreserve, Override, Reparaturzuständigkeit, Ersatzwerte, Fehlabrechnung, Firmwarewechsel, Exit und Tarifwechsel. |
| Verbraucher-/Datenschutz | Verständliche Risiko- und Preisaufklärung, Einwilligungen/Vollmachten, Widerruf, Datenminimierung und Lösch-/Wechselprozess mit fachlicher Prüfung. |

## Offene Fragen / nicht belastbar belegbar

- **Bekanntgabe:** Welcher konkrete Bekanntgabezeitpunkt gilt gegenüber den relevanten Pilotbeteiligten? Die öffentliche Zustellfiktion ist am Stichtag noch nicht abgelaufen; das rechtfertigt weder „nicht beschlossen“ noch pauschal „seit 01.10. voll anwendbar“.
- **EU-Beihilfe:** Liegen Genehmigung, Geschäftszeichen und Beginn der anwendbaren Einspeisungsperiode vor? Ohne Originalnachweis kein Pauschaloptions-Pilot mit zugesagten Förderansprüchen.
- **Übergangspraxis:** Welche VNB/MSB unterstützen welchen finalen Formelsatz tatsächlich, inklusive Messwertqualität, Abrechnung und Fristen? Eine bundesweite Liste belastbar freigegebener Betreiber wurde nicht ermittelt.
- **Eichrecht:** Für zusätzliche geräteinterne DC-Messungen, Mehrparteienabrechnung und Leistungsverfügbarkeit ist die konkrete eichrechtliche Bewertung nicht durch eine allgemeine HEMS-Seite lösbar. Kein pauschaler „MID-Zähler reicht für jedes BiDi-Modell“-Befund.
- **Aktuelle Netzentgelte:** Für jedes Pilotsetup müssen die individuelle Anwendung von § 118 Abs. 6 EnWG und der Stand verbindlicher AgNes-Folgeentscheidungen vor Vertragsabschluss erneut geprüft werden.

# 3. Installateur-GTM: Markt, Bedürfnisse und Partnerprogramme

Kurzfazit: Die Daten sprechen gegen die Annahme eines homogenen, ständig voll ausgelasteten Installateurmarkts. [ZVSHK, Bilanz 2025, 04.05.2026][S23] Eine frei verfügbare HEMS-Untersuchung zeigt konkrete Integrations- und Wissenshürden, während viele kommerzielle Monitorstudien ihre detaillierten Ergebnisse nicht öffentlich machen. [HTW, HEMS, 2025][S20] [EUPD, InstallerMonitor 2024/2025, Studienprospekt][S21] Für TMHE ist damit als Interpretation ein servicegestütztes Partnerangebot plausibler als bloße Softwarevermittlung.

## Belegte Fakten

### Struktur, Kapazität und Grenzen der Statistik

| Markt | Belastbare Größenordnung / Entwicklung | Definition und Grenzen |
|---|---|---|
| Elektrohandwerk | Im ZVEH-Profil der Herbstunterlage 2025: **48.178 Betriebe**, **516.709 Beschäftigte** einschließlich **46.481 Auszubildenden**, **84,3 Mrd. Euro** jährlicher Umsatz. [ZVEH, Herbstkonjunkturunterlage 2025][S22] | Verbandsprofil, nicht explizit als Stichtagszählung Herbst 2025 ausgewiesen; nicht nur PV-/HEMS-fähige Installateure. |
| Elektro-Kapazität | **1.562 Betriebe**, Befragung **15.–26.09.2025**: durchschnittlich **12,3 Wochen** Auftragsvorrat, **46,5 %** mit offenen Stellen; 30,6 % mit Auftragsvorrat bis vier Wochen. [ZVEH, Herbstkonjunktur 2025][S22] | Innungs-/Verbandsbefragung; keine Vollerhebung und keine Aussage für jede Region. |
| SHK | Für **2025** rund **48.000 Betriebe**, **390.000 Beschäftigte**, **59,1 Mrd. Euro Umsatz**; Aufträge und Auslastung rückläufig, rund die Hälfte der Betriebe mit offenen Stellen. [ZVSHK, SHK-Handwerk 2025: Bilanz, 04.05.2026][S23] | Branchenangaben, keine Zahl der elektrisch konzessionierten HEMS-Integratoren; Elektro und SHK nicht unkritisch addieren. |
| PV-Installationsbetriebe | Eine aktuelle, trennscharfe bundesweite Primärzählung ausschließlich aktiver PV-Installationsbetriebe wurde nicht belastbar ermittelt. | PV wird von Elektro-, Dach-, SHK- und spezialisierten Betrieben bearbeitet; keine geschätzte Gesamtzahl als GTM-TAM verwenden. |
| Neuere Elektrokennzahlen | Sekundärberichte nennen für 2025 **49.113 Betriebe** und **451.050 sozialversicherungspflichtig Beschäftigte**. | Nicht mit dem älteren ZVEH-Profil einschließlich weiterer Beschäftigtengruppen gleichsetzen; mangels gleichwertig zugänglicher Primärunterlage keine Fortschreibungsrechnung im Bericht. |
| Insolvenzen und Regionen | Keine frei zugängliche, konsistent abgegrenzte Primärreihe „HEMS-/PV-Installateure 2025/2026“ samt regionaler Aufteilung ermittelt. | Allgemeine Bau-/Handwerksinsolvenzen sind kein geeigneter Ersatz für diese Anbieterpopulation. |

Die jüngeren Sekundärzahlen werden hier ausschließlich als **Prüfhinweis** dokumentiert, nicht als Marktgrößenanker; die Quelle bezeichnet die Beschäftigten ausdrücklich als sozialversicherungspflichtig und unterscheidet damit einen anderen Nenner. [Handwerksblatt, Weniger Umsatz in den E-Handwerken, Abruf 20.10.2026, Sekundärquelle][S82] Eine belastbare regionale Partnerauswahl sollte deshalb nicht mit einem Deutschlanddurchschnitt beginnen, sondern mit lokaler Verfügbarkeit, Referenzanlagen und den zuständigen VNB/MSB.

### Wie wählen Betriebe Anbieter?

Die HEMS-Untersuchung 2025 erhob Herstellerdaten zu **43 Systemen von 41 Unternehmen**, überwiegend verfügbar im B2B-Markt, darunter **16 White-Label-Systeme**; Herstellerangaben wurden mit Interviews validiert. [HTW, HEMS, Erhebung Dezember 2024 bis Februar 2025][S20] Die begleitende Veranstaltungsbefragung im Oktober 2024 mit knapp 300 Teilnehmenden nennt HEMS für **51 %** zugleich Chance und Herausforderung und für **38 %** eine klare Chance; Interoperabilität und notwendiges Fachwissen werden explizit als Herausforderungen bei Planung und Inbetriebnahme genannt. [HTW, HEMS, 2025][S20]

Der öffentlich verfügbare EUPD-Prospekt für den **PV & EES InstallerMonitor 2024/2025** beschreibt Befragungsdesign, Themen und geplante Stichproben, aber keine frei überprüfbare Ergebnisrangfolge der deutschen Auswahlkriterien. [EUPD Research, InstallerMonitor-Prospekt][S21] Die für Deutschland genannten **350 Interviews sind ein Ziel**, keine garantierte tatsächlich erreichte Stichprobe; die Deutschlandstudie wird kostenpflichtig angeboten. [EUPD Research, InstallerMonitor-Prospekt][S21]

| Auswahlkriterium | Evidenzstatus | Produkt-/GTM-Konsequenz als Interpretation |
|---|---|---|
| Kompatibilität | Empirisch sichtbarer Kritikpunkt in nicht repräsentativer Veranstaltungsstichprobe. [HTW, HEMS][S20] | Geräte-, Firmware- und Funktionsmatrix als Vertriebsartefakt, nicht nur Herstellerlogos. |
| Fachwissen / Inbetriebnahme | Empirisch sichtbare Herausforderung. [HTW, HEMS][S20] | Zertifizierung plus geführte Erstinbetriebnahme und bezahlte Lernphase. |
| Wirtschaftlicher Mehrwert / Kundenbindung | Als Chancen in derselben Befragung genannt. [HTW, HEMS][S20] | Installateur-Nutzen getrennt von Kundeneinsparung darstellen. |
| Einkauf über Großhandel | Öffentlich dokumentierter Vertrieb beispielsweise bei Enpal.pro und Consolinno; daraus folgt keine Marktpräferenzquote. [Enpal.pro][S25] [Consolinno, HEMS][S77] | Großhandel als testbarer Zugang, nicht als bereits bewiesener dominanter HEMS-Kanal. |
| Leads / Service / Marketing | Viele Programme bieten diese Leistungen ausdrücklich an; dies belegt den Angebotsstandard, keine Prioritätenrangfolge aller Betriebe. [sonnen, Fachpartner][S27] [Viessmann, Installateurpartner][S30] | Nicht nur „mehr Leads“, sondern erfüllbare und qualifizierte Aufträge verkaufen. |
| Marge / Zahlungsziel / Datenhoheit | Als allgemeine Auswahlgewichtung nicht öffentlich belastbar quantifizierbar. | In Partnerinterviews mit tatsächlichen Angebots-/Rechnungsfällen prüfen. |

### Schmerzpunkte: Was ist belegt und was ist Hypothese?

| Schmerzpunkt | Beleglage | Konkrete Prüffrage |
|---|---|---|
| Kompatibilität | Empirisch belegt im beschriebenen Veranstaltungs-/HEMS-Kontext. [HTW, HEMS][S20] | Bei welchem letzten Projekt verursachte eine angeblich kompatible Kombination Nacharbeit? |
| Planung und Inbetriebnahme | Technisches Fachwissen als Hürde belegt; keine belastbare durchschnittliche Stundenzahl. [HTW, HEMS][S20] | Wie viele Personenstunden fallen vor Angebot, vor Ort und nach Übergabe an? |
| Netzbetreiberprozesse | Regulatorisch sichtbare Schnittstelle; MiSpeL verlangt im Übergang zwei Betreiberzustimmungen. [BNetzA, MiSpeL-Tenor][S01] | Wie oft fehlen Status, Ansprechpartner, Daten oder Abrechnungsfreigabe? |
| Software-/Monitoring-Support | Serviceportale und Fernüberwachung sind öffentliches Partnerangebot, etwa bei sonnen/Viessmann; die Häufigkeit problematischer Fälle ist nicht belegt. [sonnen, Fachpartner][S27] [Viessmann, Partnerseite][S30] | Wie viele Tickets/Fahrten pro Anlage im ersten Jahr, welche Root Causes? |
| Angebotsaufwand | Plausible Hypothese; keine methodisch passende öffentliche Durchschnittszahl ermittelt. | Wie viel unbezahlte Arbeit entfällt auf verlorene Aufträge? |
| Gewährleistung/Haftung | Materieller Vertragsprüfpunkt, aber als quantitativ priorisierter Installateur-Pain unbestätigt. | Wer bezahlt Anfahrt und Arbeitszeit bei Fremdgeräte-/Firmwarefehler? |
| Zahlungsziele / Liquidität | Einige Programme werben mit verlässlichen Zielen, veröffentlichen aber keine Frist. [1KOMMA5°, Montagepartner][S24] | Zahlung bei Materiallieferung, Installation, Netzfreigabe oder Endkundenbezahlung? |
| Kundendatenhoheit | Als Relevanzhypothese nicht öffentlich quantifiziert. | Darf der Plattformanbieter Bestandskunden direkt für Tarif oder Hardware ansprechen? |
| Scope Creep / Nacharbeit | Plausible Hypothese, keine repräsentative Fallkostenmessung ermittelt. | Welche Anforderungen kamen nach dem Angebot hinzu und waren nicht abrechenbar? |

### Vergleich öffentlich dokumentierter Partnerprogramme

„Nicht veröffentlicht“ bedeutet hier: auf den geprüften frei zugänglichen Seiten nicht gefunden. Wo kein Gebietsschutz erwähnt wird, ist daraus weder Exklusivität noch deren Ausschluss abzuleiten.

| Programm / Modell | Zugang und Ausbildung | Portal / Support / Service | Leads, Gebiet, Marketing | Vergütung, Zahlungsziele, Garantie |
|---|---|---|---|---|
| **1KOMMA5° Montagepartner** | Handwerksrolle und betriebliche Nachweise, deutschsprachige Kontaktperson, Bereitschaft zu mehreren Teams; Online-Schulung und bezahlte Testbaustellen. [1KOMMA5°, Montagepartner][S24] | Dokumentenportal, Einführung in IT, feste regionale Ansprechpartner. [1KOMMA5°][S24] | Werkvertrags-/Ausführungspartner, nicht bloß Leadkäufer; regionale Aufträge, eigener Fahrtradius; nach Werkvertrag wird Auslastung beworben. [1KOMMA5°][S24] | Keine veröffentlichten Stücksätze/Margen oder konkrete Zahlungsfrist; „verlässliche Zahlungsziele“ ist Anbieterformulierung, keine Frist. Gewährleistungsübernahme nicht öffentlich erläutert. [1KOMMA5°][S24] |
| **Enpal.pro** | B2B-Plattform für PV-/SHK-Betriebe, Materialdistribution und Services; individuelle Schulungskonzepte. [Enpal.pro][S25] | Persönlicher Ansprechpartner, Planung, Beratung/After-Sales, Finanzierung. [Enpal.pro][S25] | Neukundenvermittlung wird angeboten; Gebiets-/Kundenexklusivität nicht öffentlich konkretisiert. [Enpal.pro][S25] | Attraktive Preise/Lieferkonditionen beworben, keine allgemeinen veröffentlichten Margensätze oder Zahlungsziele. [Enpal.pro][S25] |
| **Enpal Empfehlungspartner** | Unternehmenszugehörigkeit und Abrechnung über Unternehmenskonto; geworbene Privatpersonen mit Hauseigentum. [Enpal, Empfehlungspartner][S26] | Kein Ersatz für ein technisches Installateurprogramm. [Enpal][S26] | Vermittlungsmodell für interessierte Hauseigentümer. [Enpal][S26] | **1.000 Euro Provision** nach Vertragsabschluss und Ablauf der 14-tägigen Widerrufsfrist; Beleg einer Vermittlungsprovision, nicht einer Installationsmarge. [Enpal][S26] |
| **sonnen Fachpartner** | Kennenlernprozess, Starter-Kit, Schulung/Zertifizierung; für sonnenBatterie 10 hybrid nennt die Seite eine Selbsterklärung statt vollständiger Zertifizierung. [sonnen][S27] | Partnerportal/-App, Angebot und Servicefälle, persönliche Ansprechperson. [sonnen][S27] | Qualifizierte Leads, Vertriebs- und Marketingunterstützung; Exklusivität nicht veröffentlicht. [sonnen][S27] | Allgemeine Partnervergütung/-marge und konkrete Garantiebedingungen auf der geprüften Seite nicht veröffentlicht. [sonnen][S27] |
| **E3/DC zertifizierte Partner** | Zertifizierungsstatus als Zugang zum Portal; Trainingsvoraussetzungen auf der geprüften Vorteilsseite nicht vollständig erklärt. [E3/DC][S28] | Portal mit technischen-/Garantieunterlagen, BusinessWorld-/S10-Konfigurator, telefonischer Support. [E3/DC][S28] | Regionale Weiterleitung von Interessenten, Marketingmaterial und Roadshowanhänger. [E3/DC][S28] | Kostenlose Nutzung bestimmter Marketingangebote; Marge, Zahlungsziel und Garantie-Arbeitskostenerstattung nicht öffentlich aufgeschlüsselt. [E3/DC][S28] |
| **SMA Solar Partner / 360° Support** | Solar Academy mit technischen Trainings; öffentliches Support-/Planungsangebot. [SMA][S29] | Sunny Design, Schulungen, Verkaufs-/Produktmaterial. [SMA][S29] | Die geprüfte Seite belegt keine garantierte Leadmenge oder regionale Exklusivität; „exklusive Informationen“ sind kein Gebietsschutz. [SMA][S29] | Keine verallgemeinerbaren veröffentlichten Margen/Zahlungsziele; Garantiezusagen müssen produktbezogen geprüft werden. [SMA][S29] |
| **Viessmann Fachpartner** | Anmeldung und Niederlassungskontakt, Lernraum und Schulungen. [Viessmann][S30] | PartnerPortal, ViGuide-Fernüberwachung, technische Dienste, ViParts. [Viessmann][S30] | Viessmann Leads und ViContact; Marketingunterstützung, VPlus-Punkte bei Abschlüssen. [Viessmann][S30] | Punkteprogramm veröffentlicht, keine allgemeine Geldmarge oder Gebietsregel; Garantien auf dieser Einstiegsseite nicht konkretisiert. [Viessmann][S30] |
| **KOSTAL Handelspartnerschaft** | Einstieg für Installateure, keine Mindestabnahmen und keine Exklusivität laut geprüfter Seite. [KOSTAL][S31] | Direkter Herstellerkontakt und Support; Trainings-/Portaldetails dort nicht spezifiziert. [KOSTAL][S31] | Offene Partnerschaft; keine dokumentierte garantierte Leadmenge. [KOSTAL][S31] | „Attraktive Margen“ ohne bezifferte Marge; Preise/Zahlungsziele/Garantie nicht veröffentlicht. [KOSTAL][S31] |
| **Fronius System Partner / Plus** | Österreichische Seite nennt FTI mit mindestens 3 registrierten Seriennummern/20 Training Credits, FSP mit 20/60 und FSP Plus mit 150/60; FSP/Plus zusätzlich aktive Solar.web-/Solar.SOS-Nutzung. [Fronius, System Partner][S32] | Trainingsrabatte je Stufe 20/50/100 %, FSP/Plus mit priorisierter Hotline und Solar.web Premium; keine allgemeine Garantie-Arbeitskostenerstattung ausgewiesen. [Fronius][S32] | Online-Installateurssuche und Marketing für FSP/Plus; kein dokumentierter Gebietsschutz. Deutsche Detailkonditionen nicht aus der österreichischen Seite ableiten. [Fronius][S32] | Keine bezifferte deutsche Vertriebsmarge oder allgemeine Zahlungsfrist; Trainingsrabatt nicht mit Hardwaremarge verwechseln. [Fronius][S32] |
| **SolarEdge Partnerportal** | Portal für Solarprofis, Fundamentals Training/Learning Center. [SolarEdge][S33] | Verkaufs-/Technikunterlagen und Servicecenter. [SolarEdge][S33] | Europäische Portalseite; keine veröffentlichte deutsche Leadgarantie/Exklusivität. [SolarEdge][S33] | Keine allgemeinen öffentlichen Vergütungssätze/Zahlungsziele/Garantie-Servicetarife. |
| **The Mobility House: Elektrikerseite** | Öffentlich dokumentiertes Installateur-/Elektrikerangebot. [TMH, Ladelösungen für Elektriker][S34] | Unterstützung für Ladeprojekte; die Zuordnung zum heutigen Energiegeschäft muss separat geklärt werden. [TMH][S34] | Die Seite weist auf den Übergang des Bereichs Solutions an Edenred hin; nicht automatisch als heutiger TMHE-HEMS-Vertrieb behandeln. [TMH][S34] | Konditionen für das neue TMHE/Solar-Manager-Bundle nicht öffentlich belegt. [TMH/Solar Manager, 18.06.2026][S57] |
| **ChargePoint Partner** | Distributoren, VAR, zertifizierte Elektroinstallateure und Empfehlungspartner als verschiedene Modelle. [ChargePoint, Partnerseite][S35] | Projekt-/Installations-/Wartungsrollen, Unterstützung vor/nach Verkauf insbesondere für VAR. [ChargePoint][S35] | Modellabhängiger Projektzugang, nicht ein einheitliches B2C-HEMS-Leadprogramm; deutsche Gebietskonditionen nicht veröffentlicht. [ChargePoint][S35] | Keine allgemeinen deutschen Margen/Provisionen veröffentlicht. |

**„Heldenmacher“:** Ein aktuelles offizielles 1KOMMA5°-Programm dieses Namens konnte in der Recherche **nicht belastbar verifiziert** werden. Das reale öffentlich dokumentierte Montagepartnerprogramm ist davon zu unterscheiden; der Name sollte bis zu einem Originalbeleg nicht als gesicherter Wettbewerbsbefund in den Sprint eingehen.

### Offizielles Datum und Programm der Intersolar Europe 2026

Die Messe fand **23.–25.06.2026 in der Messe München** statt, die begleitenden Konferenzen am **22.–23.06.2026**; der Veranstalter dokumentiert außerdem die Bidirectional Zone in Halle C6 und einen Vortrag „Plug, Store, Profit“ am 23.06. um 15 Uhr im Power2Drive Forum. [Solar Promotion/Intersolar, Rahmenprogramm 2026][S36] [Solar Promotion/Intersolar, Abschlussmitteilung, 25.06.2026][S83] Für den Sprint sind das vergangene Ankündigungs-/Kontaktanlässe, kein bevorstehender Messetermin; die aktuelle Homepage ist bereits auf 2027 umgestellt. [Intersolar, Homepage, Abruf 20.10.2026][S84]

## Interpretation für TMHE

- **Partnersegmentierung:** Drei Modelle getrennt testen: eigenständiger Fachpartner mit Kundenzugang, Montagepartner mit gelieferten Aufträgen und Großhandels-/OEM-Multiplikator. Deren Ökonomie, Datenrechte und Schulungsbedarf sind unterschiedlich.
- **Minimaler Partnernutzen:** „Weniger riskante Nacharbeit und abrechenbare Inbetriebnahme“ als zweite Botschaft neben Kundeneinsparung testen. Ein Gerätetausch-/Firmwareprozess und ein verantwortlicher Second-Level-Support gehören zum Paket.
- **Einstieg:** Zuerst Betriebe mit bestehendem PV-/Speicherbestand und wiederkehrendem Servicekontakt, nicht nur hohe PV-Neubauvolumina auswählen. Die Auswahl ist eine Hypothese, kein belegter überlegener Kanal.
- **Konditionen:** Einmalige Setupvergütung, klar bepreiste Zusatzarbeiten und mögliche wiederkehrende Beteiligung als Varianten verhandeln. Die Recherche rechtfertigt keine frei erfundene „marktübliche HEMS-Marge“.

## Offene Fragen / nicht belastbar belegbar

Installateurmargen, Einkaufskonditionen, Lead-CPL, Gebietsschutz, Zahlungsziele und Gewährleistungsregress sind für die meisten Programme **nicht öffentlich belegbar**. Die Enpal-Empfehlungsprovision und das Aroundhome-Mehrfachvermittlungsmodell sind eng definierte Ausnahmen, keine repräsentativen Durchschnittswerte. [Enpal, Empfehlungspartner][S26] [Aroundhome, Solaranlagenpartner][S64]

Für Interviews sind tatsächliche Rechnungen und Prozessfälle wertvoller als abstrakte Prozentwünsche. Konkret fragen: „Welchen Deckungsbeitrag erzielte Ihre letzte vergleichbare Anlage nach Akquise, Planung, Inbetriebnahme und Nacharbeit?“ und „Welche wiederkehrende Vergütung würde welche konkrete Servicepflicht auslösen?“

# 4. Kundenwünsche, Zahlungsbereitschaft und Vertrauensbarrieren

Kurzfazit: Die öffentlich zugängliche Evidenz unterstützt Transparenz, Einsparung und komfortable Automatisierung als relevante Motive, belegt aber keinen einheitlichen akzeptierten Bundlepreis. [Bitkom, Energy 2026][S37] Eine ältere Befragung tatsächlicher BEV-Haushalte zeigt außerdem die Bedeutung von Einsparung, Kontrollmöglichkeit und Datenschutz; ihr Erhebungsjahr 2023 begrenzt die Aktualität. [Fraunhofer ISI, Kurzstudie Akzeptanz gesteuertes Laden, Erhebung Februar/März 2023][S39] Für TMHE ist deshalb als Interpretation ein nachvollziehbarer Nettovorteil mit Mobilitätsreserve und Override wichtiger als eine abstrakte Autarkie- oder VPP-Erzählung.

## Belegte Fakten

### Methodische Anker

- **Bitkom 2026:** CATI/Dual Frame, **n=1.002 Haushalte** in Deutschland mit mindestens einer Person ab 18 Jahren, Feldzeit **KW 16–20/2026**, Gewichtung am Mikrozensus, angegebene Gesamtfehlerspanne ±3 Prozentpunkte. Untergruppe ohne Smart Meter: n=919; Antworten zur Smart-Meter-Nutzung sind Selbstangaben und keine BNetzA-Rolloutmessung. [Bitkom, Die Digitalisierung der Energiewende, Juni 2026][S37]
- **BDEW Stromverbrauch 2025:** Erhebung Mitte September bis Anfang Dezember 2025; **11,8 %** der Prosumer-Untergruppe (n=1.007) und **1,9 %** der Nicht-Prosumer-Untergruppe (n=7.503) geben Nutzung dynamischer Tarife an. Prosumer umfasst Dach-/Gebäude-PV **oder** Balkonsolar; Auswahl- und Gewichtungsverfahren sind in der geprüften Kurzfassung nicht ausreichend ausgewiesen. [BDEW, Stromverbrauch im Haushalt 2025, Kurzfassung 20.05.2026][S38]
- **Fraunhofer ISI:** Onlinebefragung mit Choice-Experiment unter **689 Personen mit mindestens einem BEV im Haushalt**, Deutschland, Februar/März 2023; keine repräsentative Zufallsstichprobe für alle heutigen Haushalte nachgewiesen. Die Werte beziehen sich auf Präferenzen beziehungsweise Modellgewichte, nicht auf tatsächlich gezahlte Bundlepreise. [Fraunhofer ISI, Kurzstudie][S39]
- **HTW 2026:** Unabhängige technische Speicheruntersuchung und Analyse von Garantiebedingungen von **20 Herstellern**; sie belegt Performance-/Garantieunterschiede, keine repräsentative Verbraucher-Zahlungsbereitschaft. [HTW Berlin/aquu, Stromspeicher-Inspektion 2026, 29.04.2026][S41]

### Bedürfnis / Beleg / Segment / Produktimplikation / Belastbarkeit

Die Produktimplikationen in der Tabelle sind ausdrücklich **Interpretation für TMHE**. Die Spalte „Beleg“ enthält die empirischen oder dokumentarischen Befunde.

| Bedürfnis | Beleg | Segment | Produktimplikation | Belastbarkeit |
|---|---|---|---|---|
| Einsparung | 90 % würden ihren Verbrauch für Einsparungen an Preise anpassen; 85 % wären zu automatisierter Verlagerung bereit. [Bitkom, 2026][S37] | Haushalte allgemein | Nettovorteil nach allen Gebühren zeigen; keine Tradingkenntnisse verlangen. | Hoch für geäußerte Einstellung, niedrig für Kaufconversion. |
| Kostentransparenz | 90 % fänden eine einfache Sicht auf den aktuellen Stromverbrauch hilfreich; 58 % eine Anzeige besonders verbrauchsintensiver Geräte. [Bitkom, 2026][S37] | Haushalte allgemein | „Was wurde heute optimiert und was hat es netto gebracht?“ statt nur Energieflussgrafik. | Repräsentativ gewichtete Selbstauskunft, keine Nutzungsbeobachtung. |
| Dynamischer Tarif | 31 % können ihn sich sicher, 37 % eher vorstellen; 2 % berichten bestehende Nutzung. [Bitkom, 2026][S37] | Allgemeiner Markt | Niedrigschwelliger Eignungscheck und klare Risikokommunikation; Interesse nicht als TAM-Käuferquote verwenden. | Gute Einstellungsevidenz, keine WTP. |
| Prosumer-Affinität | Deutlich höhere berichtete dynamische Tarifnutzung bei Prosumer als Nicht-Prosumer, mit den oben genannten Definitionen und Stichproben. [BDEW, 2026][S38] | PV inkl. Balkonsolar | PV-Bestand als mögliche frühe Zielgruppe; zusätzlich Flexibilität/Verbrauch qualifizieren. | Mittel, Kurzfassung ohne vollständige Stichprobenmethodik. |
| Komfort und Automatisierung | Hohe erklärte Bereitschaft zur automatischen Verlagerung; HEMS-Verbraucherberatung empfiehlt Automatisierung bei flexiblen Lasten. [Bitkom, 2026][S37] [Verbraucherzentrale, HEMS-Ratgeber][S40] | EV-/WP-/Speicherhaushalte | „Einmal einstellen“ mit nachvollziehbaren Grenzen, nicht tägliche manuelle Preisoptimierung. | Gute Richtung, kein belegter bevorzugter UI-Ablauf. |
| Autarkie / Eigenverbrauch | Verbraucherberatung beschreibt Eigenverbrauchsoptimierung als Nutzen; eine aktuelle repräsentative Rangfolge „Autarkie vor Rendite“ wurde in den geprüften offenen Quellen nicht verifiziert. [Verbraucherzentrale, HEMS][S40] | PV-/Speichereigentümer | Autarkie als Nutzenvariante testen, nicht als universelles Hauptmotiv voraussetzen. | Mittel für Funktion, unbestätigt als dominantes Kaufmotiv. |
| Datenschutz | Unter Haushalten ohne Smart Meter haben **48 %** Bedenken wegen zu vieler persönlicher Daten, **77 %** fühlen sich nicht gut informiert. [Bitkom, n=919, 2026][S37] | Noch nicht digitalisierte Haushalte | Datensparsamkeit, verständliche Freigaben, kein Kalenderzwang. | Hoch für Untergruppen-Einstellung. |
| Kontrolle / Mobilität | Choice-Experiment bevorzugt in der Gesamtgruppe Eingriffsmöglichkeit und verschobenes Laden mit sofortigem Puffer; Einsparmöglichkeit ist das wichtigste modellierte Merkmal. [Fraunhofer ISI][S39] | BEV-Haushalte, Erhebung 2023 | Mindest-SoC, Abfahrtszeit und Sofortladen als zentrale Bedienelemente. | Mittel; älter und keine bestätigte Repräsentativität. |
| Batteriegarantie / Lebensdauer | HTW findet unterschiedliche garantierte Mindestkapazitäten von **60–85 %** bei 20 Herstellern; Octopus weist bei Ford auf virtuelle Kilometer durch Einspeisung hin. [HTW, 2026][S41] [Octopus, PowerDrive][S53] | Speicher-/BiDi-Käufer | Garantieeffekt verständlich vor Vertragsabschluss; Kosten nicht aus dem Kundennutzen ausblenden. | Hoch für dokumentierte Bedingungen, keine Häufigkeit von Schadensfällen. |
| Interoperabilität / Lock-in | Verbraucherberatung fordert Prüfung von Kompatibilität, Folgekosten und freigegebenen Daten; Hersteller-/Communityquellen zeigen funktionsbezogene Integrationsgrenzen. [Verbraucherzentrale][S40] [evcc-Diskussion #31488][S44] | Multi-Vendor-/Retrofit-Haushalte | Kompatibilität pro Funktion und Firmware; Tarif-/HEMS-Wechsel dokumentieren. | Mittel; keine repräsentative Lock-in-Zahl. |
| Komplexitätsreduktion | Verbraucherberatung weist auf Investitions-/Cloudkosten und begrenzte Rentabilität je Situation hin. [Verbraucherzentrale][S40] | Technisch weniger versierte Eigentümer | Ein Preisblatt, ein Zuständigkeitsmodell, sichtbare Grenzen des Sofortangebots. | Fachberatung, keine Conversion-Studie. |
| Zahlungsbereitschaft für HEMS | Keine frei überprüfbare aktuelle Studie mit belastbarem Euro-WTP für das konkrete TMHE-Bundle ermittelt; veröffentlichte Produktpreise sind keine Zahlungsbereitschaft. | Alle potenziellen Segmente | Preisexperiment mit Einmalkauf/Abo/Erfolgsbeteiligung. | Nicht öffentlich belastbar quantifiziert. |
| Kauf einer Wallbox / BiDi-Aufpreis | Konkrete Angebots-/Bonusbedingungen existieren, jedoch keine aktuelle repräsentative WTP-Verteilung für den Aufpreis zum V1G-Setup in den geprüften Quellen. [E.ON][S52] [Octopus][S53] | Kompatible EV-Haushalte | Inkrementellen Nutzen gegenüber ohnehin nötiger V1G-Lösung zeigen. | Hoch für Angebote, offen für WTP. |

### Qualitative Einzelstimmen, nicht Marktgröße

| Kanal | Sichtbares Signal | Was daraus nicht folgt |
|---|---|---|
| App Store, Tibber | Einzelrezension beklagt fehlende E3/DC-/Vaillant-Integration und Supportweiterleitung; eine andere schildert einen Zählerstands-/Datumsfehler. Die Rezensiondaten sind im abgerufenen Inhalt nicht eindeutig sichtbar. [Apple App Store, Tibber-Rezensionen, Abruf 20.10.2026][S42] | Kein Nachweis aktueller allgemeiner Tibber-Fehlerquote oder Marktanteil unzufriedener Kunden. |
| GoingElectric | Diskussion über vermutete OEM-Limits und deren wirtschaftliche Attraktivität; Beiträge räumen selbst fehlende offizielle Informationen ein. [GoingElectric, Bidirektionales Laden/V2H][S43] | Die im Thread genannten Limits und Kosten werden hier ausdrücklich **nicht** als aktuelle Herstellervorgaben übernommen. |
| evcc/GitHub | Diskussion vom Juli 2026 fordert Ziel-SoC/Zielzeit für Hausbatterien; Antworten zeigen unterschiedliche Sichtweisen zu tatsächlich verfügbaren Steuerbefehlen. [evcc, Discussion #31488, 05./06.07.2026][S44] | Nicht jede dokumentierte evcc-Integration kann jede Speicherfunktion ausführen. |
| Reddit | Eine Einzelperson fragt nach lokaler Steuerung ohne HEMS-Abo statt eines genannten Monatsabos; sichtbare Beiträge sind keine authentifizierte Käuferstichprobe. [Reddit, Dynamische Stromtarife nur über Abo?, Abruf 20.10.2026][S45] | Weder Marktpreis noch typische Zahlungsbereitschaft oder Verzichtsquote. |
| Verbraucherzentrale | Fachredaktionelle Hinweise zu Folgekosten, Kompatibilität und Datenfreigaben, nicht anonyme Rezensionen. [Verbraucherzentrale, HEMS][S40] | Nicht mit Communityanekdoten oder repräsentativer Befragung gleichsetzen. |

## Interpretation für TMHE

### Hypothesen, die im Sprint mit 5–10 Interviews zu testen sind

Die folgenden Hypothesen sind **unbestätigt** und sollten mit bestehenden Anlagenkonfigurationen, realen Stromrechnungen und konkreten Preisoptionen getestet werden. Fünf bis zehn Interviews liefern Entscheidungslernen, aber keine repräsentative Marktquantifizierung.

| Hypothese | Test und beobachtbares Kriterium |
|---|---|
| Nettovorteil schlägt maximale Autarkie | Zwei identische Angebote mit unterschiedlicher Nutzenführung vorlegen; erklären lassen, wofür die Person zahlen würde und welche Einsparung sie nach Kosten erwartet. |
| Mobilitätskontrolle ist ein Kauf-Gate | BiDi-Konzept mit/ohne Mindest-SoC und Sofortladen vergleichen; dokumentieren, ob fehlender Override zum Abbruch führt. |
| Kunden bevorzugen eine zentrale Verantwortung | Bundle mit zentralem Support gegen Mehranbieter-Support abwägen lassen; konkreten letzten Störfall durchspielen. |
| Abo ist akzeptabel, wenn der Nettovorteil nachprüfbar ist | Drei echte Preisvarianten zeigen; Abschlussabsicht durch verbindliche Pilotreservierung oder Terminhandlung operationalisieren. Keine Suggestivfrage „Würden Sie fünf Euro zahlen?“. |
| Lock-in ist segmentabhängig | Wechselbarkeit des Stromlieferanten/HEMS und Datenexport gegeneinander abwägen; DIY-Nutzer getrennt von Komfortkäufern auswerten. |
| Eine vorhandene PV-Anlage erleichtert den Einstieg | Retrofit-Haushalte und Neuplaner getrennt untersuchen; bisherige Integrations-/Servicekosten und Zuständigkeiten aufnehmen. |
| Garantierisiko begrenzt BiDi-Interesse | OEM-Bedingung mit virtuellen Kilometern bzw. Durchsatzlimit zeigen; beobachten, ob Interesse trotz höherer Vergütung sinkt. |
| Installateurvertrauen reduziert Unsicherheit | Dasselbe Angebot einmal mit bekanntem Fachbetrieb, einmal mit unbekannter Plattform testen; nach konkreten Garantien/Verantwortlichkeiten fragen. |

## Offene Fragen / nicht belastbar belegbar

Für PV/Speicher, HEMS, dynamischen Tarif und BiDi existiert in dieser Recherche kein konsistenter aktueller Datensatz, der Nachfrage, Euro-WTP, Garantiepräferenz und reale Kaufentscheidung gemeinsam misst. Von Bitkom-/BDEW-Interesse zu einer TMHE-Absatzprognose zu multiplizieren wäre methodisch nicht gerechtfertigt.

Bitkom, BDEW, EUPD, Verbraucherzentralen, Stiftung Warentest, Verivox, Check24, dena und Fraunhofer wurden gezielt gesucht. Kostenpflichtige Studien-/Testangebote und Vergleichsportal-Marketing werden nicht als unbeobachtete Detailergebnisse ausgegeben; nicht zugängliche vollständige Tabellen liefern keinen belastbaren Preis- oder Ranglistenbeleg.

# 5. Marktsegmente und Primärdaten

Kurzfazit: Deutschland bietet große installierte Einzelbestände, aber keine frei zugängliche verlässliche Zahl für die Schnittmenge „EFH + PV + Speicher + Wärmepumpe + EV + kompatibles BiDi“. Der BEV-Bestand des KBA und MaStR-basierte PV-/Speicherzahlen sind geeignete Marktanker, nicht automatisch adressierbare Bundlekunden. [KBA, BEV-Bestand, 27.02.2026][S46] [BNetzA, EE-Statistik MaStR, Oktober 2026][S48] Für den ersten Test empfehle ich deshalb eine bottom-up qualifizierte Kohorte in wenigen Netzgebieten statt einer künstlich präzisen TAM-Schätzung.

## Belegte Fakten

### Primärdaten und sauber definierte Größenordnungen

| Kennzahl | Bezugsraum, Zeitraum, Definition und Ergebnis | Methode / Einschränkung |
|---|---|---|
| BEV-Bestand | Deutschland, **01.01.2026: 2.034.260 Pkw mit reinem Elektroantrieb**; keine PHEV. [KBA, Pressemitteilung, 27.02.2026][S46] | Bestandszählung des Fahrzeugregisters; keine Aussage über privaten Stellplatz, PV, Wallbox oder BiDi-Freigabe. |
| BEV-Neuzulassungen | Deutschland, **September 2026: 88.599 BEV**, **34,5 %** von **256.774** neu zugelassenen Pkw. [KBA, Fahrzeugzulassungen September 2026, 05.10.2026][S47] | Monatsfluss, nicht Bestand; die abgerufene Meldung weist keinen separat verifizierten kumulierten BEV-Wert Januar–September aus. |
| PV-MaStR | Deutschland, **30.09.2026: 6.395.688 Einheiten, 130.675 MW Bruttoleistung**; Vergleich **31.12.2025: 5.765.141 Einheiten, 118.050 MW**. [BNetzA, EE-Statistik MaStR, Datenabruf Oktober 2026][S48] | Einheiten nicht Haushalte; Statistik enthält nach Dokumenthinweis auch vorübergehend stillgelegte Einheiten, Nachmeldungen verändern Werte. |
| PV-Monatszubau | September 2026: **67.613 Einheiten / 1.074,8 MW** bis 13.10.2026 gemeldete Inbetriebnahmen; mit geschätzten Nachmeldungen **74.413 / 1.235,8 MW**. [BNetzA, EE-Statistik MaStR][S48] | Bruttoinbetriebnahmen; nicht mit Nettozubau von geschätzt 1.225,5 MW gleichsetzen. |
| PV-Destatis | Deutschland, Ende 2025: knapp **4,8 Mio. Anlagen / 106.200 MW**. [Destatis, Pressemitteilung N017, 12.03.2026][S49] | Erfasst netzeinspeisende Anlagen mit Messung der Einspeisemenge; kleine Balkonanlagen in der Regel nicht enthalten. Kein Widerspruch allein aufgrund des niedrigeren Werts gegenüber MaStR. |
| Heimspeicher | Deutschland, Ende 2025: geschätzt **2,35 Mio. Speicher bis 20 kWh**, 2025 neu **560.000**; im Heim-PV-Neusegment etwa **80 %** mit Speicher kombiniert. [BSW-Solar, Faktenblatt Stromspeicher, Abruf 20.10.2026][S50] | Verbands-Schätzung aus eigenen Erhebungen/MaStR, vorläufig; kein exakter ungefilterter Registerbestand. Das PDF liegt in einem älteren Uploadpfad, enthält aber aktualisierte Daten. |
| Speicher-Klassengrenzen | RWTH/Battery Charts: Heim **<30 kWh und <30 kW**; Gewerbe mindestens eine 30er-Schwelle, aber unter 1.000 kWh und 1.000 kW; groß mindestens eine 1.000er-Schwelle. [RWTH/Battery Charts, Methodik, Abruf 20.10.2026][S51] | Abgrenzung weicht von BSW „bis 20 kWh“ ab. Live-Zahlen im Abruf nicht auslesbar; daher kein erfundener Oktober-Gesamtbestand. |
| iMSys gesamt | **30.06.2026: 3.172.579 / 54.135.202 Messlokationen = 5,9 %**. [BNetzA, Roll-out, Stand 21.09.2026][S14] | 853 Rückmeldungen einschließlich teilnehmender wMSB; nicht alle wMSB vollständig erfasst, Quote tendenziell Untererfassung. |
| iMSys Pflichtgruppe | **1.259.270 / 4.831.178 = 26,1 %**, Verbrauch 6–100 MWh und §-14a-Fälle, Stichtag 30.06.2026. [BNetzA, Roll-out][S14] | 803 gMSB, definierte Pflichtgruppe; nicht alle Messlokationen und nicht alle Erzeugungsfälle. |

Die gesetzliche Pflichtquote von 20 % bis Ende 2025, die beobachtete Pflichtgruppenquote von 26,1 % und die Gesamtquote von 5,9 % beantworten drei verschiedene Fragen. [BNetzA, Roll-out und FAQ][S14] Zusätzlich veröffentlicht die BNetzA Quoten unter Berücksichtigung optionaler Einbaufälle, die für Aufsichtszwecke den Nenner verändern und **nicht den tatsächlichen physischen Ausbaustand der Pflichtgruppe** darstellen. [BNetzA, Roll-out/FAQ][S14]

### Regionale PV-Signale

Für Januar–September 2026 weist die BNetzA unter anderem **113.314 PV-Inbetriebnahmen und 3.003,1 MW in Bayern**, **135.971 und 1.526,0 MW in NRW** sowie **99.591 und 1.582,9 MW in Baden-Württemberg** aus. [BNetzA, EE-Statistik MaStR][S48] Das sind Bruttoinbetriebnahmen aller erfassten PV-Größen, nicht EFH-Zielkunden oder Installateurkapazitäten; hohe MW können durch Großanlagen geprägt sein. [BNetzA, EE-Statistik MaStR][S48]

**Interpretation:** Für Partnerakquise sind Anlagenanzahl, passende Größenklasse, Bestandsservice und Netz-/Messstellenbetreiber-Readiness sinnvollere Filter als Gesamt-MW eines Bundeslands. Ein erster Test kann in zwei oder drei Netzgebieten bewusst mit hoher Prozessbereitschaft statt maximalem Solarmarktvolumen beginnen.

### Modelle für bidirektionales Laden: keine pauschale KBA-BiDi-Zählung

| Modell-/Systempfad | Verifizierbarer Angebotsbefund | Grenze für eine Marktgröße |
|---|---|---|
| BMW iX3 + BMW Wallbox Professional + E.ON | Konkretes deutsches V2G-Angebot und Bonusbedingungen. [E.ON][S52] | Nicht alle historischen iX3, Modelljahre oder beliebigen Wallboxen sind damit abgedeckt. |
| Ford Capri/Explorer + ambiCharge Home + Octopus | Konkretes deutsches V2G-Angebot; PV-Einspeisung am selben Zähler derzeit ausgeschlossen. [Octopus][S53] | Fahrzeug-/Tarif-/Messkonzept-Freigabe, nicht bloß Modellname. |
| Mercedes-Benz MB.CHARGE Home | Bewirbt BiDi mit TMH-Wallbox; die Seite nennt an verschiedenen Stellen GLC bzw. GLC und C-Klasse. [Mercedes-Benz, MB.CHARGE Home, Abruf 20.10.2026][S59] | Widersprüchliche Modellabdeckung; nicht als freigegebener Gesamtbestand zählen. |
| Ford + E3/DC | Ford dokumentiert Hausstromversorgung mit E3/DC als eigenen Pfad. [Ford, Laden zu Hause][S74] | V2H-Fähigkeit nicht automatisch V2G-Tarifkompatibilität. |

Eine aktuelle belastbare Zahl aller **tatsächlich in Deutschland für das konkrete V2G-Angebot freigeschalteten Fahrzeuge** ist nicht öffentlich belegbar. KBA-Modellbestände müssten mit Modelljahr, Batterie, Software, OEM-Freigabe und zulässiger Ladehardware gekreuzt werden; eine ungefilterte Modellzahl würde den Markt überzeichnen.

### Segmente und Eignung für einen ersten Testballon

Alle Bewertungen zu Zugänglichkeit, Investitionslogik und Priorität in dieser Tabelle sind **Interpretation für TMHE**, sofern nicht ausdrücklich belegt. Größenordnungen werden nur dort angegeben, wo die Definition die Quellen trägt.

| Segment | Belastbare Größenordnung | Zugang / technischer-regulatorischer Fit | Investitionslogik / erste Priorität |
|---|---|---|---|
| EFH mit bestehender PV und Speicher | Oberer Einzelanker: BSW-Heimspeicherbestand 2,35 Mio. Ende 2025; keine exakte Zahl ausschließlich EFH. [BSW][S50] | Retrofit über wartende Fachbetriebe; Geräte-/Firmwarematrix und bestehende EEG-Abrechnung prüfen. | **Hoch** für HEMS/V1G; geringe zusätzliche Hardware ist als Vorteil zu testen. Keine belegte pauschale Kaufkraftzahl. |
| EFH mit PV + Speicher + WP + EV | Schnittmenge nicht öffentlich belastbar quantifiziert; Einzelbestände dürfen nicht addiert oder unter Unabhängigkeitsannahme multipliziert werden. | Viel Flexibilität, aber hohe Integrationskomplexität; § 14a, Tarife und Eigenverbrauch konkurrieren. | **Hoch als kleine Lernkohorte**, nicht automatisch einfachstes Standardprodukt. |
| Kompatibles BiDi-EFH | Freigegebener Bestand nicht öffentlich belegbar. | OEM-/Wallbox-/Messkonzept-spezifisch, im MiSpeL-Übergang besonders abhängig von VNB/MSB. | **Separater technischer Pilot**, nicht unqualifizierte Hauptkampagne. |
| Ü20-PV / Repowering | Keine hier belastbar verifizierte aktuelle Anzahl der 2026 betroffenen kleinen Dachanlagen; Ü20 ist nach Inbetriebnahmejahr/Förderende zu definieren. | Potenziell passender Anlass für neue Steuerung und Vermarktung; Altzähler, Wechselrichter und sonstige Direktvermarktung prüfen. | **Mittel bis hoch als Hypothese**; höherer Eigenverbrauch kann attraktiv sein, aber Kosten müssen an realer Altanlage gerechnet werden. |
| Mehrfamilienhaus / gemeinschaftliche Gebäudeversorgung | Kein aktueller, trennscharfer Anlagen-/Teilnehmerbestand verifiziert. | Mehrere Zählpunkte und Parteien, Aufteilung/Messung und Eigentümerentscheidungen; nicht einfacher EFH-Klon. | **Niedriger für fünftägigen B2C-Test**, interessanter separates Projektgeschäft. |
| Mieterstrom / Energy Sharing | § 42c EnWG sieht Ermöglichung im Bilanzierungsgebiet ab 01.06.2026 und Erweiterung auf direkt angrenzende Gebiete derselben Regelzone ab 01.06.2028 vor. [BGBl. Nr. 347][S09] | Gesetzlicher Anspruchs-/Zeitplan belegt nicht operative Umsetzung und adressierbaren Bestand. | **Spätere Spur**; Abrechnung, Lieferrollen und Teilnehmerakquise gesondert aufsetzen. |
| Flotten | Keine für die konkrete BiDi-Kompatibilität passende deutsche Flottenzahl in dieser Recherche. | Aggregation und wiederkehrende Standzeiten können helfen; die Schweizer Carsharing-Erfahrung belegt zugleich Kostenhürden. [BFE][S55] | **Starker alternativer B2B-Lernpfad**, aber andere Käufer und keine B2C-Validierung. |
| KMU | Kein belastbarer hier erhobener Bestand „KMU + PV + Speicher + kompatible EV“. | Lastspitzen, Dienstwagen und betriebliche Verfügbarkeit; Produkt-/Netzentgeltpfad standortabhängig. | **Mittel**, wenn bestehender Installateurzugang; andere Investitionsrechnung als Haushalt. |
| Landwirtschaft | Kein belastbarer hier erhobener technischer Schnittmengenbestand. | Dachflächen, Eigenverbrauch und teils starke Lasten; viele Sonderkonfigurationen. | **Mittel als bewusst getrennte Nische**, keine pauschale Übertragung von EFH-Renditen. |

## Offene Fragen / nicht belastbar belegbar

Es fehlt eine joinbare Primärdatenbasis über Haushalt, Fahrzeug, PV, Speicher, Wärmepumpe, Wallbox, Softwarefreigabe und iMSys. Für den Sprint sollte TMHE eine freiwillige lokale Assetinventur verwenden und nur technisch wie regulatorisch erreichbare Haushalte in die Pilotconversion einbeziehen.

Eine weiterführende MaStR-Auswertung wäre ein eigenes Datenprojekt: Rohdatenstand fixieren, Betriebsstatus und Größenklassen festlegen, Bundesland/Postleitzahl aggregieren und Nachmeldungen dokumentieren. RWTH und BSW zeigen bereits, warum verschiedene Klassengrenzen und Bereinigungen zu unterschiedlichen Speicherzahlen führen. [RWTH/Battery Charts, Methodik][S51] [BSW, Faktenblatt][S50]

# 6. Erlöse und Geschäftsmodelle: Flexibilität, dynamische Tarife und BiDi

Kurzfazit: „Ersparnis“, „Vermarktungserlös“, „Ansteckbonus“ und „Kundennetto“ müssen strikt getrennt werden. Die Quellen zeigen sowohl konkrete tarifliche Vergütungsangebote als auch Modellrechnungen und Pilotprojekte, aber keine allgemeingültige jährliche Haushaltsrendite. [E.ON, BiDi][S52] [Octopus, PowerDrive][S53] [BFE, V2X Suisse][S55] Für TMHE empfehle ich eine transparente Erlöswasserfallrechnung und einen Pilot mit echten Mess- und Abrechnungsdaten statt eines zusammenaddierten „bis zu“-Versprechens.

## Belegte Fakten

### Welche Wertquellen sind zugänglich?

| Wertquelle | Was der Haushalt tatsächlich erhält | Zugang / Grenzen | Evidenzstatus |
|---|---|---|---|
| Eigenverbrauchsoptimierung | Vermiedenen Netzbezug gegenüber Einspeisung; kein Börsenerlös. | Nutzbare PV, flexible Last/Speicher, korrekte Opportunitätskosten und Verluste. [Verbraucherzentrale, HEMS][S40] | Funktion belastbar, Betrag individuell. |
| Dynamischer Day-ahead-Bezug | Günstigere Beschaffung zu bestimmten Zeiten, sofern Lastverschiebung gelingt. | iMSys, passender Tarif, flexible Last; Netzentgelte/Steuern/Gebühren bleiben zu berücksichtigen. [BNetzA, Dynamische Tarife][S15] [aWATTar, HOURLY][S54] | Tarifmechanismus belegt; keine universelle Einsparung. |
| V2H-/Heimspeicher-Arbitrage | Vermeideter späterer teurer Bezug nach günstigem Laden. | Wirkungsgrad, Standzeit und Kapazität; Konkurrenz zu PV-Eigenverbrauch. [HTW, Stromspeicher-Inspektion 2026][S41] | Modell- und geräteabhängig. |
| V2G-Day-ahead/Intraday | Vertraglich weitergegebenen Teil des Vermarktungswerts oder festen Bonus, nicht automatisch den gesamten Börsenspread. | Aggregator-/Lieferanten-/Bilanzierungspfad, Messung, Kosten- und Risikoteilung. [TMH/Solar Manager][S57] [E.ON][S52] | Marktpfad und konkrete Tarifangebote belegt; unabhängige breite Kundennettos fehlen. |
| FCR/aFRR | Vergütung über präqualifizierten Pool und vertragliche Weitergabe. | Mindestgebot **1 MW** für FCR/aFRR/mFRR; Präqualifikation und technische/vertragliche Poolanforderungen. [Deutsche ÜNB, regelleistung.net FAQ][S56] | Technisch/regulatorisch definiert, nicht frei direkt vom einzelnen Haushaltsauto handelbar. |
| § 14a Modul 1/2 | Netzentgeltreduzierung, keine Handelsvergütung. | Passende steuerbare Anlage/Anmeldung; Modul 2 mit separater Messung. [BNetzA, Steuerbare Verbrauchseinrichtungen][S16] | Regelmechanismus belegt, lokaler Betrag prüfen. |
| § 14a Modul 3 | Zeitlich optimierter Netzbezug nach Netzentgeltstufen, zusätzlich zu Modul 1. | iMSys und konkretes VNB-Preisblatt; nicht Modul 2 + 3 kombinieren. [BNetzA][S16] | Kein einheitlicher Deutschland-Jahresbetrag. |
| Virtuelles Kraftwerk | Vermarktungs- und Bündelungsmechanismus für mehrere Wertquellen. | Zugangs-/Steuerrechte, Verfügbarkeit, Abrechnung; keine eigenständige zusätzliche Erlösquelle neben denselben Märkten. [TMH/Solar Manager][S57] | Architektur belegt; Doppelzählung vermeiden. |
| Zeitbasierte Verfügbarkeit | Tariflich definierter Bonus nach Anschlusszeit. | OEM-/Wallbox-/Tarif- und Verfügbarkeitsvorgaben. [E.ON][S52] [Octopus][S53] | Konkrete Angebotskonditionen belegt, nicht gleich tatsächlicher Handelsgewinn. |

### Unabhängige Studien, reale Projekte und Anbieterangaben auseinanderhalten

| Evidenz | Ergebnis | Methode / Annahmen / Aussagegrenze |
|---|---|---|
| **Agora Verkehrswende/RLI, November 2025** | Modellierte jährliche Gesamtkostenreduktion gegenüber ungesteuertem Laden: gesteuertes Laden ohne PV **50–200 Euro**, mit PV **250–350 Euro**; V2H + V2G-Arbitrage mit PV **300–1.800 Euro**. [Agora/RLI, Bidirektionales Laden][S85] | Privater Pkw mit **13.500 km/Jahr**, **60 kWh**, **0,186 kWh/km**, **11 kW**, PV-Fall **7 kWp**; verwendet Marktpreise **2021/2022** und Infrastruktur-/IT-Mehrkostenannahmen für **2030**, keine vollständige individuelle 2026er Vollkostenrechnung und keine ausgezahlten Kundenerlöse. [Agora/RLI][S85] |
| **FfE/Power2Drive, Juni 2026** | TCO-Modell setzt etwa **600 Euro Nettoerlös je bidirektionalem Fahrzeug und Jahr** an. [FfE, Plug, Store, Profit][S86] | **Modellannahme**, keine gemessene repräsentative Flottenauszahlung; keine vollständige Herleitung je Fahr-/Standprofil. Zusätzliche V2X-Alterungskosten werden nicht separat als Kostenbetrag angesetzt; Auftraggeber Power2Drive Europe. [FfE][S86] |
| **HTW Berlin/aquu, 2026** | Bei Laden für **25 ct/kWh** und später vermiedenem Bezug für **35 ct/kWh** ist ein Systemwirkungsgrad von mindestens **71 %** notwendig, damit allein die Energiepreisdifferenz nicht aufgezehrt wird. [HTW, Stromspeicher-Inspektion 2026][S41] | Beispielrechnung, keine behauptete jährliche Ersparnis; Teillastwirkungsgrad und weitere Kosten können Nutzen mindern. [HTW][S41] |
| **V2X Suisse, BFE 2024** | **50 Fahrzeuge**, **40 Ladestationen**, **18 Monate**; Projekt nennt bis zu **600 CHF je Fahrzeug/Jahr**, Testphasenkosten nicht gedeckt. [BFE, 14.10.2024][S55] | Carsharing-/Schweizer Regulierungs- und Marktumfeld, kein deutscher EFH-Durchschnitt und keine Aussage „600 CHF Reingewinn nach Vollkosten“. [BFE][S55] |
| **Fraunhofer ISE** | Forschungsseite beschreibt intelligentes bidirektionales Lademanagement und wirtschaftliche Potenzialuntersuchungen. [Fraunhofer ISE, Intelligentes bidirektionales Lademanagement][S87] | Auf dieser Seite keine quantifizierten nachgewiesenen Erlöse privater Haushalte; Forschungsbeschreibung nicht als Ertragsbeleg zitieren. |
| **Verivox, Analyse Stand 30.12.2024** | Fünfjahresvergleich mit **34,64 ct/kWh dynamisch** gegen **30,24 ct mit Neukundenbonus / 33 ct ohne Bonus** im günstigen Fixangebot. [Verivox, Börsenstromtarife werden Pflicht][S88] | Historisches Modell: täglich **10 %** in günstigste Stunde, Rest Tages-Baseload; **2 ct/kWh** Anbietergebühr und **60 Euro/Jahr** Grundpreis sowie weitere durchschnittliche Fixkosten. Kein 2026er HEMS-/EV-Test; ein aktueller Tarifvergleich im Seitenrahmen aktualisiert die Studie nicht. [Verivox][S88] |

**Interpretation für TMHE:** Aus der Agora-Spanne von 300–1.800 Euro darf kein „typischer Haushalt verdient 1.800 Euro“ werden. Preisjahre, Zukunftskosten, Mobilitätsprofil und nicht vollständig erfasste Vermarktungskosten machen die Spanne zu einem Szenariobefund, nicht zu einer heute garantierbaren Auszahlung.

### Konkrete Angebote und überprüfte Voraussetzungen

| Angebot | Öffentlich dokumentierter Vorteil | Voraussetzungen und Grenzen |
|---|---|---|
| E.ON/BMW | **0,24 Euro je angesteckter V2G-Stunde**, maximal **60 Euro/Monat** bei 250 Stunden, entsprechend **720 Euro/Jahr**; zusätzlich Kompensation rückgespeister Energie nach Tarif. [E.ON, Abruf 20.10.2026][S52] | BMW iX3, BMW Wallbox Professional, gekoppelte Bezugs-/Einspeiseverträge und App-Verknüpfung. Bonus nicht ohne Weiteres zu einer zweiten pauschalen „Handelserlös“-Zahl addieren. [E.ON][S52] |
| Octopus PowerDrive/Ford | **18 ct je smart geladener kWh** Bonus auf Arbeitspreis plus **30 Euro/Monat**, wenn mindestens **300 Stunden/Monat** angeschlossen. [Octopus][S53] | Ford Capri/Explorer, aktuell ambiCharge Home, iMSys und App-Freischaltung; keine gewerbliche Nutzung, derzeit keine PV-Überschusseinspeisung am selben Zähler. [Octopus][S53] |
| Mercedes-Benz MB.CHARGE Home | Bewirbt rund **500 Euro/Jahr** bei durchschnittlich **12 Stunden Anschluss pro Tag** im genannten Pro-Eco-Tarif. [Mercedes-Benz][S59] | Die geprüfte Seite enthält widersprüchliche Modellangaben und einen Freikilometer-Platzhalter; exakte Stundenvergütung, Bonusgrenze und Lieferstatus nicht vollständig ausgewiesen. Nicht als final geprüfte Tarifkalkulation verwenden. [Mercedes-Benz][S59] |
| Enpal | Bewirbt bis zu **2.000 Euro/Jahr** Vergütung, abhängig von Konfiguration, Batteriegröße und Marktpreisen. [Enpal, Stromtarif und Vergütung][S58] | Öffentlich geprüfte Seite nennt keine vollständige Beispielrechnung oder unabhängige Nachweise tatsächlich ausgezahlter Vergleichskohorten; zudem kann der Betrag PV-Stromverkauf enthalten, nicht nur zusätzliche Speicherflexibilität. [Enpal][S58] |
| Tesla Powerwall | Bewirbt bis zu **72 %** und **2.380 Euro/Jahr** Einsparung in einer Beispielkonfiguration. [Tesla, Warum Powerwall?][S71] | Herstellerberechnung für Powerwall 3P + Wall Connector + 6-kW-PV, unter anderem 7.900 kWh Verbrauch und 7.500 kWh Solarertrag; keine V2G-Kundenerlösstatistik. [Tesla][S71] |

Die Octopus-Seite weist bei Ford ausdrücklich auf virtuelle Kilometer infolge Netzeinspeisung in der Garantiebetrachtung hin. [Octopus, PowerDrive][S53] „Garantie bleibt bestehen“ ist damit kein ausreichender Ersatz für die Frage, ob zusätzliche Nutzung den verbleibenden Garantieumfang reduziert.

### DACH-Vergleich: Österreich und Schweiz

Bei **aWATTar HOURLY Österreich** nennt die geprüfte offizielle Seite einen stündlichen EPEX-Spot-AT-Preis plus **1,500 ct/kWh Beschaffungskomponente** und **20 % Umsatzsteuer**, zusätzlich regionale Netzentgelte/Abgaben; die Grundgebühr beträgt **4,79 Euro netto / 5,75 Euro brutto pro Monat**. [aWATTar, HOURLY, Abruf 20.10.2026][S54] Die Börsenpreisgrafik ist damit ausdrücklich nicht der volle Endkundenpreis, und die geprüfte Seite belegt keinen universellen „3-%-Aufschlag“. [aWATTar][S54]

Das ist ein belastbares Beispiel für transparente dynamische Beschaffung, nicht für garantierte V2G-Einnahmen. Die Schweizer V2X-Suisse-Erfahrung ergänzt den Vergleich um einen realen Flottenversuch mit nicht gedeckten Testphasenkosten; beide Beispiele sind wegen unterschiedlicher Markt-/Abgabenregeln nicht numerisch auf deutsche Haushalte übertragbar. [BFE][S55]

## Interpretation für TMHE

### Erlöswasserfall und Wertverteilung

Der folgende Wasserfall ist ein vorgeschlagenes Rechenmodell. Ohne Pilotdaten sind die Anteile der Beteiligten **nicht öffentlich belegbar**.

\[
\text{Kundennetto} =
\text{vermiedene Bezugskosten}
+ \text{vertragliche Auszahlungen}
+ \text{Netzentgeltvorteile}
- \text{zusätzliche Energiekosten und Verluste}
- \text{Gebühren}
- \text{inkrementelle Hardware-/Installationskosten}
- \text{zusätzliche Verschleiß-/Garantiekosten}
- \text{entgangene Alternative}.
\]

| Beteiligter | Mögliche Wertschöpfung als Geschäftsmodellhypothese | Vor Vertragsdesign benötigte Daten |
|---|---|---|
| TMHE | Aggregation, Optimierung, Handel, Prognose-/Bilanzierungssteuerung und Verfügbarkeitsmanagement. | Deckungsbeitrag pro aktivem Asset nach IT, Handels-/Bilanzkosten, Support und Ausfällen. |
| HEMS-/Hardwarepartner | Geräteverkauf, Konnektivität, lokale Optimierung, Software/Service. | Lizenz, API-Kosten, Firmwarepflege, Garantiekosten und Exitbedingungen. |
| Installateur | Verkauf/Beratung, Anschluss, Inbetriebnahme, Wartung und Bestandspflege. | Tatsächlicher Stundenaufwand, Nacharbeit, Vergütung, Payment Trigger und wiederkehrende Pflicht. |
| Lieferant/MSB | Energielieferung, Messung, Marktkommunikation, Abrechnung. | Preisweitergabe, Messkosten, Datenlatenz/-qualität und Fehlerzuständigkeit. |
| Kund:in | Komfort, Transparenz, sichere Mobilität, Nettokostenvorteil und ggf. Verfügbarkeitsvergütung. | Individuelles Profil und Vergleich gegen optimiertes V1G, nicht nur gegen ungesteuerten Worst Case. |

**Nicht addieren:** Die gleiche Batterie-kWh kann nicht gleichzeitig vollständig Eigenverbrauch, Day-ahead-Arbitrage, Intraday und Regelenergie erbringen. Ein VPP ist der Bündelungsmechanismus und keine zusätzliche vierte Vergütung über denselben Trade hinaus.

## Offene Fragen / nicht belastbar belegbar

Unabhängig geprüfte deutsche Haushaltsabrechnungen über ein volles Jahr für das vollständige PV-/Speicher-/EV-/BiDi-Bundle wurden nicht ermittelt. Das betrifft insbesondere Erlöse nach zusätzlichen Geräte-, Mess-, HEMS-, Aggregations- und Garantieeffekten.

Gezielt gesucht wurden Fraunhofer ISE, RWTH ISEA, Agora, dena sowie marktbezogene Studien und Angebote. Ein Forschungsinstitut **Fraunhofer ISEA** sollte nicht zitiert werden: ISEA bezeichnet hier das Institut der RWTH Aachen, während Fraunhofer ISE und Fraunhofer ISI andere Einrichtungen sind. [RWTH ISEA, Forschungsgruppe Netzintegration][S90] [Fraunhofer ISE][S87] [Fraunhofer ISI, Kurzstudie][S39]

# 7. Funnel, Leadgen und Wechselprozess

Kurzfazit: Öffentliche Funnel zeigen Eignungschecks, Rechner, Beratung und regionales Matching, aber keine belastbaren allgemeinen HEMS-/BiDi-Conversionraten. [Priwatt, Solaranlagen][S60] [Aroundhome, Solaranlagenpartner][S64] [Enpal, Angebotsstrecke][S66] Der technische 24-Stunden-Lieferantenwechsel ist nicht mit sofortiger Smart-Meter-Aktivierung oder Ende der Vertragslaufzeit gleichzusetzen. [BNetzA, Lieferantenwechsel][S17] Für TMHE sollte als Interpretation der Funnel neben Marketingconversion auch technische Lieferbarkeit und Zeit bis zur ersten korrekten Abrechnung messen.

## Belegte Fakten

### Öffentlich dokumentierte Muster

| Anbieter | Sichtbarer Funnel | Evidenzgrenze |
|---|---|---|
| Priwatt | „In 4 Klicks“ unverbindliches Angebot und kostenloser Beratungstermin, Beratung online/vor Ort; bewirbt Montage binnen vier Wochen nach Kauf. [Priwatt][S60] | Anbieterzusage, keine unabhängige realisierte Medianwartezeit; konkrete Klickfelder nicht vollständig auslesbar. |
| E.ON | Solarrechner zur Abschätzung von Investition, Ersparnis und Ertrag. [E.ON, Solarrechner][S61] | Rechnerexistenz belegt, vollständige dynamische Formularfolge/Fotopflichten aus dem Abruf nicht verifiziert. |
| EnBW | White-Label-Ertragspotenzialrechner, Anbindungsstrecke und Portal mit Vertrags-/Erzeugungs-/Abrechnungsdaten im Stadtwerkeangebot. [EnBW, Direktvermarktung für Stadtwerke, Abruf 20.10.2026][S62] | B2B2C-/Direktvermarktungsreferenz, nicht als belegter standardisierter EnBW-EFH-PV-Kauf-Funnel ausgeben. |
| Heizungsfinder | Anfrage, telefonische Aufnahme, regionale Weiterleitung; bis zu **fünf Angebote** möglich. [Heizungsfinder][S63] | Kostenlos für Anfragende bedeutet nicht kostenlos für Fachbetriebe; kein Beleg exklusiver Leads. |
| Enpal | Solarcheck mit Bundesland, Gebäude-/Dachtyp, Haushaltsgröße, Verbrauchszeit, Eigentum, PLZ und Kontaktdaten; bewirbt Anfrage in etwa zwei Minuten und Montage gewöhnlich in sechs bis acht Wochen. [Enpal, Photovoltaik-Angebot][S66] | Zeit-/Komfortaussagen sind Anbieterangaben, keine gemessene Conversion oder unabhängige SLA-Erfüllung. |
| zolar | Geprüfte Website beschreibt Anfrage, regionalen Fachbetrieb und individuelles Angebot; sie nennt zolar Installer Services als nun zu Sollit gehörend. [zolar, Homepage, Abruf 20.10.2026][S67] | Aktuelle Organisations-/Servicezuständigkeit nicht aus älteren Markenbeschreibungen ableiten; andere öffentliche Meldungen zu Bestandsservice nicht automatisch mit dieser Strecke gleichsetzen. |
| Aroundhome | Etwa 15 Vorqualifizierungsfragen, automatischer/telefonischer Abgleich von Region, Projekt, Kapazität; Leadbereitstellung im Cockpit; **maximal drei Fachpartner insgesamt je Lead**. [Aroundhome][S64] | Mehrfachvermittelt, keine Exklusivität; fester Preis pro qualifiziertem Lead, Betrag erst im Vertragsprozess, nicht allgemein veröffentlicht. |
| Ostrom | Anmeldung/Smart-Meter-Anfrage, Termin, Installation, Datenempfang, anschließend Umstellung auf dynamischen Tarif. [Ostrom, Smart Meter][S65] | Seite nennt mehrwöchige Zeiträume für Termin-/Datenphasen; keine unabhängige Medianzeit und nicht ohne Prüfung schematisch addieren. |
| Octopus PowerDrive | Setup-Check vor Angebot, dann Tarif, Wallbox-/iMSys-Installation und App-/Datenfreischaltung. [Octopus][S53] | Hardware- und PV-Ausschlüsse können Nachfrage aus dem Funnel ausschließen; Abschluss allein ist noch keine aktive Flexibilität. |

### Benchmarks: Was öffentlich nicht belegbar ist

| Metrik | Ergebnis der Recherche | Konsequenz |
|---|---|---|
| PV-/HEMS-/BiDi-CPL | Keine methodisch ausreichend transparente unabhängige 2025/2026er deutsche Benchmark mit Kanal, Region, Qualifikationsdefinition und Leadexklusivität ermittelt. | Keine Agenturwerbung „PV-Leads ab X Euro“ als Marktmittel einsetzen. |
| Lead → Beratung / Auftrag | Keine robuste vergleichbare Kohortenstatistik der untersuchten Anbieter gefunden. | Funnel-Stufen und Nenner im Pilot selbst definieren. |
| CAC | Keine belastbare unabhängige Zahl für das konkrete Produkt und Installateurmodell. | Medienkosten + Vertrieb + Partnerenablement + verlorene Planung + Support berücksichtigen. |
| Storno / Wartezeit | Anbieter veröffentlichen Zeitversprechen; unabhängige regionale Durchlauf-/Stornokohorten nicht ermittelt. | Tatsächliche Statuszeitpunkte und Gründe erfassen. |
| Regionale Leadverteilung | Keine öffentlich verifizierte HEMS-/BiDi-Verteilung mit Absatz-/Qualitätsabgleich. | Adress- und Partnerkapazitätsfilter vor Akquise starten. |
| Allgemeine B2B-Benchmarks | Nicht als PV-/HEMS-spezifischer Beleg übernommen. | Produkt, Kaufzyklus und Mehrfachverkauf machen direkte Übertragung unplausibel. |

### GPKE-/Lieferantenwechsel praktisch

Seit **06.06.2025** muss der technische Stromlieferantenwechsel innerhalb von 24 Stunden möglich sein; Vertragslaufzeiten und Kündigungsfristen bestehen daneben weiter. [BNetzA, Lieferantenwechsel][S17] Die MaLo-ID ist die zuverlässigste Identifikation der Entnahmestelle; alternativ nennt die BNetzA Name, Adresse, Zählernummer, bisherigen Lieferanten und Kundennummer. [BNetzA][S17]

| Phase | Rolle | Typische, belegte oder zu prüfende Friktion |
|---|---|---|
| Vertrag/Kündigung | Neuer Lieferant im Regelfall mit Vollmacht; alter Lieferant bestätigt Vertragslage. [BNetzA][S17] | Altvertragslaufzeit und fehlende/abweichende Kundendaten; 24 Stunden heben die Bindung nicht auf. |
| Technische Zuordnung | Netzbetreiber ordnet die Entnahmestelle zu, Lieferanten tauschen Marktdaten aus. [BNetzA][S17] | MaLo-/Adress-/Zählerverwechslung; technische Wechselzeit ist nur eine Teilstrecke. |
| Messstellenbetrieb | MSB stellt iMSys und erforderliche Messwerte bereit. [BNetzA, Dynamische Tarife][S15] [Ostrom][S65] | Einbau, Kommunikation und Datenverfügbarkeit können Wochen beanspruchen; genaue Dauer adressabhängig. |
| Tarifaktivierung | Lieferant rechnet das freigegebene dynamische Profil ab. [Ostrom][S65] | Eingebauter Zähler ist nicht automatisch beim Lieferanten datenbereit. |
| Flexibilitätsbetrieb | Aggregator/HEMS benötigt freigegebene Hardware, Steuerzugriff und Vermarktungspfad. [TMH/Solar Manager][S57] | Stromlieferung kann bereits laufen, während BiDi oder Direktvermarktung noch nicht aktiviert ist. |
| Erste Abrechnung | Lieferant/Vermarkter/MSB liefern jeweils vereinbarte Rechnungen/Messdaten. | Datenlücken, Ersatzwerte und falsche Anspruchszuordnung müssen im Pilot gesondert geprüft werden; keine allgemeine Fehlerquote belegt. |

### Senken Funnel-Elemente nachweislich Komplexität?

Öffentliche Anbieterstrecken belegen, **dass** Rechner, Qualifizierung und Termin-/Matchingprozesse eingesetzt werden, aber nicht, **wie stark** sie Conversion oder Kundenaufwand kausal verbessern. [Enpal][S66] [Aroundhome][S64] Eine BearingPoint-Infografik zur Netzbetreiberstudie 2025 mit **1.503 deutschen Privatpersonen**, die im Haushalt mitentscheiden, nennt Genehmigungsschwierigkeiten bei bis zu 25 % der Anlagenbesitzer; genaue Untergruppenbasis, Feldzeit und Auswahlverfahren sind dort nicht ausreichend erläutert. [BearingPoint, Netzbetreiberstudie 2025, Infografik][S89]

**Interpretation:** Vorqualifizierung und klare Statusanzeigen adressieren plausible Friktionen. Ohne A/B-Test oder Prozesszeitmessung ist „senkt nachweislich CAC um X %“ jedoch unbestätigt.

## Interpretation für TMHE

### Testbares Funnel-Design für den Testballon

Die folgenden Stufen und Erfolgskriterien sind **Designvorschläge, keine Marktbenchmarks**. Preis- und Nutzenversprechen sollten vor dem Test mit Recht, Operations und Partnern freigegeben werden.

| Stufe | Inhalt / Mechanik | Messgröße |
|---|---|---|
| Regionaler Einstieg | Fachbetrieb/PLZ und verfügbare VNB-/MSB-Spur; sofort sagen, ob nur Interesse oder tatsächlicher Pilotplatz angeboten wird. | Anteil technisch/regulatorisch vorqualifizierter Kontakte. |
| Kurzer Assetcheck | PV ja/nein, Speicher-/WR-Modell, EV-Modelljahr, Stellplatz, WP, iMSys, bisheriger Tarif und Mobilitätszeiten. | Abbruch pro Feld; Anteil mit identifizierbaren Geräten. |
| Ergebnis mit Grenzen | Drei Ergebnisse: „HEMS/V1G geeignet“, „BiDi-Prüfung nötig“, „derzeit nicht lieferbar“; keine Scheingenauigkeit zum Einsparbetrag. | Verständnis im Interview, Weiterklick und Beratungsteilnahme. |
| Datenupload erst nach Interesse | Mit Einwilligung Fotos von Typenschildern/Zählerschrank, relevante Rechnung/MaLo-ID; keine unnötigen persönlichen Unterlagen. | Vollständigkeit, manuelle Nachfragen, Zeit bis prüfbar. |
| Qualifizierter Termin | Konkreter Installateur, transparenter Leistungsumfang und getrennte Liefer-/Messfreigabe. | Show-up, Arbeitszeit, belastbares Angebot. |
| Angebot / Reservierung | Einmalige und laufende Kosten, Nutzenbandbreite, Ausschlüsse, Garantie-/Datenhinweise und Zuständigkeit. | Reservierung/Abschluss, Widerruf, Gründe. |
| Aktivierung | Status Installation → MSB-Daten → Tarif → Vermarktung; Ansprechpartner je Blocker sichtbar. | Tage und Personalzeit pro Phase, aktive statt nur verkaufte Anlagen. |
| Kundennachweis | Erste korrekte Rechnung und verständliche Nutzenübersicht gegen vereinbarten Referenzfall. | Nettovorteil, Supportkontakte, Datenvollständigkeit, Fortsetzungsbereitschaft. |

Vorgeschlagene Variablen sind Nutzenbotschaft „Nettovorteil“ versus „Autarkie/Komfort“, der Zeitpunkt des Foto-Uploads sowie Einmalpreis versus Abo versus Erfolgsbeteiligung. Eine kleine Sprintstichprobe reicht zum Erkennen grober Verständnis- und Lieferbarkeitsprobleme, nicht zum belastbaren Nachweis kleiner Conversionunterschiede.

## Offene Fragen / nicht belastbar belegbar

Reale CPL, CAC und Installateurabschlussquote müssen über klar definierte Nenner erhoben werden. Besonders wichtig ist die Trennung **Marketinglead → geeigneter Haushalt → zustimmungsfähiges Messkonzept → installiert → tarifaktiv → vermarktungsaktiv → korrekt abgerechnet**.

Ein Landingpage-Test ohne Lieferbarkeitsprüfung kann Interesse messen, aber kein realisierbares Geschäftsmodell belegen. Für die erste Testphase sollte deshalb eine manuell begleitete Concierge-Strecke einer automatisierten Massenakquise vorausgehen.

# 8. Anbieter- und Technologie-Lücken

Kurzfazit: Die relevante Wettbewerbslandschaft besteht nicht nur aus HEMS-Software, sondern aus Kombinationen von Hardware, lokaler Steuerung, Tarif, Vermarktung und Installateurzugang. [SolarEdge, ONE][S70] [gridX, HEMS Connect][S76] [TMH/Solar Manager][S57] Offene Protokolle belegen noch keine vollständige oder konfliktfreie Steuerbarkeit; Quasar 2 unterscheidet beispielsweise ausdrücklich zwischen CCS2-Laden und freigegebenem bidirektionalem Betrieb. [Wallbox, Quasar 2][S72] Für TMHE sollte daher als Interpretation jede Wettbewerbs-/Partnerkarte funktional und länderspezifisch statt anhand pauschaler „offen/geschlossen“-Labels gepflegt werden.

## Belegte Fakten

Die Spalte „Relevanz für TMHE“ ist **Interpretation**. Hardwarefähigkeiten und Geschäftsmodelle sind im Umfang der jeweils verlinkten Anbieterquelle dokumentiert; konkrete deutsche Lieferfähigkeit wird nicht ohne passenden Nachweis behauptet.

| Akteur / Produkt | Dokumentiertes Angebot / Geschäftsmodell | Offenheit und Grenzen | Relevanz für TMHE |
|---|---|---|---|
| **Fronius GEN24** | Wechselrichter-/Speicher-/Energiemanagementökosystem, technischer Vertrieb über Fachpartner. [Fronius, GEN24-Daten][S68] | Modbus TCP/RTU SunSpec, Solar API JSON; Produktseite nennt nicht alle Schreib-/Steuerrechte. Die geprüfte technische Seite ist schweizerisch, nicht deutsche V2G-Freigabe. [Fronius][S68] | Bedeutender Retrofit-Anschlusskandidat; echte Schreibfunktionen und Regelungskonflikte testen. |
| **KOSTAL** | Wechselrichter, Batterieintegration und Ladeökosystem; 2026 dokumentierte PLENTICORE-/MDC-Funktionen einschließlich dynamischer Tarife. [KOSTAL, Produktmeilensteine][S69] | EEBUS/Modbus TCP bei genannten Produkten; keine allgemeine Freigabe jedes Geräts/Firmwarestands. [KOSTAL][S69] | Partnerzugang und Standardprotokolle, aber SKU-/Firmwarematrix notwendig. |
| **SolarEdge ONE** | Eigenes Energieoptimierungssystem für Tarife, Speicher und Haushaltsgeräte. [SolarEdge][S70] | Ausgewählte Drittanbieter-Wallboxen/WP über ONE Controller, Kompatibilitätsliste; nicht uneingeschränkt offen. [SolarEdge][S70] | Integrierter Wettbewerber und potenzieller Gerätepfad; kein generisches „alle Wärmepumpen“-Versprechen. |
| **Tesla Powerwall / Tesla Home** | Stationärer Speicher, Software und Integration mit Wall Connector; Einsparbeispiele für Deutschland. [Tesla][S71] | Tesla-orientiertes Ökosystem; Powerwall/Wall Connector belegen auf dieser Seite keine universelle Fahrzeugrückspeisung/Powershare in Deutschland. [Tesla][S71] | Starke integrierte Kundenerwartung; stationäre Optimierung von EV-V2G trennen. |
| **Octopus Energy / Kraken** | Konkretes deutsches V2G-Tarif-/Geräteset PowerDrive ist dokumentiert. [Octopus][S53] | Der deutsche Tarif ist aktuell an bestimmte Ford-/Ambibox-Konfigurationen gebunden; eine frei nutzbare Kraken-HEMS-/V2G-API für jeden Installateur ist aus der geprüften Tarifseite nicht belegt. [Octopus][S53] | Benchmark für verständliche Verfügbarkeitsvergütung; PV-Ausschluss zeigt Produktlücke, nicht automatisch TMHE-Lieferfähigkeit. |
| **E.ON / BMW** | Kombinierter Bezugs- und Einspeisetarif mit Bonus. [E.ON][S52] | OEM-/Wallboxbindung, Appkopplung; PV-/Drittgerätefreigabe nicht pauschal veröffentlicht. [E.ON][S52] | Maßstab für Produktklarheit und konkrete Anschlussvergütung, kein offenes Universalbundle. |
| **enera** | EWE-geführtes SINTEG-Projekt, Start 2017 mit über 30 Beteiligten, Ende 2020 ausgelaufen. [EWE, enera][S75] | Keine auf der geprüften Seite belegte aktive allgemeine B2C-HEMS-Plattform 2026. [EWE][S75] | Historische Lern-/Referenzquelle, nicht ohne aktuellen Produktbeleg als aktiver Anbieter führen. |
| **Wallbox Quasar 2** | V2H/V2G-fähige DC-Ladehardware laut Anbieter. [Wallbox][S72] | CCS2-Laden breit, bidirektionale Funktionen nur bei freigegebenen Herstellern; deutsche Zulassungen/Netzbedingungen auf der geprüften Seite nicht konkret genannt. [Wallbox][S72] | Hardwareoption erst nach deutscher Systemfreigabe, nicht allein per Datenblatt. |
| **Sigenergy SigenStor EVDC** | Integriertes EV-DC-Modul, Datenblatt nennt 12,5/25 kW Laden/Entladen und V2X. [Sigenergy, Datenblatt][S73] | Betrieb mit Sigen Energy Controller, CCS2; konkrete OEM-Freigaben und vollständige regionale Fußnoten nicht auslesbar. [Sigenergy][S73] | Integriertes Gegenmodell zu unabhängigem HEMS; deutscher Funktionsnachweis offen. |
| **Ford Home Power / deutsche Ford-Angebote** | Die deutsche Ford-Seite verweist auf Hausstromlösung mit E3/DC und V2G mit Octopus für Capri/Explorer. [Ford][S74] | US-Home-Power-/F-150-Referenzen sind daraus nicht auf deutsche Modelle übertragbar. Konkrete Modelljahre/Freigaben einzeln klären. [Ford][S74] | V2H- und V2G-Partnerpfade separat auswerten. |
| **Solar Manager / TMHE** | In Entwicklung befindliche gemeinsame Home Energy Solution mit herstellerunabhängigem HEMS, ChargeLine BiDi, FlexibilityAggregator/-Trader. [TMH/Solar Manager, 18.06.2026][S57] | Herstellerunabhängig laut Anbieter; konkrete Funktions-/Firmwarematrix und Preis-/Verfügbarkeit fehlen in der Pressemeldung. [TMH/Solar Manager][S57] | Bereits angelegte eigene Architektur; Sprint auf nachweisbare Lücken, Partnerprozess und Positionierung fokussieren. |
| **gridX / XENON / HEMS Connect** | Plattform, White-Label-App und API; cloudbasiert oder lokal über gridBox. [gridX][S76] | Anbieter nennt über 500 Geräte und über 55 OEMs, API für eigene Apps/Gateways/CRM; „angebunden“ nicht automatisch volle Schreibsteuerung. [gridX][S76] | Vergleich für API-/OEM-Breite und B2B2C-Enablement. |
| **Consolinno Leaflet HEMS** | Herstellerunabhängiges HEMS, in Deutschland über mehr als 28 Großhändler laut Anbieter erhältlich. [Consolinno][S77] | §-14a-Signale über EEBUS/Relais, ausgewählte Geräte; öffentliche allgemeine API auf geprüfter Seite nicht beschrieben. [Consolinno][S77] | Konkrete Großhandelsreferenz für Installateur-GTM und §-14a-Integration. |
| **evcc** | Lokales herstellerübergreifendes Energiemanagement/EV-Laden auf Raspberry Pi/NAS, REST/MQTT. [evcc, Dokumentation][S78] | Cloudfreier Betrieb möglich, Gerätefunktionsumfang unterschiedlich; Communitydiskussion illustriert Speicher-Steuergrenzen. [evcc][S78] [evcc, Discussion #31488][S44] | Referenz für offene lokale Integrationen; kein Ersatz für energiewirtschaftliche Marktrollen oder eichrechtskonforme Abrechnung. |
| **Home Assistant** | Herstellerübergreifendes Energiemonitoring und Automationsökosystem. [Home Assistant, Home Energy Management][S79] | Lokale Datenpfade dokumentiert, Integrationen mit unterschiedlichen Qualitäten; keine daraus folgende GPKE-/BiDi-/Abrechnungszulassung. [Home Assistant][S79] | Referenz für Transparenz, lokale Kontrolle und Datenportabilität, vor allem für DIY-Segment. |
| **sonnen / SMA / E3/DC / Viessmann / 1KOMMA5° / Enpal** | Integrierte Produkt- und Partnerökosysteme, siehe Programmvergleich und konkrete Vergütungsseiten. [sonnen][S27] [SMA][S29] [E3/DC][S28] [Viessmann][S30] [1KOMMA5°][S24] [Enpal][S58] | Herstellerunabhängigkeit, Tarifbindung und VPP-Zugang nicht markenweit pauschalisieren. | Partnerbeziehung und installierte Basis sind ebenso wichtig wie Featurevergleich. |

## Interpretation für TMHE

Die aussichtsreichste Differenzierungshypothese ist nicht „noch ein Dashboard“, sondern **nachweislich funktionierende Multi-Vendor-Steuerung plus nachvollziehbare Vermarktung plus installateurfreundlicher Betrieb**. Dafür sollte eine Kompatibilitätsmatrix pro Funktionsklasse gepflegt werden: Lesen, Leistungsbegrenzung, Netzladen, Entladesperre, Entladen ins Haus, Netzeinspeisung, SoC-/Abfahrtsplanung, Offlinebetrieb und Firmwarepflege.

Ein offener Kommunikationsstandard ist dabei nur eine Voraussetzung. Steuerrechte, OEM-Garantie, lokale Netzvorgaben und Tarif-/Vermarktungspfad müssen zusätzlich freigegeben werden.

## Offene Fragen / nicht belastbar belegbar

Für Quasar 2, Sigenergy und mehrere angekündigte OEM-Angebote fehlen im geprüften öffentlichen Material durchgängige Nachweise einer in Deutschland allgemein bestellbaren, zulässigen und abrechnungsfähigen Systemkombination. Das wird als **nicht öffentlich vollständig belegbar** markiert, nicht als Behauptung fehlender Zulassung.

Für Kraken, weitere deutsche Plattformen wie clever-PV oder FEMS sowie einzelne OEM-APIs wäre eine vertiefte technische Due Diligence sinnvoll. Dieser Bericht gibt keine nicht verifizierte Komplettabdeckung des deutschen HEMS-Markts vor; die priorisierte Liste deckt die für Produkt- und GTM-Entscheidungen zentralen Referenzarchitekturen ab.

# 9. Widersprüche und Evidenzlücken

Kurzfazit: Die wichtigsten Widersprüche entstehen durch vermischte Zeitstände, Nenner und Anspruchsebenen. MiSpeL kann beschlossen sein, ohne dass jeder Haushalt die neue Option bereits anwenden kann; Stromsteuervereinfachung und Netzentgeltreduzierung sind verschiedene Regelungsbereiche. [BNetzA, MiSpeL][S01] [BGBl. Nr. 340][S07] [BGBl. Nr. 347][S09] Der Sprint sollte deshalb möglichst wenige entscheidende Unsicherheiten mit Originalnachweisen und realen Prozessfällen schließen, statt weitere unscharfe Marktgrößen zu sammeln.

## Belegte Fakten und offene Einordnung

### A) Widerspruch / Quellen / beste aktuelle Einordnung / was muss verifiziert werden

| Widerspruch | Quellen | Beste aktuelle Einordnung | Was muss verifiziert werden? |
|---|---|---|---|
| MiSpeL-Beschluss vs. Inkrafttreten/Umsetzung | Tenor 01.10., Presse 01.10., Amtsblatt 07.10.2026. [BNetzA, Tenor][S01] [Presse][S81] [Amtsblatt][S02] | Beschluss sicher; Wirkung an Bekanntgabe, öffentliche Zustellung mit Zweiwochenfiktion; bis 30.09.2027 VNB-/MSB-Einverständnis, Pauschaloption zusätzlich EU-Vorbehalt. | Individuelle Bekanntgabe, genaue Fristberechnung, EU-Genehmigung und konkreter Umsetzungsstatus. |
| „MiSpeL am 19.09.2025 konsultiert“ vs. 18.09. | Verfahrensseite nennt 18.09.; Konsultationsdokument bestätigt Verfahren/Az./Frist, aber kein eindeutig ausgelesenes Veröffentlichungsdatum. [BNetzA][S03] [Konsultation][S80] | Datum 19.09. nicht ungeprüft übernehmen; ein Medien-/Indexdatum kann abweichen. | Archivierte Originalbekanntmachung, falls der einzelne Veröffentlichungstag entscheidend ist. |
| BK6-24-210 vs. 618-25-02 | MaBiS-Hub und MiSpeL sind getrennte Verfahren. [BNetzA, MaBiS-Hub][S06] [MiSpeL-Konsultation][S80] | Keine belegte Umnummerierung. | Alte Verlinkung korrigieren; operative Abhängigkeiten der Verfahren separat klären. |
| electrive „noch nicht wirksam“ im Mai 2026 vs. Oktober-Beschluss | Der konkrete 21.05.-Artikel konnte nicht eindeutig verifiziert werden; ein geprüfter Artikel vom 06.08.2026 bezeichnet MiSpeL noch als nicht finalen Arbeitsstand. [electrive, 06.08.2026, Sekundärquelle][S91] [BNetzA, finale Festlegung][S01] | Zeitlich vereinbar, kein echter Widerspruch. Die Aussage zum konkreten 21.05.-Artikel bleibt **unbestätigt**. | Original-URL/Archiv des 21.05.-Beitrags, nicht aus späteren Zitaten rekonstruieren. |
| Stromsteuerbefreiung vs. Netzentgelte | Drittes Energiesteuer-/Stromsteueränderungsgesetz vs. separates EnWG-Änderungsgesetz. [BGBl. Nr. 340][S07] [BGBl. Nr. 347][S09] | Verschiedene Gesetze und Tatbestände; V2H-Steuerregel ist keine allgemeine V2G-Netzentgeltfreistellung. | Asset-/Mengenpfad, Inbetriebnahmevoraussetzungen und Abrechnungsanerkennung. |
| Smart-Meter-Quote 5,9 %, 26,1 % oder 20 % | BNetzA 30.06.2026, Aktualisierung 21.09.2026. [BNetzA, Roll-out][S14] | 5,9 % aller gemeldeten Messlokationen; 26,1 % beobachtete definierte Pflichtgruppe; 20 % gesetzliches Ziel Ende 2025. | Datenstand, wMSB-Untererfassung und Nutzung/Manipulation des Nenners durch optionale Fälle. |
| Selbstbericht „Smart Meter“ vs. iMSys-Registerquote | Bitkom nennt 8 % selbst berichtete Nutzung; BNetzA misst iMSys an Messlokationen. [Bitkom][S37] [BNetzA][S14] | Haushalte/Personenauskunft und Messlokationen sind andere Populationen; Begriffsverwechslung möglich. | Im Interview Foto/Modell statt bloße Ja/Nein-Frage. |
| PV-Bestand 4,8 Mio. vs. 5,77 Mio. Ende 2025 | Destatis vs. MaStR-basierte BNetzA-Statistik. [Destatis][S49] [BNetzA][S48] | Unterschiedliche Definition, u. a. Einspeisemessung/Balkonanlagen und Registereinheit; kein bloßer Rechenfehler. | Gleiche Status-/Anlagendefinition und gleicher Datenstand bei weiterem Vergleich. |
| Speichergrenze 20 kWh vs. 30 kWh/kW | BSW vs. Battery Charts. [BSW][S50] [RWTH][S51] | Unterschiedliche Segmentabgrenzung; Bestände nicht direkt austauschbar. | Ein einheitliches Segmentierungsschema für TMHE-Datenmodell. |
| „Bis zu“-BiDi-Erlöse vs. unabhängige Evidenz | E.ON-/Octopus-Tarif, Agora-Szenarien, Schweizer Pilot. [E.ON][S52] [Octopus][S53] [Agora][S85] [BFE][S55] | Feste Boni, theoretische Marktpotenziale und Vollkostenrentabilität sind verschiedene Größen. | Reale Nettoabrechnung, Standzeit, Garantiedurchsatz und Gegenfaktum V1G. |
| „600 Euro netto“ in Flottenstudie | FfE/Power2Drive 2026. [FfE][S86] | TCO-Annahme, keine empirische Ertragsverteilung; Begriff „netto“ garantiert keine individuell vollständigen Kosten. | Ursprüngliche Herleitung und realer Nachweis in deutscher Kohorte. |
| „V2G für PV-EFH verfügbar“ vs. PV-Ausschluss | Octopus schließt derzeit PV-Überschusseinspeisung am selben Zähler aus. [Octopus][S53] | Ein konkreter aktueller Tarif kann enger sein als technisch/regulatorisch mögliche Konstellationen. | Übertragung auf TMHE-Konfiguration, Messpfad und künftige Produktänderungen. |
| Mercedes-Modell-/Bonusklarheit | MB.CHARGE-Seite nennt unterschiedliche Modellumfänge und enthält Platzhalter. [Mercedes-Benz][S59] | Marketingseite reicht nicht zur endgültigen Freigabe-/Preisprüfung. | Aktuelle Produktbedingungen, VIN-/Softwareliste, Verfügbarkeit und Bonusformel. |
| Frischer Suchtreffer vs. alter Studienstand | Verivox-Seite mit aktueller Tarifbox, Analyse aber Stand 30.12.2024. [Verivox][S88] | Crawldatum oder Seitenrahmen nicht als Studie 2026 behandeln. | Tatsächliche Feldzeit/Preisjahre jeder Zahl. |
| „Neuer TMHE-Installateurkanal“ vs. Solutions/Edenred | Elektrikerseite weist Solutions-Übergang aus; neue Home Energy Solution wird separat angekündigt. [TMH, Elektrikerseite][S34] [TMH/Solar Manager][S57] | Vertriebs-/Serviceassets nicht ungeprüft organisatorisch TMHE zurechnen. | Vertragspartner, Nutzung vorhandener Partnerbeziehungen und Zuständigkeit. |
| Fraunhofer-Präferenzstudie: Abbildung vs. Zusammenfassung | Abbildung nennt 54 % Bereitschaft zur Weitergabe von Ladezeiten/-präferenzen; zusammenfassender Text beschreibt die Gegenrichtung unpräzise. [Fraunhofer ISI, Kurzstudie][S39] | Nur klar definierte Abbildungswerte nutzen; keine überpräzise Gesamterzählung aus widersprüchlicher Prosa. | Originalfrage, Codierung und ggf. Autor:innenklärung bei vertiefter Nutzung. |

## Interpretation für TMHE

### B) Nicht durch Desk Research lösbar

| Punkt | Welche Entscheidung hängt davon ab? | Wen interviewen / was testen? | Konkrete Frage oder messbare Hypothese |
|---|---|---|---|
| Installateur-Konditionen | Partnerpreis, Provision, Servicepaket und wiederkehrende Beteiligung. | Geschäftsführung/Einkauf von Elektro-/PV-/SHK-Betrieben, Großhandel. | „Zeigen Sie die letzte real abgerechnete Anlage: Erlös minus Material, Akquise, Planung, Inbetriebnahme, Nacharbeit und Finanzierung?“ |
| Echte Schmerzpunkte | Welche Funktionen sind MVP, welche Serviceleistungen Pflicht? | Je Betrieb Vertrieb, Projektleitung und Techniker:in, nicht nur Inhaber:in. | „Welcher letzte Störfall hat wie viele Stunden/Fahrten gekostet und wer hat bezahlt?“ |
| Gewährleistung / Scope Creep | Preisreserve, Support-SLA und Haftungsgrenze. | Serviceleitung, Hersteller-Support, fachliche Vertragsprüfung. | „Wer übernimmt Arbeitszeit bei API-/Firmwarefehler eines Drittgeräts?“ |
| HEMS-/Tarif-/BiDi-WTP | Einmalpreis, Abo, Erfolgsbeteiligung und Zielsegment. | 5–10 Haushalte in zwei bis drei klaren Segmenten; reale Preisangebote testen. | „Welche Option würden Sie heute verbindlich reservieren, welche Kosten-/Garantiefrage verhindert den Abschluss?“ |
| Vertrauen / Installateurmarke | White Label, Co-Branding oder TMHE-Marke. | Haushalte mit bekanntem und unbekanntem Fachbetrieb. | Gleiche Leistung unterschiedlich absenden; Verständnis, Rückfragen und Handlung statt nur Sympathie messen. |
| Funnelconversion / Leadqualität | Paid Media vs. Bestandspartner, Reihenfolge der Datenerhebung. | Kleine Live-/Concierge-Kohorte mit dokumentierten Stufen. | Anteil geeigneter und tatsächlich aktivierter Haushalte pro Euro und Bearbeitungsstunde messen, nicht nur Formularabschlüsse. |
| Reale BiDi-Erlöse | Bonusgarantie, Umsatzbeteiligung und wirtschaftliche Mindestanforderung. | TMHE Trading/Operations, Pilotkund:innen, OEM und Lieferant. | Viertelstundenwerte und Rechnungen gegen Baseline V1G rechnen; Bruttohandel, Boni und Kundennetto getrennt ausweisen. |
| Bereitschaft VNB/MSB im MiSpeL-Übergang | Welche Regionen können starten? | Verantwortliche für Messkonzepte, Marktkommunikation und Abrechnung bei mindestens zwei VNB/MSB-Paaren. | „Akzeptieren Sie diesen finalen Formelsatz schriftlich, mit welchen Zählern, Prozesszeiten, Kosten und Ersatzwertregeln?“ |
| Beihilfe und Bekanntgabe | Welche Option darf wann produktiv abgerechnet werden? | Fachjurist:innen/Regulatory, BNetzA-Kontakt, Lieferanten-/VNB-Abrechnung. | „Welcher Originalnachweis begründet Anwendbarkeit und Beginn der Abrechnungsperiode für genau diesen Fall?“ |
| Hardware-/OEM-Freigabe | Welche SKUs und Haushalte sind Pilotfähig? | OEM, Wallbox-/WR-Hersteller, Zertifizierer, Installateur. | „Welche Kombination aus VIN/Modelljahr, Software, Ladegerät und Betriebsart ist freigegeben und garantiert?“ |
| Datenhoheit | Partnerattraktivität, Supportzugriff und spätere Wechselbarkeit. | Installateur, Kund:in, Datenschutz, TMHE und HEMS-Partner. | „Wer darf welche Daten für welche Zwecke nutzen und wer kann einen Kunden bei Beendigung weiter betreuen?“ |
| Serviceökonomie | Skalierung und Deckungsbeitrag. | First-/Second-Level-Team, Pilotpartner, MSB. | Pro Aktivierung und Monat Arbeitszeit, Tickets, Fernlösungsquote, Vor-Ort-Fahrten und unverrechenbare Fälle protokollieren. |
| Tarif-/HEMS-Wechsel / Exit | Lock-in-Risiko und Vertragsgestaltung. | Kunde, Lieferant, HEMS-Partner und Geräteanbieter. | Einen echten Wechsel durchspielen: Welche Funktion/Daten gehen verloren, wer kann das Gerät weiter steuern? |

### Vorschlag für die fünftägige Sprint-Verwertung

Dieser Ablauf ist eine **Interpretation und Arbeitsplanung**, keine weitere Recherchebehauptung. Ziel ist ein klarer Go/No-Go für einen eng begrenzten Test, nicht die Behauptung, in fünf Tagen sämtliche Rechts- und Umsatzfragen zu schließen.

| Tag | Arbeitsergebnis | Entscheidung |
|---|---|---|
| Tag 1 | Evidenzreview, zwei Produktspuren HEMS/V1G und BiDi, Owner je Regulatory-Gate. | Welcher Pfad kann ohne ungeklärte Bonus-/Förderversprechen getestet werden? |
| Tag 2 | Partner-/Haushaltsinterviews mit realen Anlagen- und Prozessfällen; Preis-/Supporthypothesen. | Welcher konkrete Pain und welcher Kundenzugang sind stark genug? |
| Tag 3 | Concierge-Funnel, Assetcheck, Kompatibilitäts-/Messkonzeptmatrix und klare Ausschlüsse. | Welche Kohorte ist technisch und operativ erreichbar? |
| Tag 4 | Angebots-/Verständnistests, Netto-Nutzenrechnung und erste VNB/MSB-/OEM-Rückmeldungen. | Was kann ehrlich versprochen werden, was nur als Pilotannahme? |
| Tag 5 | Pilot-Charter: Umfang, Verträge/Freigaben, Datenplan, Owner, Stop-Kriterien und Auswertungslogik. | Start, eingegrenzter Vorpilot oder No-Go mit konkreter fehlender Evidenz. |

**Empfohlene Stop-Kriterien:** Keine schriftlich belastbare Zustimmung im Übergang, ungeklärte OEM-Garantie, nicht abrechnungsfähige Messung, kein positiver Kundenmehrwert gegenüber sinnvoll optimiertem V1G oder unklare Support-/Haftungsverantwortung. Die genaue Schwelle für eine erfolgreiche Wirtschaftlichkeit muss TMHE vor dem Pilot festlegen und darf nicht nachträglich aus dem Ergebnis gewählt werden.

## Offene Fragen / nicht belastbar belegbar

Die entscheidenden Restfragen betreffen nicht mehr primär die Existenz eines HEMS-Markts, sondern die tatsächliche Lieferbarkeit und Ökonomie eines konkreten Bundles. Weitere Desk Research kann Originaldokumente ergänzen, ersetzt aber keine unterschriebene Betreiberfreigabe, keine Haushaltskaufentscheidung und keine korrekt geprüfte Pilotabrechnung.

# 10. Quellenverzeichnis

Kurzfazit: Die nachfolgende Liste ist dedupliziert; jede Kennung steht für genau eine verwendete URL. Gesetz-/Beschlussdokumente haben Vorrang vor Pressemitteilungen, Studienbefunde werden nach Erhebungszeit und Methode bewertet, Anbieterquellen nur im Umfang ihrer veröffentlichten Angaben. **Abrufdatum für sämtliche Einträge: 20.10.2026**; „o. D.“ bedeutet, dass im geprüften Inhalt kein eindeutiges Veröffentlichungsdatum festgestellt wurde, nicht dass die Quelle aktuell neu erschienen ist.

| ID | Herausgeber / Titel und URL | Datum | Typ | Belastbarkeit / Einordnung |
|---|---|---|---|---|
| S01 | BNetzA: [MiSpeL, Tenor mit Begründung, Az. 618-25-02][S01] | 01.10.2026 | Primärquelle / Beschluss | Zentraler finaler Regelungstext; Wirkung/Übergänge im Tenor beachten. |
| S02 | BNetzA: [Amtsblatt 19/2026, Vfg. 73/2026][S02] | 07.10.2026 | Primärquelle / Bekanntmachung | Entscheidend für öffentliche Bekanntgabe/Zustellfiktion. |
| S03 | BNetzA: [Festlegungsverfahren MiSpeL][S03] | Stand 06.10.2026 | Primärquelle / Behörde | Verfahrensübersicht; finale Dokumente gegenüber Entwürfen priorisieren. |
| S04 | BNetzA: [MiSpeL, Anlage 1, Abgrenzungsoption][S04] | 01.10.2026 | Primärquelle / Beschlussanlage | Mess-/Formelsätze und Fallunterscheidungen, hohe fachliche Spezifität. |
| S05 | BNetzA: [MiSpeL, Anlage 2, Pauschaloption][S05] | 01.10.2026 | Primärquelle / Beschlussanlage | Grenzen, Mengen und Messkonzepte; Vorbehalt beachten. |
| S06 | BNetzA: [MaBiS-Hub, BK6-24-210][S06] | Laufende Verfahrensseite | Primärquelle / Behörde | Belegt Zuordnung des Aktenzeichens, kein MiSpeL-Vorläufer. |
| S07 | Bundesgesetzblatt: [Drittes Gesetz zur Änderung des Energiesteuer- und des Stromsteuergesetzes, 2025 I Nr. 340][S07] | 22.12.2025 | Primärquelle / Gesetz | Verkündeter Originaltext; Inkrafttretensausnahmen beachten. |
| S08 | Bundesrat: [Beschluss 694/25(B)][S08] | 19.12.2025 | Primärquelle / Parlamentsverfahren | Bestätigt Bundestagsbeschluss und Bundesratsbefassung. |
| S09 | Bundesgesetzblatt: [Gesetz zur Änderung des Energiewirtschaftsrechts zur Stärkung des Verbraucherschutzes, 2025 I Nr. 347][S09] | 22.12.2025 | Primärquelle / Gesetz | Originaländerung § 118 Abs. 6 und § 42c; gegenüber älterem konsolidierten Abruf maßgeblich. |
| S10 | BDEW: [Positionspapier zum bidirektionalen Laden][S10] | 30.01.2026 | Verband / Position | Fachlich relevant, nicht verbindliches Recht. |
| S11 | BNetzA: [Orientierungspunkte Speichernetzentgelte, AgNes][S11] | 16.01.2026 | Primärquelle / Konsultation | Erläutert Rechtsänderung und Reformansatz; Vorschläge nicht geltende Folgefestlegung. |
| S12 | BNetzA: [Aktuelle Überlegungen zur Reform der Netzentgeltsystematik Strom][S12] | 27.05.2026 | Primärquelle / Behördenmitteilung | Reformstatus und Zeitplan, keine abschließende Abrechnungsvorgabe. |
| S13 | BMJ/BfJ, Gesetze im Internet: [MsbG § 29][S13] | Laufend konsolidiert | Primärquelle / Gesetzesportal | Pflichtgruppen; heutige Beschaffung/Einbauzeit nicht daraus ableitbar. |
| S14 | BNetzA: [Roll-out intelligenter Messsysteme, H1/2026 und FAQ][S14] | Aktualisiert 21.09.2026 | Primärquelle / Monitoring | Genaue Nenner/Untererfassung/optionale Fälle erläutert. |
| S15 | BNetzA: [Dynamische Stromtarife][S15] | o. D. | Primärquelle / Verbraucherinformation | Angebotspflicht, iMSys und Risiken, kein individueller Einsparnachweis. |
| S16 | BNetzA: [Integration steuerbarer Verbrauchseinrichtungen][S16] | Laufende Seite | Primärquelle / Verbraucherinformation | Module/Anwendung; lokale Preisblätter zusätzlich nötig. |
| S17 | BNetzA: [Lieferantenwechsel][S17] | Laufende Seite, Regel seit 06.06.2025 | Primärquelle / Verbraucherinformation | Trennt technischen Wechsel und Vertragsfristen. |
| S18 | VDE FNN: [TAR Erzeugungsanlagen am Niederspannungsnetz, VDE-AR-N 4105][S18] | Fassung 2026-03 | Verband / technischer Standard | Autoritative technische Einordnung; konkrete Systemnachweise separat. |
| S19 | BSI: [Smart Metering Systems][S19] | Laufende Seite | Primärquelle / Behörde | SMGW-/CLS-Sicherheitsarchitektur; keine generelle HEMS-Zertifizierung. |
| S20 | HTW-Forschungsbeitrag, TIB Open Publishing: [Home Energy Management Systems (HEMS)][S20] | 2025; Erhebungen 2024/2025 | Studie | Herstellerumfrage/Validierung und Veranstaltungsbefragung; nicht repräsentativ für alle Installateure. |
| S21 | EUPD Research: [PV & EES InstallerMonitor 2024/2025, Prospekt][S21] | 2025 | Studie / kommerzieller Prospekt | Methodik und Stichprobenziel frei sichtbar, Ergebnisse kostenpflichtig. |
| S22 | ZVEH, bei Messe Frankfurt: [Autumn economic survey 2025][S22] | Feldzeit 15.–26.09.2025 | Verband / Befragung | n=1.562, gute Branchenrichtung, Profilzahlen mit unklarem Einzelstichtag. |
| S23 | ZVSHK: [SHK-Handwerk 2025: Bilanz][S23] | 04.05.2026 | Verband / Branchenstatistik | Aktuelle Branchenangaben, nicht HEMS-Spezialpopulation. |
| S24 | 1KOMMA5°: [Montagepartner werden][S24] | o. D. | Anbieter | Konkreter dokumentierter Prozess; keine unabhängige Erfüllungs-/Margenmessung. |
| S25 | Enpal.pro: [Geschäftskunden-Plattform für PV & SHK][S25] | o. D. | Anbieter | B2B-Leistungsspektrum, konkrete allgemeine Konditionen fehlen. |
| S26 | Enpal: [Empfehlungspartner][S26] | o. D. | Anbieter / Konditionen | Öffentliche 1.000-Euro-Provision und Fälligkeit; keine Installateurmarge. |
| S27 | sonnen: [Fachpartner werden][S27] | o. D. | Anbieter | Leads/Portal/Schulungszugang dokumentiert; Konditionen unvollständig. |
| S28 | E3/DC: [Vorteile und Services für Partner][S28] | Seite seit 2024, laufend | Anbieter | Tools/Marketing/Portal belegt, keine offenen vollständigen Partnerverträge. |
| S29 | SMA: [360° Professional Support][S29] | o. D. | Anbieter | Academy/Tools, keine allgemeine Lead-/Margengarantie. |
| S30 | Viessmann: [Als Installateur Partner werden][S30] | Laufende Seite | Anbieter | Portal, Leads, Support und VPlus beschrieben. |
| S31 | KOSTAL: [Installateur-/Handelspartner werden][S31] | o. D. | Anbieter | Offene Partnerschaft/Mindestmengen öffentlich adressiert; Marge nicht beziffert. |
| S32 | Fronius: [Neues Partnerprogramm / System Partner, Österreich][S32] | o. D. | Anbieter / DACH | Stufen/Kriterien/Rabatte sichtbar, Übertragbarkeit auf DE nicht voraussetzen. |
| S33 | SolarEdge: [Partners Portal Europe][S33] | o. D. | Anbieter | Schulung und Inhalte; deutsche Detailbedingungen fehlen. |
| S34 | The Mobility House: [Ladelösungen für Elektroinstallationsbetriebe][S34] | Laufende Seite | Anbieter | Partnerleistungen und Edenred-Hinweis; organisatorischen Scope beachten. |
| S35 | ChargePoint: [Become a partner][S35] | o. D. | Anbieter | Verschiedene Partnermodelle, keine spezifisch deutsche Margenquelle. |
| S36 | Solar Promotion/Intersolar: [Rahmenprogramm 2026][S36] | 2026 | Anbieter / Veranstalter | Offizielle Messedaten und Programmpunkte. |
| S37 | Bitkom Research: [Die Digitalisierung der Energiewende, Präsentation][S37] | Juni 2026 | Verband / Studie | CATI n=1.002, KW16–20/2026, Gewichtung und Fehlerspanne ausgewiesen. |
| S38 | BDEW: [Stromverbrauch im Haushalt 2025, Kurzfassung][S38] | 20.05.2026 | Verband / Studie | Große definierte Untergruppen, Methodik in Kurzfassung nur teilweise sichtbar. |
| S39 | Fraunhofer ISI: [Kurzstudie Akzeptanz von gesteuertem Laden][S39] | Erhebung Februar/März 2023; Publikationsdatum im Abruf nicht eindeutig | Studie | Choice-Experiment n=689 BEV-Nutzende; älter, keine Euro-WTP. |
| S40 | Verbraucherzentrale: [Energiemanagementsystem für zu Hause][S40] | Laufender Ratgeber | Verbraucherquelle | Unabhängige Kauf-/Kostenhinweise, keine empirische Conversionstudie. |
| S41 | HTW Berlin/aquu: [Stromspeicher-Inspektion 2026][S41] | 29.04.2026 | Studie | Unabhängige Technik-/Garantieanalyse; nicht Zahlungsbereitschaft. |
| S42 | Apple App Store: [Tibber – Ökostrom, Rezensionen][S42] | Einzelreview-Daten nicht eindeutig | Community | Unverifizierte Einzelstimmen, keine repräsentative Fehlerquote. |
| S43 | GoingElectric: [Bidirektionales Laden / V2H][S43] | Mehrjähriger Thread | Community | Verbraucherzweifel sichtbar; technische Spekulationen nicht als OEM-Fakt. |
| S44 | evcc/GitHub: [Ladeplanung für Hausbatterien, Discussion #31488][S44] | Juli 2026 | Community / Projektforum | Konkreter Nutzerwunsch und Diskussion, keine Gesamterhebung. |
| S45 | Reddit: [Dynamische Stromtarife nur über Abo?][S45] | Seit Metadatum 2025, Beitragsdatum im Text nicht eindeutig | Community | Einzelstimme zu Abo/DIY, kein WTP-Benchmark. |
| S46 | KBA: [Zahl der rein elektrischen Pkw überschreitet zwei Millionen][S46] | 27.02.2026; Stichtag 01.01.2026 | Primärquelle / Registerstatistik | Exakter BEV-Bestand, kein BiDi-Bestand. |
| S47 | KBA: [Fahrzeugzulassungen September 2026][S47] | 05.10.2026 | Primärquelle / Registerstatistik | Neuzulassungen, klar vom Bestand getrennt. |
| S48 | BNetzA: [EE-Statistik Marktstammdatenregister][S48] | Oktober 2026; u. a. Meldestand 13.10.2026 | Primärquelle / Registerauswertung | Betriebsstatus, Schätzungen/Nachmeldungen und Einheiten beachten. |
| S49 | Destatis: [4,8 Millionen PV-Anlagen Ende 2025][S49] | 12.03.2026 | Primärquelle / amtliche Statistik | Engere Einspeise-/Messdefinition als MaStR-Gesamtbestand. |
| S50 | BSW-Solar: [Faktenblatt Stromspeicher][S50] | Aktualisierte Werte Ende 2025, Ausgabedatum im Abruf nicht eindeutig | Verband / Schätzung | Eigene Erhebungen/MaStR, vorläufig; Heimgrenze bis 20 kWh. |
| S51 | RWTH/Battery Charts: [Batteriespeicherstatistik und Methodik][S51] | Laufende Seite | Wissenschaft / Registerauswertung | Bereinigung/Klassen dokumentiert, Livezahlen im Abruf nicht auslesbar. |
| S52 | E.ON: [BiDi-Tarif für BMW iX3][S52] | Laufendes Angebot | Anbieter / Tarif | Konkrete Bonusformel und Hardwarebindung; keine unabhängigen Kundenertragsdaten. |
| S53 | Octopus Energy: [Octopus PowerDrive][S53] | Laufendes Angebot | Anbieter / Tarif | Konkrete Boni, Hardware-/PV-/Garantiebedingungen; keine allgemeine Ertragsgarantie. |
| S54 | aWATTar: [HOURLY Österreich][S54] | Laufendes Angebot | Anbieter / Tarif | Preisformel und Bestandteile sichtbar, regionaler Vergleich. |
| S55 | Bundesamt für Energie, energeiaplus: [V2X-Projekt und Netzstabilisierung][S55] | 14.10.2024 | Primärquelle / Projektbericht | Realprojekt, aber Bericht über Potenzial und fehlende Testkostendeckung. |
| S56 | Deutsche ÜNB: [regelleistung.net FAQ][S56] | Laufend | Primärquelle / Marktregeln | Mindestgebot/Präqualifikation und Rollen; keine Haushaltsrendite. |
| S57 | TMHE/Solar Manager: [Partnerschaft für Home Energy Solution][S57] | 18.06.2026 | Anbieter / gemeinsame Pressemeldung | Architektur/Partnerziel dokumentiert, Produkt noch in Entwicklung. |
| S58 | Enpal: [Stromtarif und Vergütung][S58] | Laufend | Anbieter / Marketing | Bis-zu-Wert ohne vollständige individuelle Kalkulation/Kohortennachweis. |
| S59 | Mercedes-Benz: [MB.CHARGE Home Intelligent][S59] | Laufende Seite | Anbieter | Angebotshinweis, interne Inkonsistenzen/Platzhalter begrenzen Verlässlichkeit. |
| S60 | Priwatt: [Solaranlagen][S60] | Laufende Seite | Anbieter | Funnel-/Montageversprechen, keine unabhängig gemessene Durchlaufzeit. |
| S61 | E.ON: [Solarrechner][S61] | Laufende Seite | Anbieter | Rechnerreferenz; dynamische Detailfelder nicht vollständig auslesbar. |
| S62 | EnBW: [Direktvermarktung für Stadtwerke][S62] | Laufende Seite | Anbieter / B2B2C | White-Label-Rechner/Portal, kein vollständiger EFH-Kaufprozess. |
| S63 | Heizungsfinder/DAA: [Fachbetriebe finden][S63] | Laufender Ratgeber | Anbieter / Vermittler | Telefonqualifizierung und bis zu fünf Angebote beschrieben. |
| S64 | Aroundhome: [Solaranlagen-Partner werden][S64] | Laufende Seite | Anbieter / Vermittler | Maximal drei Partner je Lead und Preismodell, keine öffentlichen Euro-CPL. |
| S65 | Ostrom: [Smart Meter][S65] | Laufende Seite | Anbieter | Operative Phasen/mehrwöchige Angaben, keine unabhängige Medianwartezeit. |
| S66 | Enpal: [Photovoltaik-Angebot][S66] | Laufende Seite | Anbieter | Qualifikationsfelder und Zeitversprechen beschrieben. |
| S67 | zolar: [Homepage / regionale Fachbetriebe][S67] | Laufende Seite | Anbieter | Aktuell sichtbare Strecke, Service-/Organisationshistorie zusätzlich prüfen. |
| S68 | Fronius: [Symo GEN24 5.0, technische Daten, Schweiz][S68] | Laufende Seite | Anbieter / technische Daten | Schnittstellen konkret; Steuerrechte/DE-Freigaben nicht daraus ableitbar. |
| S69 | KOSTAL: [Produkt-Meilensteine][S69] | Enthält 2026er Produkte | Anbieter | EEBUS/Modbus-Funktionen, kein universeller Kompatibilitätsnachweis. |
| S70 | SolarEdge: [SolarEdge ONE][S70] | Laufende Seite | Anbieter | Unterstützte Funktionen, Drittanbieter nur ausgewählt. |
| S71 | Tesla: [Warum Powerwall? Deutschland][S71] | Laufende Seite | Anbieter / Modellrechnung | Fußnotenannahmen verfügbar, keine Kundenrenditestatistik. |
| S72 | Wallbox: [Quasar 2][S72] | Laufende Seite | Anbieter | CCS2-/BiDi-Abgrenzung ausdrücklich; DE-Gesamtnachweis fehlt auf Seite. |
| S73 | Sigenergy: [SigenStor EVDC, Datenblatt][S73] | Datenblatt, o. D. | Anbieter / Technik | Leistungsdaten, keine vollständige deutsche OEM-/Betriebsfreigabe. |
| S74 | Ford Deutschland: [Laden zu Hause][S74] | Laufende Seite | Anbieter / OEM | E3/DC- und Octopus-Pfade, genaue Fahrzeugfreigabe separat. |
| S75 | EWE: [enera][S75] | Projekt 2017–2020 | Anbieter / Projektgeschichte | Belegt Projektstatus, kein aktives HEMS-Angebot 2026. |
| S76 | gridX: [HEMS Connect][S76] | Laufende Seite | Anbieter / Plattform | API/White Label/lokal-cloud beschrieben, Geräteanzahl Anbieterangabe. |
| S77 | Consolinno: [HEMS / Leaflet][S77] | Laufende Seite | Anbieter / Plattform | Großhandelszugang und § 14a, keine offene allgemeine Preis-/API-Spezifikation. |
| S78 | evcc: [Dokumentation / Introduction][S78] | Laufend | Technische Projektdokumentation | Lokalbetrieb und APIs, keine regulatorische Gesamtfreigabe. |
| S79 | Home Assistant: [Home Energy Management][S79] | Laufend | Technische Projektdokumentation | Monitoring/Integration, keine Marktrollen-/Eichrechtsfreigabe. |
| S80 | BNetzA: [MiSpeL-Konsultationsaufruf][S80] | 2025 | Primärquelle / Konsultation | Belegt Az. 618-25-02 und Frist, kein finaler Tenor. |
| S81 | BNetzA: [Pressemitteilung zur MiSpeL-Festlegung][S81] | 01.10.2026 | Primärquelle / Presse | Einordnung, für rechtliche Wirkung Tenor/Amtsblatt vorziehen. |
| S82 | Handwerksblatt: [Weniger Umsatz in den E-Handwerken][S82] | 12.05.2026 | Sekundärquelle | Referiert ZVEH/Destatis; Beschäftigtennenner ausdrücklich beachten. |
| S83 | Intersolar: [Abschluss The smarter E Europe 2026][S83] | 25.06.2026 | Veranstalter | Bestätigt vergangene Veranstaltung und Konferenzdaten. |
| S84 | Intersolar: [Homepage][S84] | Laufend, 2027er Termine | Veranstalter | Hilft zeitliche Verwechslung vermeiden, kein historischer Terminbeleg allein. |
| S85 | Agora Verkehrswende/RLI: [Bidirektionales Laden][S85] | November 2025 | Studie | Transparente Szenarien, Preisjahre 2021/22 und Zukunftsannahmen; keine Auszahlungskohorte. |
| S86 | FfE im Auftrag Power2Drive: [Plug, Store, Profit][S86] | Juni 2026 | Studie / Auftragsstudie | Flotten-TCO, 600-Euro-Wert Annahme; Auftraggeber und Kostengrenzen beachten. |
| S87 | Fraunhofer ISE: [Intelligentes, bidirektionales Lademanagement][S87] | Laufende Forschungsseite | Wissenschaft / Forschung | Kompetenz-/Potenzialbeschreibung, keine konkreten privaten Erlösdaten. |
| S88 | Verivox: [Börsenstromtarife werden Pflicht: Verbraucher profitieren nur selten][S88] | 30.12.2024 | Anbieter / eigene Modellanalyse | Historische Annahmen klar; nicht als neue 2026er Studie behandeln. |
| S89 | BearingPoint: [Netzbetreiberstudie 2025, Infografik][S89] | 2025 | Studie / Unternehmensstudie | n=1.503, Untergruppen-/Methodendetails begrenzt; Richtung statt exakte Allgemeinquota. |
| S90 | RWTH ISEA: [Netzintegration und Speichersystemanalyse][S90] | Laufende Forschungsseite | Wissenschaft | Institutionelle Zuordnung, keine Fraunhofer-ISEA-Quelle. |
| S91 | electrive: [AgNes und MiSpeL: Neue Regeln für Ladeparks und bidirektionales Laden][S91] | 06.08.2026 | Sekundärquelle | Zeitgenössischer Zwischenstand, durch finalen Oktoberbeschluss überholt. |

## Quellen-URLs

Die verlinkten Titel oben und sämtliche Inlinebelege verweisen auf die folgenden Original-URLs. Die Referenzdefinitionen halten wiederholte lange Behördenadressen aus dem Lesetext heraus; sie sind Bestandteil dieser Markdown-Datei und ermöglichen auch die maschinelle Prüfung.

[S01]: https://www.bundesnetzagentur.de/DE/Fachthemen/ElektrizitaetundGas/ErneuerbareEnergien/EEG_Aufsicht/MiSpeL/DL/MiSpeL_TenorMitBegruendung.pdf?__blob=publicationFile&v=2
[S02]: https://www.bundesnetzagentur.de/DE/Allgemeines/Presse/Amtsblatt/Einzeldownloads/Amtsblatt_26_19.pdf?__blob=publicationFile&v=2
[S03]: https://www.bundesnetzagentur.de/DE/Fachthemen/ElektrizitaetundGas/ErneuerbareEnergien/EEG_Aufsicht/MiSpeL/start.html
[S04]: https://www.bundesnetzagentur.de/DE/Fachthemen/ElektrizitaetundGas/ErneuerbareEnergien/EEG_Aufsicht/MiSpeL/DL/MiSpeL_Abgrenzungsoptionen.pdf?__blob=publicationFile&v=2
[S05]: https://www.bundesnetzagentur.de/DE/Fachthemen/ElektrizitaetundGas/ErneuerbareEnergien/EEG_Aufsicht/MiSpeL/DL/MiSpeL_Pauschaloptionen.pdf?__blob=publicationFile&v=2
[S06]: https://www.bundesnetzagentur.de/DE/Beschlusskammern/BK06/BK6_83_Zug_Mess/845_MaBiS_Hub/BK6_MaBiS_Hub_node.html
[S07]: https://www.recht.bund.de/bgbl/1/2025/340/regelungstext.pdf?__blob=publicationFile&v=3
[S08]: https://www.bundesrat.de/SharedDocs/drucksachen/2025/0601-0700/694-25(B).pdf?__blob=publicationFile&v=1
[S09]: https://www.recht.bund.de/bgbl/1/2025/347/regelungstext.pdf?__blob=publicationFile&v=3
[S10]: https://www.bdew.de/media/documents/20260130_BDEW_zum_bidirektionalen_Laden_1.pdf
[S11]: https://www.bundesnetzagentur.de/DE/Beschlusskammern/GBK/GBK_Termine/Downloads/2026/01_2026/30_01/Orientierungspunkte_Speichernetzentgelte.pdf?__blob=publicationFile&v=4
[S12]: https://www.bundesnetzagentur.de/SharedDocs/Pressemitteilungen/DE/2026/20260527_Agnes.html
[S13]: https://www.gesetze-im-internet.de/messbg/__29.html
[S14]: https://www.bundesnetzagentur.de/DE/Fachthemen/ElektrizitaetundGas/NetzzugangMesswesen/Mess-undZaehlwesen/iMSys/artikel.html
[S15]: https://www.bundesnetzagentur.de/DE/Vportal/Energie/Vertragsarten/DynStromtarife/start.html
[S16]: https://www.bundesnetzagentur.de/DE/Vportal/Energie/SteuerbareVBE/start.html
[S17]: https://www.bundesnetzagentur.de/DE/Vportal/Energie/KuendigungLieferantenwechsel/Lieferantenwechsel/start.html
[S18]: https://www.vde.com/de/fnn/themen/tar/tar-niederspannung/erzeugungsanlagen-am-niederspannungsnetz-vde-ar-n-4105-2018
[S19]: https://www.bsi.bund.de/DE/Themen/Unternehmen-und-Organisationen/Standards-und-Zertifizierung/Smart-metering/smart-metering_node.html
[S20]: https://www.tib-op.org/ojs/index.php/pv-symposium/article/download/2641/2891/52181
[S21]: https://www.eupd-research.com/wp-content/uploads/EUPD_Research_PV_EES_InstallerMonitor_2024_2025.pdf
[S22]: https://light-building.messefrankfurt.com/content/dam/messefrankfurt-redaktion/light-building/2026/press/fpk/en/10-zveh-autumn-economic-survey-2025.pdf
[S23]: https://www.zvshk.de/presse/medien-center/pressemitteilungen/shk-handwerk-2025-umsatz-und-auftraege-ruecklaeufig-investitionsstau-bremst-branche
[S24]: https://1komma5.com/de/partner/handwerkspartner/
[S25]: https://enpal.pro/
[S26]: https://www.enpal.de/empfehlungspartner
[S27]: https://www.sonnen.de/fachpartner
[S28]: https://www.e3dc.com/partner-werden/vorteile/
[S29]: https://www.sma.de/pv-experten/360-professional-support
[S30]: https://www.viessmann.de/de/fachkunden/fachhandwerker/installateure.html
[S31]: https://www.kostal-solar-electric.com/de/installateur-werden/danke/
[S32]: https://www.fronius.com/de-at/austria/solarenergie/installateure-partner/service-support/fronius-system-partner
[S33]: https://marketing.solaredge.com/partners-portal-roe
[S34]: https://www.mobilityhouse.com/de_de/ladeloesungen-fuer-elektriker
[S35]: https://www.chargepoint.com/en-gb/partners
[S36]: https://www.intersolar.de/pressemeldung/rahmenprogramm-2026
[S37]: https://www.bitkom.org/sites/main/files/2026-06/bitkom-praesentation-energy-2026.pdf
[S38]: https://www.bdew.de/media/documents/BDEW_Stromverbrauchsanalyse_20260520_Kurzfassung_FINAL_T09F4Rr.pdf
[S39]: https://publica-rest.fraunhofer.de/server/api/core/bitstreams/054062a5-c350-43c2-98d4-47e535086e92/content
[S40]: https://www.verbraucherzentrale.de/wissen/energie/erneuerbare-energien/energiemanagementsystem-fuer-zu-hause-mehr-eigenen-strom-selber-nutzen-48095
[S41]: https://solar.htw-berlin.de/studien/stromspeicher-inspektion-2026/
[S42]: https://apps.apple.com/de/app/tibber-%C3%B6kostrom/id1127805969?see-all=reviews
[S43]: https://www.goingelectric.de/forum/viewtopic.php?t=82222
[S44]: https://github.com/evcc-io/evcc/discussions/31488
[S45]: https://www.reddit.com/r/DeutschePhotovoltaik/comments/1jjssb4/dynamische_stromtarife_nur_%C3%BCber_abo/
[S46]: https://www.kba.de/DE/Presse/Pressemitteilungen/Allgemein/2026/pm08_2026_elektro_pkw.html
[S47]: https://www.kba.de/DE/Presse/Pressemitteilungen/Fahrzeugzulassungen/2026/pm41_2026_n_09_26_pm_komplett.html
[S48]: https://www.bundesnetzagentur.de/DE/Fachthemen/ElektrizitaetundGas/ErneuerbareEnergien/EE-Statistik/DL/EEStatistikMaStR.pdf?__blob=publicationFile&v=56
[S49]: https://www.destatis.de/DE/Presse/Pressemitteilungen/2026/03/PD26_N017_43.html
[S50]: https://www.solarwirtschaft.de/datawall/uploads/2025/10/BSW-Solar_Faktenblatt_Stromspeicher.pdf
[S51]: https://battery-charts.de/de/battery-charts-de/
[S52]: https://www.eon.de/de/pk/e-mobility/bidi-laden-bmw-ix3.html
[S53]: https://octopusenergy.de/octopus-powerdrive
[S54]: https://www.awattar.at/tariffs/hourly
[S55]: https://energeiaplus.com/2024/10/14/v2x-projekt-zeigt-wie-elektrofahrzeuge-das-stromnetz-stabilisieren-koennen/
[S56]: https://www.regelleistung.net/en-us/Help/FAQ
[S57]: https://www.solarmanager.ch/wp-content/uploads/2026/06/PM_Solar-Manager_HGI_June-2026_DE_FINAL.pdf
[S58]: https://www.enpal.de/stromtarif-und-verguetung
[S59]: https://home-intelligent.mercedes-benz.com/
[S60]: https://priwatt.de/solaranlagen/
[S61]: https://www.eon.de/de/pk/solar/solaranlage-berechnen.html
[S62]: https://www.enbw.com/whitelabelprodukte/energieerzeugung/stadtwerke/produkte/direktvermarktung
[S63]: https://www.heizungsfinder.de/heizung/fachbetriebe-finden
[S64]: https://www.aroundhome.de/partner-werden/solaranlagen/
[S65]: https://www.ostrom.de/smart-meter
[S66]: https://www.enpal.de/photovoltaik/angebot
[S67]: https://www.zolar.de/
[S68]: https://www.fronius.com/de-ch/switzerland/solarenergie/installateure-partner/technische-daten/alle-produkte/wechselrichter/fronius-symo-gen24/fronius-symo-gen24-5-0
[S69]: https://www.kostal-solar-electric.com/de/ueber-uns/produkt-meilensteine/
[S70]: https://www.solaredge.com/en/solaredge-one
[S71]: https://www.tesla.com/de_de/support/energy/powerwall/learn/why-powerwall
[S72]: https://wallbox.com/en/quasar-2-bidirectional-ev-charger
[S73]: https://www.sigenergy.com/uploads/en_download/1745981434747419.pdf
[S74]: https://www.ford.de/hybrid-elektrisch/laden/zuhause-laden
[S75]: https://www.ewe.com/de/zukunft-gestalten/digitalisierung/enera
[S76]: https://www.gridx.ai/de/home-energy-management-system/connect
[S77]: https://consolinno.de/en/produkte/hems/
[S78]: https://docs.evcc.io/
[S79]: https://www.home-assistant.io/home-energy-management/
[S80]: https://www.bundesnetzagentur.de/DE/Fachthemen/ElektrizitaetundGas/ErneuerbareEnergien/EEG_Aufsicht/MiSpeL/DL/Konsultation.pdf?__blob=publicationFile&v=3
[S81]: https://www.bundesnetzagentur.de/SharedDocs/Pressemitteilungen/DE/2026/20261001_Mispel.html
[S82]: https://www.handwerksblatt.de/handwerkspolitik/weniger-umsatz-in-den-e-handwerken
[S83]: https://www.intersolar.de/pressemeldung/abschluss-the-smarter-e-europe-2026
[S84]: https://www.intersolar.de/
[S85]: https://www.agora-verkehrswende.de/fileadmin/Projekte/2025/Bidirektionales_Laden/137_Bidirektionales_Laden.pdf?ref=mrak.at
[S86]: https://openaccess.ffe.de/wp-content/uploads/2026/06/FfE-Power2Drive-Studie-Wirtschaftliche-Potenziale-bidirektionaler-Flotten-DE-final.pdf
[S87]: https://www.ise.fraunhofer.de/de/geschaeftsfelder/systemintegration/elektromobilitaet/intelligentes-bidirektionales-lademanagement.html
[S88]: https://www.verivox.de/strom/nachrichten/boersenstromtarife-werden-pflicht-verbraucher-profitieren-nur-selten-1121014/
[S89]: https://www.bearingpoint.com/files/BearingPoint_DE_Infografik_Netzbetreiberstudie_2025.pdf?presence-id=9
[S90]: https://www.isea.rwth-aachen.de/cms/isea/Die-Organisationseinheit/Forschungsgruppen/~oysq/Netzintegration-und-Speichersystemanalys/
[S91]: https://www.electrive.net/2026/08/06/agnes-und-mispel-neue-regeln-fuer-ladeparks-und-bidirektionales-laden/
