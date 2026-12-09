---
type: source
id: 20261201-quelle-tmh-10-workshop-hems-customer-journey-mit-support-und-smart-meter
owner: service-operations
author: "agent:claude (Übertrag aus dem Wiki, Käthe)"
created: 2026-12-04
origin: transkript
date: 2026-12-01
sprint-tag: 2
original: "12-01_TMH_10_Workshop__HEMS-Customer-Journey_mit_Support_und_Smart_Meter-transcript.txt"
---

<!-- Rohmaterial unverändert (Übertrag aus dem Wiki). Nicht interpretieren. Zusammenfassung: siehe 70-wiki. -->

12-01 TMH 10 Workshop: HEMS-
Customer-Journey mit Support und
Smart Meter
2026-12-01 14:08:09

Dann machen wir nochmal die Anleitung. Wir können das jetzt hier fertig einsetzen.

Treffen wir uns einfach hier.

Wir machen jetzt einfach kurz reihum.

Fünf Minuten

Sagt eure Gedanken, die ihr habt. Was stellt ihr euch vor als Lösung? Dann haben
wir noch fünf Minuten Diskussion dazu.

Okay.

Magst du mal starten, Max?

Ja, kann ich machen.

Brauchst du dafür einen Monitor?

Ich kann das einfach so halten.

Wir können auch in den kleinen Raum gehen, da haben wir sogar einen.

Ach so, das wäre natürlich einfacher.

Das macht, glaube ich. Das mache ich ja erst letztens, dann darf man nämlich
hinten noch mal hin.

Wir bewegen uns auch ein bisschen gut.

Dann tut uns auch deswegen jetzt echt gut.

Einwandfrei.

Ich lege jetzt hier den ganzen Antifakten bereit, dass wir die auch alle nutzen
können. Wir haben auch eine eigene Bibliothek, das ist der Max fest. Bitte? Ja.

Mir ist der aufgefallen vorhin
Wir benutzen das Wort, das wir eigentlich alles schon in einem Sprint vorab
gesammelt haben.

Das ist alles bereits in der hyperSPRINT-App.

Das ist aber nicht in unserer Umgebung. Das heißt, wenn wir jetzt coden oder
etwas erstellen in unserem

Deshalb geh, lass uns eine Bibliothek erstellen. Alles runterziehen aus der
hyperSPRINT von App und da reinladen und dann einmal am Ende des Tages die
Bibliothek perfekt ergänzen. Wenn du das einmal machen könntest, wäre es glaube
ich am schnellsten. Und eine Info, und alle wäre auch gut.

Ja, könnte ich machen.

Ich glaube, es geht bei dir am schnellsten.

Ja, nein, machen wir.

Kriegen wir das hin. Ich meine, wahrscheinlich nutzen alle Open Code, oder?
Gerade.

Wirklich mal. Ja. Dann müssen wir einen Ordner erstellen und mit dem anderen
arbeiten.

Gut, dann geht’s los, Max. Okay.

So viele Sachen am Anfang.

Das ist eine neue Welt.

Die Welt ist schon sehr chaotisch.

Bei mir war so eine Idee, ich habe jetzt mit dem Zielen angefangen, einmal das Ziel
für die Mitarbeiter zu definieren, okay, so viel wie möglich zu arbeiten.

Informationen, die Sie benötigen, wenn Sie sie benötigen. Auch den Leuten
tatsächlich die Informationen zum richtigen Zeitpunkt bereitstellen.

Eigentlich genau das gleiche wie beim Kunden auch, nur dass da die schnelle Hilfe
ein bisschen mehr im Vordergrund steht und die Kunden halt ein bisschen anders
gespielt werden.

Genau, dann so ein paar principles automate whenever we can thinking skills no
support need is the best support. Ich glaube das haben wir alles schon ein bisschen
durchgesprochen und.

Die generelle Idee war bei mir so etwas die Idee
Das Wichtigste, was wir haben, ist eigentlich Wissen. Weil das ist das, was wir
verbreiten müssen.

Deswegen ist der Mittelpunkt, wir haben einen Knowledge Layer, wo alles drauf ist.

Da geht der Endkundest nur rein, da geht der Installer rein, da geht Mobility House
rein.

Und da geht auch ein Agent rein. Ich habe ihn jetzt mal Operations Autopilot
genannt, der einfach dafür da ist, zu gucken.

Wenn das System im Grundsystem läuft, müssen wir eigentlich nichts tun. Und
wenn etwas passiert, dann müssen wir entweder Alerts ausgeben oder er kann es
selbst beheben.

Darf man schon eine Frage stellen?

Ja, hau rein. O. K. Genau, was sind so der einfach die richtige Zeit, Hardware
anguckt, was passiert, Tickets enriched, whatever sie ist.

Genau, zum Beispiel mal, wir haben einen Battery Fault

Genau, ein Telemetry-Agent holt Daten des Hardware-Agents, packt dann der
Ticket-Agent ein Ticket dran und dann weißt du direkt, okay, irgendwer hat
geschrieben, hier ist ein Fehler.

Das ist, weil das und das runter ist und das down. Genau.

Generell war aber meine Idee

Wir müssen immer noch darauf achten, dass es für die Menschen gemacht ist.
Menschen mögen Visualisierung und keinen Chat.

Deswegen habe ich versucht, mich auf drei Dashboards zu fokussieren. Ein
Customer Dashboard, ein Installer Network und ein TMH-Cockpit.

Weil die eigentlich die Schnittstelle sind.

Der Kunde ist ganz klassisch, jeder hat seine Daten, kann direkt sehen, was los ist
und hat immer einen Assistant, wo er Fragen stellen kann und auch direkt
eskalieren kann, die nächste Stufe.

Die Idee ist dann zum Beispiel, wenn hier jetzt irgendwie ein Fehler ist, dann ploppt
hier etwas auf

Wir machen ein Support Ticket für den Hybrid Converter, weil es nicht funktioniert.

Genau, der Installer hat einen anderen Blick.
Da hab ich ein bisschen so, OK

Die sind lokal unterwegs, das heißt, sie brauchen erstmal eine Map.

Wo sind Fehler und wo nicht, weil es auch etwas Lokales sein kann. Das heißt, wenn
man sieht, hier haben alle Ausfall, dann liegt es vielleicht daran, dass in der
Umgebung etwas ist.

Genau, dann Übersicht: Was sind eigentlich welche Kunden da, was haben die für
einen Status? Natürlicherweise ist alles von uns gefeedet und wieder direkt.

Die schnellste Schnittstelle zum Support ist entweder ein Agent oder wir.

Genau, und dann TMH-Cockpit, ähnliches Prinzip, M. H.

Nur deutlich mehr Informationen, wo wir auch dann die Karte wieder haben, um zu
sehen, was passiert.

Die Idee ist immer, dass wir schnell sehen müssen, was visualisiert ist, alles andere
können wir im Chat abfragen.

Darf man

Bist du schon fertig?

Genau, und Autopilot haben wir gerade schon gesehen, das habe ich durchgespielt.
O.

K. Jetzt.

Gibst du uns frei?

Ja, gut.

Ich find’s affengeil, das ist nämlich ganz genau das, was ich auf meinem Whiteboard
abgebildet habe. Weil das sind einfach genau die Needs, die, glaub ich, TMH im
Operations Team braucht, die der Kunde möchte und die der Installer braucht. Ultra
geil.

Mehr ist nicht drin.

Ich find’s total beeindruckend

