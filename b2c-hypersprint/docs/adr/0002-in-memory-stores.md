# 0002: In-Memory-Stores für Leads, Angebote, Support-Kontakt und Übergabe

- **Status:** angenommen
- **Datum:** 2026-12-02

## Kontext

Der Test soll zeigen, dass ein Lead aus dem Home-Check im Installateur-Portal ankommt, dass Angebote vorgemerkt und
Support-Anfragen gestellt werden können. Dafür brauchen wir einen gemeinsamen Speicher zwischen zwei Browsern, aber
keine dauerhaften Daten. Testpersonen geben ausgedachte, teils aber echte Kontaktdaten ein.

## Entscheidung

`leads.py`, `angebote.py`, `supportkontakt.py` (je höchstens 200 Einträge, älteste fliegen raus) und `uebergabe.py`
(Verfall nach 15 Minuten) speichern **nur im Speicher des einen Fargate-Tasks** (`desiredCount: 1`). Keine E-Mail,
keine Datei-Übertragung, kein PDF.

## Alternativen

- **DynamoDB wie Feedback/Wissen:** mehr Aufwand (Tabellen, Rechte, Tests), und personenbezogene Testdaten blieben
  dauerhaft liegen.
- **Nur Browser (localStorage):** ein Lead käme nie im Portal auf einem anderen Gerät an.

## Konsequenzen

- **Jeder Deploy und jeder Task-Neustart leert die Daten.** Während des Nutzertests nicht deployen bzw. das
  einplanen; Beispiel-Leads aus `content/partner/leads.ts` sorgen dafür, dass das Portal nie leer ist.
- Skaliert nicht über einen Task hinaus; mehr Tasks würden Daten verteilen.
- Personenbezogene Daten verschwinden von selbst – für den Test ein Vorteil.
- Für ein Produkt: Persistenz mit Löschkonzept nötig (siehe `architecture.md`, Schulden).
