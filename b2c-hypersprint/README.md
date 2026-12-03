# B2C hyperSPRINT

Monorepo für den TMHE-hyperSPRINT-Prototyp (30.11.–4.12.2026).

```
apps/web/        Next.js (statischer Export), Testprototyp, Tests mit Vitest
apps/api/        FastAPI + Beratungs-Agent (Bedrock), Tests mit pytest, Dockerfile
infra/           AWS CDK (TypeScript): RunnerStack, WebStack
.gitlab-ci.yml   test → build → deploy (deploy nur auf main)
```

## Lokal

```bash
npm install
npm test            # Web + Infra
npm run typecheck
npm run dev -w apps/web          # http://localhost:3000
cd apps/api && uv sync           # einmalig
HS_CORS_ORIGINS='["http://localhost:3000"]' uv run uvicorn app.main:app --port 8000   # Stub-LLM
# Echtes Claude: zusätzlich AWS_PROFILE=<sso-profil> HS_LLM_BACKEND=bedrock
```

`npm test` führt Web-, CDK- und API-Tests aus (API braucht `uv`).

### Tests im Web

- `apps/web/test/*.test.ts(x)`: Logik- und Render-Tests (Vitest in Node, `renderToString`).
- `apps/web/test/*.dom.test.tsx`: Interaktionstests mit Testing Library und `user-event` in jsdom (eigenes Vitest-Projekt `dom`, Setup in `test/dom-setup.ts`). Klickwege über öffentliche Komponenten testen, nicht Quelltext per Regex prüfen.
- `apps/web/e2e/`: Playwright-Flows nach der Smoke-Checkliste (`docs/testtag-2026-12-04.md`): Home-Check bis „Installateur finden“, „Jetzt berechnen“ mit Query, Portal (Anmeldung, Tour überspringen, Lead annehmen, Details, Kompatibilitäts-Check, Kundentermin; Kunden einbringen; Inbetriebnahme; Seitenleiste), Support-Formular, 404. Sie laufen gegen den statischen Export (`e2e/server.mjs`, Port 3100), die API ist per Route-Mock gestubbt (`e2e/api.ts`), kein Backend nötig. Nicht Teil von `npm run check`.

```bash
npx -w apps/web playwright install chromium   # einmalig
npm run e2e -w apps/web                       # baut den Export, dann alle Flows
npm run e2e:ohne-build -w apps/web            # vorhandenen Export nutzen
```

## Architektur

### Laufzeit

```mermaid
flowchart TD
  B[Browser] -->|https, Basic Auth| CF[CloudFront + Basic-Auth-Function]
  CF -->|/| S3[(S3 privat: Next.js statisch)]
  CF -->|"/api/* (http + Geheim-Header)"| ALB[ALB: nur CloudFront-IPs, sonst 403]
  ALB --> API[Fargate: FastAPI + Agent-Schleife + Mock-Tools]
  API -->|converse_stream| BR[Bedrock: Claude Sonnet 5.5, EU]
```

### Deployment

```mermaid
flowchart LR
  D[Push auf main] --> GL[GitLab iteragit]
  GL -->|Runner holt Jobs ab| R[EC2-Runner]
  R --> T[Tests: Web, CDK, API]
  R --> K[kaniko baut Image] --> ECR[(ECR hypersprint-api)]
  R --> CDK[cdk deploy ApiStack + WebStack]
```

Der Runner hat keine Access Keys; seine Rechte kommen über die Instanzrolle.

| Stack | Inhalt | Deploy |
|---|---|---|
| `CDKToolkit` | CDK-Bootstrap | einmal manuell |
| `RegistryStack` | ECR-Repo | einmal manuell |
| `RunnerStack` | EC2-Runner, Token-Secret | einmal manuell |
| `ApiStack` | Fargate, ALB, eigene VPC, Bedrock-Rolle, Logs | Pipeline |
| `WebStack` | S3, CloudFront, Basic-Auth-Function | Pipeline |

### Details