Weil es auch so eine Einfachheit hat.

Ich habe zu viel nachgedacht

Diese Einfachheit ist gut, weil ich über alle Prozesse nachgedacht habe, aber das ist
ja eigentlich das Wesentliche.
Dass du schon mal weißt, was da ist, wie reagierst du darauf, eine Intelligenz
reinbringst, eine Transparenz, also toll.

Ich glaube, das kann man super machen

Da haben wir die ganze Woche Zeit.

Genau, aber die Idee ist wirklich

wie dann

Ich hab nämlich noch so ein bisschen Info, glaub ich, von meinem Whiteboard oder
von meinem. Ich hab halt ganz viele Ideen, was ich will, aber ich kann es nicht
umsetzen.

Deswegen sind genau die Teams

Business und K. I. entwickeln gemeinsam die besten Lösungen, so ist das.

Cool, Das war es von meinem Report.

Gibt es noch Fragen oder Verbesserungen? Wie können wir das noch verbessern?

Zunächst viel Applaus natürlich.

Wir können schon mal, glaube ich.

Die Lösung ist bereits da.

Keine Lösung, das ist nur schön visualisiert.

Das ist ein richtiger Einsatz. Das müsste man jetzt ausarbeiten.

Genau, das ist jetzt die Idee.

Was braucht das dafür?

Wie schwierig ist der Knowledge Layer für dich?

Den bauen wir gerade beim Thema. Aber das ist ein größeres Projekt, und wir sind
gerade daran.

Und die Systemschnittstellen, warum macht ihr euer Ticketing?

Wahrscheinlich in Zukunft bei Odoo. Das ist ein ERP, das wir einführen und das soll
auch direkt dann komplett integriert sein.

Was ist inhaltlich mit Knowledge Layer gemeint?

Beispielhaft?
Alles, was wir an Wissen haben

Das, was wir brauchen, um.

Möglichst effizient zu arbeiten oder dass Leute haben. Das können Contracts sein,
das können Informationen über die neuesten Gesetzesänderungen sein, das
können unsere Assets sein und irgendwie ins Training angeschlossen zu wissen.

Haben wir da Geld gemacht oder nicht?

Das ist im Prinzip so etwas wie wir es in unserem TMH-Chat-Umfeld nutzen, wenn
du ein Knowledge Layer für ein spezifisches Thema aufsetzt, aber hier ist es jetzt
ganz breit angelegt. Also ein komplettes Company.

Das alles, was wir als Wissen haben

Ist da drin und kann jetzt nicht mehr raus. Genau.

Ich würde meine Sachen tatsächlich nur noch andocken wollen.

Können wir das auch machen?

Genau, weil es da haben wir ganz armselig erst mit einem Word-Dokument
gestartet und dann.

Vielleicht machen wir im privaten ChatGPT noch ein bisschen Texte.

Genau, was ich.

Warte mal. Cool, ich finde, man sieht jetzt mehr aus der Endkundensicht auf die
internen Prozesse. Na, kennen wir uns überhaupt nicht aus.

Vielleicht macht es Sinn, wenn ich jetzt mal Informationen dazu hole.

Vielleicht kann man das mal ganz laut.

Ich kann es auch alleine holen.

Sollen wir etwas mitnehmen?

Hab ich mir vorher auch schon geredet.

Ja genau also Endkunde also ich mach jetzt weil bei mir ist echt nicht lang Endkunde
alles was der Kunde online ohne Telefonanruf machen können sollte sollte online
irgendwie erledigen können weil 24 Stunden nicht irgendwie nervig Telefon na
wieder wählen habe ich keinen Empfang keine Ahnung also genau das ist für mich
weil Telefon erwarte ich wirklich zum Schluss immer noch einen Mensch, weil alles
andere, was eine KI automatisiert hat, muss ich doch irgendwo auch sehen können
hier oder in irgendeinem Chat oder sowas.
Aber vielleicht ticke ich da, aber so keine Ahnung, ist wirklich dann komplex. Und
ich sag nur ganz kurz, Katrin, aber hier gar nicht so viel Punkte.

Und genau, was hatte ich noch genau, 360 Grad Blick auf den Kunden, also ein
Dashboard in verschiedenen CRM-Systemen, also der Stromvertrag in einem und
die Hardware in einem anderen. Beziehungsweise wenn, dann muss das
durchgängig sein. Das Riesenthema war eher ganz, ganz groß, weil alles
unterschiedlich ist und da weiß der eine nicht vom anderen. Dem Kunden ist das
total egal, also wo das bei uns intern liegt, da wird geholfen.

Ihr könntet ja ein Dashboard einführen, ohne dass ihr große Widerstände über
Beiläufigkeiten hättet, oder ist das schwierig?

Nein, ich glaube, das ist so eine Diskussion, in der man dann arbeitet, aber ein
Dashboard zu bauen, das sichtbar ist, ist das jetzt nicht das Problem.

Idealerweise kannst du ja sowohl im Kernsystem arbeiten

Machst ein Ticket oder so

Legst etwas an, oder es gibt einen neuen Datensatz vom Kunden. Das ist noch mal
übergreifend hier.

Genau, das ist so wirklich ein Ding, das sieht man alles im Übergriff und das können
wir auch. Wir haben intern, so wie Artifact bei Cloud, ein Tool, mit dem man einfach
Sachen hochladen kann. Das ist dann alles angeschlossen und man kann so Seiten
bauen.

Und vielleicht eigentlich etwas, was man grundsätzlich auch schon ist, wenn man
auf die Homepage geht. Ich war dann eben bei der Judge Line B. D. Primär
unterwegs.

Boah, es ist so unübersichtlich, es gibt. Jetzt geht’s los für Privatkunden, für
Gewerbe, für dies und jenes, aber du musst schon genau wissen, das ist genau
dasselbe bei E. ON. Du musst genau wissen, was du tut und wie das Ding heißt und
was es können sollte.

Ja, bin ich überhaupt.

Aber ich als Unternehmen noch.

Ist das etwas, was wir im Operating Model ändern wollen, oder brauchen wir das
zentral oder sagen wir, die Kunden schaffen das nicht.

Das heißt ja eine Journey, hoffe ich, mir ist nur, was sie, wenn ich jetzt.

Ich halte den Gedanken noch mal und challenge das noch mal
Weil sonst muss man es doch zentralisieren

Weil jeder zu sehr in seinem Silo denkt.

Beim Kontaktformular, weil ich eine Frage habe. Ich habe jetzt quasi eine Frage zu
meiner und gehe dann da hin. Dann war das Kontaktformular, dann geht es los. Die
Anrede ist zum Beispiel Pflicht, dass ich ausfülle, so was von Oldschool. Ich meine,
keine Ahnung, vielleicht bin ich dinglich oder ich bin ein Es.

Solche Sachen und wenn, dann will ich sofort mein Thema reinschreiben und nicht
erst Straße, Hausnummer, Postleitzahl, keine Ahnung.

Lass mich in Ruhe.

Eigentlich reichen Kundennummer und Name. Genau. Ganz eindeutig.

Gut. Ich habe hier Self-Service hinzugefügt.

Genau. Und dass das Customer Desk Portal einige eigene Funktionen hat, die
eingestellt werden können oder Troubleshooting, das werde ich wissen, okay.

Geh noch mal auf die Architektur.

Musst du da noch mal zeigen, bei dem Layer, dass da drunter eure Systemlayer
sind, oder brauchen die Leute das nicht?

