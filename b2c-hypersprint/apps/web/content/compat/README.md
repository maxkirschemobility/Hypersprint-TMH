# Kompatibilitätsdaten

`devices.json` und `meta.json` werden vom Skript `scripts/import-compat.mjs` erzeugt, nicht von Hand gepflegt.

## Aktualisieren

```bash
npm run import:compat -w apps/web              # lädt die Live-Seite
node apps/web/scripts/import-compat.mjs datei.html   # oder eine gespeicherte Kopie der Seite
npm run check
```

## Quelle

Öffentliche Geräteliste von Solarmanager (https://www.solarmanager.ch/produkt/unterstuetzte-geraete/). Die Seite hat keine API: Die komplette Liste steckt inline im Seitenquelltext als `window.SMD_DATA`, das Skript liest nur dieses JSON. Ändert sich der Seitenaufbau, bricht das Skript mit einer Fehlermeldung ab. Neue Gerätetypen in der Liste brechen es ebenfalls (`CATEGORY` im Skript und `CATEGORIES` in `lib/kompatibilitaet.ts` ergänzen).

Stand des Imports: siehe `meta.json` (`retrievedAt` = Abruf, `generatedAt` = Stand der Liste laut Solarmanager). Hinweis des Herstellers: Liste ohne Gewähr, Herstelleränderungen können zu Inkompatibilität führen. Ob wir die Liste dauerhaft in dieser Form weiterverwenden dürfen, ist nicht geklärt.

## Schema (ein Eintrag)

| Feld | Bedeutung | Pflicht |
|---|---|---|
| `id` | `deviceKey` von Solarmanager, eindeutig | ja |
| `category` | aus dem Gerätetyp, siehe `CATEGORIES` | ja |
| `manufacturer` | Hersteller. Fehlt bei sechs generischen Einträgen der Quelle (OCPP-Ladestation, Virtual Switch, Virtueller Summenzähler u. a.) | nein |
| `model` | Bezeichnung ohne vorangestellten Hersteller | ja |
| `status` | `listed` = in der Liste geführt. `verified`, `unverified`, `incompatible` sind im Schema vorgesehen, die Quelle liefert sie nicht | ja |
| `variants` | Baureihen/Varianten (Feld `models`), durchsuchbar | nein |
| `connection` | Anbindung (`commInterfaces`: LAN, RTU, CLOUD, WLAN, SMC2) | nein |
| `gateway` | `flux`, `connect2` (die Liste führt Flux und Connect 2) | nein |
| `functions` | aus Flags der Quelle: Einspeisemanagement, Lastmanagement, Sub-Meter, Phasenumschaltung, OCPP, Aktive Batteriesteuerung | nein |
| `notes`, `docUrl` | Hinweis (`notes`), Anleitung (`docs.kb` bzw. externe URL) | nein |
| `mock` | nur für Beispieldaten | nein |

Nicht übernommen, weil die Bedeutung nicht belegt ist: `batteryModes`, `batterySmartMeter`.

## Grenzen

- Die Quelle kennt keine Prüfstufen und keine inkompatiblen Geräte. "Nicht gelistet" bleibt deshalb die Antwort für alles, was fehlt, nie "nicht kompatibel".
- Das Wiki spricht von Flux ca. 600 und Connect ca. 800 Geräten (Interview 13.11.). Die Liste hat 842 Einträge, davon 651 mit Flux, alle mit Connect 2.
- Die Fahrzeugliste auf der Solarmanager-Seite E-Mobility ist Stand April 2022 und nicht verwendet. Die 19 Autos hier stammen aus der aktuellen Geräteliste.
