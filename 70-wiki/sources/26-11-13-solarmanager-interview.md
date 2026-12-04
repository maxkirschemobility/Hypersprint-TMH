---
type: wiki
kind: source
id: 26-11-13-solarmanager-interview
owner: orchestration
title: Solarmanager-Schulungssession mit Kathrin Rust (Produkt, Plattform, Installateur-Onboarding)
updated: 2026-11-27
sources: ["[[20261113-quelle-solarmanager-interview-teil-1]]", "[[20261113-quelle-solarmanager-interview-teil-2]]", "[[20261113-quelle-solarmanager-interview-teil-3]]", "[[20261113-quelle-solarmanager-interview-teil-4]]"]
---

# Solarmanager-Schulungssession mit Kathrin Rust

- **Typ:** Transkript (Schulung/Q&A, ca. 3 Std., Teams, in vier Teilen; Teil 1-4 folgen aufeinander, Anfang/Ende der Teile teils überlappend)
- **Datum:** 2026-11-13 (Freitagnachmittag)
- **Beteiligte:** [[kathrin-rust]] (Geschäftsführung Solarmanager Deutschland), [[claudia-haepp]] (Moderation), [[niklas-hemberger]], [[lars-lubatschowski]], Julian (Produktmanagement Charging/Handel), Claudio Schmaus (Produktmanager BiDi-Wallbox), Fabian (Installer-Team, Rolle laut Fragen im Transkript), "Nico" (nicht eindeutig zuordenbar), weitere Kolleg:innen aus Produkt, Operations, Go-to-Market, Technik und Vertrieb (Sprecher meist nur als SPEAKER_xx gelabelt)
- **Raw:** [[20261113-quelle-solarmanager-interview-teil-1]], [[20261113-quelle-solarmanager-interview-teil-2]], [[20261113-quelle-solarmanager-interview-teil-3]], [[20261113-quelle-solarmanager-interview-teil-4]] (vier Teile)
- **Hinweis:** Alle Produkt- und Prozessaussagen stammen von Rust und sind Herstellersicht, nicht TMHE-Position. Das Transkript hat viele Verhörer (siehe [[wiki-glossar]]). Claudia kündigt am Ende an, den Call-Inhalt in den [[hypersprint]] zu geben.

## Zusammenfassung

Rust erklärt [[solarmanager]] (Schweizer Hersteller, 2018 gegründet, deutsche 100-%-Tochter), das Energiemanagement-Gateway ("Flux" und "Connect"), die Endkunden-App, die Installateurs-App, die OEM-Plattform und die Wissensdatenbank, jeweils mit Live-Demo. Dazu den neuen Optimierer "Aria" (modellprädiktiv, Fahrpläne in der Cloud berechnet und aufs Gateway geschoben). Für den [[installateur-kanal]] liefert die Session erstmals belegte Mechanik: Freigabe der Installateure durch TMH, Installation per QR-Scan und E-Mail-Zuordnung, Support-Aufteilung zwischen TMH und Solarmanager, Vertriebs- und Schulungsangebote.

## Neue Erkenntnisse

**Installateur-Onboarding und Rollen (Rust)**
- Installateure registrieren sich auf der Solarmanager-Plattform unter dem TMH-OEM-Account; **TMH muss sie freigeben** (Schutz vor Wettbewerbern, Schutz der Wissensdatenbank). Danach betreut der Solarmanager-Vertrieb sie mit Welcome-Mail (Installationsanleitung, Support-Kontakt, Terminbuchung); es gab schon eine wöchentliche Installateur-Sprechstunde.
- Große Installateure (ca. 10-100 Mitarbeitende) sollten persönlich abgeholt werden (ca. 30 Minuten Einführung). Solarmanager schult TMH-Support und -Vertrieb, kann Webinare mit TMH-Hintergrund/-Folien mitfahren und nennt das "all-inclusive". Ob das für TMHE-Installateure kostenlos ist, ist nicht gesagt.
- Kleine Betriebe brauchen oft keinen Support: Täglich bauen Installateure ohne je Kontakt mit Solarmanager.
- Drei Ebenen: TMH (OEM, sieht alles), Installateure (sehen nur ihre Kunden, im Servicefall per Nutzungsbedingungen mit Zugriff; Kunde kann sie entfernen), Endkunden. TMH sieht pro Installateur, wie viel er verbaut; Fehler-Monitoring mit Mail-Benachrichtigung, Zuordnung und Notizen.

