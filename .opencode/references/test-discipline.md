---
description: No implementation file is edited without a failing test for the behavior being changed
paths:
  - "src/**"
  - "app/**"
  - "lib/**"
  - "packages/**"
  - "services/**"
  - "tests/**"
  - "test/**"
---

# Test-driven discipline

Tests exist to **drive design**, not to retroactively prove correctness.
Writing them first surfaces ambiguous requirements before code locks them in.

## Four rules

1. **Failing test first.** Implementation files (`src/**` excluding
   `*.test.*` / `*.spec.*`) shouldn't be edited unless a failing test
   exists for the behavior being changed. Refactors that don't change
   behavior are the only exception, and they require the existing suite
   green before and after.
2. **Bug fixes start with a reproduction test.** Write a test that fails
   for the same reason the bug surfaced, *then* fix the code. The test is
   the regression guard.
3. **Test observable behavior, not internals.** A test that asserts what a
   function returns or which side effect it produces is durable. A test
   that asserts "this private helper got called twice" breaks on every
   refactor and signals a design problem.
4. **Tests live next to code by default.** `foo.ts` ↔ `foo.test.ts` in the
   same directory, unless the project has a top-level `tests/` directory
   with a clear mapping convention.

## Reference

If the global `superpowers:test-driven-development` skill is available, use
it for the canonical TDD loop (red → green → refactor with smallest steps).

## When you're tempted to skip

- "It's a tiny change." → It will be when the test passes too. The test is
  the smallest part of the change.
- "It's hard to test." → That's almost always a signal the design needs to
  change. Untestable code is also unmaintainable code.
- "I'm just exploring." → Spike on a branch, throw it away, then write the
  test and re-implement. Keep no spike code.