Ich glaube, das ist okay. Wir können schon machen.

Ich glaube, das reicht von Anfang an. Deshalb, was du gesagt hast, Claudia, dass
die Sekunde egal ist, welcher Bereich oder welche Unit das ist, sind wir gerade dran,
weil wir extrem gesplittet sind in Charging und Energy bei TMH und das ist auch
eine gewisse Denkweise.

Das ist mir zumindest alles Neue ultra aufgefallen, dass Charging so sein Süppchen
kauft und Energy aber genau das Gleiche. Und ich so, die ist alle immer noch unter
TMH, ne? Nur bei den einen hängt halt noch 'ne Energy hinten dran.

Und wir machen so 'n Supportprojekt aktuell, weil ich hab dann einfach gesagt, ich
bin ja relativ pragmatisch, ich hab dann einfach mal alle Hotlines von TMH
gefunden, die ich angerufen hab, hab ich alle mal alles gefunden, hab mit Nummer,
hab ich mal angerufen, ich so, da geht schon mal gar keiner ran. Da hab ich auf 'n
Kontaktformular überwiesen, die funktioniert gar nicht mehr.

Deshalb starten wir gerade ein Support-Projekt, bei dem wir das etwas kanalisieren,
damit es noch einen Eingangskanal gibt. Aber wir haben auch.

Ich habe eine Liste mit Eingangskanälen geschickt, diese Excel-Dateien, aber ich
weiß nicht, ob du hineingeschaut hast.
Wir haben 14 E-Mail-Adressen im Umland.

Ich weiß, ich habe vergessen, welche für was ist. Das kann sich doch keiner merken,
wie viele Postwege du da betreust hast. Das ist echt auch geil.

Wir haben auch 35 Kontaktformulare.

Weiß ich auch alles nicht.

Gut, wollen wir weiter?

Was hast du noch für Impulse für die Journey?

Hast du anders gedacht?

Nein, das passt perfekt jetzt dazu. Weil jetzt eigentlich genau das Update ist, was ich
mir überlegt habe. Ich steh jetzt noch kurz auf. Das ist halt auch geil. Jetzt komme
ich wie so ein Steinzeitmensch mit VPN.

Das wird wieder cool, das sage ich dir

Weil das macht dann später jeder

Aber das können nur wenige.

Ich habe auch vorher so gemacht, mir die zusammengeklebt und dann einfach nur
in Assistent gegeben. Also hast du genauso gemacht wie du.

Ja, ich habe es zunächst aus der vollen Perspektive betrachtet, ganz am Anfang.
Und ich habe mir überlegt, der Kunde hat anschließend irgendwo sein Portal oder
seine App.

Und da braucht er eine Wissensdatenbank hinten dran, er braucht einen Chatbot,
damit er mit irgendjemandem chatten kann. Und wir brauchen einen Self-Service,
weil das Einzige, was glaube ich klar war, wir waren uns da alle einig, so hat der Live
gestern gesagt, der beste Fall ist, den man nicht braucht. Das ist nämlich dann
genau mit dem Ding eigentlich abgedeckt. Hotline, es gibt nach wie vor Leute, ich
denke immer beim Papa, der will niemals anfangen in einem Portal und so. Ich ruf
mal kurz nachher nochmal an. Und deswegen haben wir eigentlich schon einen
fähigen Sprachcode. Und ich bin auch, auch wenn ich sage, wir haben den
Kundenfokus und wir wollen die Kundennähe.

Bin ich.

Ich habe es auf der anderen Seite auch geschrieben, habe ich auch geschrieben,
Kundennähe versus Effizienz und ich habe mich für Effizienz entschieden, weil wir
wirtschaftlicher werden müssen.

Dann ist Kundennähe erstmal
Würde ich nach hinten alles stellen, was den Support angeht tatsächlich.

Mail, der Kunde wird auch immer wieder eine E-Mail schreiben, weil der kramt
immer irgendwo eine E-Mail raus, die im Urlaub war.

Die haben auch eine automatisierte Kommunikation und müssen ihn irgendwie
aufs Portal werfen. Und das Thema Satisfaction ist so, so wichtig. Und das ist ja
auch so ein Wert, der ist, glaube ich, wenn du in Richtung Stakeholder, Shareholder
kommunizierst, ist halt so ein NPS immer so eine richtig gängige Größe, die will
aber jeder hören. Also weiß ich nicht, was für TMH ist, aber das war bei einem alten
Unternehmen so, da war Customer Satisfaction ein NPS ultra Ding. Und das wird
bei uns einfach viel zu wenig getrackt und auch nicht so richtig gescheit getrackt
und auch irgendwie nicht ordentlich reported, glaube ich. Und da brauchen wir
auch auf jeden Fall eine richtige Automatisierung dahinter,

Wo ich einfach mal einen Dashboard habe, wo ich dann weiß, bei mir im Operations
Team, alles klar, wir hatten so viele Vertragsunterschlüsse, wir hatten so viele
Kündigungen, das ist aktuell mein Satisfaction Score. Und wenn ich möchte, kann
ich tiefer reingehen und mir die Einzelbewertungen anschauen. Weil dann weiß ich,
wie ich mein Team auch steuern kann und was bei uns auch anfällt an Workload
und alles Mögliche.

Installer-ähnliches Spiel.

Relativ vereinfacht. Der Installer hat gar keinen Bock auf Sprachbot und Chatbot,
weil der ist draußen auf der Baustelle. Der muss instant eine Hotline bekommen in
Echtzeit, ich weiß. Ich meine, Solar Manager, deine Hotline. Vielleicht können wir
uns einfach an dir gucken, oder?

Aber glaubst du wirklich, was passiert, wenn der Installer jetzt sagt?

Wir wollen mal kurz.

Wir müssen irgendwie Onboarding machen und da hat ja auch der Live gesagt, der
hat keinen Bock, einen.

Große Schulungssachen anzugucken, das Ding, was funktioniert, das muss einfach
sein. Deswegen brauchen wir richtig gute Schulungsmaterialien und da habe ich
mir eine Uhr hingemalt, weil wenig Aufwand, Zeit ist für den ultra wichtig, dass es
halt schnell erläuterbar oder schnell greifbar ist. Wer da draußen ist, brauchen wir
eine kompetente Hotline, die auch direkt in Echtzeit erreichbar ist. Deswegen über
Solar Manager. Und ich habe vorhin beim Mittagessen mit Tabea geredet, die hat
dann auch gesagt, ja, wie heißt das, Katrin, hat auch gesagt, die Hotline läuft heiß
bei denen, die telefonieren die ganze Zeit.

Melancholik auf sowas gibt wie einen Installer-Agent, der sich über ein Plugin
einfach dann auf seinem Rechner installiert, wenn der sagt, er macht eine
Installation von dem Solar Manager, und so, dass man einfach sagt, okay, der kann
auch einfach nochmal den Agent rüberjagen lassen, und dann gibt der Agent am
Ende so einen Approve, funktioniert.

Und wenn er Fehler hat, kann man das sagen, das und das. Weil das ist glaube ich
nachher auch das, wo du relativ einfach dieses Thema vielleicht nach hinten
verlagern kannst, wenn du irgendeinen Agent hast.

