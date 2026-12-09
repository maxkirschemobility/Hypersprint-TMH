---
type: source
id: 20261023-quelle-tech-absprache
owner: tech-foundation
author: "agent:claude (Übertrag aus dem Wiki, Käthe)"
created: 2026-12-04
origin: transkript
date: 2026-10-23
sprint-tag: vorbereitung
original: "26-10-23-tech_absprache-transkript.md"
---

<!-- Rohmaterial unverändert (Übertrag aus dem Wiki). Nicht interpretieren. Zusammenfassung: siehe 70-wiki. -->

hyperSPRINT Tech Absprache-20261023_131731-Meeting Transcript
October 23, 2026, 11:17AM
45m 24s

Käthe Fellgiebel started transcription

Valentin Kunkel   0:03
Genau, also die Kette ist von die Terratec. Das hat der gerade eben, glaube ich, schon geklärt. Warum sitzen wir zusammen mit die Terratec? Weil wir uns überlegt haben, dass wir gerne gemeinsam mit die Terratec einen Hypersprint machen wollen würden.
Hypersprint ist 'n Format, das Meternatec weiterentwickelt hat, basierend auf den Google Design Sprints, glaub ich, heißen oder nur Google Sprints, Venture Sprints, O. K., fast. Einfach noch mal quasi das, was die damals in einer sehr analogen Form und noch vorgeschlagen haben, mit da können wir PowerPoint Slides

Käthe Fellgiebel   0:27
Venture Sprints, genau.

Valentin Kunkel   0:38
Optimierte Effektprodukte bauen oder ähnliches einfach noch mal mit einem Riesenfaktor AI geboostet, aber auch einfach vom Ansatz ein bisschen erweitert und unser Ziel ist es, damit unseren Go to Market von unserer ganzen HGI Produkt oder EOND.
Produktpalettenerweiterung, je nachdem, wie er es bezeichnen möchte, zu vertesten, 'n gutes Stück voranzubringen, Wissen danach, bei meiner Traumwelt, wissen wir danach, was wir genau machen wollen und haben zumindest 'ne Entscheidung getroffen, ob es dann wirklich funktioniert für Kunde.
werden wir dann sehen, Frau Kunde. Aber wir haben zumindest alles getan in einer sehr kondensierten Form, damit wir 'ne möglichst hohe Sicherheit gefunden haben bis dahin. Und um das Ganze zu tun, um dann auch entsprechendes Setup zu haben, dass wir vielleicht auch Ergebnisse danach wieder von verwenden können, also
Beispiele sind da jetzt irgendwie so, wir entwickeln und du korrigierst mich jetzt gerne, wenn ich sag zum Beispiel irgendwie Kundenmodelle von die wir dann KI mäßig befragen können in Zukunft oder ähnlichem. Handel rauskommen oder ähnlichem, aber auf jeden Fall in einem Setup, dass wir es gerne weiter verwenden wollen würden.
Und wenn wir es weiter verwenden wollen würden, ist natürlich doof, wenn es gekapselt bei Eteratec liegt, sondern besser, wenn das irgendwie in einer Form ist, dass wir es auch wirklich nutzen können und auch in der Vorbereitung nutzen können.

Käthe Fellgiebel   1:54
Mein, der ganze Code, der da entsteht, gehört natürlich eh euch. Die Frage ist nur, habt ihr Lust, dass wir es direkt bei euch betreiben oder sollen wir das bei uns hochziehen? Das würden wir nämlich tun in diesem Hypersprint und dann müsstet ihr es eventuell migrieren, wenn ihr das wollt. Meistens ist das Interesse danach schon da, wenn man irgendwas hat, was man halt schon irgendwie gut produktiv zeigen kann.

Valentin Kunkel   1:58
Genau.

Käthe Fellgiebel   2:14
Aber es ist auch je nach Kunde total unterschiedlich. Wir sind manchmal bei Konzernen und ich weiß nicht, ob ihr das live kennt, aber es ist meistens so, dass es dann sehr lange dauert, bis man zu irgendwas dann kommt und man braucht erst mal AD, damit man da auf irgendwas hinzugefügt werden kann. Ich weiß aber, dass es bei euch anders ist.
Und deswegen komme ich jetzt mit einer ganzen Latte an Fragen, die ja auch schon im Termin stehen. Und dann schauen wir mal, was ihr überhaupt davon wollt, weil wir können es ja auch bei uns betreiben und genau.

Max Kirschning   2:41
Ich hab auf jeden Fall noch einige Fragezeichen, was wir überhaupt machen wollen. Das hab ich noch nicht jetzt so, also ich hab grad verstanden, O. K., es geht irgendwie 'n bisschen um so Kundenbefragung, aber ich bin noch irgendwie gerade sehr, ich weiß nicht, Max, ob das bei dir aus ist, ich bin grad noch 'n bisschen

Valentin Kunkel   2:52
Mhm.

Käthe Fellgiebel   2:55
Ja, Valentin erzählt, glaube ich, besser zum Hintergrund.

Valentin Kunkel   2:56
Ja.

Max Faßbender   2:56
Ja, manche von den Fragen.
Manche von den Fragen in dem Termin haben eine Richtung suggeriert und das, was Valentin sagt, ist für mich ein bisschen eine andere, aber vielleicht kriegen wir das gleich zusammen, wenn wir durch die Fragen gehen.

Valentin Kunkel   3:12
Genau, also was, was wollen wir da im Endeffekt machen und ich weiß gar nicht, ob ich der Bessere bin, das sozusagen. Also, ihr, ihr wisst ja, unsere ganzen Ambitionen rund um Produkterweiterung und eine der großen Herausforderungen, die wir haben, ist ja, wie bauen wir dieses Produkt?

Max Kirschning   3:24
Mhm.

Valentin Kunkel   3:29
nicht technisch, weil ich euch und und eure ganzen Kollegen oder auch unserem Produkt voll und ganz zutrau, dass wir da 'ne coole technische Lösung hinstellen können mit all den ganzen Dingen, sondern auch ganz viel O. K., wie machen wir das jetzt so für Kunde, dass der Kunde das voller Begeisterung greift?

Max Kirschning   3:40
Mhm.

Valentin Kunkel   3:47
nimmt und umsetzt. Und mit diesem Google Design Sprint ist es 'ne sehr oder 'ne Venture Sprint, Entschuldigung, schon wieder irgendwo hat sich das bei mir aber eingeprägt. Weiß nicht warum, wahrscheinlich 'ne schlechte Übersetzung vom Originalbuch.

Max Kirschning   3:50
Mhm.

Käthe Fellgiebel   3:54
Was?
Ist ja auch egal. Das stimmt.

Valentin Kunkel   4:04
Auf einmal mit dem Spind.

Käthe Fellgiebel   4:05
Mhm.

Valentin Kunkel   4:06
Noch nicht gehypert. Quasi ist eigentlich eine Methodik, wie du halt eine sehr konkrete Fragestellung in einer kondensierten Zeit, nämlich in einer Woche.
Die Fragestellung zuerst, die Mark scannst, an potenziellen Lösungen arbeitest, Lösungen prototypst, prototypst und anschließend noch vertestest und ein Entscheidungsgremium am Ende nochmal so her und das dem glauben wir jetzt auch allen Tests und wir gehen ab morgen mit unserer neuen Erkenntnis in die nächste Woche.

Max Kirschning   4:28
Mhm.

Valentin Kunkel   4:36
Und das Ganze kannst du natürlich, wenn du da alte Welt, also das sind noch Zeiten von, da schreiben sie dann vor. Am besten hast du zwei Whiteboards, die stehen da links und da stellt sich dann der hin und Ähnliches ist so geschrieben als das Originalbuch.

Max Kirschning   4:47
Mhm.

Valentin Kunkel   4:48
kann man das natürlich jetzt da in A. I. Zeitalter ungefähr, wir wollen nicht die Zeit raffen, weil ich glaub der Denkprozess dahinter braucht noch, aber das sowohl Input, der verarbeitet werden kann, wie auch Outcome, der erzeugt werden kann.

Max Kirschning   5:04
Mhm.