**Installation (Rust, Demo der Installateurs-App)**
- Endkunde anlegen: QR-Code am Gateway scannen, E-Mail des Kunden eingeben, damit wird das Gerät dem Kunden zugeordnet (bei TMH automatisch dem TMH-Account). Der Kunde bekommt eine Welcome-/Einladungsmail; er muss bei der Installation nicht anwesend sein, der Installateur kann auch von zu Hause weitermachen (nur Netzwerkverbindung nötig).
- Geräte per "+" hinzufügen, IP-Suche im Netzwerk, Installationsanleitung pro Gerät in der Wissensdatenbank (mit Screenshots der Geräte-Einstellungen). Der Installateur bindet die großen Assets ein (Wechselrichter, Wärmepumpe, Wallbox, Speicher); Kleingeräte kann der Kunde selbst anlegen.
- **Flux** (Steckernetzteil + LAN, kann ein Kunde ohne Elektro-Schein hängen) ca. 600 kompatible Geräte; **Connect** (Hutschiene, RS485, In-/Outputs, z. B. SG-Ready, Sperrsignale) ca. 800; **kein Preisunterschied**, Connect ca. 80 % des Absatzes. Beim Flux sind inkompatible Geräte in der App nicht auswählbar.
- § 14a- und EEBus-Einstellungen kann nur der Installateur (und TMH) ändern, nicht der Endkunde.
- Typische Installateur-Hilfen: Relais "Shelly" (ca. 70 €) für Teich-/Poolpumpen; Wunsch von Niklas/Sales nach einer Use-Case-Übersicht ("was bedeutet das Hutschienen-Gerät für mich"), Rust bietet gemeinsamen Aufbau an.

**Support (Rust)**
- Laut Vertrag macht TMH First Level nur so weit, wie die Wissensdatenbank reicht; danach direkt Support-Ticket an Solarmanager (Second Level, Ticketnummer, Solarmanager-ID als eindeutiger Schlüssel). Telefon Mo-Fr 8-17 Uhr (ca. eine Stunde Mittagspause), in Deutschland drei Personen im Support, Überlauf in die Schweiz (fünf). Die Wissensdatenbank ist nur für auf der Plattform registrierte Mitarbeitende/Installateure zugänglich; TMH kann Artikel (z. B. zum Flex-Tarif) schreiben lassen. Zugang haben bisher Niklas, Frank und Jan; Niklas kann weitere Mitarbeitende mit Lese-/Schreibrechten anlegen ([[frank-schwennemann]]).
- Endkunden-Support: Die Angst vor vielen Rückfragen sei laut Rust unbegründet (öffentliche Hotline, über 60.000 Kunden auf der Plattform, kaum Anrufe; Anrufer meist Nerds); Infobuttons, Tour beim ersten Start. Solarmanager prüft Chatbot/KI-Support.

**Kompatibilität**
- Öffentliche Kompatibilitätsliste ("unterstützte Geräte", 842 Geräte), filterbar mit teilbaren Filter-Links, per API abrufbar; Kunden haben sie im eigenen Design nachgebaut. Geräte werden über Modbus-Protokoll, Testanlage und Hersteller-Ansprechpartner aufgenommen; getestet wird bei Herstellern oder bei Friendly Customers, reaktives Monitoring (Heatmap über Seriennummern). Bei Ladestationen testet Solarmanager teils selbst (die TMH-Box hing bei einer Solarmanager-Kollegin/einem Kollegen).
- Nicht gelistete Wärmepumpen lassen sich meist per SG Ready/PV Ready anbinden (spart ca. 200 €/Jahr), tiefe Integration (lesen/schreiben) spart laut Rust 400-800 €/Jahr, ca. 20 % höhere Winter-Autarkie (Herstellerangabe, nicht geprüft).

**Vertrieb und Installateur-Motivation (Rust, im Dialog mit [[lars-lubatschowski]])**
- Solarmanager vertreibt dreistufig (Elektrogroßhandel, Installateur, Endkunde) ohne B2C- und ohne B2B-Marketing: "mehr Push als Pull", erste Installateure berichten, dass Kunden den Solarmanager verlangen (Weiterempfehlung). Der lokale Handwerker hat laut Rust mehr Vertrauen als Werbung.
- Lars fragt, warum ein Installateur das bei geringer Marge verbauen soll. Rust: Nicht wegen 100 € Marge, sondern weil er ein Problem löst (§ 14a, dynamische Märkte, Wärmepumpenförderung mit EEBus, Wärmepumpe soll solar laufen); viele Installateure haben es selbst zu Hause. Geld-zurück-Angebot für Test-Käufe, bisher nie genutzt.
- B2B2C denken: Das Thema ist für Installateure kein Tagesgeschäft, man muss ihnen Vertrieb abnehmen. Mittel: Endkunden-Flyer (bestellbar), Demo-App als Vertrauensbeweis, Mitarbeiterkonditionen für Vertriebler, die es selbst nutzen.
- Der Installateur kann sein Logo in der Endkunden-App hinterlegen. Das Einsparungs-Widget zeigt Potenziale ("mit Batterie weitere 400 €"); Idee Rust/Claudia: einen Hinweis zu BiDi-Box/Flex-Batterie ergänzen als Trigger für Cross-/Upselling über den Installateur.
- Kunden öffnen die App im Schnitt einmal täglich; Einsparungs-Widget ist laut Rust das Weiterempfehlungsinstrument (WhatsApp-Gruppen in der Nachbarschaft).