Und ein Sonderportal hat ja der Max schon aufgegriffen. Ich habe links an die Seite
meine KI-Wünsche hingesetzt. Angefangen beim Agentic Monitoring unten. Das ist
für mich sogar vielleicht das unwichtigste erstmal, weil es mir glaube ich am
komplexesten Mittel der Umsetzung wichtiger geworden ist, dass so ein Agent
einfach hier Learning und Self-Improvement macht und auch automatisiert eine
Doku schreibt.

Damit wir quasi alle Fehler, die kommen und Lösungen immer wieder
dokumentieren, dann zu Support Intelligence und Analytics in mein Leben.

Muster, dass man quasi Muster erkennt und auch einfach merkt: “Hey, ihr kriegt im
Schnitt so viele Anfragen zu Rechnungen und, dann ist einfach unser Dokument
scheiße.” So dass man daraus einfach ableiten kann: “Okay, was ist der Punkt, der
uns am häufigsten beschäftigt? Dann müssen wir da rein.” Das ist das gleiche wie
internationales Workforce Management, dass man so ein bisschen abschätzen
kann, wie Arbeit ist das Team ausgelastet, welche Themen bilden viel Kapazität,
welche nicht.

Ich muss jetzt umdrehen. Ruhig.

Jetzt kommen in meiner wunderschönen Postkarte die ist super.

Im Optimalfall passiert hier gar nichts.

Darf ich ein Foto machen?

So hässlich geworden.

Nein, ist super.

Also hier

Alles das hier brauchen wir nicht, wenn vorne Agentic Monitoring richtig gut
funktioniert.

Schauen wir mal.

Ich habe zwei Cases. Der Endkunde geht ins Portal oder ruft an. Weil wenn der
Endkunde eine E-Mail schreibt, habe ich entschieden, müssen wir ins Portal rufen.
Vereinfacht gesagt hat das Kundenportal eigentlich alles, was wir bereits haben,
also KI-Suche in der App etc. Da ist die Datengrundlage wichtig. Was ich mir hier
auch noch aufgeschrieben habe: Self-Service-Funktion. Weil ich weiß, dass im Team
möchte jemand etwas ändern an den Vertragsdaten und so.

Und wir sind leider abhängig von der Dump.

Und es ist einfach ein 1964

1998 Windows-Systemgefühl.

Also die Frage ist, wie kriegen wir Abhängigkeit zum Dienstleister weg?

Oder vielleicht auch nicht weg, dann haben wir halt auch noch einen manuellen
Schritt, aber das ist so ein bisschen, was ich mir noch gefragt habe. Im
Kundenportal wusste ich nicht, ob wir eins hosten oder ob es über Solar Manager
kommt. Wenn wir Social eine Lösung bekommen über KI etc. Ist ja happy, wenn
nicht, geht es halt hier unten rum über einen „Servicemitarbeiter“. Ich habe es auf
Fragen dargestellt mit Second und Third Level. Hier wieder Learn and Improvement
war mir wichtig. Das gleiche auch aus Zufriedenheitsumfragen, Learn and
Improvement, dass wir dann auch daraus melden: Hey

Eure Kunden beschweren sich immer über das. Das heißt, das sind so neue
Stellschrauben, an denen wir arbeiten müssen.

Und hier so klassische Sachen, wo ich denke, das müsste auch du auf jeden Fall
können. Eine Vorqualifizierung von KI, das ist ein intelligentes Routing, KI-Analyse,
dass man vielleicht schon Zugriff auf Drittsysteme wie Grafana, Solar Manager und
so macht. Vorschläge zur Bearbeitung und Antwortvorschläge. Das muss ein neues
Ticketsystem auf jeden Fall können. Und beim Call ist es eigentlich ähnlich, da
haben wir halt hier den Sprachbot, Sprachagent, der diverse Dinge machen soll.
Aufzeichnung durchsuchen an der Datenbank und da habe ich nur als Limit
hingeschrieben, weil das ja du gesagt hast, Claudia, du legst sofort auf.

Kundennähe wird effizient, aber ich finde Effizienzsteigerung wichtiger als
Kundennähe. Also werden wir nicht so viele.

Ja, ich glaube.

Wenn wir einen guten Bot haben, kann es funktionieren.

Ansonsten ist hier glaube ich aber nichts mehr so dramatisch wichtig. Ich habe mir
nur noch eine Überlegung gemacht: Wenn die Hotline am Sprachagenten nicht
weiterhilft, ist die Frage, ob wir eine Weiterleitung zu einem Servicemitarbeiter
vornehmen oder eine Ansage wie „Dein Ticket ist bei uns eingegangen und wir
melden uns innerhalb von 24 Stunden“ geben.
Da musste dann eigentlich auch der Sprachbot schon verstehen: Hey, Kritikalität, ist
es C1, C2, C3, C4? Und dann muss ich sagen: Okay, ich entscheide mich für
Weiterleitung oder ich entscheide mich für Ende des Anrufs. Aufgezeichnet, Ticket
eingegangen, wir rufen morgen an.

Ja, fertig. Gut.

Nochmal gute Impulse. Ich würde das gerne nochmal wiederholen: Wo ist
eigentlich das Delta, das wir nochmal anschauen? Vielleicht können wir ja an einem
Ergebnis arbeiten und dieses quasi etwas zusammenführen. Das ist eine
Möglichkeit. Es sei denn, wir beide haben gleich nochmal etwas anderes. Aber
zunächst die Gedankenwelt – vielleicht würde ich hier kurz starten wollen. Also was?

Was gehört hier noch dazu? Ich glaube, du hast das soweit abgedeckt.

Das auch. Das Produktschulungsthema ist eine Frage, weil du das zum Beispiel für
den Installer oder auch intern einbringen könntest.

Wir brauchen das auch intern. Bei dem Thema ist ganz wenig Produkt-Know-how
vorhanden.

Das ist unser Support-Agent Summer, das ist es, weil das unser Knowledge Layer ist.

Und ich glaube, dieser Satisfaction-Service.

Ja, das ist super wichtig.

Ja, können wir auch einbauen.

Ja, so ist es.

Bevor du zu Ende gesprochen hast.

Ja, wahrscheinlich.

Wir haben hier diese Feedbacks und NPS-Scores.

Diese Hotline.

Die Hotline für den Endkunden vielleicht noch mal.

Sollen wir Katrin mal steuern? Weil das finde ich.

Da müssen wir.

Da brauchen wir die Katrin. Der Endkunde kann auch eine Solar-Manager-Hotline
nutzen.

Das ist der Installer, Entschuldigung.
Sollen wir schnell?

Ich glaube aber, dass man. Also, dass man das einfach sieht schon mal.

Dass die Hotline hier. Das habe ich mir auch überlegt, ob man die Hotline hier direkt
einbindet. Du brauchst Hilfe, kontaktiere oder so. Zumindest bei der im Store, da
kannst du halt eine Hotline einbetten.

Machen wir das schnell?

Oder nicht? Weil.

Wir sind bei der ersten.

Die fährt heute wieder. Genau.

Die fährt heute wieder? Ja.

Dafür würde ich es nachher wieder.

Für den Store-Day-Sport könnte man die Hotline vergleichen.

Darf ich nur ganz kurz zu diesem Survey?

Ja, genau. Ich würde das gerne in die OKRs mit reinpacken als Größe, als
Messgröße, also nur als Idee.

Die OKRs, Thema, O. K. A. Da ist es schon drin.

Ist mit drin.

Satisfaction ist mit drin. Das wurde abgebildet in dem Workshop, wo die Leads alle
am Ding waren.

Und es ist doch so, dass die KI.