Valentin Kunkel   5:05
Kann natürlich mega geboostet werden, wenn wir ein Setup haben, und das heißt,
Du kannst dann im Endeffekt durch Modelle, die wir jetzt dann aufsetzen, und dann wirklich einen aus den ganzen Inputs ein vernünftiges Kunden in unserem Fall ist wahrscheinlich ein Kundenmodell zu bauen, aber vielleicht auch ein anderes Modell, das du halt nutzen kannst, wenn du eine andere Fragestellung stellst oder sich unsere Fragestellung noch mal abweichen soll der nächsten 4 Wochen.
Möchte jetzt gar nicht mich zu hart schon festlegen, ähm, bisschen dann zu du hast.
Genau, also da, dass diese ganzen Sachen wiederverwendbar sind, aber auch eben die Prototypen noch gleich wieder bei uns leben können und die wir vertestet haben, sie noch mal vielleicht, sag ich jetzt mal, nachdem wir 500 Kunden und Agente-Kunden gefragt haben, müssen wir vielleicht auch noch die 2 wichtigen Stakeholder im Unternehmen abholen, die vielleicht auch noch wichtig sind und nicht gekommen sind.
Bisschen so, dass du das natürlich auch weiterentwickeln kannst, sondern die nächste Fragestellung darauf aufzusetzen.

Max Kirschning   5:56
Mhm.

Valentin Kunkel   5:56
Und genau, ich glaube auch, dass nicht alle Fragen von Cades dafür waren, zwingend erfolgreich sind, aber ich glaube, wir machen gerade noch bewusst 'n bisschen weiter auf, um einfach mal den O. K., das ist jetzt da die Grundfrage und schauen wir mal, was wir davon überhaupt nutzen könnten und was wir davon brauchen oder wenn wir es nicht nutzen können, auch O. K. ist, wenn wir es nicht nutzen können, auch
In Ordnung.
So, ich hoffe, ich habe es richtig zusammengefasst. Eine Ebene tiefer und Max hat dir ein bisschen geholfen, besser zu verstehen, wo wir hinwollen.

Max Kirschning   6:22
Ja, ja, auf jeden Fall. Ich bin weiß jetzt wo, also ja.

Käthe Fellgiebel   6:27
Manchmal arbeiten wir 3 Tage sehr konzentriert nur und dann weiß man meistens schon, wo man ungefähr hinkommen möchte, was die technische Lösung ist. In dem Fall haben wir relativ breite Herangehensweise, mit halt dieses B-to-C-Offering ready zu machen. Und man kennt es ja, wenn man irgendwie in der Theorie dann drüber redet, was

Max Kirschning   6:27
Mhm.
Mhm.

Käthe Fellgiebel   6:43
dieses Overing irgendwie können soll, kann man sich schnell verrennen und deswegen, ich glaube, ich bin auch momentan der einzige Builder, der dabei ist. Also Stand jetzt, das heißt, unfassbar viel werden wir eh nicht produzieren, aber dann kann man halt gleich mal was sehen und sagen, so ah nee, so habe ich es mir gar nicht vorgestellt, da muss der Kunde viel mehr durchgeleitet werden und so weiter.

Max Kirschning   7:00
Mhm.

Käthe Fellgiebel   7:03
Genau.
Oh ja, beider Hintergrund ist wahrscheinlich irgendwie Operations oder seid ihr beide einfach Techies, Entwickler bei T. H.?

Max Kirschning   7:05
Mhm.
Ich habe von euch gemacht, genau also.

Valentin Kunkel   7:13
Yeah.

Max Faßbender   7:14
Yeah.

Valentin Kunkel   7:15
Also oder Zweiteres.

Max Faßbender   7:19
Genau, also Techies.

Max Kirschning   7:22
Also, ich bin gerade erst auf der I-Seite, bin aber auch Techie und genau Max ist eher kommt eher von der Produkt-Tech-Seite und kennt sich sehr gut mit dem ganzen BGI-Bereich aus.

Käthe Fellgiebel   7:22
OK.
O. K., super. Ja, also meine Basisannahme für die Fragen, die ich reingeschickt hab, ich hab auch 'n Mirobot dabei, dass wir das gleich 'n bisschen diskutieren können, ist dass wir wahrscheinlich irgend 'ne Art von App bauen werden, weil wir ja an die Solar Manager Kunden rantreten wollen, glaube ich, und die ja ihr Hamster irgendwie

Max Kirschning   7:35
And.
Mhm.

Käthe Fellgiebel   7:50
Ordentlich anbinden wollen mit PV, Auto, Charger, wer weiß.

Max Kirschning   7:54
iOS oder soll ich, soll ich einfach reinbraten oder wo ist das nochmal sagen?

Käthe Fellgiebel   7:58
Das weiß ich nicht. Meine Annahme wäre jetzt gewesen, dass ihr Flatter vorzieht, aber das, also ich wollte jetzt erst mal kurz so, was ich mir vorstelle, was wir wahrscheinlich grob bauen werden, aber das wird sich natürlich noch mal dann konkretisieren. Also einmal wahrscheinlich irgendeine Art von App, ob jetzt Crossplattform.

Max Kirschning   8:00
OK, oder also.
Mhm.

Käthe Fellgiebel   8:15
Oder nativ können wir dann noch schauen. Wir brauchen safe irgendeinen Backend-Service. Wir brauchen wahrscheinlich noch eine zweite App für die Installateure. Ich stelle mir irgendeine Web-App vor, ehrlich gesagt, weil das halt dann brauchst du da nichts installieren und irgendwie mit Recht. Ja, Login brauchen die eh.

Max Kirschning   8:17
Mhm.

Käthe Fellgiebel   8:31
Und dann vielleicht noch irgendwie KI-Gedöns, zum Beispiel, wenn es vielleicht irgendwie so ein bisschen softere.
Rahmenbedingungen gibt, dass man bestimmte Sachen miteinander installieren kann, das quasi das Solar Manager Hems nur mit bestimmten PV Anbietern oder nur mit bestimmten Chargern besonders kompatibel ist oder in Wörtern und man sowas dann anhand von einem Ruleset irgendwie mit mehr LLM Support irgendwie auswerten wollen würde.
Sowas könnte man sich dann noch vorstellen. Wenn ihr in die Richtung also noch irgendwie ein AI-Framework habt, irgendwie wie Mastra oder Lang Chain oder so, dann wäre das auch noch interessant, aber.

Max Kirschning   9:05
Mhm.

Käthe Fellgiebel   9:08
To be honest, ich glaube nicht, dass wir da hinkommen. Ich würde es nur gerne abprüfen, nicht dass wir am Ende wieder etwas bauen, wo ihr sagt: "Hä, damit fangen wir nichts an."

Valentin Kunkel   9:12
Genau.
Up.
Genau, aber damit wir die gleiche Abschwungbasis haben, also wir haben bis zu dem Zeitpunkt, wo der Design der Venture Sprint Hypersprint Hypersprint gestartet, schon eine White Label App von Solar Manager komplett unserem Brand verfügbar.

Käthe Fellgiebel   9:23
Yeah.

Valentin Kunkel   9:30
Ich weiß nicht, ob wir das schon irgendwie einspielen wollen. Also, wir haben auch zur Not auch irgendwie Figma-Files dazu oder Ähnlichen.

Käthe Fellgiebel   9:37
Wir können die auch weiterentwickeln, wenn ihr wollt.

Valentin Kunkel   9:37
Aber das ist tatsächlich was. Also, die haben wir quasi in Nativ schon auf dem Telefon mit einem Kunden, der die schon installiert hat, bis dahin in unserem Brand.

Käthe Fellgiebel   9:46
Here.
Super! Wollt ihr denn ist dein Bauchgefühl, dass wir die überhaupt weiterentwickeln werden oder?

Valentin Kunkel   9:53
Ich glaube, dass wir weiter vorne beginnen und eher quasi in diesem ganzen Bereich Landingpages, Pitches, et cetera agieren werden. Wäre jetzt mein Bauchgefühl, dass wir da auch noch nicht ans Absennen gehen.

Käthe Fellgiebel   10:04
Ein bisschen relevanter als der für App.

Valentin Kunkel   10:05
Genau, genau das glaube ich auch.