**BiDi und Installateure (Rust, Hörensagen)**
- Auf die Frage, was sie hören wollen, nannten ca. 80 % der Installateure bei einer Veranstaltung BiDi (Rust). Kostal sehe laut Rust AC-bidirektional die nächsten zwei Jahre nicht (Bedeutung im Transkript unklar).
- Solarmanager unterstützt drei BiDi-Boxen (eine namentlich verhört, außerdem Ambibox und die von TMH). Rust gibt Hörensagen eines Kollegen wieder, die TMH-Box sei am leichtesten zu installieren (Ambibox: Hand reinstecken); Claudio Schmaus bestätigt als Produktmanager "ziemlich simpel". Rust: Der USP für Installateure ist die Installationszeit ("zehn Minuten statt fünf Stunden").
- Solarmanager beschränkt Auto-Anbindung per Cloud auf ein bis zwei Autos; Autohersteller berechnen 1-2 € pro Monat je Schnittstelle, deshalb Premium-Add-on. BiDi-Box liefert den SOC lokal.
- Rust: Deutsche Kunden überspringen den dynamischen Tarif ("Bausparer, keine Einzelaktienbesitzer"); ein Flexibilitätsprodukt sei "der ETF" bzw. wie eine Bonuskarte. TMH sei das einzige Flex-Angebot im Solarmanager ("Angebot sichern" routet auf die TMHE-Abschlussstrecke). Einzelmeinung einer Herstellerin.

**Termine und Aktionen**
- Messe Anfang Dezember (nur Installateure, Name verhört, siehe [[wiki-glossar]]) mit möglichem gemeinsamem Stand; kostenlose Tickets für eingeladene Installateure, Fabian gleicht seine Liste ab. Gemeinsame Kommunikation vorab geplant.
- E-Mail-Kampagne läuft an; Autohaus-BiDi-Events (Mercedes-Händler wäre laut Rust bereit); Webinare; Claudia: Launch des Komplettpakets "Anfang nächsten Jahres", davor Schnittstellen und Tarif gegeneinander testen.
- Tour (Onboarding) in der White-Label-App: in der ersten Variante nicht angepasst, geplant (Lars). CO2-Einsparung zeigt Solarmanager bewusst nicht; auf Wunsch als Sonderlösung (TMH müsste Berechnung verantworten).
- Rust schickt die Präsentation nach.

## Offene Punkte
- Provision/Marge: nicht besprochen; Rusts Antwort legt Problemlösung statt Marge als Motiv nahe (nicht belegt für TMHE-Installateure).
- Schulung: Wer trägt Kosten und Organisation für Installateure (TMHE oder Solarmanager)?
- Wie sieht der Support-Prozess bei TMHE konkret aus (wer ist First Level, Zeiten)? Vertraglich: Solarmanager-Second-Level beginnt direkt nach der Wissensdatenbank.
- Stand der Installateurs-App im TMH-Design (Aussage Tech-Absprache: Mitte November, [[26-10-23-tech-absprache]]).

## Entscheidungen / Zusagen
- Zusage Rust: Folien und Demo im TMH-Design, Vertriebs-/Support-Webinare mitfahren, Installateur-Use-Case-Slide gemeinsam bauen, Follow-ups, anonymisierte Nutzungsdaten zu Aria später.
- Zusage TMH: Fabian prüft Installateur-Liste für die Messe; Claudia nimmt mit, wer Zugang zur Plattform/Wissensdatenbank bekommen soll.

## Erwähnenswerte Zitate
- Rust: "keiner meiner Installateure verbaut einen Solarmanager, weil er damit 100 Euro verdienen kann" (sinngemäß, Teil 4).
- Rust: "Man kann also auch ohne Support den Solarmanager verbauen" (Teil 4).
- Rust: "Wir haben noch mehr Push als Pull" (Teil 4).

## Betroffene Seiten
[[installateur-kanal]], [[solarmanager]], [[kathrin-rust]], [[smart-meter-und-14a]], [[hems]], [[bidirektionales-laden]], [[wiki-glossar]], [[open-questions]], [[20261125-quelle-lars-installateur-hypothesen]]