Quasi, wenn die, also na, wenn du über ChatGPT, such mal die und jene Produkte,
dass die genau solche Dinge als Referenz her also nimmt, oder?

Ist doch.

Wie meinst du das?

Da gibt es ja nicht bei Google, du zahlst über Advertisement und SEA, SEO und ist ja
hinfällig, wenn du über den Chat suchst. Wenn Kunden suchen, ich möchte eine
Lösung für bidirektionales Laden, dann sucht die ja anders, bisschen nicht so. Nein,
nur die Frage, weil ich glaube, der Punkt ist super wichtig und dass wir da
deswegen ganz viel drum stricken müssen, um gefunden zu werden.
Ich glaube, das ist nochmal ein tiefes Legenden-Thema. Ich glaube, für diese erste
Lösungsfindung brauchen wir erstmal einige Rahmen.

Das zeigt, dass wir das Team nochmal diskutieren und dann können wir Dinge
ausarbeiten. Und da würde das auch dazu kommen, wie wir das ausarbeiten.

Ich habe aber hier noch ein paar andere Dinge, die ich an diesem Self-Learning gut
finde. Das System macht Vorschläge.

Ja, habe ich hier irgendwo im Installer drin. Genau, hier war Agent Review Battery
Diagnostic drin, habe ich vorher gar nicht gesehen.

Jetzt hab ich gar nicht mehr, damit wir mal alles in einem Rahmen haben.

Nein, wir haben genau

Ohne Witz, also vielleicht kann man nicht mal etwas in der Sektion machen, dass
man sagt, Auslastung oder.

Das habe ich jetzt, wie wir das machen wollen.

Die Frage ist zum Beispiel, momentan haben wir einen Engpass bei den
Installateuren oder bei der Beschaffung von etwas.

Also ich glaube, das ist so ein bisschen so ein Dashboard, dass man sehen kann, wo
sind gerade Engpässe.

Weil da wollen wir ja nicht sagen, wir haben gerade so viel zu tun, sondern die
wollen wir dann in Zukunft beheben.

Mein Gedanke war hinter diesem Dashboard, ich habe es im Installationsprozess
nicht so gesehen. Ich habe es eher so gesehen, weil vorher auf dem O-Ton
irgendjemand kam.

Ja, wenn da was nicht funktioniert. Doch der Fabian Eisenmann hat’s gleich beim
Mittagessen gesagt. Heißt er doch Feisi. Ja, der war’s. Kurz überlegen. Der hat
nämlich beim Mittagessen gesagt, ja gut, die rufen dann halt einfach immer ihren
Installateur an, wenn halt irgendwas nicht geht. Und ich denke mir dann halt, okay,
wenn mich jetzt als Installateur einer anruft, dann muss ich entweder sagen, ich
ziehe mir den Schuh an und dann nutze ich dieses Dashboard und gucke rein und
dann sehe ich, ach ja, hier bei MyOS, das Ding ist ja offline. So, und das war
eigentlich so ein bisschen mein Gedanke, aber natürlich brauchst du dieses
Installations-Dashboard primär erstmal für die Installation.

Dass du dann halt sehen kannst, dass ihr das Ding online seht, es sendet Daten und
es funktioniert damit.
Ach so, das war ich gerade. Ach so, da warst du. Ah, ich wollte gerade etwas drüber
sagen. Wie können wir unsere Ressourcen? Genau, das war für meine Mitarbeiter.

Das heißt, das ist bei TMH, oder die Überlegung ist, ob wir nochmal ein Feld dazu
machen, ein Tab für den Support.

Ob das noch mal so ein eigenes Ding ist.

Das, was du jetzt hier gezeichnet hast, ob das noch mal ein eigenes Dashboard ist

Wäre jetzt die Frage.

Du hast jetzt hier oben, wenn du nochmal schaust, gehen wir nach oben.

Du hast ja jetzt hier.

Customer Installer, TMH Cockpit. Und jetzt könnte man hier zum Beispiel noch mal
Support daneben machen, wo du solche Sachen einfach verstehen kannst.

Du kannst quasi sehen, wie viele Anfragen es gibt und welche Themen häufig
kommen. Wie hoch ist die Auslastung? Welche Themen treiben uns aktuell um? Wie
ist unsere Bearbeitungszeit? Also wirklich so ein Reporting-Dashboard.

Aber auch so ein bisschen im Cockpit drin, oder? Warum soll das ein eigenes Ding
sein?

Weil die Idee hier sehr spezifisch ist

Was hier steht: Star Network NPS, Customer NPS, ist geil. Ja, Customer Install.

Müssen wir jetzt nicht lösen

Nein, ich kann nicht nur.

Aber wo ist hier zum Beispiel bei dir Workforce Management?

Ist ja nicht drin, aber für mich, wenn wir sagen, wir wollen ein Thema TMH-Cockpit
bauen, wo wir eine Übersicht erhalten über unsere Kunden und was passiert,
würde für mich da auch drin sein. Haben wir gerade so viele Supportanfragen und
kriegen die nicht beantwortet, also irgendwie so ein Trend.

Ich habe so ein Ja. Ich sehe es nur aus einer Perspektive, weil wenn ich jetzt
überlege, jemand aus meinem Team oder so, oder irgendjemand aus dem Support
arbeitet, dann ist da drin und bearbeitet wirklich auch Anfragen, guckt okay, jetzt
muss ich hier auf MyOS, das Ding ist offline, hat die und die Daten, ich gehe in die
Datenanalyse.

Ich persönlich werde in Einzelfällen auch mal ein Ticket bearbeiten, sicherlich in der
Vertretung oder so.
Oder wenn die Hütte brennt. Aber ich gucke primär nur auf solche Kennzahlen, wie
läuft’s, wie ausgelastet wir sind.

Okay, generell.

Dann ist halt die Frage, ich will nicht diese ganzen Kleinvieh-Sachen sehen. Ich will
eher ein Gesamtbild, wie es läuft, wo wir stehen, wie wir uns entwickeln, was uns
beschäftigt. Aber meine Mitarbeiter interessiert es unter Umständen nicht. O. K. Ja,
weil diese vielleicht nicht so kennzahlengetrieben sind wie unter Umständen nicht.

Gibt es denn eine Resolution? Was ist unsere Resolution?

Also, was ist unsere Entscheidung jetzt für die, einfach nur für die nächsten?

Warum ändern wir da jetzt noch was oder reicht das erstmal? Und deswegen
machen wir noch mal separat mit oder tun wir es jetzt einbauen?

Genau, Max, brauchst ja schon einen.

K. Hast du Klarheit, Max?

Perfekt.

Open Code.

Das ist so wie Cloud coden

Dass man nicht Cloud nutzen muss.

Was genau ist dein Job bei Thema, Max?

Das frage ich mich auch manchmal.

Oder eigentlich jeden Tag.

Machen wir jetzt einen Cut? Haben wir das verarbeitet? Andre, magst du dabei?

Ich habe nur eine Kleinigkeit. Da müsste ich kurz heran.

Dann nehme ich deinen Platz ein.

Mitnehmen.

So, ist ja cool.

Ich habe das Thema einfach nochmal aufgegriffen, wie ich es vorhin schon erwähnt
habe, also Prozess-Effizienz und habe da das eine Beispiel bereits vorhin aus der
Runde aufgegriffen.

Prozesseffizienz im Sinne von, wo sehen wir eigentlich jetzt schon
Dass wir einfach zu langsam unterwegs sind