Käthe Fellgiebel   10:07
Alright, dann sind, glaub ich, die Big Picture Fragen erstmal geklärt. Sollen wir ins Detail oder gibt es noch was, was wir vergessen haben, vielleicht?

Max Kirschning   10:13
Die Vali hatte eben gesagt, so eine Art Kundenmodell, dem man Fragen stellen kann. Das hatte ich jetzt gerade nicht rausgehört oder habe ich das falsch verstanden?

Käthe Fellgiebel   10:22
Quasi in so einem Agenten, also das quasi die fertige App für den Kunden irgendwie einen Agenten angebunden hat, dann würde der wahrscheinlich bei euch ja nicht irgendwie straight über den Skill an euer an euren Bedrock gehen.
Sondern wahrscheinlich würde man irgendein Framework davor bauen wollen, um diese Agenten zu versionieren und so weiter. So ein Framework.

Max Kirschning   10:40
OK, yeah.
Nee, Gott, also es ist nicht 'ne Person, die also nicht das jetzt Valentin schreibt: 'Guck mal, ich hab die und die Idee, lass das mal gegen den Endkunden validieren.' Sondern es ist eher gedacht, dass 'n Endkunde das Produkt nutzt über 'ne agentische Herangehensweise.

Käthe Fellgiebel   10:56
Nee, dass das Produkt irgendwie einen Agenten beinhaltet, der irgendwie zum Beispiel in natürlicher Sprache antworten kann, wenn irgendwas sich nicht integrieren lässt oder was auch immer.

Max Kirschning   11:00
OK, ja, irgendwas.
OK, yeah, got it. Mhm.

Max Faßbender   11:08
Also für mich hört sich das eigentlich so an, als bauen wir einen schnellen Prototypen von dem Endprodukt oder also.

Käthe Fellgiebel   11:16
Ja, voll. Innerhalb von 5 Tagen entsteht natürlich jetzt nichts, was du.

Max Kirschning   11:20
Mhm.

Käthe Fellgiebel   11:22
Was du live im App Store stellen möchtest.

Max Faßbender   11:25
Ja, ja, aber wo wir einfach Erkenntnisse einfach wo einfach mal durch den gesamten oder so weit es geht durch den Flow gehen müssen, um dann zu sehen, was für den Kunden vielleicht gar nicht so so toll funktioniert bis jetzt.

Käthe Fellgiebel   11:36
Genau, ja. Die Entscheidung, was es denn genau wird, entfällt meistens am ersten Tag. Das kann ich leider jetzt nicht vorwegnehmen. Deswegen machen wir jetzt quasi komplett auf und schauen, wo ihr hinwollen würdet, wenn wir eine neue App schreiben, neue Web-App und so weiter.

Max Kirschning   11:44
OK.

Max Faßbender   11:46
OK.
Mhm.

Käthe Fellgiebel   11:50
Okay, dann steigen wir mal ein.
K.

Max Kirschning   11:56
Können wir machen.

Käthe Fellgiebel   11:59
Ups, so hier mein Mikro. Transkript hab ich gestartet. Sehr gut. Also, wir haben natürlich unser eigenes GitLab, aber ist euch lieber, dass wir es direkt bei euch in der in der GitHub.org
Dann anlegen. Alles. Ich werde da davor auch schon ein bisschen committen vor dem Hypersprint. Dann müsstet ihr mir nur ein Projekt anlegen. Super.

Max Kirschning   12:18
Ich würde sagen, ja.
Also ich, wenn müssen wir einmal mit will Compliance reden, aber wenn das wenn das geht, dass ihr easy Touren kriegt, würde ich sagen, ist auf jeden Fall besser, wenn es bei uns liegt.

Käthe Fellgiebel   12:29
Am Ende würden wir es eh wahrscheinlich danach irgendwie als Tipp zur Verfügung stellen oder euch zu unserem Chipot einladen. Ich glaube, wir sparen uns einfach nur einen Schritt, wenn ihr mir ein Projekt erstellt bei euch.

Max Faßbender   12:29
Oh.

Max Kirschning   12:35
Ja.

Max Faßbender   12:40
Das würde aber nicht im Sprit passieren, sondern vorher schon. Weil sonst hätte ich ein paar Bedenken, dass da ein paar unnötige Stunden für draufgehen. Aber wenn wir das vorher machen, dann.

Max Kirschning   12:40
Genau.

Käthe Fellgiebel   12:50
Ja genau, daher jetzt auch der Termin. Das heißt, vielleicht würde ich so ein paar Stickies irgendwie noch in, keine Ahnung, in Rot daneben legen oder so mit To Doos für für euch und für mich. Und dann.

Max Kirschning   12:53
Mhm.

Max Faßbender   12:53
Ja.

Max Kirschning   13:03
No.

Käthe Fellgiebel   13:05
Super, wollt ihr mich zu eurer Github org dann erst mal einladen und mir ein Repository für irgendwie Hypersprint anlegen? Vielleicht auch noch 1 für Infra, falls wir, falls wir euer A.B.S. nutzen, weil wahrscheinlich auch so ganz gut.
Könnten wir aber auch im Mono Repo beides machen, was welchen Weg ihr da üblicherweise geht?

Max Kirschning   13:22
Mhm.
Wir haben meistens haben wir bei uns Infrastruktur direkt über CDK im gleichen Repo.

Käthe Fellgiebel   13:32
OK, direkt den gleichen Tipp. OK, dann machen wir das doch so auch.
Und Erstellung eines, ich nenne es mal.

Max Kirschning   13:41
Max, hast du dann, also sag ruhig,

Käthe Fellgiebel   13:46
Ich nenn es mal Hypersprint.

Max Kirschning   13:49
Hast du nicht DMAX, welchen Account wir nehmen könnten?

Käthe Fellgiebel   13:49
She posed me.

Max Kirschning   13:52
theoretisch oder müssen wir das abklären mit
Irgendein Betagramm wahrscheinlich.

Max Faßbender   13:56
Yeah, correct.
Genau, also können wir einmal mit, weiß ich nicht, Martin oder so drüber reden, aber ja, Zweifel, weiß ich nicht, Frontend.

Käthe Fellgiebel   14:12
Äh, okay, das habe ich jetzt gerade nicht komplett verstanden, aber ich glaube, da sprecht ihr gerade eure eigene Sprache, oder?

Max Kirschning   14:18
Wir haben, wir haben ganz viele.

Max Faßbender   14:18
Wir haben unterschiedliche Accounts und je nach.

Max Kirschning   14:20
Ja.

Käthe Fellgiebel   14:22
OK.

Max Faßbender   14:24
Zu welcher Domäne gehört das? Kommt zu einem anderen Account und das ist ja jetzt nicht so ganz eindeutig zuordnenbar, aber ich denke, das klären wir einfach intern, ja.

Käthe Fellgiebel   14:33
OK, gut.
Super, dann machen wir das direkt bei euch. Ich schreib noch dazu.
Alright.
Dann zu den Frameworks, da wisst ihr wahrscheinlich einfach, was bei euch so am meisten vertreten ist, wenn wir jetzt ein Backend Service schreiben würden und so weiter. Und auch Web, wollt ihr mir einfach mal kurz eure Frameworks und Sprachen raushauen, die ihr da so nutzt?

Max Kirschning   15:07
Ich glaub, das stimmt schon so ganz gut. Trade zu benutzen viel Fast A. P. I. noch für allgemeine Backend-Services, aber wo wobei ich weiß, dass die Backends und Frontents alle Nest J. S. sind.

Käthe Fellgiebel   15:14
Mhm.
Ist Python oder?

Max Faßbender   15:22
Ja.

Max Kirschning   15:22
Ja.

Käthe Fellgiebel   15:22
Are made.

Max Faßbender   15:24
Also.
Eigentlich ist Backend am meisten Python, aber es sind noch ein paar. Ich meine, Asset verbonus kennst du ja und noch 23 anderen Type Script. Aber wenn wir es weiter verwenden wollen, wäre wahrscheinlich fürs Backend Python.

Käthe Fellgiebel   15:43
Okay, dann nehme ich das hier wieder raus. Wenn ihr so ein Python haben wollt, dann machen wir das.
Gut, dann Flatter. Beziehungsweise, wenn wir eine neue App für Installateure zum Beispiel schreiben würden, hättet ihr lieber die in Flatter oder Nativ? Bei Nativ würde ich mich halt für wahrscheinlich Apple entscheiden müssen, aber.

