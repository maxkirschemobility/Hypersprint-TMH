# Glossar: verbindliche Begriffe

Gilt für alle sichtbaren Texte in `apps/web` (Komponenten, `content/`, `lib/`) und für Code-Namen, wo ein Begriff
im Namen steckt. Stand 2026-12-03. Abgeleitet aus dem sichtbaren UI und den Feedback-Entscheidungen im Changelog
(`apps/web/content/changelog.ts`). Der Test `apps/web/test/glossar.test.ts` sichert die wichtigsten Regeln ab.

Zielgruppe: **E** = Endkund:in, **I** = Installateur, **intern** = Support/Sprint-Team (z. B. `/service/`).

| Begriff | Definition (ein Satz) | Zielgruppe | Nicht verwenden |
| --- | --- | --- | --- |
| **eyond Home** | Das Produktpaket aus ChargeLine BiDi, eyond Energiemanager und optional dem eyond Home Stromtarif, mit dem das E-Auto das Zuhause versorgt. | E, I, intern | eyondHome, eyond home (außer im App-Namen „eyond home App“), EYOND home |
| **Home-Check** | Der Konfigurator für Endkund:innen (Variante `kunde`, Seite `/eyond-home/home-check/`), der in sechs Schritten Anlage und Ersparnis ermittelt. | E | Homecheck, Home Check, Kompatibilitäts-Check (für den Endkunden-Konfigurator) |
| **Kompatibilitäts-Check** | Die Installateur-Variante des Konfigurators (Variante `installateur`) im Portal; außerdem die Geräteprüfung auf `/kompatibilitaet/`. | I (Geräteprüfung auch E) | Kompatibilitätscheck (ohne Bindestrich), Home-Check (im Portal), Projektcheck |
| **Lead** | Ein Kunde, den der Installateur im Portal betreut, egal ob über eyond Home vermittelt oder selbst eingebracht. | I, intern | Kundenauftrag, Projekt (für den Lead selbst) |
| **Anfrage** | Ein über „Installateur finden“ vermittelter Lead, den der Installateur noch nicht angenommen hat („Neue Anfragen“, „Lead annehmen“). | I | Anfrage für Support-Kontakte |
| **eigener Kunde** | Ein Kunde, den der Installateur selbst im Portal anlegt (Menüpunkt und Knopf „Kunden einbringen“). | I | Kunde einbringen (Einzahl), Neuen Kunden anlegen |
| **Support-Anfrage** | Eine Nachricht über das Support-Kontaktformular `/support/`, die im Support auf `/service/` landet. | E, I, intern | Anfrage (ohne „Support-“), Ticket (im sichtbaren Text für Kund:innen) |
| **eyond Energiemanager** | Das Gerät, das PV-Anlage, Speicher, Wärmepumpe und Wallbox im Haus gemeinsam steuert. | E, I | Energy Manager, eyond Home Energy Manager, HEMS, eyond HEMS (im Produkttext) |
| **ChargeLine BiDi** | Die bidirektionale Wallbox von The Mobility House, die das E-Auto laden und das Haus aus dem Auto versorgen kann. | E, I | ChargeLine Bidi, Chargeline |
| **eyond Home Stromtarif** | Der Stromtarif von eyond mit festem Arbeitspreis und monatlichem Bonus (u. a. je zu Hause geladener kWh); Voraussetzung ist ein Smart Meter. | E, I | eyond Tarif, eyond-Tarif |
| **Vehicle-to-Home Lösung** | ChargeLine BiDi plus eyond Energiemanager ohne Tarifwechsel, im Ergebnis „Option 1“ (Option 2 = zusätzlich eyond Home Stromtarif). | E, I | Vehicle-to-Home-Lösung, V2H-Lösung (im Fließtext) |
| **Inbetriebnahme** | Der Abschluss beim Kunden: Geräte registriert, Seriennummern erfasst, Anlage läuft; ein Lead mit erledigter Inbetriebnahme ist abgeschlossen. | I, intern | Installation abgeschlossen, Go-live |
| **Installationscheck vor Ort** | Die Prüfung beim Kunden nach dem Kompatibilitäts-Check am Schreibtisch (Fotos vom Zählerschrank, App sagt welche). | I | Vor-Ort-Check, Installations-Check |
| **Partnershop** | Der externe Shop von The Mobility House, in dem Partnerbetriebe die Komponenten bestellen. | I | Partner-Shop |
| **Technik-Coach** | Ein Ansprechpartner, der auf Wunsch das erste Projekt begleitet; immer als Angebot „auf Wunsch“, nie als Pflicht. | I | Techniker-Coach, Pflicht-Coaching |
| **Smart Meter** | Der intelligente Zähler, Voraussetzung für den eyond Home Stromtarif und den Bonus (ohne Tarifwechsel, also nur Hardware, nicht nötig); vorhanden, über den Partner Metrify eingebaut (Einbau kostenfrei, jährliche Messkosten) oder selbst beantragt. | E, I | Smartmeter, intelligenter Zähler (als Hauptbegriff) |

