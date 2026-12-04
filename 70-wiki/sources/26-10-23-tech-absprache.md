---
type: wiki
kind: source
id: 26-10-23-tech-absprache
owner: orchestration
title: Tech-Absprache hyperSPRINT (TMHE x iteratec)
updated: 2026-10-24
sources: ["[[20261023-quelle-tech-absprache]]", "[[20261023-quelle-tech-absprache-miro.pdf]]"]
---

# Tech-Absprache hyperSPRINT (TMHE x iteratec)

- **Typ:** Transkript + Miro-Mitschrieb (Nachtrag unten)
- **Datum:** 2026-10-23 (45 min)
- **Beteiligte:** [[kaethe]] (iteratec, führt durch, einziger "Builder" Stand jetzt); [[valentin-kunkel]], [[max-kirschning]], [[max-fassbender]] ([[tmhe]])
- **Raw:** [[20261023-quelle-tech-absprache]], [[20261023-quelle-tech-absprache-miro.pdf]]

## Zusammenfassung

Technische Vorabstimmung für den [[hypersprint]] (30.11.–4.12.2026, Termin bestätigt von Valentin). Käthe geht eine vorbereitete Fragenliste durch (Miro-Board): wo der Code liegt, welche Frameworks und Sprachen, AWS/Infrastruktur, KI-Hosting, Zugänge, Testdaten, Prototyping-Umgebung. Fast alles wird bei TMHE gehostet (GitHub-Org, AWS, Stage Beta), Stack: Python/FastAPI, React/Next.js, bei Bedarf Flutter, LangChain/LangGraph, Agents auf AWS AgentCore. Die großen To-dos liegen bei TMHE (Zugänge, Compliance, Daten), Valentin klärt außerdem, ob der Sprint überhaupt die bestehende White-Label-App anfasst. Nebenbei wird deutlich, wie TMHE die Lösung und den Sprint-Output sieht (siehe [[erwartete-loesung-tech-absprache]]).

## Neue Erkenntnisse

**Zur erwarteten Lösung / Sprint-Output (zwischen den Zeilen)**
- Valentin: Ziel sei, den Go-to-Market der VGI-/Produktpalettenerweiterung zu vertesten, am Ende "eine Entscheidung getroffen" zu haben. Ergebnisse sollen **wiederverwendbar bei TMHE leben** (z. B. ein befragbares KI-"Kundenmodell" aus den Sprint-Inputs, Prototypen), nicht gekapselt bei iteratec; Folgefragen und weitere Stakeholder sollen darauf aufsetzen können. Beispiel: erst 500 Kunden befragen, dann weitere Stakeholder abholen ([[valentin-kunkel]]).
- Käthe: Der Code gehört TMHE; Betrieb bei TMHE oder bei iteratec mit späterer Migration war die Frage, TMHE will bei sich hosten.
- Käthe vermutet als Produktbild: Kunden-App (Zielgruppe [[solarmanager]]-Kunden, Anbindung PV, Auto, Charger), Backend-Service, zweite Anwendung für Installateure (Web-App, da nichts installiert werden muss), evtl. KI-Agent im Produkt, der in natürlicher Sprache antwortet, wenn Komponenten nicht kompatibel sind (Ruleset + LLM). Sie sagt selbst, sie glaube nicht, dass der KI-Teil im Sprint erreicht wird; sie wolle nur abprüfen, dass nichts gebaut wird, "wo ihr sagt: damit fangen wir nichts an". Was gebaut wird, entscheidet sich laut Käthe meist am ersten Sprint-Tag.
- Valentin: Es gibt bereits eine **White-Label-App von Solarmanager im TMHE-Brand**, nativ, auf Telefon eines Kunden installiert, Figma-Files vorhanden. Sein Bauchgefühl: Der Sprint beginnt **weiter vorne** (Landingpages, Pitches, Sales/Offering), nicht bei der App. Ob die App überhaupt angepasst wird, klärt er mit Claudia ([[claudia-haepp]]). Alternative: Screen-Prototypen statt App-Code. TMHE hat für die Solarmanager-App kein Repo (gebrandete White-Label-Lösung).
- [[max-fassbender]]: Das klinge wie "ein schneller Prototyp vom Endprodukt", um durch den ganzen Flow zu gehen und zu sehen, was beim Kunden nicht funktioniert. Käthe: ja, aber nichts App-Store-Reifes in 5 Tagen.
- Valentin: Eine eigene HEMS-/Integrationslösung (Enode/Eigenbau) will er nicht vom Tisch nehmen, aber **nicht im Sprint und nicht vor nächstem Jahr** (Aussage mehrdeutig, unbestätigt). Teilantwort auf die offene Frage "eigenes HEMS oder Solarmanager" in [[hems-loesung-wunschbild]]: vorerst Solarmanager.
- **Kompatibilität** als Thema ([[max-fassbender]], Käthe): Käthes Recherche sieht als GTM-Showstopper, dass Kunden nicht wissen, was miteinander kompatibel ist, und Installateure es hassen, das auszubaden (Verweis auf `research/`, kein TMHE-Beleg). Valentin nennt drei Wege, wie Solarmanager Kompatibilität löst: (1) deren Lösung nutzen, (2) minimaler White-Label/Logo-Austausch mit Kompatibilitätslisten, Anleitungen und In-App-Installations-Wizards je Gerät (z. B. Huawei-Wechselrichter), (3) API-basiert, am Anfang nicht geplant. Ziel: schnell zum Kunden. Erfahrung Solarmanager: Endkunden nutzen den Wizard kaum (laut Valentin ~98 % rufen den Support an); der Installateur nutzt ihn.
- **Kundentypen / Session-Daten** (Valentin): Idee, Kunden zu klassifizieren (z. B. "80 % Homeoffice-Typ", Tag-/Nachtlader, drei Klick-Optionen) und daraus das PV-Ladevolumen im Angebot zu rechnen. Dafür wären Ladesession-Daten (wann stecken Kunden ein, wie viel laden sie) interessant, glaubt aber selbst nicht, dass sie nötig sind.
- **Terminlage:** [[kaethe]] arbeitet derzeit zu ca. 60 % bei einem anderen Kunden und plant Vorbereitung flexibel, "Mitte November geht sich aus", bis 30.11. ready. Vorbesprechung am 17.11. (Käthe). Valentin: Komplette Apps (Solarmanager-Installateur- und Endkunden-App) kommen laut Plan Mitte November zu TMHE, dann Walkthrough mit Käthe.

