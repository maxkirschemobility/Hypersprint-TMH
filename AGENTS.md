# TMHE - Home Energy Solutions

In fünf Tagen bauen wir, wie EYONDhome für Kund:innen und Installateure aussieht und funktioniert, testen es mit echten Menschen und holen uns damit das Budget für den Launch.

## Lifecycle Stage

**poc** — simplest workable path that proves the point; skip edge cases and hardening the demo doesn't need.

## Tech Stack

Next.js 14 (App Router), React 18, TypeScript (strict), MUI v5 (Material UI), Prisma ORM + Prisma Migrate (DB versioning), PostgreSQL, NextAuth.js, next-intl (i18n: en/de), Python FastAPI (AI service), LangChain, pgvector (RAG), Azure OpenAI (GPT-4o, text-embedding-3-small), Azure Blob Storage

## Architecture

Monorepo with three services: app/ (Next.js — UI + API gateway, Prisma data layer), ai-service/ (Python FastAPI — LangChain agents, RAG pipeline), terraform/ (Azure infra). DDD-inspired bounded contexts: Sprint Management, AI Copilot, User & Auth, Document Management. Next.js is the sole API gateway — browser never talks directly to ai-service. Communication: REST between browser and Next.js, internal HTTP proxy to ai-service via lib/ai-client.ts. Deployed on Azure Container Apps (ACR for images), PostgreSQL Flexible Server, Azure Blob Storage.

## Conventions

Dark glass-morphism UI theme (bg #070714, semi-transparent cards, backdrop blur, neon gradients #5CF6FF > #53A6FF > #C15CFF matching the octopus logo). Phase colors: Problem=#f472b6, Solution=#a78bfa, Build=#22d3ee, Review=#4ade80. Responsive design for all breakpoints. Component library: shared components in src/components/shared/, admin in src/components/admin/, sprint in src/components/sprint/. Use useTranslations (client) / getTranslations (server) for all UI strings — never hardcode text. Conventional commits (feat/fix/docs/refactor). Footer: "from iteratec with love" (red heart). Color maps centralized in src/lib/colorMap.ts.

## Custom Rules

Always use TypeScript strict mode with proper type annotations. Validate inputs at API boundaries only. Use optimistic concurrency for artifact updates (version field, 409 on conflict). Prefer server components; use "use client" only when needed (interactivity, hooks). Keep files focused and small — one clear responsibility per file. Reuse shared components (BaseFormDialog, MetricCard, GlassCard, CollapsibleSection). Follow existing patterns in the codebase. No hardcoded strings — use i18n keys in messages/en.json and messages/de.json. Build args: BUILD_TAG and BUILD_DATE for deploy verification. Clean code: meaningful names, small functions, DRY, YAGNI.

## Sprint Phases

- Map (DONE)
- Sketch (ACTIVE)
- Decide (LOCKED)
- Building (LOCKED)
- Validate (LOCKED)

## hyperSPRINT Integration

BASE_URL: https://build.hypersprint.app
PROJECT_ID: 245a845e-d647-4168-b904-5bcc2abefabb

- Use /feedback to pick up tickets from the sprint backlog
- Use /search to query the project knowledge base (RAG)
- CLI API docs: https://build.hypersprint.app/admin/projects/245a845e-d647-4168-b904-5bcc2abefabb (AI Config tab)
