# Architektur: eyond Home Testprototyp

Stand 2026-12-03. Kurzer Überblick für alle, die am Prototyp weiterbauen. Details zu Setup, Runbook und Pipeline stehen
in der `README.md`, Arbeitsregeln in `CLAUDE.md`, Begriffe in [`glossar.md`](glossar.md), Entscheidungen in
[`adr/`](adr/).

## 1. Zweck

Klickbarer Prototyp von **eyond Home** (ChargeLine BiDi + eyond Energiemanager + optional eyond Home Stromtarif) für
den **Nutzertest am 04.12.2026**. Er zeigt beide Seiten der Strecke:

- **Endkund:innen:** Landingpage, Home-Check (Konfigurator mit Ersparnis), „Installateur finden“, „Angebot vormerken“,
  Geräteprüfung, Support-Formular.
- **Installateure:** Landingpage und Installateur-Portal (Leads, Kompatibilitäts-Check, Kundentermin, Inbetriebnahme,
  Wissen).
- **Sprint-Team intern:** Service-Seite (Support-Anfragen, vorgemerkte Angebote, Wissensbasis), Feedback-Board,
  Changelog, Testleitfäden.

Es ist ein Prototyp: keine echten Konten, keine Rollen, Daten teils nur im Speicher. Qualitätsziel ist „trägt den
Nutzertest stabil“, nicht Produktionsreife (siehe Abschnitt 7).

## 2. Kontext und Verteilung

```mermaid
flowchart LR
  B[Browser] -->|HTTPS| CF[CloudFront<br/>CloudFront Function: Basic Auth + index.html-Auflösung]
  CF -->|"/* (gecacht, OAC)"| S3[(S3 privat<br/>statischer Next-Export)]
  CF -->|"/api/* ungecacht, HTTP<br/>+ Header x-origin-verify"| ALB[ALB<br/>Security Group: nur CloudFront-Prefix-List<br/>Regel: nur mit geheimem Header]
  ALB --> API[ECS Fargate, 1 Task<br/>FastAPI]
  API --> DDB[(DynamoDB<br/>Feedback, Wissen, Lücken)]
  API --> S3F[(S3<br/>Feedback-Screenshots)]
  API --> MEM[[In-Memory im Task<br/>Leads, Angebote,<br/>Support-Kontakt, Übergabe]]
  API -->|Converse API| BR[Bedrock<br/>Claude Sonnet, EU]
```

```mermaid
flowchart LR
  P[Push auf main] --> GL[GitLab CI]
  GL -->|Tag aws, protected| R[EC2-Runner „aws“<br/>Instanzrolle, keine Access Keys]
  R --> T[test: Vitest, CDK, pytest]
  R --> W[build:web: statischer Export]
  R --> K[package:api: kaniko] --> ECR[(ECR hypersprint-api<br/>Tags unveränderlich)]
  R --> D[deploy: cdk deploy ApiStack WebStack]
```

| Stack (`infra/lib/`) | Inhalt | Deploy |
|---|---|---|
| `RegistryStack` (`registry-stack.ts`) | ECR-Repo `hypersprint-api` | einmal manuell |
| `RunnerStack` (`runner-stack.ts`) | EC2-Runner (Docker-Executor, SSM, nur ausgehend), Token in Secrets Manager; Rolle darf nur die CDK-Bootstrap-Rollen übernehmen | einmal manuell |
| `ApiStack` (`api-stack.ts`) | eigene VPC, ALB, Fargate (0,5 vCPU, 1 GiB, x86, `desiredCount: 1`, Circuit-Breaker-Rollback), DynamoDB `FeedbackTable`/`WissenTable`/`LueckenTable` + `FeedbackBucket` (alle `RETAIN`), Bedrock-Rechte, Logs 1 Woche | Pipeline |
| `WebStack` (`web-stack.ts`, `basic-auth.ts`) | privater S3-Bucket, CloudFront mit OAC, Basic-Auth-Function, Behavior `/api/*` an den ALB | Pipeline |

## 3. Bausteine

### 3.1 `apps/web` (Next.js, `output: 'export'`, `trailingSlash: true`)

Statisch, kein Server: keine API-Routen, kein SSR. Alles Dynamische geht über `apps/api` (`NEXT_PUBLIC_API_BASE`,
leer = gleiche Origin). Schichtung: `app/<route>/` (dünne Seiten) → `components/` → `lib/` (reine, getestete Logik)
und `content/` (statische Texte und Daten).

**Routen (`app/`):**