**Technik und Zugänge (Entscheidungen siehe unten)**
- TMHE-Stack: Backend überwiegend Python (FastAPI), daneben NestJS/TypeScript; Frontend React + Next.js; Apps in Flutter; Infrastruktur per CDK im selben Repo; AWS mit Stages Beta, RC, Prod; Agents auf AgentCore; internes LLM-Gateway mit allen Modellen (laut [[max-kirschning]] basierend auf LiteLLM, Transkript "Light RLM", vermutet).
- Prototyping-Umgebung bei TMHE: HTML-/Client-Apps hochladbar, automatisch hinter SSO ("wie Claude Artifacts"); Backend ggf. als ECS-Task mit SSO davor. Zugang braucht einen TMHE-Account über Office IT ([[max-kirschning]]).
- Externe-Zugänge (AWS, Agent-Admin-Oberfläche): Prozess für Consultants ist TMHE selbst unklar, wird intern geklärt.
- KI-Nutzung iteratec: Claude-Subscription (US-gehostet) für Coding, Käthe sagt, TMHE zahle nichts extra; [[max-kirschning]]: grundsätzlich EU-Hosting angestrebt, bei Cloud-Subscription mit vertraglicher (Zero-)Data-Retention "nichts dagegen" (Wortlaut im Transkript verstümmelt). Transkription und Wiki-Verarbeitung laufen bei iteratec über EU-gehostete Modelle. Intern darf TMHE wegen Betriebsrat noch nicht transkribieren; Valentin: bei Externen unproblematisch, wenn vorher angesagt.

## Offene Punkte

