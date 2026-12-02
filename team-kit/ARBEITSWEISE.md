# So arbeitet ein Capability-Team

Ein Capability-Team besteht aus einem Lead, ein bis zwei Leuten und deren Agenten in OpenCode. Es arbeitet in Confluence und hat **drei Aufgaben**:

1. **Lesen**, was entschieden ist und was an das Team geht.
2. **Liefern:** eigene Lieferungen erarbeiten und übergeben.
3. **Entscheiden lassen:** Entscheidungen einfordern, wenn etwas blockiert.

Mehr nicht. Bauen, Synchronisieren und den Decision Log pflegen übernehmen die Asset Factory und Orchestration. Formate, Typen und Regeln stehen in [KOMMUNIKATION.md](KOMMUNIKATION.md).

## Der Tag eines Teams

| Zeit | Was das Team tut | Befehl |
|---|---|---|
| **10:00 Kickoff** | Hören, was heute entschieden werden muss | – |
| **10:15** | Lagebild: Was ist entschieden, was liegt bei uns, was wartet auf uns? | `/ledger`, `/an-uns` |
| **10:30–11:45** | Arbeiten: Lieferungen erarbeiten, Eingänge annehmen oder zurückgeben | `/liefern`, `/annehmen`, `/suche` |
| **bis 11:45** | Was wir nicht selbst entscheiden dürfen, als Vorlage einreichen | `/vorlage` |
| **11:45** | Wer eine Vorlage hat, geht ins Challenge-Fenster | – |
| **12:40 Gate I** | Lead vertritt die Vorlage, Business Steering entscheidet | – |
| **14:00 Kickoff** | Entscheidungen übernehmen, Übergaben an andere starten (Pairing) | – |
| **14:15–16:15** | Wie am Vormittag, Vorlagen für Gate II bis 15:45 | `/liefern`, `/vorlage`, `/frage` |
| **bis 16:45** | Status aktualisieren | `/status` |

## Ein Beispiel: Customer journey am Nachmittag

1. **Lagebild.** Tabea startet OpenCode im Team-Kit-Ordner und gibt `/an-uns` ein. Der Agent meldet: „Angebotssteckbrief v2 vom Offering Studio ist übergeben und wartet auf eure Annahme.“
2. **Eingang prüfen.** Mit `/annehmen angebotssteckbrief-v2` prüft der Agent das Fertig-Kriterium („Kern, Preislogik, USP, Partner auf einer Seite“) und meldet, dass die Partner fehlen. Tabea entscheidet, ihn zurückzugeben. Der Agent trägt die Lücke ein, und das Offering Studio sieht es in seinem `/an-uns`.
3. **Selbst liefern.** Tabea arbeitet trotzdem weiter: `/liefern Touchpoint-Spec Landingpage`. Der Agent liest Steckbrief und Ledger, sucht mit `/suche` nach Einwänden aus den Interviews und füllt das Template aus. Der Reviewer-Agent findet zwei Behauptungen ohne Quelle, die als Annahme markiert werden. Tabea liest gegen und sagt „übergeben“. Die Seite geht an das Creative studio.
4. **Pairing.** Mit Fabi (Creative studio) arbeitet Tabea an *einer* Seite, dem Umsetzungspaket Endkund:in. Fabis Agent schreibt das Copy-Deck, Tabeas Agent die Klickpfade. Am Ende sagen beide Leads „übergeben“, und das Paket geht an die Asset Factory.
5. **Blocker melden.** Ob der Flex-Bonus pro Stunde oder pro kWh angezeigt wird, entscheidet nicht die Customer journey. Also `/frage` an das Offering Studio mit Gate G2. Bis dahin arbeitet das Team mit der Annahme weiter.
6. **Abnehmen.** Später kommt ein `build` von der Asset Factory. Mit `/annehmen` klickt das Team den Klick-Dummy gegen das eigene Umsetzungspaket durch und nimmt ihn ab oder gibt ihn mit Lückenliste zurück.
7. **Status.** Um 16:40 stellt der Agent mit `/status` den Stand aus Confluence zusammen, Tabea ergänzt einen Satz.

## Arbeitsteilung im Team

- **Lead:** gibt frei (übergeben, annehmen, zurückgeben), vertritt Vorlagen am Gate und entscheidet im eigenen Rahmen.
- **Teammitglieder:** arbeiten jeweils mit ihrem Agenten an *einer* Lieferung, zum Beispiel eine Person an der Journey und eine an den Touchpoints.
- **Agenten:** lesen, recherchieren, schreiben Entwürfe nach Template, prüfen Fertig-Kriterien und weisen auf Lücken hin. Sie setzen nie einen Status und entscheiden nichts.

## Was ein Team nie tut

- **Nebenkanäle als Übergabe nutzen** (Slack, Mail, Gespräche). Was nicht als Seite existiert, gilt als nicht übergeben.
- **Seiten anderer Teams bearbeiten.** Stattdessen gibt es eine Lieferung, eine Rückmeldung oder eine Frage.
- **Selbst bauen oder veröffentlichen.** Das macht die Asset Factory, und nur aus angenommenen Specs.

## Wer liefert heute Nachmittag was an die Asset Factory

| Lieferung | Von | Fertig, wenn |
|---|---|---|
| Umsetzungspaket Endkund:in (Klickpfade, Screens, Copy-Deck, Bildwelt) | Customer journey + Creative studio | Asset Factory kann ohne Rückfrage bauen |
| Umsetzungspaket Installateur | Installer journey + Creative studio | Asset Factory kann ohne Rückfrage bauen |
| Preislogik und Rechner-Spec | Offering Studio | Formeln und Beispielwerte geprüft |
| Systeme und Testdaten | Tech Foundation | echt und simuliert markiert |

Die Asset Factory baut nur aus vollständigen Paketen. Fehlt etwas, geht das Paket mit einer Lückenliste zurück ins Pairing.

## Einrichten (einmalig, ca. 10 Minuten)

1. Team-Kit entpacken (dasselbe Zip für alle).
2. Im Ordner `opencode` starten.
3. `opencode mcp auth atlassian` (Browser-Login).
4. `HYPERSPRINT_TOKEN` setzen (für `/suche`).
5. `/einrichten` ausführen: Der Agent fragt, zu welcher Capability du gehörst, und prüft die Zugänge.
6. Bei Doppelrollen wechselst du für eine Sitzung mit `/team <id>`.