Max Kirschning   16:08
Ist das nicht eher eine Web-App, meint ihr die eben oder?

Käthe Fellgiebel   16:11
Ich glaube, dass diese Solar Manager App.
Habt ihr nicht gerade gesagt?

Max Kirschning   16:15
Ich bin Installateur, hattest du eben, ich weiß nicht, Solarmanager ist ja glaube ich 'ne White Level von denen selber, die weiß gar nicht, wie die entwickelt wurde.

Käthe Fellgiebel   16:23
Stimmt genau, also die ist auf alle Fälle nativ. Ja, für die Web, ich glaub auch, dass 'ne Web App eher the way to go ist. Aber nur falls jemand sagt, er hätte sehr gerne, dass das 'ne 'ne App ist, würdet ihr dann eher auf flatter oder nativ setzen wollen?

Max Kirschning   16:30
Mhm.

Max Faßbender   16:39
Dann flattert, denke ich, wenn es eine App sein werden soll.

Käthe Fellgiebel   16:44
OK.

Max Faßbender   16:45
Also hätte ich jetzt mal gesagt, einfach weil unsere Apps.

Käthe Fellgiebel   16:49
Mhm.

Max Faßbender   16:51
Wieder ein Flatter sein.

Käthe Fellgiebel   16:55
O. K., und was ist euer
Präferiertes Web Framework seid ihr eher React oder Angular oder nutzt ihr was anderes?

Max Kirschning   17:04
React on next just.

Käthe Fellgiebel   17:10
Alright, cool, damit kann ich arbeiten. Ich bin nicht ganz so ein Fan von Python im Backend. Aber ich glaub, für so ein P.O.C. tun wir uns dann wahrscheinlich sogar eher einen Gefallen, ne?
Sehr good, ähm.

Max Kirschning   17:25
Der Agent kann eh beides.

Max Faßbender   17:27
Ja.

Käthe Fellgiebel   17:27
Ja, ganz ehrlich, darauf läuft es hinaus am Ende.
Ähm.

Valentin Kunkel   17:31
Ich muss ein bisschen darüber lachen, weil wir begonnen hatten, als Ethan Attack zu uns gekommen ist. Eine elendig lange Diskussion über sie, ob man Peißen im Backend verwenden sollte oder nicht, damals mit.

Käthe Fellgiebel   17:41
Wäre auch immer noch dagegen. Allein dieses Single Threaditness und dann immer noch diese Type. Ja, aber jetzt, das wollen wir jetzt hier. Das wird jetzt im Video, das Video glaube ich sprengen.

Valentin Kunkel   17:49
Das machen wir nicht, aber deswegen habe ich kurz gelacht. Ich erinnere mich an die Diskussion mit Anton darüber, ja.

Käthe Fellgiebel   17:57
So fällt euch noch was ein, was ich vergessen habe and Frameworks?

Max Kirschning   18:01
Du kannst noch Langchain und Langgraph hinzufügen, für wenn ihr irgendwas mit A.I. machen wollt. O. K., das wär noch mal 'n O. K., mhm.

Käthe Fellgiebel   18:05
Ah, OK.
Perfect.

Max Kirschning   18:15
Und wenn Agents laufen, dann haben wir, würden wir die bei uns in A.B.S. auf Agent Core laufen lassen.

Käthe Fellgiebel   18:15
To.
I.

Max Kirschning   18:24
Das wäre eher für Deployment, also.

Käthe Fellgiebel   18:26
Mhm.
Da gibt es wahrscheinlich irgend so eine Admin-Oberfläche, wo wir dann auch Sachen einfügen würden. Habt ihr da unterschiedliche Stages, dass ich zum Beispiel für den Hypersprint was auf Dev machen könnte, wo ihr mich einladen könnt? Oder

Max Kirschning   18:40
Wir haben Beta und da kann man alles machen. Genau, also Beta Earth C. und Pot. Ich glaube, bei Pot würden wir eh nicht laufen. Wahrscheinlich würde sich eh alles auf Beta abspielen, aber würde ich jetzt mal schätzen.

Käthe Fellgiebel   18:45
Mhm.
Ja, wird sich sehr metrisch. O. K. Wärt ihr da bereit, mir Zugang zu geben zu dieser Admin-Oberfläche einmal, wo man die Agenten dann sehen kann und auch zu eurem A. W. S., oder ist das bei euch mittlerweile ein bisschen stärkerer Prozess und da kann man nicht mal schnell jemanden hinzufügen?

Max Kirschning   19:12
Müssten wir rausfinden, Max. Oder also, ich finds glaub ich sinnvoll, aber ich weiß nicht, wie easy das geht. Ich glaub.

Max Faßbender   19:12
And slis.
Das sieht bei extern noch nicht, ja.

Käthe Fellgiebel   19:19
Okay, ich weiß, dass das damals eigentlich gar kein Problem war, aber das ist auch 2 Jahre her, keine Ahnung.

Max Kirschning   19:30
Ich kann es mir auch nicht vorstellen. Ich meine, wir haben ja alle irgendwie einen NDA und einen Vertrag unterschrieben. Vermutlich ist dann kann sein, dass du halt einen N3D-Account bei uns brauchst, um dich anzumelden, aber.

Käthe Fellgiebel   19:34
Ja, ja.
OK, dann würde ich vorschlagen, wir tauschen uns dazu nächste Woche noch mal aus, wenn ihr mehr in Erfahrung gebracht habt, wenn.

Max Kirschning   20:07
Das kriegen wir hin.

Käthe Fellgiebel   20:08
Cool, ich schreib kurz auf Sync nächste Woche.

Max Kirschning   20:14
Vor allen Dingen, was wie der Prozess mit extern ist bei sowas.

Käthe Fellgiebel   20:14
And.

Max Kirschning   20:19
Generell mit so Consultants.

Valentin Kunkel   20:19
Close iframework.

Max Kirschning   20:21
Nee, allgemein so Access-Sachen für externe Consultants, die wir reinholen.

Valentin Kunkel   20:27
Also, ein Teil läuft über Office. Also, wenn wir so SharePoint-Sachen machen, das ist meistens über Office IT, SharePoint und Conference.

Max Kirschning   20:33
Mhm.

Valentin Kunkel   20:36
Ah, das ist das Einzige, was ich bisher gebraucht habe.

Max Kirschning   20:40
Okay, ja, sonst fragen wir da mal irgendwie Philipp oder Blade, die können zwischendurch helfen.

Valentin Kunkel   20:45
Ich wollt grad sagen, wenn wir auch relativ schnell sein wollen, blöd.

Max Kirschning   20:48
Mhm.

Valentin Kunkel   20:53
Wer sagt uns denn sagen, der muss mit Philipp reden?

Käthe Fellgiebel   20:53
OK.

Valentin Kunkel   20:57
Wenn wir es müssen, wenn wir das selber machen, dann mach das ja.

Käthe Fellgiebel   21:01
OK, super. Dann schauen wir mal, was da passiert, wenn wir jetzt bei ABS schon sind.
Sollen wir dann auch irgendwie unsere Backend-Services direkt bei euch deployen im AWS? Wir haben natürlich auch Accounts, aber ich glaube, ich habe aktuell keinen gültigen mehr bei Etatotec. Das heißt,
Für mich wäre es bei beiden ein bisschen Aufwand.
The beiden Parks.
Wollen wir es direkt bei euch dann laufen lassen, den Backend-Service, den wir schreiben, unser neues?
Fast API backend.

Max Faßbender   21:36
Ach so, das war jetzt ohnehin mein Verständnis.
Also, hätte ich jetzt, hätte ich jetzt schon gesagt, oder?

Käthe Fellgiebel   21:41
Also, wenn ihr wollt.

Max Kirschning   21:46
Durchaus dann die präferierte.

Max Faßbender   21:48
Ja.

Käthe Fellgiebel   21:50
OK, sehr gut.
Mhm.
Keine Emojis. OK, dann schreib ich immer noch das To-Do hin. Einladung ABS.