- Welcher AWS-Account und welche GitHub-Org (domänenabhängig); Compliance-Freigabe für externe Mitwirkung am TMHE-Repo ([[max-fassbender]] klärt intern, Ansprechperson "Martin", Nachname unbekannt).
- Prozess für Externe-Zugang AWS/Agent-Admin-UI; Sync nächste Woche ([[kaethe]] / [[max-fassbender]], [[max-kirschning]] ist im Urlaub).
- Ob Solarmanager-App im Sprint angepasst wird (Valentin klärt mit Claudia), ob sie im TMHE-App-Store läuft ("Nico" klärt), sonst Screen-Prototypen.
- Solarmanager-Nutzerdaten und Asset-Datenbank: Valentin klärt Verfügbarkeit.
- Teilnahme der beiden Techies am Sprint: Anmeldung bei "Stefan" (vermutlich [[stefan-morscher]], unbestätigt); Käthe rät zu punktueller Teilnahme.
- Wer ist "David" (TMHE, kennt Datenerhebung)? Teilnahme-Entscheidung offen.

## Kernpunkte

Siehe Zusammenfassung und Nachtrag. To-dos kompakt in [[prototyp-tech-setup]].

## Entscheidungen / Zusagen

| Thema | Ergebnis | Quelle |
|---|---|---|
| Repo | Neues Repo "hyperSPRINT" in der TMHE-GitHub-Org, Monorepo inkl. Infra (CDK). Käthe committet schon vor dem Sprint. Anlage vor dem Sprint, nicht währenddessen | [[max-kirschning]], [[max-fassbender]], Käthe |
| Backend | Python (FastAPI) | [[max-fassbender]], Käthe (skeptisch, einverstanden) |
| Web | React + Next.js | [[max-kirschning]] |
| App (falls nötig) | Flutter; Installateur-Anwendung lieber als Web-App | [[max-fassbender]] |
| KI | LangChain/LangGraph, Agents auf AWS AgentCore; LLM-Gateway von TMHE verfügbar | [[max-kirschning]] |
| Deployment | Backend bei TMHE in AWS, Stage Beta (**überholt 2026-11-02:** Hosting bei iteratec, siehe [[prototyp-tech-setup]]) | [[max-kirschning]], [[max-fassbender]] |
| Apple Developer | Entfällt; falls Device nötig, lokal auf Käthes Geräten | Käthe, Valentin |
| Testdaten | Nichts vorab aufbauen; Käthe stellt nach/synthetisiert, meldet sich bei Bedarf; Verträge nicht nötig | Käthe, Valentin |
| Daten von Valentin | Prüft Solarmanager-Nutzerdaten (Kundenzahl, PV-Erzeugung, Anlagengröße) und Asset-Datenbank | [[valentin-kunkel]] |
| Termin | Sprint 30.11.–4.12.; Vorbesprechung 17.11.; Mail-Zusammenfassung von Käthe | Käthe, Valentin |

## Offene Fragen

Siehe [[open-questions]] (Abschnitt "Tech-Absprache 2026-10-23").

## Erwähnenswerte Zitate

- "Der ganze Code, der da entsteht, gehört natürlich eh euch." ([[kaethe]])
- "Ich glaube, dass wir weiter vorne beginnen und eher in diesem ganzen Bereich Landingpages, Pitches, et cetera agieren werden." ([[valentin-kunkel]])
- "Für mich hört sich das eigentlich so an, als bauen wir einen schnellen Prototypen von dem Endprodukt." ([[max-fassbender]])
- "Endkunden sind in 98 % der Fälle zu doof dafür und rufen doch Support an." ([[valentin-kunkel]], über den Solarmanager-Wizard; Zitat im Transkript nur teilweise sauber)

## Betroffene Seiten

[[kaethe]], [[valentin-kunkel]], [[max-kirschning]], [[max-fassbender]], [[solarmanager]], [[hems-loesung-wunschbild]], [[erwartete-loesung-tech-absprache]], [[prototyp-tech-setup]], [[hypersprint]], [[open-questions]], [[hypotheses]], [[stakeholders]], [[wiki-overview]], [[wiki-glossar]]

---

## Nachtrag: Miro (2026-10-24)

### Board-Struktur
Sechs Frames in 2×3: **repo**, **frameworks für development**, **Ops**, **AI – llm model hosting**, **AI – framework**, **Testdaten**. Notizen in drei Farben plus kleine graue Notizen.

Farblegende (vermutet): **orange** = Käthes vorbereitete Fragen/Themen, teils mit nachgetragenem Ergebnis; **rosa/rot** = To-dos (Käthe im Gespräch: "Stickies in Rot daneben mit To-dos für euch und für mich", bestätigt); **blau** = Einschränkung (nur eine Notiz); **grau, klein** = verworfen/zurückgestellt (vermutet, passt zur Gesprächslage). Seitenreihenfolge der PDF-Seite: ein Bild, Layout entspricht dem Board.

