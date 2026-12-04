---
type: wiki
kind: workshop
id: prototyp-tech-setup
owner: orchestration
title: Tech-Setup und To-dos für den Prototyp
updated: 2026-11-17
sources: ["[[20261117-quelle-prep-meeting]]", "[[20261023-quelle-tech-absprache]]", "[[20261023-quelle-tech-absprache-miro.pdf]]"]
---

# Tech-Setup und To-dos für den Prototyp

Stand [[26-10-23-tech-absprache]], Hosting-Änderung vom 2026-11-02 eingearbeitet. Sprint 30.11.–4.12.2026; Käthe will Mitte November bereit sein, Vorbesprechung 17.11.

## Vereinbartes Setup

> **Änderung 2026-11-02:** Anders als in der Tech-Absprache besprochen, soll TMHE nun alles bei iteratec gehostet haben: Code im iteratec-GitLab, Deployment im iteratec-AWS (mündlich von [[kaethe]], 2026-11-02; Absender bei TMHE unbekannt). Ursprünglich vereinbart waren TMHE-GitHub-Org und TMHE-AWS (Beta) ([[26-10-23-tech-absprache]]). Tabelle unten zeigt den aktuellen Stand.

| Bereich           | Wahl                                                                      |
|-------------------|---------------------------------------------------------------------------|
| Code              | Repo "hyperSPRINT" im iteratec-GitLab, Monorepo inkl. Infra (CDK); vorher: TMHE-GitHub-Org |
| Backend           | Python / FastAPI                                                          |
| Web               | React + Next.js; Installateur-Anwendung als Web-App                       |
| App (falls nötig) | Flutter; Test lokal auf Käthes Gerät, kein Apple-Developer-Zugang         |
| Hosting           | AWS iteratec (Account noch zu beantragen); vorher: AWS TMHE, Stage Beta    |
| KI                | LangChain/LangGraph, Agents auf AgentCore; ob TMHE-LLM-Gateway weiter nutzbar ist, offen |
| Prototyping       | TMHE-interne Umgebung (Client-Apps hinter SSO)                            |
| iteratec-Tools    | Claude-Subscription (Coding), Wiki/Transkripte mit EU-gehosteten Modellen |

## Betriebsplan (Entwurf, 2026-11-02)

Planung von [[kaethe]], mit TMHE noch nicht abgestimmt. Alles im iteratec-AWS-Projekt-Account, Region `eu-central-1` (Frankfurt).

| Baustein                | Läuft auf                                                                                   | Hinweis                                                    |
|-------------------------|---------------------------------------------------------------------------------------------|------------------------------------------------------------|
| Code                    | iteratec-GitLab, Monorepo "hyperSPRINT"                                                     | Backend, Frontend, Infra in einem Repo                     |
| CI/CD                   | Gemeinsame GitLab-Runner von iteratec; Notlösung eigener Runner auf EC2                     |                                                            |
| Infrastruktur           | CDK im Repo                                                                                 | wie bei TMHE, erleichtert Übergabe                         |
| Docker-Images           | ECR                                                                                         | CI baut und pusht                                          |
| Backend (FastAPI)       | ECS auf Fargate hinter Application Load Balancer                                            | keine eigene Maschine                                      |
| Frontend (Next.js)      | ohne Server-Funktionen: S3 + CloudFront (statischer Export); mit SSR: ECS auf Fargate        | Amplify Hosting vermutlich nicht mit self-hosted GitLab    |
| LLM                     | Bedrock (Claude) über IAM-Rolle des Containers                                              | Alternative TMHE-LLM-Gateway, offen                        |
| Agents (LangGraph)      | zunächst im Backend-Container, bei Bedarf AgentCore Runtime                                 |                                                            |
| Datenbank (falls nötig) | RDS Postgres (kleinste Instanz) oder DynamoDB                                               | für Klick-Prototypen evtl. keine                           |
| Secrets                 | Secrets Manager                                                                             | nicht in Image oder Repo                                   |
| Logs                    | CloudWatch                                                                                  | bei Fargate automatisch                                    |

Deploy-Ablauf:

```
git push → GitLab CI (iteratec-Runner)
         → OIDC-Login als AWS-Rolle (keine Access Keys)
         → Docker-Image bauen → nach ECR pushen
         → cdk deploy → ECS Fargate (+ ggf. Frontend nach S3)
```

Offene Annahmen (Einschätzung, nicht geprüft): Amplify-Anbindung an self-hosted GitLab, AgentCore-Verfügbarkeit in Frankfurt, Docker-Builds und OIDC auf den iteratec-Runnern.

## To-dos TMHE

- [x] ~~GitHub-Org-Einladung und Repo "hyperSPRINT" anlegen ([[max-fassbender]], mit Compliance/Martin)~~ entfällt, Hosting bei iteratec (2026-11-02)
- [x] ~~AWS-Zugang für Käthe, passenden Account wählen; Prozess für Externe klären ([[max-fassbender]])~~ entfällt, Hosting bei iteratec (2026-11-02)
- [ ] Klären, ob Agent-Admin-Oberfläche/LLM-Gateway von TMHE trotzdem genutzt werden (Zugang für Externe) oder Bedrock im iteratec-Account
- [ ] Übergabe am Ende: Bekommt TMHE Code und Infrastruktur (Repo-Export, CDK-Deploy in TMHE-AWS)?
- [ ] TMHE-Account über Office IT für SSO/Prototyping-Umgebung ([[max-kirschning]] im Urlaub, [[max-fassbender]]
  vertritt)
- [ ] Solarmanager-Nutzerdaten (Kundenzahl, PV-Erzeugung, Anlagengröße) prüfen/liefern ([[valentin-kunkel]])
- [ ] Asset-Datenbank zum Einrichtungswizard von Solarmanager verfügbar machen ([[valentin-kunkel]])
- [ ] Termin Installateur-App-Walkthrough Mitte November ([[valentin-kunkel]] + Käthe)
- [ ] Klären, ob Sprint die White-Label-App anfasst (mit Claudia) und ob TMHE-App-Store möglich ist ("Nico")
- [ ] Anmeldung der Techies beim Sprint-Organisator "Stefan" (optional)

## To-dos Käthe / iteratec

- [ ] Mail mit Zusammenfassung und To-dos an TMHE
- [ ] Sync nächste Woche zu Zugängen
- [ ] AWS-Projekt-Account bei iteratec beantragen (Region eu-central-1, Budget-Alarm, SSO-Zugang fürs Team, Bedrock-Modellzugriff und Quotas, Kostenstelle für Weiterberechnung)
- [ ] Repo "hyperSPRINT" im iteratec-GitLab anlegen, CI-Deploy per OIDC-Rolle nach AWS
- [ ] AWS-Support fragen: AgentCore in eu-central-1 verfügbar?
- [ ] GitLab-Support fragen: gemeinsame Runner vorhanden? Docker-Builds erlaubt? OIDC nach AWS möglich? Architektur x86 oder ARM?
- [ ] Datenschutz klären: AVV mit TMHE nötig, falls Kundendaten (z. B. Solarmanager) in iteratec-AWS landen
- [ ] Repo vor dem Sprint initial committen
- [ ] Testdaten ad hoc selbst nachstellen (Charge Commands, Nachtladung), falls nötig melden

## Nicht nötig

Enode-/Sandbox-Zugriff, Verträge, Apple-Developer-Org, Produktivdaten.

## Nachtrag 2026-11-17 ([[26-11-17-prep-meeting]])
- Käthe: Deployment direkt bei TMHE klappte "auf dem schnellen Weg" nicht, daher Start in iteratec-AWS (kleine Org angelegt). CDK-Umzug später einfach. US-gehostete Modelle (Claude-Subscription) ok, Wiki mit EU-Modellen, echte Agents ggf. AgentCore.
- Lars fragt nach Developer-Einbindung, Tarifdatenquelle, Solarmanager-API; Käthe schlägt 2-Stunden-Termin vor und notfalls gefakte Daten. Niklas: Sprint liefert Marktauftritt (Landingpages etc.), nicht die Technologie dahinter.