- **RegistryStack** (einmalig manuell): ECR-Repo `hypersprint-api`.
- **ApiStack** (per Pipeline): FastAPI auf ECS Fargate (x86) hinter einem ALB ohne Domain. Der ALB nimmt nur Verkehr aus der CloudFront-Prefix-List mit Geheim-Header `x-origin-verify` an. Der Task ruft Claude über Bedrock mit der Task-Rolle auf (`eu.anthropic.claude-sonnet-5-5`). Tarife, Kompatibilität und Ersparnis sind **Mock-Daten** (`apps/api/app/tools.py`). DynamoDB-Tabellen (alle `RETAIN`, on demand): `FeedbackTable` (+ S3-Bucket für Screenshots), `WissenTable` (Wissensbasis, Env `HS_WISSEN_BACKEND=aws`, `HS_WISSEN_TABLE`) und `LueckenTable` (Wissenslücken des Support-Agenten, Env `HS_LUECKEN_BACKEND=aws`, `HS_LUECKEN_TABLE`).
- **Wissensbasis** (`apps/api/app/wissen.py`): `GET /api/wissen` → `{"eintraege": […]}` (alle, auch Entwürfe), `PUT /api/wissen/{id}` mit `version` (optimistische Sperre: 409 mit `aktuell`, 404, 422). Lokal `HS_WISSEN_BACKEND=memory` (Startbestand `app/wissen_start.json`, einzige Quelle: das Web importiert die Datei direkt); mit `aws` sät die API eine leere Tabelle beim ersten Lesen selbst. Nur `status=freigegeben` erreicht Kund:innen und Installateure (`freigegeben(eintraege, kanal)`, für Chat/Briefing `wissen_fuer_ki(app, kanal)` mit Rückfall auf den Startbestand).
- **Support-Agent** (`apps/api/app/supportagent.py`): `POST /api/support/vorschlag` mit `{"anfrage": "…" (1–3000 Zeichen), "kanal": "mail"|"chat"|"telefon"}` → Vorschlag mit Zusammenfassung, Kategorie, Dringlichkeit, Handlungsschritten, Antwortentwurf, Quellen, Wissenslücke, `sicherheit` und `quelle` (`ki` = Bedrock, `regeln` = deterministischer Ersatz im Stub oder bei KI-Fehler, nie 5xx). Nutzt nur freigegebene Einträge aller Kanäle (`alle_freigegebenen(app)`); nichts wird gesendet, der Support prüft. Dazu die Einordnung nach dem Operations-Board: `thema` (`energie_tarif`/`hems`/`bidi`/`allgemein`), `absender` (`endkunde`/`installateur`/`unbekannt`), `stoerung`, `weiterleitung` (`{an: first_level|tmh_tech|solarmanager|tarif, grund}`; Störung HEMS → Solarmanager, Störung BiDi → TMH Tech, Tarif/Abschlag/Zählerwechsel → Tarif-Team) und `fehlende_angaben` (`seriennummer`/`standort`/`fehlercode` bei Störung, `kontakt` bei Telefon ohne Nummer/Mail); fehlt etwas, fragt der Antwortentwurf mit „- “-Zeilen gezielt nach. Im KI-Pfad werden ungültige Werte durch die Regel-Werte ersetzt. Vorschläge mit `wissensluecke` werden anonymisiert (E-Mail, Telefon, Seriennummer, PLZ → „[…]“) und dedupliziert gesammelt (`app/luecken.py`, Fehler nur geloggt); `GET /api/support/luecken` → `{luecken: [{id, frage, anzahl, thema, absender, zuerst, zuletzt}]}`, neueste zuerst, höchstens 50.
- **WebStack** (per Pipeline deployt): privater S3-Bucket hinter CloudFront (OAC). `/api/*` geht ohne Cache an den ALB (Streaming per SSE). Eine CloudFront Function prüft HTTP Basic Auth (Benutzer `tmhe`, Passwort aus `WEB_PASSWORD`) und löst Next.js-Pfade auf `…/index.html` auf. Das Passwort steht base64-kodiert im Funktionscode: einfacher Schutz, nicht für sensible Daten.
- **RunnerStack** (einmalig manuell deployt): EC2 (t3.medium, Amazon Linux 2023) mit Docker-Executor, nur ausgehender Verkehr, Zugang per SSM. Die Instanzrolle darf nur die vier CDK-Bootstrap-Rollen (deploy, file-/image-publishing, lookup) übernehmen; Pipeline-Jobs erhalten Credentials über IMDS (Hop-Limit 2), keine Access Keys.
- Der Runner deployt nur WebStack, nie sich selbst.

## Einrichtung (einmalig)

Voraussetzung: AWS-Account mit SSO-Login (`aws sso login`), Region `eu-central-1`, GitLab-Instanz vom Runner aus erreichbar.

