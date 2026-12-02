---
description: When a change affects the system shape, update docs/architecture.md and write an ADR in the same commit
paths:
  - "src/**"
  - "app/**"
  - "lib/**"
  - "packages/**"
  - "services/**"
  - "infra/**"
  - "terraform/**"
  - "**/Dockerfile"
  - "**/docker-compose*.yml"
  - "docs/architecture.md"
  - "docs/adr/**"
---

# Architecture documentation stays in sync

`docs/architecture.md` is the authoritative description of the system. It must
match reality, not past reality.

## When to update the architecture doc

Update `docs/architecture.md` **in the same commit** as the change if it:

- Adds, removes, or renames a service / process / container.
- Adds a new core domain entity, or renames / removes one.
- Introduces a new request flow worth documenting (a new auth path, a new
  external integration, a new streaming pattern).
- Changes a cross-service contract (new endpoint families, different error
  shapes, new auth headers).
- Changes a key design decision, or adds a new one.
- Adds or removes a storage layer, external API, or protocol.

## When to write an ADR

If the change records a *decision* (chose X over Y), write an ADR in
`docs/adr/`:

1. Copy `docs/adr/template.md` to `docs/adr/NNNN-short-title.md` (next free
   number).
2. Fill in: Context (why), Decision (one paragraph), Alternatives considered
   (list with rejection reasons), Consequences (positive / negative /
   neutral).
3. Reference the new ADR from the relevant section of
   `docs/architecture.md` (a single line is enough).
4. Status starts as `Accepted` unless the team is still debating.

## When NOT to update

- Bug fixes that don't change shape.
- Refactors internal to a single module.
- UI tweaks, copy changes, i18n strings.
- Minor dependency updates.
- Adding endpoints that fit an already-documented pattern.

## How to update

- Keep the doc focused on **shape and decisions**, not API-level detail.
- Prefer editing an existing section over adding a new one.
- If you're adding a decision, include the *why* and the alternative
  considered — otherwise it should be an ADR instead.

## Self-check before committing

1. Would a new engineer joining the team need this update to understand what
   shipped?
2. Does the diagram still match the code?
3. Did the change introduce a new entity, service, or contract that isn't
   documented?
4. Did the change record a decision that future engineers will need to
   understand?

If yes to any of 1–3, update `docs/architecture.md` in this commit. If yes
to 4, write an ADR in this commit.