Auch in der gesamten Customer Journey.

Genau, und da gibt es mehrere Ansatzpunkte. Ich habe jetzt nur den einen mal
rausgegriffen, der ist relativ simpel.

Unser Bildschirmfenster kann entweder vollständig synchronisieren oder.

So, ja, weiter.

Dann sehe ich es bei mir eben auch noch, genau.

Ja, du musst es rüberziehen.

Ja, logisch.

Auch relativ unspektakulär, ich habe ja gesagt, es geht mir im Prinzip zum einen um
das Thema, wo man Prozesse parallelisieren kann, und da gibt es meines Erachtens
schon durchaus griffige und relativ einfache Themen. Man sieht es auch da, also
relativ simpel dargestellt, wo ich jetzt sage, ich beginne am Anfang irgendwo in
meinem Prozess.

Der Installationspartner stellt sein Angebot vor und dann kommt der Stein weiter
ins Rollen, im Sinne von.

Ich habe meinen VNB-Prozess. SmartMeter haben wir ja als Schlagwort schon ein
paar Mal gehört. Das sind jetzt mal sehr vereinfacht die Customer Journey Points,
die wir irgendwo auch in einer ähnlichen Formulierung kennen.

Ganz simplifiziert dargestellt. Und ich denke, wenn man an einzelnen Stellen
hergehen und das ist für mich so ein Beispiel jetzt hier mal mit dem SmartMeter
Prozess, dass wir das eben.

Ich kann nicht sagen, das ist ein Prozess.

Genau, es ist manchmal darum, wo du die berühmten Low Hanging Fruits findest,
die so offensichtlich sind und die wir vielleicht einfach mitnehmen sollten. Sicherlich
vereinfacht dargestellt, aber im Grunde genommen können wir bei der Geschichte,
wenn wir den Prozess von einem rein sequenziellen an einer oder anderen Stelle in
den parallelen Prozess überführen.

Meines Erachtens auf einen Schlag eben hier mal sechs Wochen in so einer
Customer Journey mitnehmen, was ja relativ viel ist. Vielleicht tun es andere schon,
mag sein, kann ich sagen. Also das wäre so der eine Gedanke hier zu sagen, wie
kann man das Thema Smart Meter Prozess nicht hinten ranhängen, sondern
einfach parallel anschubsen, wie es hier eben drinsteht. Hätte auch den Vorteil,
dass wir hinten raus, denke ich mal, wenn wir da unseren Smart Meter Partner vor
Ort haben, der macht ja schon mal dann ein paar Tests, der wird dann auch
feststellen, habe ich vielleicht ein Empfangsproblem. sollte in wenigen Fällen der
Fall sein,

Aber lass es irgendwie ein,25%, dann hätten wir das schon irgendwie
mitgenommen und hätten da letztlich auch so einen gewissen Quality Check.
Genau und also wie gesagt, Zeitersparnis ist für mich der Hauptaspekt. Kostenrisiko
hab ich jetzt aus meiner Sicht ehrlich gesagt nichts gesehen, wir müssen aber
hergehen und natürlich mit den Installern reden, weil wir sagen, wir wollen auf den
WMSB setzen und haben da ganz klar meterified, zumindest für unsere OEM
Prozesse. Ich habe noch immer so eine gewisse OEM Brille auf,

Wir haben hier den ganzen Prozess bei uns. Jetzt bringt man den
Installationspartner herein, wo wir sagen, das soll weitestgehend selbstständig
erfolgen.

Aber der muss natürlich bei dieser WMSB-Idee logischerweise mitspielen, sollte er
auch tun.

Dann kann man vielleicht noch ein paar kommunikative Dinge.

Zwischen WMSB und dem Installationspartner und ich glaube man sollte über
vielleicht ein paar Unsicherheiten, die immer noch da sein können, sowie die Art
und Weise, wie wir parallel Prozesse anstoßen, den Kunden mitnehmen, dass er
weiß, du kannst dich natürlich für einen sturen sequenziellen Prozess entscheiden,
weil ich erstmal überall einen Check dran haben will.

Je nach Typ oder wir machen eben.

Wir schießen parallel los.

Aber so ist das nicht gut.

Auch glaube ich, dass es eine gute Metapher für intern ist. Wo kann ich Dinge
parallelisieren und dann für die Visualisierung nutzen.

Ja, dann schauen wir mal, ob da etwas Wesentliches noch drin ist.

Was wir brauchen. Nein, ich glaube nicht, das ist im Prinzip genau.

Es können natürlich Dinge geben, bei denen man sagt, ich habe vielleicht eher ein
Tennisproblem, was der WMSB auch nicht beseitigen kann. Und dann hast du
letztlich einen Stopp eines gesamten Prozesses und im schlimmsten Fall einen
Smart Meter dort, den er für eine BD-Wallbox nicht nutzen kann. Aber ich glaube,
die Wahrscheinlichkeit ist mittlerweile sehr überschaubar.

Kannst du mal erklären
Welche Rollen stoßen den VNB-Prozess und den Smart-Meter-Prozess an?

Brauchen wir das jetzt?

Ja, weil es ein riesiger Unterschied ist.

Der VNB-Prozess ist immer Sache des Installateurs, egal ob wir eine OEM-Journey
mit VW oder Mercedes haben oder ob wir, sag ich mal, das in den Installer Sales
Kennel geben. Das liegt immer beim Installationspartner.

Und der WMSB ist ja eine Entscheidung. Also, wenn du jetzt, sagen wir mal, eine BI-
Station beantragst beim Netzbetreiber, beantragst du damit normalerweise auch
gleich die Zählersetzung oder den Zählertausch.

Und das läuft eigentlich auch über einen Portalvorgang.

Mal vereinfacht ausgedrückt. Und da würdest du dann als Installationspartner
sagen, in Abstimmung mit dem Kunden, der muss ja sagen, ich will einen WMSB-
Prozess, dass der in dem Antragsprozess sagt, jawohl, ich brauche einen Zähler
ausgetauscht, aber eben als WMSB. Und dann läuft es.

Genau, nur deswegen, weil man gerade so unter die Aussagen kommt, wer es denn
eigentlich anstößt, und das Thema finde ich persönlich muss geklärt werden.

Wie meinst du, was anstößt?

Ob es der Installateur oder ob man das Vertrauen

Dass der Installateur meint, der Dateienetzbetreiber sei dafür verantwortlich.

Nein, der Installateur, den Vermieter beim Einbau oder wie du gesagt hast, Zähler
setzen oder dass wir das quasi als Checkpunkt auf jeden Fall mit drin haben, weil
diese Journey sonst nicht funktioniert. Also hundertprozentig nicht. Es war ja auch,
was gestern Herr Live gesagt hat, dass SpotMyEnergy sich um Zähler-Beantragung
und Tarif und Sätzen kümmert. Sie machen da auch gar nichts mehr.

Da macht der Installateur die Video-Wallbox und den ganzen Energieteil. Und den
Zähler brauchst du ja nicht, um das E-Auto zu laden. Da brauchst du gar nicht.

Nur für unser Produkt brauchen wir das.

Da hatte ich ja schon mal gesagt

Was fehlt uns heute eigentlich? Und das ist ja so ein Punkt, wir müssen noch mal
genau auf die Journey schauen. Dann nein, also das müssen wir jetzt im Nachgang
machen, nicht jetzt bei der, sondern wir müssen noch mal genau schauen, ob wir
überall gute Antworten haben. Ist das klar?
Und zum Beispiel sagt hier, man kriegt keine Flexibilitätsvergütung und dann
kommt Ovo, da kann man die Miete abrechnen. Also jetzt mal nur, völlig.