Max Kirschning   21:57
Was ist?
Je nachdem würden wir halt einen Account nehmen, der schon da ist oder ich weiß nicht, ob man an so einem Testspielaccount sich einrissen lässt von Michele. Michele, das können wir auch machen, aber.

Max Faßbender   22:20
Stimmt, das gibt's jetzt auch für.
Neue oder also quasi für.
die Einstiegswochen zum zum Rumspielen vielleicht. Aber dann muss man auch wieder migrieren. Im Zweifel können wir ja dann noch mal noch mal kurz diskutieren, was da was da besser ist.

Käthe Fellgiebel   22:30
Mhm.

Max Kirschning   22:39
Bitte mal Martin fragen oder der hat da wahrscheinlich.

Max Faßbender   22:42
Ja.

Käthe Fellgiebel   22:44
OK.
OK, OK.
Dann, ich hab so ein bisschen auch Richtung App Release gedacht, weil ich ursprünglich dachte, dass wir diese so ein bisschen diese White-Label-Lösung schon, also noch programmieren müssten, die ihr jetzt schon habt. Wenn wir die jetzt ein bisschen adaptieren würden während dem Hypersprint.
Wollt ihr mich dann in die Apple Developer org mit aufnehmen, damit ich das releasen kann, oder kann ich da eine Pipeline aus dem?
Äh.
Ja, aus dem Ripo anstoßen, wo ihr diese White-Label-Lösung mit Branding habt.
Wahrscheinlich wäre es praktischer, wenn ihr mich hinzufügt, weil ich dann Testaccounts auch administrieren kann für den Hypersprint.
Aber.

Valentin Kunkel   23:34
Eine gute Frage. Also, die Testversionen laufen da noch im Solar Manager App Store.

Käthe Fellgiebel   23:40
Ah, OK.

Valentin Kunkel   23:41
Wir bekommen dann erst Brot. Ne, warte, die kriegen jetzt Zugang. Doch wir kommen erst Brot, glaub ich, bei uns.
Kann ich aber klären. Da ist der Nico gerade ganz fleißig dran, das zu klären.

Käthe Fellgiebel   23:50
Warte, warte.
Aber ich glaub, das ist dann wahrscheinlich ganz schön viel Hustle, bis das klappt und bis die mich hinzugefügt haben und so und dann nur Prott und wir wollen ja echt.
Ein institutives Handy.

Valentin Kunkel   24:02
Also, ich nehme mal mit, dass ich kläre, ob das bei uns in den Appstores läuft, weil dann können wir dich auch dazufügen, wenn wir davon Optionen machen.

Käthe Fellgiebel   24:10
Dann lasst lieber so machen, dass ihr mich auf das Repository von der Lösung freischaltet und wir lassen es einfach lokal irgendwie auf meinen Apple Devices laufen und dann gibt man halt mein Handy rum. Das geht schon auch, da müssen wir uns nicht mit mit Apple Developer rumschneiden.

Valentin Kunkel   24:23
Jetzt die Frage, ob wir da überhaupt den das Repo haben, weil es ja auch in dem Fall eine White Label Lösung ist.

Käthe Fellgiebel   24:29
Ach so, ihr bekommt die quasi von denen gebrandet und die das. Ah, ach so, OK, OK, sorry, warte dann.

Valentin Kunkel   24:31
Genau, genau.
Ich mein, vielleicht müssen wir da eher eher an Screen Prototypes dann denken.

Max Kirschning   24:46
Kann man nicht die Töpfen?

Valentin Kunkel   24:47
Ich meine, die Frage ist eh, ob wir da hingehen. Also, ich meine, vom Scope her sitzen wir da ja auch nicht mit technischer Lösung, sondern eher wirklich in dem ganzen Sales-Seite da.
Sales und Offering als Thematik, ne?

Käthe Fellgiebel   24:58
Mhm.

Valentin Kunkel   25:01
Lass mal klären, bevor wir uns alle Arbeit machen, ob wir überhaupt einen Pfad gibt, den wir sehen. Also, ich bin mal bei Claudia noch mal.

Käthe Fellgiebel   25:09
Mhm.

Valentin Kunkel   25:09
Ob wir dann einen Pfad sehen, der überhaupt bedeutet, dass wir in der App etwas anpassen würden?
Der, in den wir abbiegen.

Käthe Fellgiebel   25:17
OK, verstehe.
OK, weil es gerade thematisch gut passt, würde ich dann kurz zum nächsten Thema rübergehen, nämlich zu den Testdaten.
Was wären denn so Testdaten, die du sehen würdest, Valentin, für das Thema? Ich weiß, wir haben früher viel über E-Node, die Autos gesteuert und die Charge und die haben auch Inverter, die man für P. V. nutzen könnte, wahrscheinlich ja auch für Heimspeicher.
Aber wenn ihr jetzt eh eine komplett andere Lösung dafür benutzt, dann brauchen wir da wahrscheinlich auch gar keine Testdaten. Oder wir würden da jetzt, glaube ich, nicht während dem Sprint beschließen, dass ihr euch umorientiert und jetzt doch eure komplett eigene Lösung baut.
Oder siehst du das?

Valentin Kunkel   26:01
Nicht in dem Sprint, nicht Scope in dem Sprint, bin mir ziemlich sicher. Aber nee, ich möchte die Lösung nicht vom Tisch schmeißen, aber noch nicht von nächstes Jahr.

Käthe Fellgiebel   26:04
Mhm.
OKOK.

Valentin Kunkel   26:14
Weil das einzige, was wir vorstellen können, ist, dass das Session Data oder dass sowas mal drauf Frage kommt OK wann wann stecken die Leute eigentlich ein, wenn wir so ein Kundenmodell bauen, wann wann rechnen wir da wieviel PV laden wir relevantes ist dann eher was?

Käthe Fellgiebel   26:26
Mhm.

Valentin Kunkel   26:27
Also, das wäre was, was vielleicht spannend wär, also im Sinne von Ladevorgang. Wann stecken die ein und wieviel laden die?

Käthe Fellgiebel   26:34
Yeah.

Max Faßbender   26:41
Aber dann ist das nicht auch so ein bisschen schon wieder an die App eigentlich auch geknüpft, dass es so Nutzer.
Erlebbar ist dann.

Käthe Fellgiebel   26:50
Vielleicht ist es ja was, was Installateure dann quasi ausbaden müssen und dass wir da das quasi in deren App vordenken, in deren Web-App, so gängige Problemfelder oder so.

Valentin Kunkel   26:59
Ja, oder wenn du dann sagst, O. K., du willst da irgendwie 'n Angebot schaffen und ich sag jetzt mal, du machst 'ne, immer vereinfacht es für den Kunden und es gibt 3 Optionen, wo du anklickst und sagst, es ist 'n Taglader, Nachtlader oder ist 'n Ding und dann können wir denen sagen, wie viel P. V. Laden wirst du dafür erzeugen oder irgendwie sowas.
Sowas kann ich mir schon vorstellen, dass eben auch so. Wann stecken die Kunden eigentlich ein?

Käthe Fellgiebel   27:20
Mhm.

Valentin Kunkel   27:20
Session Daten sein kann, da könnte man ja auch theoretisch Ion Daten oder Renault Daten verwenden. Klammer auf, wir wissen ja auch, dass wir die nur begrenzt lang haben, weil sie dann tief gespeichert werden. Aber sowas wird sicherlich auch mal spannen, wenn wir dann Export fahren.
Max, weißt du, wie gut die Accessible sind? Ich weiß, dass wir den Notarzt mal im Gravana-Dashboard hatten, aber ich bin mir aber nicht so ganz sicher, ob das alles aus SEV-Bonus kommt und deswegen jetzt nur noch zum Teil verfügbar ist oder verfügbar ist.

Max Faßbender   27:50
Also, die Daten sind sind prinzipiell verfügbar. Ja, ich glaub die die Renault-Daten gehen durch durch S.F.V. Bonus, aber wir haben auch im neueren Session Manager da Daten, die vielleicht noch besser zugänglich sind.
Also.

Valentin Kunkel   28:07
Also mal gucken, ob schon Kunden echt Kundendaten über den neuen Session Manager laufen, weil ich weiß nicht, ob der schon für ein Live-Produkt mit ernsthaften Fahrzeugen online ist oder nur für die nächsten Produkte gleich gelauncht werden.

