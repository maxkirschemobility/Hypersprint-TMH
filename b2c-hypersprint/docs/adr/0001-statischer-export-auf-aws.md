# 0001: Statischer Next-Export auf AWS (CloudFront/S3 + Fargate-API)

- **Status:** angenommen
- **Datum:** 2026-11-30

## Kontext

Die übergeordnete Projektvorlage (hyperSPRINT) sieht Next.js mit SSR, Prisma/PostgreSQL, NextAuth und Azure
(Container Apps, Azure OpenAI) vor. Für den Prototyp haben wir fünf Tage, einen vorhandenen AWS-Account mit Bedrock
(Claude, EU) und brauchen vor allem schnell wechselnde, klickbare Seiten für einen Nutzertest.

## Entscheidung

Das Web ist ein **statischer Next-Export** (`output: 'export'`) in einem privaten S3-Bucket hinter CloudFront. Alles
Dynamische läuft über eine **FastAPI auf ECS Fargate** hinter einem ALB, erreichbar nur über CloudFront unter
`/api/*`. LLM-Aufrufe gehen an **Bedrock**. Infrastruktur als AWS CDK (TypeScript), Deploy über GitLab CI mit
eigenem Runner.

## Alternativen

- **Vorlage übernehmen (Next-SSR, Prisma, Azure):** mehr bewegliche Teile (DB-Migrationen, Server-Runtime, Azure-
  Setup) ohne Nutzen für den Test; kein Bedrock.
- **Next-SSR auf AWS (Amplify/Lambda):** möglich, aber Server-Logik im Web vermischt sich mit der API; statisch ist
  billiger, schneller und einfacher zu schützen.

## Konsequenzen

- Keine API-Routen, kein SSR in `apps/web`; Seiten sind Client-Komponenten, Daten kommen per `fetch` aus `apps/api`.
- Ein Origin (CloudFront) für Web und API: kein CORS im Deployment, Basic Auth wirkt auf beides.
- Weicht bewusst von der Vorlage in `CLAUDE.md` des Elternprojekts ab; wer die Vorlage liest, muss diese ADR kennen.
- Für ein Produkt (Konten, Rollen, Persistenz) wäre die Frage SSR/Datenbank neu zu stellen.
