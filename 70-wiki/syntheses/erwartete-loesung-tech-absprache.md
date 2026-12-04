---
type: wiki
kind: synthesis
id: erwartete-loesung-tech-absprache
owner: orchestration
title: Erwartete Lösung und Sprint-Output (Stand Tech-Absprache)
updated: 2026-11-02
sources: ["[[20261023-quelle-tech-absprache]]", "[[20261023-quelle-tech-absprache-miro.pdf]]"]
---

# Erwartete Lösung und Sprint-Output (Stand Tech-Absprache)

**Kurzfazit:** Aus der Tech-Absprache ([[26-10-23-tech-absprache]]) ergibt sich, was TMHE vom Sprint-Output erwartet, großteils zwischen den Zeilen. Es sind Aussagen einzelner Personen, keine TMHE-Entscheidung. Ergänzt [[hems-loesung-wunschbild]].

## Was TMHE erwartet (Aussagen)
- **Entscheidung statt Vision:** Nach dem Sprint soll klar sein, was TMHE für den Go-to-Market genau macht, mit möglichst hoher Sicherheit, ob es für Kunden funktioniert ([[valentin-kunkel]]).
- **Weiterverwendbares Setup:** Ergebnisse (z. B. ein KI-Kundenmodell, das man befragen kann, Prototypen) sollen bei TMHE liegen und für Folgefragen nutzbar sein ([[valentin-kunkel]]). Code gehört TMHE, sollte in TMHE-GitHub/AWS (Beta) abgelegt werden. **Widerspruch, Stand 2026-11-02:** Hosting jetzt bei iteratec (GitLab, AWS) (mündlich von [[kaethe]], 2026-11-02; Absender bei TMHE unbekannt). Damit wird die Übergabe an TMHE ein eigener Schritt.
- **Verproben mit echten Kunden:** Beispiel "500 Kunden und Agent-Kunden befragen", danach weitere Stakeholder abholen (Valentin).
- **Schneller Prototyp des Endprodukts:** Durch den Flow gehen, sehen, was beim Kunden nicht funktioniert ([[max-fassbender]]); nichts Store-Reifes ([[kaethe]]).
- **Einstieg vorne in der Journey:** Landingpages, Pitches, Sales/Offering, nicht App-Entwicklung (Valentin, Bauchgefühl). Passt zu [[online-abschlussstrecke]] und zum Ziel Endkunden-PMF aus dem Kickoff.
- **Bestehende App als Ausgangspunkt:** Die White-Label-App von [[solarmanager]] im TMHE-Brand existiert bereits (nativ, Figma vorhanden). Anpassung im Sprint ungeklärt; Alternative Screen-Prototypen.
- **Eigene HEMS-/Integrationslösung:** nicht im Sprint, nicht vor nächstem Jahr (Valentin; unbestätigt).

## Was Käthe als Build-Annahme hat (nicht von TMHE bestätigt)
- Endkunden-App (Solarmanager-Kunden, PV/Auto/Charger), Backend, Installateur-Web-App, optional KI-Agent im Produkt (Kompatibilitäts-Ruleset + LLM). Käthe: KI-Teil wohl nicht erreichbar.
- Kompatibilität von Geräten und Entlastung der Installateure als möglicher Kernschmerz (Käthes Recherche, Max F. sieht es auch als große Frage). Solarmanager löst das über Kompatibilitätslisten und In-App-Installationswizards; API-Integration anfangs nicht.

## Was gegen eine App-Lösung spricht
- Test-/Rollout-Weg: Solarmanager-App läuft derzeit im Solarmanager-App-Store, TMHE-Store unklar ("Nico" klärt).
- Valentin: Scope sitzt eher bei Sales und Offering als bei technischer Lösung.

Offene Punkte: [[open-questions]], To-dos [[prototyp-tech-setup]].
