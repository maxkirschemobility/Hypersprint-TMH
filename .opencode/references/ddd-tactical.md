---
description: Heavyweight tactical DDD patterns — aggregates, repositories, value objects, domain events. OPT-IN per project.
paths:
  - "src/**"
  - "app/**"
  - "lib/**"
  - "packages/**"
---

# Tactical DDD (opt-in)

This reference is opt-in. Enable it only on projects committed to the full set
of tactical patterns. To enable it, include it in the OpenCode `instructions`
array and adjust the `paths:` globs in your project configuration to match the
source layout.

## Layered structure

```
src/
  domain/          ← entities, aggregates, value objects, domain events
                     no imports from infrastructure or interfaces
  application/     ← use-cases / application services orchestrating domain
                     imports from domain only
  infrastructure/  ← repositories, external clients, persistence adapters
                     implements ports defined in domain or application
  interfaces/      ← HTTP / CLI / UI; thin shells over application services
```

## Patterns

- **Aggregate** — one root entity per transaction. External references
  point to root IDs only, never internal entities.
- **Repository** — port lives in `domain/`; adapter lives in
  `infrastructure/`. Repositories return aggregates by ID, not arbitrary
  query results.
- **Value object** — immutable, equality by value. Wrap primitives that
  carry meaning (`UserId`, `Money`, `Email`).
- **Domain event** — past-tense fact (`PaymentReceived`, not
  `ReceivePayment`). Emitted by aggregates; subscribed to in
  `application/`.
- **Application service** — orchestrates domain logic for a single use
  case. No business rules in the service; rules belong on the aggregate.
- **Anti-corruption layer** — when integrating with an external system or
  another bounded context, an explicit translator converts foreign concepts
  into our domain language.

## Boundary discipline

- Domain layer **never** imports from infrastructure or interfaces.
- Infrastructure depends on domain, not the reverse.
- A circular import between layers is a design error.

## Common slip

When you find yourself adding business logic to a controller / route
handler, that logic belongs on an aggregate or in an application service.
Move it.
