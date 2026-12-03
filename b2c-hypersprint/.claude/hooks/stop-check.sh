#!/bin/bash
# Stop-Hook: Typecheck + Tests der geänderten Dateien. Bei Fehlern wird Claude zum Weiterarbeiten gezwungen.
input=$(cat)
# Endlosschleife vermeiden: wenn der Hook schon einmal blockiert hat, nicht erneut blockieren.
if echo "$input" | grep -q '"stop_hook_active":[[:space:]]*true'; then exit 0; fi

cd "$CLAUDE_PROJECT_DIR" || exit 0
# Nichts geändert -> nichts prüfen.
[ -z "$(git status --porcelain)" ] && exit 0

out=$(npm run typecheck --silent 2>&1 && npm run test -w apps/web --silent -- --changed 2>&1)
if [ $? -ne 0 ]; then
  echo "Typecheck oder Tests fehlgeschlagen, bitte beheben:" >&2
  echo "$out" | tail -40 >&2
  exit 2
fi