## Sonderfälle und Entscheidungen

- **„Frag den Energy Manager“** ist nur der Name des (abgeschalteten) KI-Chats (`CHAT_AKTIV` in `lib/chatKontext.ts`)
  und bleibt so; ebenso die interne Bezeichnung des Chat-Kanals „Energy Manager (KI)“ in der Wissensbasis. Sonst heißt
  das Gerät immer „eyond Energiemanager“. Umgestellt in diesem Paket: Preisposition (`lib/preise.ts`), Statusanzeige
  (`components/StatusPill.tsx`, Standardname), Support-Thema (`lib/supportagent.ts`, intern „eyond Energiemanager (HEMS)“)
  und der Ladehinweis der Typenschild-Erkennung („Wir lesen das Typenschild …“, dort war der Chat-Assistent gemeint,
  nicht das Gerät).
- **HEMS** ist intern (Support-Thema, Weiterleitung an den Solarmanager-Support) und als Gattungsbegriff in Klammern
  erlaubt („Ein Energiemanager (HEMS) steuert …“, HEMS eines Drittanbieters im Tarifrechner), nie als Produktname.
- **Kompatibilitäts-Check mit Bindestrich:** Im Portal überwog die Bindestrich-Form klar (rund 66 zu 10 Stellen) und
  ist seit dem Feedback „Portal: Kompatibilitäts-Check statt Home-Check“ festgelegt. Alle Stellen ohne Bindestrich
  (Geräteprüfung `/kompatibilitaet/`, Ergebnis-Kasten im Konfigurator, Landingpage für Installateure, Testleitfaden)
  sind angeglichen.
- **Home-Check vs. Kompatibilitäts-Check:** Endkunden-Seiten sagen „Home-Check“, wo der Konfigurator gemeint ist;
  „Kompatibilitäts-Check“ heißt dort nur die Geräteprüfung `/kompatibilitaet/`.
- **Partnershop:** zuletzt per Feedback (Seitenleiste des Portals, 2026-12-03 18:02) so festgelegt; die Landingpage
  für Installateure und der Ablauf „Material bestellen“ sagten „Partner-Shop“ und sind angeglichen.
- **eyond Home Stromtarif:** Die Langform ist per Feedback (Optionen im Ergebnis) festgelegt und steht in Überschriften
  und Optionen. Im Fließtext überwiegt noch „eyond Stromtarif“ (rund 50 Stellen, viele in `lib/konfigurator.ts`); das
  bleibt als zulässige Kurzform nach erster Nennung, die Angleichung ist ein eigener Schritt nach dem Aufteilen von
  `lib/konfigurator.ts`.
- **Smart Meter** schreibt sich allein ohne Bindestrich, in Zusammensetzungen mit („Smart-Meter-Messkosten“).
- **Bidi-Wallbox / BiDi-Wallbox** taucht nur als Gattungsbegriff auf (Zeitraffer, Support-Thema); der Produktname ist
  ChargeLine BiDi.
- **Support:** Auf der internen Seite `/service/` heißen die Abschnitte jetzt „Eingegangene Support-Anfragen“ und
  „Support-Anfrage bearbeiten“, damit sie nicht mit den Lead-Anfragen im Portal verwechselt werden.

## Code-Namen

| Begriff | Code |
| --- | --- |
| Kompatibilitäts-Check eines eigenen Kunden | `components/partner/KundeKompatibilitaetsCheck.tsx` |
| Kompatibilitäts-Check eines Leads | `components/partner/LeadKompatibilitaetsCheck.tsx` |
| eigener Kunde (Stammdaten, Prüfung, Vorbelegung) | `lib/eigener-kunde.ts` (`EigenerKunde`, `pruefeEigenenKunde`, `vorbelegungAusStammdaten`) |
| Anfrage (offener Lead) | `lib/neue-anfragen.ts`, `components/partner/NeueAnfragen.tsx` |
| Support-Anfrage | `components/service/SupportAnfrage*.tsx`, `components/service/EingegangeneSupportAnfragen.tsx`, `lib/supportkontakt.ts` |
| Home-Check (Pfade, Links) | `lib/homeCheck.ts` |
