---
type: wiki
kind: entity
id: solarmanager
owner: orchestration
title: Solarmanager
updated: 2026-11-27
sources: ["[[10-solarmanager-kosten-perplexity]]", "[[09-solarmanager-website]]", "[[20261117-quelle-kaethe-produkt-kundenbeduerfnisse]]", "[[20261117-quelle-prep-meeting]]", "[[20261008-quelle-intro-briefing]]", "[[20261123-quelle-prep-lars]]", "[[20261113-quelle-solarmanager-interview-teil-1]]", "[[20261113-quelle-solarmanager-interview-teil-2]]", "[[20261113-quelle-solarmanager-interview-teil-3]]", "[[20261113-quelle-solarmanager-interview-teil-4]]"]
---

# Solarmanager

**Art:** Organisation (HEMS-Provider), Partner von [[tmhe]]
**Rolle / Relevanz:** Zugang zu einer Kundenbasis von ca. 5000 Kunden ([[2026-10-08-intro-briefing]]).

## Fakten (Tech-Absprache 2026-10-23, [[26-10-23-tech-absprache]])
- Es gibt bereits eine White-Label-App von Solarmanager im TMHE-Brand (nativ, Figma vorhanden); Testversionen laufen noch im Solarmanager-App-Store ([[valentin-kunkel]]).
- Kompatibilität: Solarmanager bietet Kompatibilitätslisten, Anleitungen und In-App-Installationswizards, inzwischen mit Minimal-Branding; API-Integration möglich, anfangs nicht geplant. TMHE bekommt Mitte November die kompletten Apps (Installateur + Endkunde) laut Plan.
- Eigene HEMS-Lösung: nicht im Sprint, nicht vor nächstem Jahr (Valentin, unbestätigt).

## Offene Fragen
- Konditionen und Art des Kundenzugangs? Siehe [[open-questions]]. Verwandt: [[hems]].

## Vorbereitungsmeeting 2026-11-17 ([[26-11-17-prep-meeting]])
- Claudia: Solarmanager hat aktuell kein Flex-Interesse; über die Partnerschaft geht TMHE ins ganze Haus (Auto kann nachts die Wärmepumpe versorgen). Lars fragt nach API und Kompatibilität des Heimsystems; Käthe will Solarmanager-Unterlagen zum Produkt. Einzelaussagen, nicht TMHE-Position.

## Käthe, 2026-11-17 ([[20261117-quelle-kaethe-produkt-kundenbeduerfnisse]], unbestätigt)
- Solarmanager liefert HEMS-Box und App; eyond Home ist die white-gelabelte App. Produktinfos laut Käthe auf der Solarmanager-Website recherchierbar (offen).

## Website-Recherche 2026-11-17 (Details: [[09-solarmanager-website]], Herstellerangaben)
- "Die Box" = Gateway (Flux, Connect, Connect 2); Kunden-App für iOS/Android mit Stromfluss, Gerätesteuerung, Prioritäten; Abos Basic CHF 44/€ 48 und Premium CHF 66/€ 72 pro Jahr (Solar-Manager-Listenpreise, nicht die TMHE-Konditionen).
- Funktionen u. a. Steuerung bis 10 Ladestationen, bidirektionales Laden, § 14a, dynamische Tarife (u. a. Tibber, aWATTar), API.
- Eigene Installations-App für Installateure (QR-Code, automatische IP-Suche) und Installateur-Bereich (Schulungen, Wiki, Portal). Das stützt die Beobachtung aus der Tech-Absprache zur Installateur-App und zu Installationswizards ([[26-10-23-tech-absprache]]).
- Pressemitteilung 2026-06-18 zur Partnerschaft mit TMHE: Home Energy Solution mit V2H, VPP, Behind- und In-front-of-the-Meter-Optimierung; >700 Assets, ca. 90 % der DACH-Systeme. Kein Hinweis auf eyond-Branding, Preise oder Termin.
- Nicht auf der Website gefunden: White-Label-Angebot, Kundenzahl.