Max Faßbender   28:20
Ja, das das äh kann sein, dass da bisher nur viel viel Testdaten waren, ja.

Valentin Kunkel   28:23
Was müsste?
Genau das müsste ja eigentlich nur Renault und also muss halt von Renault oder Ion V. One G. sein, sonst haben wir ja nicht nicht relevante Hauptfahrzeuge.

Max Faßbender   28:37
Ja, aber ich glaub auch an die S.E.V. Bundesdaten kommt man, kommt man dran.

Valentin Kunkel   28:45
Na, schauen wir mal, ob wir bestimmt die Kette programmiert damals, nur wenn er rankommt.

Käthe Fellgiebel   28:50
Ich habe damals vor allem viele Graphana Boards auch erstellt. Act, nee Quatsch, Data Dog war es damals noch vor allem. O. K., Moment, also solche Session-Daten könnte ein Installateur quasi zum Debuggen brauchen und deswegen wäre es möglicherweise spannend, die zu haben.

Valentin Kunkel   29:05
Ja, oder wir gegenüber Kunden.

Käthe Fellgiebel   29:05
Dann würde ich fast vorschlagen, wir machen da jetzt keinen Aufriss im Vorhinein. Sondern ich melde mich bei euch, falls wir die ad hoc brauchen und dann werde ich mir die eh irgendwie nachbestellen, weil ich ja jetzt nicht eure Produktivsysteme an unser Hypersprint, wir ballern was raus anbinden würde.
Und dann irgendwie so Nachtcharger mit verschiedenen, keine Ahnung, Charge Commands, die halt in der Nacht geschickt wurden oder so, grob nachstellen und nicht jetzt im Einzelnen auf echte Daten beziehen.

Valentin Kunkel   29:33
O. K., ich glaub auch. Also, wie gesagt, ich glaub eher, dass es nach vorne raus ist, sondern Typen und Kunden zu klassifizieren. Du bist ein 80% Homeoffice Typ und deswegen bist du was anderes, vielleicht, weil man, ich, ich bin gerade auch rum, ich glaub nicht. Eigentlich glaub ich nicht, dass wir das wirklich brauchen, aber das wären so Pfade, wo ich mir abdenkt, dass wir das bauen könnten.

Käthe Fellgiebel   29:33
Oder habt ihr.
Yeah.

Valentin Kunkel   29:54
Deswegen lass uns auch keine Arbeit vorher reinstecken.

Käthe Fellgiebel   29:54
Ich habe mal so ein bisschen Recherche betrieben. Und beim Go-to-Market scheint so der Haupt-Showstopper zu sein, dass die Kunden nicht wissen, was miteinander kompatibel ist und dass die Installateure es hassen, das auszubaden. Von daher kann gut sein, dass dieses ganze Thema

Valentin Kunkel   30:06
Mhm.

Käthe Fellgiebel   30:09
Der Daten, die dann beim Laden selbst entstehen, nur für irgendwie so Debugging Sessions mit Installateuren notwendig sind und wer weiß, ob wir dann da überhaupt landen.
OK, dann habe ich mich gefragt, das Thema rund um Verträge ist ja für euren Go-to-Market wichtig, aber wahrscheinlich für die App oder irgendeinen Prototypen nicht. Oder Valentin, was meinst du?

Valentin Kunkel   30:31
Ich glaube auch nicht, dass sie unbedingt wichtig sind.

Käthe Fellgiebel   30:35
Good.

Valentin Kunkel   30:35
Weil, wenn nicht, ziehen wir sie uns halt und holen sie uns und schauen, was wir live bekommen. Ich, ich bin ja dabei und ich weiß ja relativ gut, was wir irgendwo erheben und was nicht. Ich weiß nicht wo, aber ich weiß zumindest was.

Käthe Fellgiebel   30:43
Ach ja, perfekt.
OK, sehr gut.

Valentin Kunkel   30:49
Und wahrscheinlich ist David auch dabei. Der weiß es ja auch ziemlich genau.

Käthe Fellgiebel   30:54
Gut, ach cool, dass David dabei ist.

Valentin Kunkel   30:56
But I mean, das muss er noch selber entscheiden, entweder A oder M and M P.

Käthe Fellgiebel   31:02
Falls ihr noch irgendwelche Daten von Solarmanager habt, zu irgendwie.
Dinge, die in der Vergangenheit besonders challenging waren, so dass wir das quasi schon mal aufbereiten können, auch für den Hypersprint oder irgendwelche Testdaten, wo du sagst, die würden vielleicht vom Solar Manager irgendwo bei euch mit reinfließen. Zum Beispiel Auswertung, Profitabilität von Kunden, wie deren Ladeverhalten ist oder so.
Zum Beispiel lohnen sich ja bestimmte Verträge für euch vielleicht mehr, wenn die weniger oder wenn die einen besseren Heimspeicher haben oder so. Dann wäre es cool, wenn ihr jetzt so was anfragt. Dann könnte ich das nämlich schon auswerten im Vorhinein und dann so ein paar.

Valentin Kunkel   31:34
Da haben.

Käthe Fellgiebel   31:41
Ja.
Tipps vielleicht dabei schon haben. Ich weiß nicht, vielleicht kennt ihr die Daten selbst schon in und auswendig. Von daher, ich will da jetzt nicht, ja.

Valentin Kunkel   31:44
Ja.
Nee, also eher so, ja, da hab ich 'n paar Sachen, da schau ich mal, wo wir was, haben wir von denen schon mal bekommen, quasi so und so viel Ladenkunden, so und so viel kriegen sie P. V. Erzeugungen im Schnitt so groß, sind die P. V. Anlagen et cetera und so zum zu dem haben wir recht viele von bei denen.

Käthe Fellgiebel   32:03
OK, das wäre super.

Max Faßbender   32:06
Aber.

Käthe Fellgiebel   32:08
Sick.

Max Faßbender   32:08
Weil Käthe das gerade angesprochen hat und ich letztens auch so ein bisschen darüber gestolpert bin, Kompatibilität zu Geräten, das wird ja wahrscheinlich tatsächlich eine sehr große Frage sein.
Bei dem.

Käthe Fellgiebel   32:22
Glaub auch.

Max Faßbender   32:24
Thema. Valentin, weißt du, ob also wir da schon 'n konkreten Plan haben, dass wir irgendwie auf 'ne Solar Manager Dokumentation verweisen oder sowas, weil

Valentin Kunkel   32:36
Der aktuelle Plan ist, es gibt, glaub ich, 2 Varianten, wie Solar Manager das macht. Entweder nee, 3 einer du nutzt ihre, zweitens ist die bieten das inzwischen auch mit einer, sag ich mal, minimal White-Label-Lösung an, quasi du nutzt ihre und klatscht dein Logo oben links in die Ecke an Kompatibilitätslisten und Anleitungen und die haben ja auch so eine innen.
In App Installation Wizards quasi for jegliche Devices oder du sagst, ich kann dann, ich hab 'n Huawei Wechselrichter, muss ich jetzt anschließen oder OK, dann geh jetzt bitte zu deinem Huawei, drück auf den grünen Knopf, geh dann auf die folgende IP-Adresse und sowas haben die quasi in App und inzwischen auch als Minimal White Label, würd ich sagen, oder Lo Branding.
Ich weiß gar nicht, wie man dann korrekt sagt, wenn man dann Logo austauscht. White Label ist es für mich nicht. Und die letzte Möglichkeit, die sie haben, das bieten sie natürlich alles auch A. P. I. base an, aber das werden wir am Anfang auf jeden Fall noch nicht voll integriert machen, weil bei uns ja das Ziel gerade eindeutig ist, schnell, schnell vor Kunde zu kommen und dann festzustellen.
Wo bauen wir, legen wir Aufmerksamkeit drauf?
Aber diese erste Datenbank kann ich kann euch auch verfìgbar machen. Ich weiß nicht, ob wir sie brauchen, dann aber wir haben sie jetzt mit das verfìgbar.

