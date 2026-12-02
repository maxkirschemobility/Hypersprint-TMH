---
name: feedback
description: Fetch feedback tickets from hyperSPRINT, pick one to implement, then update the ticket
user_invocable: true
---

# Feedback Workflow

Pick up and work on feedback tickets from the hyperSPRINT platform.

## Setup

Read the CLI_API_TOKEN from .env or app/.env:
```bash
TOKEN=$(grep -E "^CLI_API_TOKEN=" app/.env .env 2>/dev/null | head -1 | cut -d= -f2)
```

BASE_URL: https://build.hypersprint.app

If auth fails (401/500), tell the user to check CLI_API_TOKEN.

## Step 1: Fetch and display open tickets

```bash
curl -s $BASE_URL/api/cli/feedback -H "Authorization: Bearer $TOKEN"
```

Display a numbered list:
```
Open feedback (N items):
  1. [BUG]         Title here                    (HIGH, 2d ago)
  2. [IDEA]        Another title                 (MEDIUM, 5d ago)

Pick a number (or 0 to exit):
```

## Step 2: User picks a ticket

Fetch full details:
```bash
curl -s $BASE_URL/api/cli/feedback/$ITEM_ID -H "Authorization: Bearer $TOKEN"
```

## Step 3: Set status to IN_PROGRESS

```bash
curl -s -X PATCH $BASE_URL/api/cli/feedback/$ITEM_ID \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"status":"IN_PROGRESS"}'
```

## Step 4: Implement the fix

Based on the ticket type:
- **BUG**: Investigate root cause, fix, verify.
- **IMPROVEMENT**: Analyze, implement, test.
- **IDEA**: Explore approaches before implementing.

## Step 5: Commit and push

Commit only after the user approves the proposed commit. Ask before pushing; do
not assume `master` is the right branch or push target.

## Step 6: Update the ticket

Set status to IN_REVIEW and add a comment:
```bash
curl -s -X PATCH $BASE_URL/api/cli/feedback/$ITEM_ID \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"status":"IN_REVIEW"}'

curl -s -X PATCH $BASE_URL/api/cli/feedback/$ITEM_ID \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"comment":"[OpenCode] Fixed: <summary>\nCommit: <hash>"}'
```