Alles selber durchgemacht

Aber die späteren Informationen zu Energievertrag oder so etwas, das kann
natürlich erst logischerweise gehen, wenn das mal wieder da ist, da muss man den
Austausch in der Journey sichern.

Ich habe auch nicht gelacht

Anregend, weil ich dieses WMB-Thema von Wehne immer höre und alles ist das E.

Moment, wir sind in der Testbase drin und dann kommst du mit einer gewissen
Erfahrung dahin, warum wir es machen.

Zuerst war es ein täglicher Prozess, daher sequenziell.

Aber ich find’s gut, weil allein wenn man von 22 Wochen dann irgendwie 6 Wochen
einspart, ich find, das ist halt in Richtung Kunde ultra wichtig. Weil es dauert eh
immer alles so lange, was du mit dem Elektroinstallateur oder mit jedem
Handwerker machst und das ist einfach ultra wichtig, je schneller wir da sind.

Okay, wir kommen gleich nochmal da zurück, ne? Also, weil ich schau so 'n bisschen
auf die Uhr, das ist auch nicht schlimm. Wir sind jetzt 'n bisschen, wir haben dann
morgen den ganzen Tag Zeit, da in die Tiefe zu gehen, ne? Aber jetzt will ich, ich hab
viel komplizierter gedacht als ihr und das find ich auch sehr gut, ne? Weil ich, ich
würde jetzt erstmal mit dem gehen, was wir so besprochen haben. Das ist eher so
'n Ausblick, so 'n bisschen, ne? Und zwar hab ich mir noch mal Gedanken gemacht,
ne, auf dieser Journey, ne, die wir so haben hier.

Was sind da eigentlich diese Capabilities, die ich an jeder Stelle brauche, damit ich
das erfüllen kann? Zum Beispiel hier vorne. So ein erster Impuls wird neugierig
erkannt. Da kann ich dann hingehen und fragen, was ich da eigentlich brauche. Ich
brauche zum Beispiel so 'n Installateur Zwilling.

Damit ich weiß, also bei gerade bei der Awareness für den Installateur, wer ist denn
das eigentlich und was weiß ich denn schon über den? Was hat der für Fähigkeiten
oder so, ne? Wie gesagt, das ist jetzt 'ne langfristige Denke, die ich da angesetzt
hab. Ne, oder ich muss Co-branded Content erzeugen, vielleicht zusammen mit
dem Installateur zusammen, ne? Oder ich muss die Eingangskanäle, also Türen und
Kanäle heißt Eingangstor, steuern, oder ich muss quasi die O. Partner da mit
reinbringen als Impuls, E. M.

Ne? Und da hab ich dann immer gedacht, haben wir schon so eine Fähigkeit, zum
Beispiel Co-branded Content zu erzeugen, kann man draufklicken und da könnten
wir jetzt sagen, das haben wir schon, weil ihr gesagt habt, brauchen wir gar nicht.
Oder wir können sagen, wir müssen das noch mal optimieren, oder wir haben das
noch gar nicht.

Nein, wir müssen erst mal sowas aufbauen. Ich habe mir jetzt ein System
geschaffen mit dem Agenten über alles, wo wir schon Dinge haben und wo wir
noch Lücken haben oder Anpassungsbedarf, damit wir uns vorbereiten können auf
diese Journey, die wir nachher gemeinsam entwickeln.

Ich weiß nicht, ob ich jeden Punkt verstanden habe. Es bezieht sich auf die
Perspektive in Richtung Co-branded Content und in Richtung Installateur.

Ja, der Content habe ich ja genau, das ist etwas, was ich mit dem Installateur
erzeuge, aber das geht dann später zum Kunden, ne?

Also das ist ja immer so ein bisschen 'ne Mischung.

Die Frage, was der Installateur dabei hilft.

Genau. Und dann habe ich das noch mal weitergeführt. Das geht dann weiter
Richtung Capabilities. Nein, hier sieht man das noch mal gelistet, ne?

Was hab ich denn so, erst der Impuls und so weiter, ne? Und was brauch ich da und
wo hab ich Dinge? Das ist eine Landkarte, wenn ich sie sehe, wo hab ich überall
noch rote Dots, wo ich noch gar nichts habe, oder grüne Dots, wo ich schon Dinge
erledigt habe, ne? Dass wir mal sehen, wo ich denn eigentlich Lücken habe zu dem
Prozess. Das ist jetzt viel zu kompliziert hier, deswegen lasst euch nicht.

Ja, aber es hat 'ne Ganzheitlichkeit halt und es hat 'ne Ganzheitlichkeit.

Ja, das ist nochmal eine Ebene, die Frage, ob wir das alles jetzt heben können,
müssen wir dann mal gucken. Genau, und dann gibt es hier nochmal das Thema K.
Potenzial, in welchen Bereichen hab ich denn K. I.

KI-Potenzial drin?

Genau, damit höre ich auch auf, weil da steckt noch ganz viel dahinter, aber.

Das ist diese ganzheitliche Sicht darauf, wo wir Gaps haben und wie ich die
eigentlich füllen kann.

Nein, und das wahrscheinlich müssen wir das ja machen, die Woche, damit wir
wissen

Woran müssen wir eigentlich arbeiten? Oder ihr sagt, nein, wir wollen nicht so tief
in die Operations einsteigen, weil heute funktioniert es ja irgendwie, kann auch
sein, ne, und wir konzentrieren uns jetzt lieber auf diese Journeys richtig zu kriegen
und sagen einfach intern, ne, das müssen wir nachher im Plenum dann diskutieren.
Das sind auch zwei verschiedene Übungen.

Zwei verschiedene Übungen.

Da müssen wir beides machen, weil wir auf jeden Fall eine Capability Map aus allen
Prozessen in der Firma benötigen, um überhaupt sowas machen zu können, weil
ich glaube, das sind ein riesiges Thema in der Zukunft. Die Frage ist, wie relevant es
jetzt für das HEMS-Produkt ist.

Genau. Das ist grundsätzlich super wichtig für TMH, für TMHE.

Gerade bei TMHE sind diese Produkte alle so komplex.

Wir sollten dies mit jedem Team einmal zwei Tage machen, um wirklich eine
komplette.

Genau, ich habe es eben auch schon wieder geschrieben, was wir wollen. Aber ich
glaube, jetzt für das HEMS-Produkt ist es, glaube ich, ein Leben mit zu.

Das war auch mein Gefühl, deswegen war ich froh, dass ihr da wart, weil ich dachte,
das ist ein großer Hub hier.

Ja, voll, echt, also haben wir einen Unternehmenszugriff drauf, das hast du damit
abgelegt.

Natürlich, ich glaube

Es muss, glaub ich, auch 'n bisschen, ich hatte auch noch 'ne, ja, also das letzte ist

Es gibt ein K. I. Transformationsteam, ne, ihr macht ein eigenes Team, was Leuten
hilft, ne, wie zum Beispiel im Customer Support oder jetzt in der

Das denen hilft, das zu identifizieren, Potenziale zu heben.

Das ist aus meiner Sicht wirklich ein absolutes Muss

Beitreten. Bitte, wir machen genau das.

Ein Stück macht er da.

