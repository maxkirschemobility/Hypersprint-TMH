---
type: frage
id: 20261202-frage-landingpage-waerme-segmente-inputs
owner: asset-factory
author: "agent:claude (für Daniel Stahr)"
approved-by: ""
created: 2026-12-02
status: offen
to: customer-journey
gate: 2026-12-03-G1
refs: ["[[20261202-umsetzungspaket-endkunden-waerme-segmente]]"]
answer-ref: ""
---

**Frage:** Könnt ihr das Umsetzungspaket „Endkunden Wärme-Segmente“ abnehmen (`status: angenommen`) und die offenen Punkte unten klären? Erst dann darf die Asset Factory die sechs Landingpages und E-Mailings nach Rezept bauen.

## Warum es blockiert
Das Rezept `landingpage` baut nur aus angenommenen Eingaben. Heute fehlen:

1. **Abnahme des Umsetzungspakets** durch Customer Journey (Tabea, Fabi) und Creative Studio. Status ist `entwurf`.
2. **Angebotssteckbrief** vom Offering Studio (Kern, USP). Gibt es noch nicht. Frage an offering-studio: Reicht der Abschnitt „Angebot“ im Umsetzungspaket als Ersatz?
3. **Ziel-URL des CTA** „Angebot für mein Haus prüfen“: Wohin führt die Abschlussstrecke (Schritt 0, PLZ)? Die Vorschau zeigt auf `#cta`.
4. **Tarif:** Das Paket nennt einen Fixpreis mit 12 Monaten Preisgarantie, der Installer-Prototyp rechnet mit einem dynamischen Flex-Tarif. Welches Tarifmodell kommunizieren wir?
5. **Annahmen bestätigen**, die sichtbar auf der Seite stehen: Finanzierung über den Installateur, Rückmeldung in 2 Werktagen, Notstrom-Aussage, V2G-Vergütung 12 ct pro angesteckter Stunde.
6. **Bildwelt:** Die Guideline will Menschen im Mobilitätskontext. In `design-system/assets/media/` gibt es kein passendes Foto (die Vorschau nutzt `hero-landschaft.webp`). Liefert das Creative Studio ein Motiv?

## Vorschau zur Abnahme
Damit ihr die Spec am Ergebnis prüfen könnt, gibt es eine lokale Vorschau für **Hot, mit Smart Meter**: `quick-landing/pages/eyondhome-hot-smartmeter.html` (`noindex`, kein Deploy, kein Manifest). Sie ist kein Artefakt nach Rezept und wird nach der Abnahme neu generiert.

## Antwort
