---
type: wiki
kind: workshop
id: handover-b2c-hypersprint
owner: orchestration
title: Handover an b2c-hypersprint (Lösungsthemen für den Prototyp)
updated: 2026-11-30
sources: ["[[20261130-quelle-offene-punkte-loesung]]"]
---

# Handover an `b2c-hypersprint`

Für wen: die Entwicklung im Repo `~/dev/tmh/b2c-hypersprint` (Next.js-Export, FastAPI-Beratungs-Agent, CDK). Fachliche Herleitung und Status der Themen: [[loesungs-themen]]. Alle Zahlen stammen aus einer Notiz von Käthe vom 2026-11-30 und sind unbestätigt; im Prototyp deshalb als Mock kennzeichnen (`mock: true`, wie in `apps/api/app/tools.py`).

## Was neu in die Lösung soll

| # | Thema | Fachliche Aussage (unbestätigt) | Wirkung im Prototyp |
|---|---|---|---|
| 1 | Zwei Produktstufen | **V2H** (im Haus) = Vorprodukt „Warteprodukt“/„Wartetarif“; **H2G/V2G** (Einspeisung ins Netz) = Flagship. Zielprodukt ist das Haus. Wartestufe ca. 30 % weniger Vergütung, weil nichts eingespeist wird. | Agent erklärt beide Stufen und den Aufbaupfad. `estimate_savings` rechnet je Stufe (Parameter `stage`: `v2h`/`v2g`, Faktor 0,7 auf die Einspeisevergütung als Mock-Annahme). `get_tariffs` führt Wartetarif und Flagship getrennt. |
| 2 | Smart Meter in der Strecke | Neuer Partner **metrify** (nicht blue meter), Verbau evtl. schneller. Vor Start kein Smart Meter nötig; ca. 50 % der Kunden haben schon einen. | Baukasten-Baustein `smartmeter` (`none`/`have`/`want`) existiert bereits. Ergänzen: bei `none` im Ablauf einen Smart-Meter-Schritt (metrify) einplanen, der den Start nicht blockiert. |
| 3 | Preislogik BiDi | BiDi kostet vor Endkunde **2.999 €**. Installateure haben einen Einkaufspreis und setzen den Endkundenpreis aus eigener Marge plus Installationspreis. | Preis nur als Richtwert/Spanne zeigen, nie als verbindlichen Festpreis. Agent-Prompt: Hinweis „Endpreis legt dein Installateur fest“. Unklar, ob 2.999 € inkl. Installation und MwSt. gilt. |
| 4 | Mercedes-Referral | Mercedes-Kunden mit PV erhalten einen Referral für TMHE bzw. den **eyond-Tarif**. | Einstiegsvariante (z. B. Query-Parameter `?ref=mercedes`) setzt `focus`/`config` für den Agent vor (`build_system_prompt`), Herkunft wird mitgeführt. |
| 5 | Leasing und virtuelle Meilen | Kunden fragen das öfter. Keine Antwort vorhanden. | Nur FAQ-/Agent-Antwort „klären wir mit dir“; nichts erfinden. Als offener Punkt führen. |
| 6 | Zwei Einkaufswege | Je nach Herkunft: Kunde geht auf der Landingpage selbst in den Warenkorb, oder der Installateur übernimmt Einkauf und alles (Info Käthe 2026-11-30, unbestätigt in Details). | Einstiegsvariante bestimmt Pfad (Direktkauf vs. Installateur-Übergabe). Zuordnung Herkunft -> Pfad offen, im Prototyp als Mock/Parameter, nicht festschreiben. |

## Konkrete Code-Anknüpfungspunkte

- `apps/api/app/tools.py`: `TARIFFS`, `BAUKASTEN_OPTIONS`, `estimate_savings`, `get_tariffs` (Stufen, Referral-Tarif eyond als Beispiel ergänzen).
- `apps/api/app/agent.py`: `SYSTEM_PROMPT`, `build_system_prompt(focus, config)` (Stufenlogik, Preis-Hinweis, Referral-Kontext).
- Web (`apps/web`): Baukasten und Einstiegsvarianten. Texte Deutsch, Du-Ansprache, Brand-Regeln aus der Guideline (`2026-07-20-tmh-web-brand-design-guideline`).
- Pro neuer Regel/Rechnung ein Test (Repo-Konvention), z. B. Stufenfaktor und Referral-Parsing.

## Nicht erfinden, sondern offen lassen

- Herleitung der 30 % und Geltung für alle Kundengruppen.
- Wer Smart Meter beschafft/installiert (metrify, Installateur, Netzbetreiber) und Durchlaufzeit.
- Trigger und Vertragsmechanik für den Wechsel Wartetarif -> V2G.
- Inhalt der Leasing-/Meilen-Antwort; Ablauf und Vergütung des Mercedes-Referrals.

Stand der Fragen: [[open-questions]].

## Hinweise zur Zusammenarbeit

- Das Wiki ist die Quelle für Fachliches; im Repo nicht duplizieren, nur verweisen (siehe CLAUDE.md dort).
- Neue Erkenntnisse zurück ins Wiki (Käthe), nicht nur in Code-Kommentare.