Ich weiß nicht, ob ich die aktuelle Zeit will.

Das haben wir alle

Das heißt, du hast immer

Du hast nicht nur ein zentrales Team, sondern du brauchst auch immer den
Businessbereich dazu, damit es zusammenarbeitet. Das ist die Voraussetzung.

Das, was wir in unserem Bereich machen, ist ja gerne, Max.
Das sind die O. K.

KI-Champions, das ist immer.

Jetzt treffen wir uns in zehn Minuten mit den anderen Teams.

Da ist halt nur die Frage, ob die Ressourcen, die wir im Moment darauf abstellen,
auch wirklich genügen. Da habe ich gewisse Zweifel, weil ihr schon seid und im
Grunde genommen braucht man ja wirklich ein Team, das von Abteilung zu
Abteilung wandert und sich immer die Prio 1 Themen unter den Nagel reißt. Und
ich vermute, ich könnte euch wahrscheinlich duplizieren.

Um das abzugreifen.

TMH arbeitet mit Studis, Praktikanten oder Studenten, weil es ja ultrafähige
Informatikstudenten gibt, die alles machen können.

Ja, will ich machen.

Das ist gerade Priorisierung

Wo wir wissen

Viele mehr Ressourcen

Wenn du da noch mal zurückgehst auf die andere Darstellung, hast du das K. I.
Potenzial über den Prozess hinweg dargestellt, ne? Ja, ich hab jetzt
interessanterweise nirgendwo 0,5 oder 1 oder sowas wahrgenommen, ich muss
noch mal die Skala durchlesen.

Ich meine, das ist ja durchaus eine Experteneinschätzung. Das ist vielleicht jetzt
noch nicht validiert, indem wir alle durch diese Prozesse gegangen sind. Wir sehen
es genauso, das wäre sicherlich noch mal spannend.

Gar nicht auf dem Millimeterpapier, sondern Einschätzung. Und dann bin ich relativ
schnell bei dem Punkt, denk ich mal, dass wir eigentlich so ein Team, so eine
Teamerweiterung irgendwie brauchen und das eher heute als morgen. Die K.

Wird jetzt noch mal intelligenter werden und zwar sehr schnell, und dann kommt
man gar nicht mehr umhin.

Kommt sie jetzt schon nicht klar, aber das ist einfach und du hast auch, denk ich
mal, ihr habt ja schon in eurem Team, ne, also ich hatte ja vorhin auch mit Thomas
gesprochen, die wissen das schon, ne, die, die kommen dahin zu sagen, O. K. wir
müssen uns, das ist eine Veränderung jetzt, die stattfindet, ne, in der Gesellschaft,

Nein, aber ich glaube, wir brauchen trotzdem diese Kampfdauer, was du innerhalb
der Bandbreite des Wissens mit KI-Tools umgehen willst. Da bin ich sicherlich eher
im hinteren Tritt, logischerweise ziemlich weit, und du musst sie trotzdem.

Ja.

Okay. Was machen wir jetzt gleich im großen Plenum?

Wir haben ungefähr zehn Minuten Zeit, acht Minuten Zeit. Ich würde sagen, wir
zeigen deine Lösung.

Ich sage, wir haben da alle deine.

Klar, haben wir alle.

Du hast mal auf meine. Du hast mal reingeschaut entwickelt. Das einzige Problem
ist, ich habe um 15 Uhr kurz einen Sales Call mit Slack.

Es startet eh das Customer Team, dann ist ein Installer.

Nee, es startet das Produkt. Team zuerst.

Das ist super.

K. Ich kläre das mal kurz

Was ich mitgemacht habe, also Overview, da habe ich jetzt nicht, aber doch, also
Self-Service haben wir als Principal hinzugefügt.

Da ist alles richtig gleich. Dann bei Architecture habe ich noch den Inbound Support
Channel Autopilot Hotline hinzugefügt für End Customer Uninstaller.

Genau, beim Customer haben wir den Feedback Score, man kann die Contracts
bearbeiten, so ein bisschen Troubleshooting Guide und den direkt ‘Get Help’ Button,
Send Ticket, blabla, ich brauche Hilfe.

Idealerweise dann natürlich bereits durch den Agenten ausgefüllt.

Genau, überall, wo dieses Icon ist, ist es dann Agentic.

Das mir dann agentic-mäßig beantwortet wird.

Ja, die Idee ist, ich sehe jetzt, etwas ist rot, klicke auf ‘Get Help’ und es wird direkt so,
guck mal hier, das ist rot, weil man dann direkt das behandelt. Idealerweise braucht
man das vielleicht gar nicht, sondern es gibt eine Antwort, aber das sieht man
dann. Genau, bei Installer habe ich die Solar Manager Hotline hinzugefügt, den
‘Getting Started’ Guide, wo man sich durchklicken kann, der ist dann erklärt.

Was wir so brauchen. Also einfach nur die Idee.

Ich habe die Customer Journey hinzugefügt mit parallelen Schritten und einmal
Smart Meter VMB Prozess.
Ja, nein, ich habe nur Smart Meter VMB hinzugefügt, schnell, mit geblockt und auch
dann hier zum Beispiel Agentic. Okay, der Grid Rider wartet auf den Sign
Commission Report, applaudiert das Sign bla, deswegen ist VMB geblockt. Gut.

Natürlich ist alles nur Demo-Content, aber ja. Ach so.

Genau, funktioniert das nicht.

Genau, und dann kann man immer direkt sagen: Escalate an Team H, dass man halt
direkt weiß, okay, hier kann ich, ich soll da nicht weiter.

Team H, Cockpit

Haben wir das auch drin stehen, dass die auch dann überall wissen, wo es geblockt
ist und nicht?

Diese Tensionen sind dann so etwas wie Fehler, weiß das, was? Genau, irgendwo

Wo wir es machen müssen, können wir uns dann ja ausdenken.

Hier bloß dann den Fleet Assistant und Support Assistant. Je nachdem, wo Fehler
sind, kann man aber auch noch mal rumrücken. Dann das Management.

Okay. Fleet Assistant?

Support Assistant ist eher okay für den einen Kunden und das ist eher so. Wir
haben irgendwie ein Problem mit unserem ganzen Ding. Okay. Irgendwie sind alle
Charts ein Problem. Genau, alle Charts sind auch O.

K. Vielleicht muss man es auch nicht. O. K. Verstanden, alles geteilt.

Nur Verständnis.

Genau, Management, K.

B. R. Der Spot im Endeffekt machen wir kurz 'n Readball Pass und du stellst es gleich
dann noch mal vor dem Team und wir machen nur das und den Rest machen wir
auf der Tonspur. Sagen, wir haben uns auch Gedanken gemacht zu den End-to-end
Prozessen, ne, aber wir haben das Gefühl, das ist jetzt zu viel, ne, alles zu
identifizieren und so. Das ist nicht. Wir konzentrieren uns jetzt auf unser Produkt.

Nein, aber wir haben da einen Ausblick, ja, den werden wir auch nicht zeigen. Aber
es sei denn, wir kommen die nächsten Tage noch mal dazu, dann gehen wir halt in
die Parallelisierung. Hast du ja, kannst du vielleicht einfach erwähnen.

Dass wir dann darüber auch zusammen einfach sagen, zum Beispiel

Ich habe jetzt einfach nur versucht
Alles, was wir gesagt haben, so reinzubringen

Was sagt ihr

Noch eine Pause, macht es doch

Macht es dann auch Sinn