| Route | Zweck |
|---|---|
| `/` | Einstieg in den Prototyp |
| `/eyond-home/` | Endkunden-Landingpage |
| `/eyond-home/home-check/` | Home-Check (Konfigurator, Kunden-Variante) |
| `/eyond-home/installateur/` | Installateur-Landingpage |
| `/partner/` | Installateur-Portal (Anmeldung nur im Seitenzustand, Bereiche per Hash) |
| `/kompatibilitaet/` | Geräteprüfung (Kompatibilitätsliste) |
| `/support/` | Support-Kontaktformular |
| `/service/` | intern: Support-Anfragen, vorgemerkte Angebote, Wissensbasis, offene Themen |
| `/feedback/`, `/feedback/heatmap/` | Feedback-Board (Kanban) und Heatmap der Markierungen |
| `/changelog/` | Changelog für Sprint-Team und Moderation |
| `/zeitraffer/` | Zeitraffer (Tagesablauf des Systems) |
| `/tarifrechner/` | Tarifrechner |
| `/test/[gruppe]/` | Testleitfäden je Testgruppe |
| `/typenschild-foto/` | Handy-Seite für die Typenschild-Übergabe per QR-Code |

Journey, Bestellstrecke und die Archivseiten `/eyondhome-waerme/` sind entfernt (Paket 1).

**Komponenten (`components/`, Auswahl):** `rahmen/` (Kopf, Fuß, Logos, Linklisten – einziger Seitenrahmen),
`eyond-home/` (Endkunden-Landingpage), `eyond-home-installateur/` (Installateur-Landingpage), `konfigurator/`
(Home-Check und Kompatibilitäts-Check, Dialoge „Installateur finden“/„Angebot vormerken“), `partner/` (Portal:
Navigation, Leads, Lead-Details, Kunde einbringen, Kundentermin, Inbetriebnahme), `zeitraffer/`, `kompatibilitaet/`,
`chat/` (abgeschalteter „Frag den Energy Manager“-Chat, lazy geladen über `LazyEnergyManagerChat`, Schalter
`CHAT_AKTIV`), `service/`, `support/`, `feedback/` (Widget, Board, Heatmap), `ui/` (`Segmente`, `Badge`, `Toast`,
`Dialog`), `offering/` (Offering-Design, `offering.css`).

**Logik (`lib/`, Auswahl):** `konfigurator/` (`zustand`, `fragen`, `rechnung`, `geraete`, `link`, `format`),
`kompatibilitaet/` (`check`, `geraete`, `liste`), `portal-zustand.ts` (Reducer für den Fachzustand des Portals),
`eigener-kunde.ts`, `neue-anfragen.ts`, `lead-details.ts` (Status je Lead), `leads.ts`/`angebote.ts`/`supportkontakt.ts`/
`feedback.ts`/`wissensbasis.ts`/`uebergabe.ts` (API-Clients mit gespiegelten Grenzen), `homeCheck.ts` (Pfade und
Links), `konditionen.ts` und `preise.ts` (einzige Quelle für Preise, Tarif, Bonus), `partner.ts` (Bereiche,
Sichtbarkeit), `tour.ts`, `speicher.ts` (einziger Zugang zu localStorage), `sse.ts`.

**Inhalte (`content/`):** Seitentexte, Konditionen und Partner-Inhalte (`content/partner/`: Prozesse, Beispiel-Leads,
Onboarding), Kompatibilitätsliste (`compat/`, aus `scripts/import-compat.mjs`), Testleitfäden (`test.ts`),
`changelog.ts`.

### 3.2 `apps/api` (FastAPI, Python/uv)

Einstellungen per Env mit Präfix `HS_` (`app/config.py`). Module in `app/`:

| Modul | Endpunkte | Speicher |
|---|---|---|
| `feedback.py` | `POST/GET /api/feedback`, Screenshot, Status/Position | `memory` \| `aws` (DynamoDB + S3) |
| `wissen.py` | `GET /api/wissen`, `PUT /api/wissen/{id}` (Version, 409) | `memory` \| `aws` (DynamoDB, sät sich aus `wissen_start.json`) |
| `luecken.py` | `GET /api/support/luecken` | `memory` \| `aws` (DynamoDB) |
| `supportagent.py`, `angaben.py` | `POST /api/support/vorschlag` | – (Bedrock oder Regeln) |
| `supportkontakt.py` | `POST/GET /api/support/kontakt` | In-Memory, max. 200 |
| `leads.py` | `POST/GET /api/leads` | In-Memory, max. 200 |
| `angebote.py` | `POST/GET /api/angebote` | In-Memory, max. 200 |
| `uebergabe.py` | `PUT/GET /api/uebergabe/{code}` | In-Memory, 15 Minuten |
| `main.py` | `POST /api/testdaten/zuruecksetzen` (Bestätigungswort, sonst 400) | leert die vier In-Memory-Stores |
| `typenschild.py` | `POST /api/typenschild` | – (Bedrock-Bilderkennung) |
| `agent.py`, `llm.py`, `tools.py`, `briefing.py` | `POST /api/chat` (SSE), `POST /api/briefing`, `GET /api/tariffs` | – (`HS_LLM_BACKEND=stub\|bedrock`, Mock-Tools) |

Store-Muster: jedes persistierende Modul hat ein Protokoll mit einer `memory`- und einer `aws`-Umsetzung, gewählt per
`HS_<MODUL>_BACKEND`. Lokal und in Tests ist alles `memory`, im `ApiStack` sind Feedback, Wissen und Lücken auf `aws`
gestellt. Leads, Angebote, Support-Kontakt und Übergabe sind bewusst nur In-Memory ([ADR 0002](adr/0002-in-memory-stores.md)).

Grenzen: Request-Bodys über 2 MiB lehnt die API mit **413** ab (`app/groesse.py`, auch ohne Content-Length), für
Feedback und Typenschild (Screenshots, Fotos) gilt 2,5 MiB. Feld-Grenzen stehen in den Pydantic-Modellen in `main.py` und sind im Web gespiegelt (`GRENZEN`).
`/api/chat` ist nur mit `HS_CHAT_AKTIV` erreichbar; im Testprototyp ist der Chat aus.

### 3.3 `infra` (AWS CDK, TypeScript)

Siehe Tabelle in Abschnitt 2. `bin/app.ts` überspringt `ApiStack`/`WebStack`, wenn `imageTag`, `WEB_PASSWORD` oder
`apps/web/out/` fehlen. `cdk deploy` macht nur die Pipeline.

## 4. Laufzeitsichten

### 4.1 Home-Check → „Installateur finden“ → Lead im Portal

```mermaid
sequenceDiagram
  actor K as Endkund:in
  participant HC as Home-Check (/eyond-home/home-check/)
  participant API as FastAPI /api/leads
  actor I as Installateur
  participant P as Portal (/partner/#leads)
  K->>HC: sechs Schritte beantworten
  HC->>HC: Ergebnis rechnen (lib/konfigurator/rechnung)
  K->>HC: „Installateur finden“ + Kontaktdaten
  HC->>API: POST {konfiguration, ergebnis, kontakt}
  API->>API: validieren, In-Memory ablegen (max. 200)
  API-->>HC: 201
  I->>P: anmelden (nur Seitenzustand)
  P->>API: GET /api/leads
  API-->>P: Leads
  P->>P: als „Neue Anfragen“ zeigen (lib/neue-anfragen), Nachname/Kontakt noch verborgen
```

### 4.2 Lead annehmen → Details → Kompatibilitäts-Check → Kundentermin

```mermaid
sequenceDiagram
  actor I as Installateur
  participant P as Portal
  participant R as portal-zustand (Reducer)
  I->>P: „Lead annehmen“
  P->>R: Aktion annehmen
  R-->>P: Lead angenommen, Kontaktdaten sichtbar
  I->>P: Lead-Details öffnen
  P->>P: Status aus lib/lead-details
  I->>P: Kompatibilitäts-Check (Installateur-Variante, vorbefüllt mit Konfiguration)
  P->>R: Check-Ergebnis speichern
  I->>P: Kundentermin (Zeitraffer, Kommunikationshilfe)
  P->>R: Termin-Stand
  I->>P: Inbetriebnahme erledigt → Lead abgeschlossen
  Note over P,R: alles nur Seitenzustand, Reload setzt zurück
```

### 4.3 Feedback → Board → Umsetzung

```mermaid
sequenceDiagram
  actor T as Testperson / Team
  participant W as Feedback-Widget
  participant API as FastAPI /api/feedback
  participant DB as DynamoDB + S3
  participant B as Board (/feedback/)
  participant S as scripts/feedback-sync.mjs
  participant A as Agent (/feedback-abarbeiten)
  T->>W: Screenshot + rote/grüne Markierung + Kommentar
  W->>API: POST (max. 2,5 MiB)
  API->>DB: Eintrag + Screenshot
  T->>B: Karte nach „Prio“ ziehen
  B->>API: Status/Position
  S->>API: pull prio (Basic Auth)
  S->>S: Karten nach .claude/plans/feedback/
  A->>A: eine Karte: Plan, Freigabe, Commit (kein Push)
  S->>API: status <id> done
```