1. **Bootstrap:** `cd infra && npx cdk bootstrap`
2. **Runner-Infrastruktur:** `npx cdk deploy RunnerStack` (ohne `WEB_PASSWORD` wird WebStack übersprungen)
3. **Runner in GitLab anlegen:** Settings → CI/CD → Runners → *New project runner*, Tag `aws`, Token `glrt-…` kopieren.
4. **Token ins Secret:**
   ```bash
   aws secretsmanager put-secret-value --region eu-central-1 \
     --secret-id <TokenSecretName aus den Stack-Outputs> --secret-string 'glrt-…'
   ```
   Die Instanz registriert sich innerhalb von ca. 30 s selbst (Status per SSM-Session: `systemctl status register-runner`).
5. **CI-Variable:** Settings → CI/CD → Variables: `WEB_PASSWORD` (masked, mind. 8 Zeichen, nur Zeichen, die GitLab-Masking erlaubt). Optional `WEB_USERNAME`.
6. **Push auf main** → Pipeline testet, baut, deployt. Die URL steht im Job-Log und in `cdk-outputs.json`.

## Pipeline

| Job | Wann | Inhalt |
|---|---|---|
| `test` | MR + main | `npm ci`, Typecheck, Tests (Web + CDK-Assertions) |
| `test:api` | MR + main | pytest für `apps/api` |
| `build:web` | MR + main | statischer Export, Artefakt `apps/web/out/` |
| `package:api` | nur main | Image per kaniko bauen, nach ECR pushen (Tag = Commit-SHA) |
| `deploy:web` | nur main | `cdk deploy ApiStack WebStack -c imageTag=<SHA>` über die Instanzrolle |

## Offen / ungeprüft

- Bootstrap, RegistryStack und RunnerStack sind deployt, der Runner ist in GitLab registriert und erreicht `iteragit.iteratec.de` (2026-11-27). Die Pipeline (kaniko-Build, `cdk deploy ApiStack WebStack`) ist noch nie durchgelaufen.
- Fehlerseite (404) hinter der Basic Auth ist nicht im Browser geprüft.
- Keine eigene Domain, kein HTTPS zwischen CloudFront und ALB (nur AWS-intern, geschützt durch Prefix-List und Geheim-Header).
- Keine relationale Datenbank (nur DynamoDB für Feedback und Wissensbasis), keine Voice, kein LangGraph/AgentCore: Der Agent ist eine eigene Tool-Schleife über die Bedrock-Converse-API (`apps/api/app/agent.py`).

## Sicherheit

- **Runner muss „protected“ sein.** Jeder Job auf dem Runner kann die Instanzrolle nutzen und damit deployen. In GitLab: Settings → CI/CD → Runners → Runner bearbeiten → *Protected* aktivieren (nur Jobs auf geschützten Branches). Folge: Test-Jobs in Merge Requests von ungeschützten Branches laufen dann nicht auf diesem Runner. Dafür braucht es einen zweiten Runner ohne AWS-Rechte.
- **Origin-Secret:** Der Header `x-origin-verify` (CloudFront → ALB) ist ein zufälliges Secret in Secrets Manager (`ApiStack`), unabhängig vom Web-Passwort. Die CloudFront-Prefix-List allein schützt nicht, sie enthält alle CloudFront-Distributionen weltweit.
- **Authorization-Header** wird nicht an den ALB weitergeleitet (eigene Origin-Request-Policy), weil CloudFront → ALB über HTTP läuft.
- **API-Limits:** höchstens 4.000 Zeichen pro Nachricht, 40 Nachrichten, 20.000 Zeichen gesamt. Fehlerdetails gehen nur ins Log.
- **ECR-Tags sind unveränderlich**, es gibt kein `latest`. Ein Re-Run von `package:api` auf demselben Commit scheitert deshalb; stattdessen neuen Commit pushen.
- **Offen:** HTTP zwischen CloudFront und ALB (kein Zertifikat/Domain; Lösung: VPC Origin mit internem ALB), kein WAF/Rate-Limit (WAF für CloudFront muss in us-east-1 liegen), Basic Auth ohne Lockout, Passwort im CloudFront-Function-Code.

## Alter Stand

Kanalseiten, Journey, Dashboard und Baukasten sind für den Nutzertest entfernt, am 03.12. auch Bestellstrecke, Wissens-Journey und die alten Segment-Landingpages. Der Chat-Client liegt in `apps/web/components/chat/` und ist abgeschaltet (Web `CHAT_AKTIV`, API `HS_CHAT_AKTIV`). Der Stand davor liegt im Branch `backup/alter-prototyp` und im Tag `backup/2026-12-02-vor-testprototyp`.