Käthe Fellgiebel   33:45
Ich nenne es mal Asset-Datenbank zur Einrichtungswizard für Endkunden, damit klar ist, oder es ging nur um Endkunden hier und es sind nur Assets, keine Einstellung.

Valentin Kunkel   33:50
Yeah.
Installer, Installer, eigentlich ein Rechnungsbegriff für Installer. Endkunden können den auch nutzen. Die Erfahrung lehrt wohl bei Solar Manager. Endkunden sind in 98% der Fälle zu doof dafür und rufen doch Support an.

Käthe Fellgiebel   33:56
A finst.
Selbst wenn ich Support hätte, würde ich auch immer Support anrufen. Gut, esse da meine Rede. Würdest du mich auch einladen, Valentin, zu den Assets oder ist das nur ein PDF, was du weiterschickst? Ich dachte, es ist ein ****** oder so.

Valentin Kunkel   34:16
Ich muss gucken, ich hab es auch nicht, ich hab es auch noch nicht live gesehen, ich hab es nur vor also ich hab es live gesehen, aber nur in Teamsvorstellung.

Käthe Fellgiebel   34:24
Alright, es ist das Gleiche wie dann die bisherige Installateur-App und die Infos, die ihr dazu habt.

Valentin Kunkel   34:28
Das ist ein, du kannst das über die Installateur aufrufen. Der Installateur macht noch ein bisschen mehr.

Käthe Fellgiebel   34:34
Oh, könnte ich da auch?

Valentin Kunkel   34:35
Aber da würde ich sagen, wir bekommen Plan zumindest Mitte November die kompletten Apps zur Verfügung gestellt. Vielleicht macht es dann einfach Sinn, sobald wir die haben, dass wir, dass ich dich auf jeden Fall mal durchfìhr.

Käthe Fellgiebel   34:43
Mhm.
Lass uns das gerne machen, ja.

Valentin Kunkel   34:49
Get it.
Man weiß jetzt zumindest, um was es geht. Frag ich dich auch gerne, wer auch immer notwendig ist bei dem Sprint, der das schon vorher mal gesehen hat.

Käthe Fellgiebel   34:56
Mhm.

Valentin Kunkel   34:59
Ja.

Käthe Fellgiebel   35:00
Cool.
OK, ich muss euch vorwarnen, bei mir ist, ich war, ich kann nicht genau planen, wann ich Zeit habe, den Hypersprint vorzubereiten. Deswegen ist es immer gut, wenn ich viel Zeit habe, um das zu verteilen, weil ich natürlich eigentlich gerade bei einem anderen Kunden bin, wo ich 60% oder so.
arbeite. Genau, aber ich glaube, Mitte November geht sich noch aus, dass wir das bis zum 30. auf alle Fälle ready haben, was auch immer dann da noch rauskommt. Okay, also Repository brauchen wir nur das neu Erstellte, nichts, was ihr schon habt. Könnt ihr mir da irgendwie
zur Verfügung stellen, nur die Assets und da gehen wir dann zusammen durch. Apple Developer können wir dann auch streichen. Testing auf einem Device. Ja, genau so machen wir das dann.
Also, falls wir überhaupt eine Device brauchen.
Genau, Web.
You.
Genau, ich wollte euch noch fragen, ja.

Max Kirschning   36:05
Ganz gut.
Zur Web eine Sache noch, ein Gedanke, den ich hatte, falls ihr irgendwelche simplen Seiten habt oder so, die ihr zum Testing hochladen wollt, wir haben intern so 'ne Art, wie bei Cloud diese Artifacts, wo man quasi einfach 'ne H. M. L. Datei hochladen kann irgendwie und dann haben die direkt alle Zugriff. Das ist ganz praktisch, wenn man irgendwas besprechen will oder.
Schnell Prototypen. Da könnten wir euch auch Zugang geben für.

Käthe Fellgiebel   36:30
Cool, ja gerne. Ich glaube, ich kenne das so nicht, aber kannst du mir sagen, wie das ist?

Max Kirschning   36:36
Also du kannst einfach ne URL kriegen HTML Datei hochladen hast direkt ne Link, den alle nutzen können.

Käthe Fellgiebel   36:42
OK.
OK, OK, OK, for proto time, wahrscheinlich good.
Ich nenne dich mal Max K., oder?

Max Kirschning   36:58
Mhm.

Käthe Fellgiebel   36:59
OK.
Danke.

Max Kirschning   37:04
Genau das glaube ich, könnte da auch hilfreich sein.

Käthe Fellgiebel   37:07
Super, wenn wir die komplette Web-App verfügbar machen wollen für Beta.
Ich weiß jetzt natürlich nicht, ob das passiert, aber habt ihr da irgendwie ein generelles Vorgehen? Würdet ihr wollen, dass man sich da mit SSU anmeldet? Ich meine.

Max Kirschning   37:24
Für.

Käthe Fellgiebel   37:24
Ja.

Max Kirschning   37:25
Kommt drauf an. Also, wollt ihr eigene Accounts haben oder ist das einfach 'ne App, die man nutzen kann? Wenn das einfach nur 'ne App ist, die man nutzen kann und ihr wollt irgendwie 'nen Sicherheit vorhaben, dann würde ich tatsächlich auch so aufteilen, dass ihr das Frontend einfach in dieser Prototyping-Umgebung hostet und das Backend.

Käthe Fellgiebel   37:26
Ist wahrscheinlich Overkill.

Max Kirschning   37:44
Irgendwie ne ECS Task und dann habt ihr automatischen SSO Login immer davor.

Käthe Fellgiebel   37:49
Ach so, klasse. Ja, perfekt. OK, also man kann da auch ein komplettes Frontend schon hosten, nicht nur eine einzelne HTML-Datei für OK.

Max Kirschning   37:51
Genau.
Ja, es muss halt alles auf dem Client laufen. Also, du kannst keine Backend-Sachen, sondern ist nur Client, aber alles, was Client ist, läuft da.

Käthe Fellgiebel   38:06
Yeah.

Max Kirschning   38:07
Und du hast halt keinen Server, aber alles ist halt immer hinter einem SSO. Das heißt, es ist automatisch gesichert.

Käthe Fellgiebel   38:14
Mhm.
Mhm.
Hobby, wenn ich dann noch mal Fragen habe, weil ich würde mir das anschauen, sobald du mich freigeschaltet hast, könnte ich mich dann noch mal bei dir melden.

Max Kirschning   38:29
Ja, also wir müssten dafür müssten wir auf jeden Fall irgendwie einen N3D Account für euch machen über Office IT. Wenn du den hast, kannst du automatisch darauf zugreifen.

Käthe Fellgiebel   38:37
Alright.
Okay, jetzt für unser gewaltiges Rype-Coding-Projekt, ist es für euch in Ordnung, wenn wir auch O.S. Server nutzen? Ich habe mal meine Kollegin, die Alona, gefragt, die schon bei euch ist. Die war nicht ganz sicher, ob ihr O.S. Server nutzt oder nur in der E.U. gehostet.
Ich meine, wir haben da keine krassen D. S. G. V. O. Daten, deswegen schätze ich, es müsste nach meinem Bauchgefühl jedenfalls klargehen, aber am Ende müsst ihr das entscheiden. Wir sparen aber wahrscheinlich so ungefähr $800, wenn wir auf die Cloud Subscription gehen, anstatt unser, unseren eigenen, unser eigenes Gateway zu nutzen.

Max Kirschning   39:18
Generell wollen wir auf E. U. Server gehen, machen es aber grad noch nicht überall, weil es einfach noch nicht möglich ist. Deswegen, wenn ihr 'ne Cloud-Subsuption habt und ihr ihr da die Verträge habt, dass es C. O. Data Retention ist, dann.
Ich habe nichts gegen.

Käthe Fellgiebel   39:33
O. K., perfekt. Wir wickeln das dann auch alles ab. Da kriegt ja auch keiner irgendwie extra, ja, ihr kriegt eh keine Extrakosten dafür, aber das ist natürlich gut.

Max Kirschning   39:48
Genau, sonst, wenn ihr irgendwie interne Modelle braucht, die dann für die Agents laufen, da haben wir einen Gateway, wo alle möglichen Modelle verfügbar sind.