## 5. Querschnitt

**Zustand.** Das Portal hält Anmeldung und Fachzustand nur im Seitenzustand (`lib/portal-zustand.ts`); einzig der
Zustand der Seitenleiste liegt in localStorage, immer über `lib/speicher.ts`. Leads, Angebote, Support-Anfragen und
Übergaben liegen im Speicher des einen Fargate-Tasks. **Jeder Deploy und jeder Task-Neustart leert sie.** Vor und
während des Nutzertests also nicht deployen, ohne das einzuplanen. Feedback, Wissensbasis und Wissenslücken sind in
DynamoDB/S3 dauerhaft. Zwischen zwei Interviews leert die Moderation die In-Memory-Daten gezielt über den Test-Hub
(`/#zuruecksetzen`, `components/test/TestdatenZuruecksetzen.tsx`, `lib/testdaten.ts`): `POST /api/testdaten/zuruecksetzen`
mit `{"bestaetigung": "ZURUECKSETZEN"}` (sonst 400) leert Leads, Angebote, Support-Anfragen und Übergaben und meldet die
Zähler; im Browser wird local- und sessionStorage gelöscht außer den Moderationsnamen (`BEHALTEN`). Schutz nur per Basic
Auth ([ADR 0003](adr/0003-basic-auth-cloudfront.md)) und Bestätigungswort; reicht, weil die API mit genau einem Task läuft.

**Sicherheit.** Einziges Auth-Modell ist HTTP Basic Auth in der CloudFront Function (ein Benutzer, Passwort aus
`WEB_PASSWORD`, base64 im Funktionscode) – keine Rollen, Portal und Service-Seite sind für alle mit dem Passwort offen
([ADR 0003](adr/0003-basic-auth-cloudfront.md)). Der ALB nimmt nur Verkehr aus der CloudFront-Prefix-List und mit dem
geheimen Header `x-origin-verify` an. Eingaben werden an der API-Grenze geprüft (Pydantic, 413 über 2 MiB bzw.
2,5 MiB). Keine Secrets im Repo; der Runner arbeitet über die Instanzrolle und ist in GitLab „protected“.

**Tests.** Gate: `npm run check` (Typecheck aller Workspaces, Vitest für Web und CDK, pytest für die API).
Web-Vitest hat zwei Projekte: `node` für Logik in `lib/` und `dom` (jsdom + Testing Library) für Komponenten.
Playwright-e2e liegt unter `apps/web/e2e`. Abgleichtests sichern Grenzwerte zwischen Web und API, das Glossar
(`test/glossar.test.ts`) und Wortverbote. Ein Stop-Hook prüft Typecheck und geänderte Web-Tests.

**Begriffe.** Verbindlich nach [`glossar.md`](glossar.md).

## 6. Bekannte Schulden und nächste Schritte

Aus dem Review, nach dem Nutzertest anzugehen:

1. **Persistenz und echte Auth:** Leads/Angebote/Support-Anfragen in DynamoDB (oder Postgres), echte Anmeldung mit
   Rollen (Endkund:in, Installateur, Support) statt Basic Auth.
2. **HTTPS bis zum Origin:** CloudFront → ALB läuft heute per HTTP (nur durch Prefix-List und Header geschützt);
   Zertifikat am ALB und `HTTPS_ONLY` als Origin-Protokoll.
3. **Security-Header:** CloudFront-Response-Headers-Policy (CSP, HSTS, X-Frame-Options, Referrer-Policy) fehlt.
4. **`offering.css`** (rund 2300 Zeilen) in Dateien je Komponente aufteilen.
5. **Lint:** Es gibt kein ESLint/Ruff im Gate.
6. **Lib-Updates nach dem Test:** Next 16, Vitest 5, TypeScript 7.
7. **Wissensbasis-Reset nach dem Test:** Testeinträge in `WissenTable` verwerfen bzw. bewusst übernehmen.

## 7. Entscheidungen

Siehe [`adr/`](adr/): statischer Export auf AWS (0001), In-Memory-Stores (0002), Basic Auth (0003), Wissensbasis
als JSON-Startbestand (0004), Feedback-Board als Steuerung (0005).
