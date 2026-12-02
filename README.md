# hyperSPRINT OpenCode setup

This folder is a self-contained OpenCode project for TMHE - Home Energy Solutions. It includes project instructions, all four reusable skills, slash commands, reviewer agents, and a project-scoped hyperSPRINT MCP connection.

## Start OpenCode

Open a terminal in this folder and run:

```sh
cd opencode-setup
opencode
```

OpenCode treats this directory as the project, so its configuration, skills, commands, agents, and `AGENTS.md` are discovered automatically. No installer or copying step is needed.

## Use

- `/feedback` — browse and work on a hyperSPRINT feedback ticket
- `/search <question>` — search the project's knowledge base
- `/sprint-status`, `/next-ticket`, `/build`, `/review`, `/improve` — sprint workflows
- `/feature` and `/ship` — use the corresponding project skills

Skills are in `.opencode/skills/`; reviewer agents are in `.opencode/agents/`; architecture and review guidance is in `.opencode/references/`.

For `/feedback`, set `CLI_API_TOKEN` in `.env` or `app/.env`. The MCP connection is project-scoped and already included in the setup config.

## Existing project files

The MCP credential is project-scoped. Keep the setup folder within the intended project team and avoid publishing it publicly. To rotate the credential, update the Authorization header in `.opencode/opencode.json`.