### Inhalt
- **repo:** [tmh github org?] · rosa: [einladung zur github tmh org & erstellung eines "hyperSPRINT" repos (direkt monorepo mit infra / cdk)]
- **frameworks für development:** [flutter] · [fastAPI python] · [react + nextJS] · [bestandsapp von solarmanager ist nativ] · rosa: [prototyping mit einfachem webserver direkt mit SSO: freischaltung von Max K]
- **Ops:** [tmh AWS org?] · [CDK] · rosa: [Einladung AWS] · [Testing nur auf einem Device und ihr habt den code eh]
- **AI – llm model hosting:** [claude subscription für coding geht klar] · [wiki und transkriptverarbeitung mit EU gehosteten Modellen]
- **AI – framework:** [langchain langgraph] ← rosa [Möglichkeit einer Einladung? sync nächste Woche] · [AWS agent core] mit rosa [Möglichkeit einer Einladung? sync nächste Woche] · [tmh eigenes LLM Gateway] · blau [Zugriff nur auf beta (nicht rc+prod)]
- **Testdaten:** rosa [Solarmanager Nutzer-Daten: Valentin sucht/fragt nch] · [charging session data von eyond und Renault adhoc, oder eher für Profile] · rosa [Asset Datenbank zu Einrichtungswizard für Installer: Valentin] · rosa [Installateur-App: Termin Mitte November für Valentin + Käthe] · grau: [vehicles, charger, inverter via enode?] · [zugriff auf sandbox?] · [Verträge]

### Abgleich mit Transkript
- **bestätigt:** Repo/Monorepo/CDK, FastAPI + Python, React + Next.js, Flutter, Solarmanager-App nativ, AWS-Einladung, LangChain/LangGraph, AgentCore, LLM-Gateway, Termin Mitte November, Asset-Datenbank (Valentin), Solarmanager-Daten (Valentin), "Testing nur auf einem Device".
- **ergänzt:** Board hält fest, dass die Prototyping-Freischaltung an [[max-kirschning]] hängt; im Transkript ist er nächste Woche im Urlaub, [[max-fassbender]] übernimmt Zugänge, Office IT stellt den Account. Das Board zeigt außerdem die Gesamtstruktur der To-dos (alles Rosa) als Aufgabenliste für die Mail an TMHE.
- **ergänzt (Einschränkung):** blau "Zugriff nur auf Beta (nicht rc+prod)": im Transkript sagt Max K nur, es werde sich "wahrscheinlich eh alles auf Beta abspielen"; das Board macht daraus eine Vorgabe.
- **leicht abweichend:** Orange "claude subscription für coding geht klar" steht ohne Bedingung; im Transkript knüpft Max K es an Vertragsbedingungen (Data Retention) und EU-Präferenz. Beide Quellen berücksichtigen, Stand: "geht klar, vorbehaltlich Vertragslage" (unbestätigt).
- **unklar / Schreibweise:** "eyond": im Transkript "Ion Daten", also vermutlich eyond-Fahrzeuge (Verhörer-Eintrag vermutet). Graue Karten (enode, Sandbox, Verträge): laut Gespräch nicht vorab nötig; Kennzeichnung als "verworfen" ist eine Interpretation.
- Im Board fehlt: Compliance-Klärung, Compliance-/Betriebsratsthema bei Transkription, Hinweis zur Kompatibilitäts-Datenbank als Idee für den Kunden-Wizard.

### Erkenntnisse aus dem Board
- Alle To-dos zusammen (rosa): GitHub-Org-Einladung + Repo, AWS-Einladung, Zugang zu LangChain/LangGraph-Infos bzw. AgentCore-Admin, Prototyping-Freischaltung SSO, Solarmanager-Nutzerdaten, Asset-Datenbank, Installateur-App-Termin Mitte November. Als Liste in [[prototyp-tech-setup]].
- Das Board bestätigt die Priorisierung: Infrastruktur/Zugänge vorab, Testdaten nur ad hoc.
- Stand der Lösung gegenüber [[hems-loesung-wunschbild]]: Solarmanager-App ist "Bestandsapp", nicht Neubau.
