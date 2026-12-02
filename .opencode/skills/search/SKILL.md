---
name: search
description: Search the project knowledge base (RAG) for relevant documents and context
user_invocable: true
---

# Knowledge Base Search

Search the hyperSPRINT project knowledge base for relevant context.

## Setup

This endpoint is scoped to this project and authenticates with the project's
own MCP token — the same one the OpenCode MCP connection uses. Read it from
`.opencode/opencode.json`, so there is only ever one installed copy to rotate:

```bash
TOKEN=$(grep -o '"Authorization": *"Bearer [^"]*"' .opencode/opencode.json | head -1 | sed 's/.*Bearer //; s/"$//')
```

BASE_URL: https://build.hypersprint.app
PROJECT_ID: 245a845e-d647-4168-b904-5bcc2abefabb

If auth fails with 401, this project's MCP token was rotated in
Admin → AI Config. Update the Authorization header in the bundled
`opencode-setup/opencode.json`, then update the installed project config.

## Usage

Ask the user what they want to search for, then query:

```bash
curl -s "$BASE_URL/api/cli/projects/245a845e-d647-4168-b904-5bcc2abefabb/search?q=<URL-encoded-query>&top_k=5" \
  -H "Authorization: Bearer $TOKEN"
```

Parse the JSON response and display results:
```
Found N results for "<query>":

1. (score: 0.85)
   <content snippet>

2. (score: 0.78)
   <content snippet>
```

If no results, suggest the user upload documents via the Admin > Documents tab.
