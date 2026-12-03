# 0003: Basic Auth über CloudFront als einziger Zugriffsschutz

- **Status:** angenommen
- **Datum:** 2026-11-30

## Kontext

Der Prototyp soll nicht öffentlich sein (unveröffentlichtes Produkt, Konditionen, Testdaten), aber Testpersonen und
Moderation müssen ohne Konto einfach hinein. Echte Anmeldung mit Rollen kostet Tage.

## Entscheidung

Eine **CloudFront Function** prüft HTTP Basic Auth (ein Benutzer, Passwort aus der CI-Variable `WEB_PASSWORD`,
base64 im Funktionscode) für alle Pfade, auch `/api/*`. Der ALB lässt nur die CloudFront-Prefix-List mit dem
geheimen Header `x-origin-verify` durch, sodass die API nicht an CloudFront vorbei erreichbar ist. Es gibt **keine
Rollen**: Die Anmeldung im Portal ist nur gespielt (Seitenzustand).

## Alternativen

- **Cognito/NextAuth mit Rollen:** richtig für ein Produkt, zu teuer für fünf Tage und für den Test ohne Nutzen.
- **IP-Allowlist:** Testpersonen sitzen in wechselnden Netzen.

## Konsequenzen

- Wer das Passwort kennt, sieht alles: Portal, Service-Seite, Feedback-Board, alle Leads.
- Das Passwort steht im deployten Funktionscode; Wechsel nur per Deploy. Kein Schutz für sensible Daten.
- CloudFront → ALB läuft per HTTP; Schutz nur durch Prefix-List und Header (Schuld: HTTPS bis zum Origin).
- Für ein Produkt ersetzt durch echte Auth mit Rollen (Endkund:in, Installateur, Support).
