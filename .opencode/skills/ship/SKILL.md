---
name: ship
description: Project-local ship — gates, commit, parallel architecture+security review subagents, push only on clean review (or explicit override). Replaces the global /ship for this repo.
---

# /ship (project-local)

Eight-phase ship pipeline with architecture and security reviews run in
parallel using the OpenCode `arch-reviewer` and `security-reviewer` agents in
`.opencode/agents/`.

## 1. Detect repo type

Look at the working directory and what's present:
- `package.json` + `tsconfig.json` → TypeScript / JS frontend
- `pyproject.toml` → Python
- `Cargo.toml` → Rust
- `pom.xml` / `build.gradle(.kts)` → JVM
- Multiple of the above → run all the detected checks

## 2. Run gates

Run typecheck, lint, and tests for each detected stack. If any gate fails:
**stop**, report the failure, ask the user whether to fix or skip. Do not
commit red.

## 3. Review what will be committed

```bash
git status --short
git diff --stat
```

Flag accidental binaries / secrets / IDE files before adding them.

## 4. Conventional commit message

Pick a scope: `feat(<area>)` / `fix(<area>)` / `refactor(<area>)` /
`chore(<area>)` / `docs:` / `test:`. Body explains the *why*, not the diff.

## 5. Commit (do not push yet)

```bash
git add <specific files>
git commit -m "<message via heredoc>"
```

## 6. Architecture and security reviews — in parallel

When the commit qualifies for review (any `feat`, `refactor`, or `fix`, plus
any commit touching API routes, auth, DB queries, file handling, LLM-touching
code, dependencies, or CI / deploy config), launch BOTH agents in parallel
using OpenCode's `subagent` tool:

- `arch-reviewer` — agent ID `arch-reviewer`
- `security-reviewer` — agent ID `security-reviewer`

Each returns a one-line JSON verdict at the end of its reply:

```
{"severity":"none|low|medium|high|critical","findings":[{"severity":"...","where":"<path:line or doc>","issue":"<short>","rec":"<short>"}]}
```

After both have returned:

```
severity = max(arch.severity, security.severity)
```

Print BOTH findings sets, labeled "Architecture findings" and "Security
findings".

| `severity` | Action |
|---|---|
| `none` / `low` | Proceed to Step 7. |
| `medium` | Proceed and note in final report. |
| `high` / `critical` | **Stop and ask the user** whether to fix the findings or explicitly override and proceed. Do not reset, discard, or rewrite commits. **Never push past high/critical without an explicit user override in the same turn.** |

If either agent fails to return parseable JSON, treat it as `medium` and
surface the raw report.

If `.opencode/references/review-policy.md` exists, read it for any
override of the severity → action mapping (e.g. `block-critical` to block
only on critical, `warn-only` to never block).

## 7. Push

```bash
git push
```

If the branch has no upstream: `git push -u origin <branch>`.

## 8. Report

Branch, commit SHA, pushed target, gate summary, **architecture verdict**
(severity + count), **security verdict** (severity + count), or
`skipped — <reason>`.

## Hard rules

- Never `git push --force` without explicit user request.
- Never skip hooks (`--no-verify`).
- Never commit if tests are red.
- Never commit secrets (`.env`, credentials).
- Never push past `high` / `critical` without explicit override in the same
  turn.
- Don't substitute the agent step with your own quick scan — independent
  review is the point.
