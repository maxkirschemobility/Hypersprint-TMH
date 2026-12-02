---
name: feature
description: Use when implementing a new feature or non-trivial change. Routes through brainstorming, spec, test-first implementation, doc updates, and /ship.
---

# /feature

Implementation workflow that anchors design, TDD, domain language, and
architecture-doc updates at the moment they matter most.

## 1. Plan first, code second

If there's no `docs/superpowers/specs/<topic>-design.md` for the change in
flight, invoke `superpowers:brainstorming` (if available) or draft a
one-paragraph design inline. Lock in scope and surface architecture
decisions before code.

If the global writing-plans skill is available and the change is non-trivial
(more than ~3 files), produce a plan in `docs/superpowers/plans/` before
implementation.

## 2. Glossary check

Open `docs/domain-glossary.md`. If the change introduces a new domain term:

- Add it now (term + one-line definition + optional aliases-to-avoid).
- Use the term verbatim in the code you're about to write.

If a term is missing or ambiguous, fix the glossary first; the code follows.

## 3. Failing test first

Write a test that captures the new behavior or reproduces the bug. Run it.
**Confirm it fails for the expected reason** (not a typo, not a missing
import).

If the global `superpowers:test-driven-development` skill is available, use
it.

## 4. Smallest passing change

Make the test pass with the simplest implementation that works. No
speculative generality, no extra config knobs, no error handling for
scenarios that can't happen.

## 5. Refactor with tests green

Improve names, extract helpers, only with the test suite running clean each
step. Run tests after every refactor.

## 6. Architecture-doc / ADR check

Re-read the change against `.opencode/references/architecture-updates.md`. If the
change affects the system shape, update `docs/architecture.md` in this
commit. If the change records a decision, write an ADR in `docs/adr/` in
this commit.

## 7. Hand off to `/ship`

Don't push manually. `/ship` runs gates, dispatches the architecture and
security reviewers in parallel, and pushes only if both are clean (or you
explicitly override).

## Skip the wizard if

- Pure typo fix, copy change, or i18n update.
- Single-line bugfix with an obvious test.
- Routine dependency bump.

In all other cases — including "this is small" — go through the seven
steps. The cost is minutes; the cost of skipping compounds.