## Kosten und Preismodell (Perplexity-Recherche 2026-11-17, ungeprüft; Details [[10-solarmanager-kosten-perplexity]])
- **Gateway** (einmalig): Connect 2 und Flux im deutschen Handel ca. 591–699 € (0 % MwSt.), Listenpreis laut Shops 699 €; kein offizieller Hersteller-UVP gefunden. Verkauf über Händler und Großhandel (Krannich, BayWa r.e., Wagner Solar), Einkaufskonditionen und Margen nicht öffentlich.
- **Abo** (jährlich, direkt vom Hersteller abgerechnet): Basic € 48, Premium € 72. Im Hardware-Kaufpreis enthalten sind 3 Monate Premium plus 9 Monate Basic. Keine Mindestlaufzeit; ohne Abo ist das System laut AGB nicht mehr funktionsfähig (Cloud-Pflicht).
- **Installation:** Elektrofachbetrieb nötig (Zählerschrank, Hutschiene). Kein Solar-Manager-spezifischer Preis; generische Spannen für Energiemanagement inkl. Einbau 800–3.500 € (Drittquellen).
- **Bidirektionales Laden:** laut Hersteller keinem Abo-Tier zugeordnet (Premium-Pflicht ungeklärt); DC-Ladestation nötig; Realisierung u. a. mit Ambibox.
- **Marktzahlen** (Perplexity, Grounding Page): ca. 50.000–55.000 installierte Systeme, über 6.000 angebundene Installateure; 700–842 Geräte. (Die ~5000 erreichbaren Kunden für TMHE sind eine andere Zahl, [[2026-10-08-intro-briefing]].)
- **Wirtschaftlichkeit:** Hersteller nennt keine €-Ersparnis; Drittrechnungen: z. B. 220 €/Jahr bei 1.000 kWh verschobenem Strom (Annahmen 30/8 ct); keine unabhängige DE-Amortisationsstudie.
- **Wettbewerbspreise** (Auswahl): 1Komma5° Heartbeat 599 € + 14,99 €/Monat; E.ON Home 199 € + 9,99 €/Monat; enyo 599 € ohne Abo; clever-PV 72 €/Jahr; SMA Sunny Home Manager ca. 380–400 € ohne Abo.
- **TMHE-Kooperation:** Produktname laut Pressemitteilungen "Home Energy Solution"; "eyond Home" in keiner öffentlichen Quelle verifiziert; keine Preise, Verfügbarkeit "weitere Infos ab Herbst 2026"; bidirektionale Wallbox heißt dort "ChargeLine BiDi". Separat gibt es **eyond Autostrom** (TMHE-Tarif, Smart-Charging-Rabatt 10 ct/kWh mit Smart Meter, 3 ct/kWh ohne; 12 Monate Preisgarantie).

## Gespräch Käthe/Lars 2026-11-23 ([[26-11-23-prep-lars]])
- Lars: HEMS kostet ca. 750–800 € einmalig plus Abo (Perplexity: Gateway 591–699 €, siehe oben; Abweichung ungeklärt); kompatibel mit ca. 90 % der Assets, Rest muss im Konfigurator abgefragt werden (Wechselrichter u. a.).
- Offen und diese Woche zu entscheiden: HEMS mit fremden Tarifen als Einstieg, Anzeige fremder Tarife in der White-Label-App neben dem TMHE-Tarif. Bestandskunden (einige Tausend) werden per Kampagne angesprochen und bleiben in der Solarmanager-App im TMHE-Design.
- Langfristig sollen Solarmanager-Funktionen in die TMHE-Haus-App ([[endkunden-journeys]]); bis dahin Partner-App.
- Installateur-App: Installateure richten Endkundenprofile und Geräte ein; Endkunde findet beim ersten Login alles aufgesetzt.

## Schulungssession 2026-11-13 ([[26-11-13-solarmanager-interview]], Herstellersicht von [[kathrin-rust]])
- Unternehmen: Schweizer Gründung 2018 (zwei promovierte Elektrotechniker), nach Rust jede fünfte PV-Neuanlage in der Schweiz; deutsche 100-%-Tochter; über 6000 registrierte Installateure, über 60.000 Kunden auf der Plattform, über 800 (842 laut Liste) kompatible Geräte, drei Personen im deutschen Support. (Perplexity-Wert 50.000-55.000 Systeme weicht von "über 60.000 Kunden" ab, ungeklärt.)
- Produkt: Gateway als Flux (ca. 600 Geräte) oder Connect (ca. 800, RS485, In-/Outputs), gleiche Software und Preis; Endkunden-App mit Farbkreis, Einsparungs-Widget, Geräte-Autarkie; neuer Optimierer Aria (im Premium-Abo, Rollout seit August, ca. 3000 Kunden/Woche); BiDi-Laden mit Energy Shift (mit TMH und Mercedes entwickelt); Autos per Cloud nur als Premium-Add-on, 1-2 €/Monat Schnittstellenkosten der Autohersteller.
- Plattform: Mandantenfähig mit Ebenen OEM (TMH), Installateur, Endkunde; API; Wissensdatenbank; Monitoring mit Fehler-Mails; Support-Ticket mit Solarmanager-ID. Details für Installateure: [[installateur-kanal]].
- Rust sagt: TMH ist das einzige Flexibilitätsangebot im Solarmanager, "Angebot sichern" soll auf die TMHE-Abschlussstrecke routen. Fremde Tarife (z. B. Rabot, Tibber) sind angebunden; dynamische Tarife werden laut Rust in Deutschland kaum abgeschlossen.
- Widerspruch/Klärung: Die "ca. 90 %"-Kompatibilität ([[2026-10-15-eyond-home-test-landingpage]]) wurde im Interview nicht genannt; Quelle bleibt die Pressemitteilung (ca. 90 % der DACH-Systeme).