Käthe Fellgiebel   39:58
Ja, wenn ihr schon Lang Chain und Lang Graft nutzt, ja genau, den Agent Cohemons oder?

Max Kirschning   40:04
Nee, das noch mal selber. Also Agent Falls die Runtime. Das Gateway ist quasi basierend auf Light RLM, wo man einfach.
Then.

Käthe Fellgiebel   40:10
Mhm.

Max Kirschning   40:13
Genau.

Käthe Fellgiebel   40:17
Ja, aber das ist schon auch mit inkludiert im Hypersprint, dass wir da unser eigenes Geld verbrennen. Aber falls wir ja genau das passt.

Max Kirschning   40:22
OK, sehr gut.
Dann habe ich nichts gesagt, dann gibt er da keinen Trank.

Valentin Kunkel   40:29
Gib eure Tokens aus.

Käthe Fellgiebel   40:29
Ja, so fair muss man sein.

Max Kirschning   40:31
Eben.

Käthe Fellgiebel   40:32
Ja, mit Closed Subscription zahlt sie halt auch nur $200 und das geht sich dann aus. Wie ist das mit dem Transkribieren während dem Termin da?
Moment, und Transkripte verarbeiten. Auch ist das für euch auch OK, wenn ich die Ami-Modelle nehme? Ich kann da nämlich auch unterscheiden.

Max Kirschning   40:54
Ich weiß, das ist intern ein großes Ding mit dem Betriebsrat. Ich habe keine Ahnung, wie da die Policies für extern sind.

Käthe Fellgiebel   41:01
OK, gut. Kostet nicht viel. Dann machen wir das einfach EU-gehostet bei uns oder ja.

Max Kirschning   41:02
Ähm.
Ich glaube, es geht eher allgemein um Transkribieren.

Käthe Fellgiebel   41:09
Das passt.
Alright, erstes Mal, äh, unser L.M.M. Gateway und gleichzeitig Cloud Subscription in der Nutzung, dann schau mal, wie es läuft. Ich schreib mal ähm Wiki und Trans. Schritt. Bearbeiten mit U.
Because of the ETH GPT nennen wir das bei uns.

Max Kirschning   41:35
Ich weiß, ich weiß halt nur nicht genau, ob das so ein Ding ist, aber ich weiß, dass wir intern halt noch nicht transkribieren dürfen, weil das nicht noch keine Freigabe ist allgemein für Meetings.
Ich weiß nicht, ob wir da jetzt vielleicht ein Fass aufmachen, was du großes Valentin vielleicht.

Valentin Kunkel   41:54
Ich glaube, dass es okay ist, wenn wir da skizzieren. Wir sind extern. Wir sagen es vorneweg, wir sagen dann, dass er quasi kein.
Na, denk ich, wird nicht. Ich glaub nicht, dass wir dann Fass aufmachen.

Max Kirschning   42:04
OK, gut, passt.

Käthe Fellgiebel   42:06
Ist auch alles EU gehostet und bisher durften wir das auch bei jedem Hypersprint eigentlich.

Valentin Kunkel   42:09
Ja, wenn dann geht es ja um das Grundsätzliche. Es gibt eine Diskussion darüber, ob wir das machen wollen und dürfen, Nachvollziehbarkeit, Personenschutz, welche Ausnahmeregelungen gebrauchst du all diese ganzen Thematiken? Deswegen.

Käthe Fellgiebel   42:23
OK.

Valentin Kunkel   42:26
Das Ding Dinge sind geschützter, wenn man einen Betriebsrat hat, mit allen Vor und Nachteilen. Und deswegen muss man das einmal sauber abstimmen und dann hat man auch eine saubere, schöne Regelung.

Käthe Fellgiebel   42:37
Sehr gut, OK, dann machen wir das so perfekt. Damit sind, glaube ich, alle meine Fragen durch. Ich schaue noch mal kurz auf das Big Picture.
Ja, ich glaube, das passt soweit.

Max Kirschning   42:55
Mhm, wie ist da eure Timeline generell?

Valentin Kunkel   42:56
Cool.

Käthe Fellgiebel   42:59
Wie bitte?

Valentin Kunkel   43:00
Das Print ist also 30.11. Bis 4.12., das heißt, wir haben jetzt gut andertviertel Monate Zeit über einen Monat genau.

Max Kirschning   43:07
Problem.

Käthe Fellgiebel   43:10
Wake.

Max Kirschning   43:10
Weil ich bin nächste Woche im Urlaub, sonst Max kann bestimmt auch schon mit Martin reden und irgendwie die ganzen Zugänge besorgen.
Dass wir jetzt nicht durch mich Zeit verlieren.

Max Faßbender   43:21
Ja.

Käthe Fellgiebel   43:23
Dankeschön, das wäre super.

Max Faßbender   43:24
Ping mein.

Valentin Kunkel   43:24
Mega cool.

Käthe Fellgiebel   43:27
OK, gibt es noch irgendwas, was wir vielleicht vergessen haben? Irgendwas, was euch noch einfällt?

Valentin Kunkel   43:39
da gibt es ja je nach Notwendigkeit und Lust, wenn da irgendwas bei euch beiden da ist, Max, Max, wenn ihr euch da schon mit vor engagiert redet, mal mit dem Stefan, ich weiß nicht, wie wir genau das scopen an Teilnehmern. Ich denke, ich bin da immer eher offen für kluge Köpfe, die mit sich engagieren wollen in jeglicher Form da.

Käthe Fellgiebel   43:40
OK.

Valentin Kunkel   43:55
Was das richtige Teilnehmer-Set, das legen wir dann fest, wenn wir die Agenda richtig festgesetzt haben. Aber wenn ihr da Bock drauf habt, meldet das schon mal beim Stefan vor an.
Bei dem Thema C auseinanderzusetzen, also.
Genau.

Käthe Fellgiebel   44:07
Am 17. November haben wir noch eine Vorbesprechung. Da wird glaube ich einiges nochmal klarer.

Valentin Kunkel   44:07
Da macht der Stefan den Käufer-Tag.
Genau.

Käthe Fellgiebel   44:14
Das macht auf alle Fälle richtig viel Spaß. Das Einzige ist, manchmal können sich diese Entscheidungsphasen sehr entziehen. Das kann für uns, die wir wahrscheinlich jetzt, also ich gehe dann mal davon aus, dass es euch ähnlich geht, eher so Herz-On sind, manchmal ein bisschen nerven und dann manchmal verderben dann auch zu viele Köche den Brei von daher ist manchmal auch ganz gut, sich da dann rauszuhalten.
Ja, also vielleicht dann eher punktuell für die Entwicklungssachen oder wo es dann konkreter wird, würde ich euch ans Herz legen, damit ihr da nicht gelangweilt seid am Ende.

Valentin Kunkel   44:39
No, say.
Ich will jetzt sagen, wenn wenn sie dass ihr geht, meldet beim Stefan Vorabend, dann weiß er Bescheid, der weiß es auf jeden Fall, dass ihr euch damit auch auseinandersetzt genau.
Huh.

Max Faßbender   44:52
Also.

Käthe Fellgiebel   44:53
Cool.

Max Kirschning   44:54
Cool, we go.

Valentin Kunkel   44:56
Danke euch beiden.

Käthe Fellgiebel   44:56
Ich fasse den Termin jetzt noch kurz zusammen und schicke euch dann ein Update per Mail. Soll da noch irgendjemand ein CC drauf, der euch einfällt, oder passt das so? Fasst da nur zusammen, was wir für Entscheidungen hatten und was die To-Dos jetzt an der Stelle für euch sind?

Max Faßbender   45:08
Ich seh.
Can I picture up?

Valentin Kunkel   45:12
OK.

Max Kirschning   45:13
Klingt gut.

Käthe Fellgiebel   45:13
gibt

Max Faßbender   45:15
Jo.

Käthe Fellgiebel   45:15
Super, dann schon mal schönes Wochenende und bis bald.

Valentin Kunkel   45:19
Bis dann. Ciao.

Max Kirschning   45:19
Danke, dir auch. Ciao, ciao.

Max Faßbender   45:19
Schönes Wochenende. Ciao.

Käthe Fellgiebel   45:21
Tschüss.

Käthe Fellgiebel stopped transcription
