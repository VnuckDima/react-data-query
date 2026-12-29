---
description: Full ship flow: check, commit, push, create PR
---
Run the full delivery flow for this repo.
1. Run format/lint/test/build and fix issues.
2. Inspect git status/diff/log.
3. Stage only intended files and create a concise commit (no amend, no skipped hooks, no secrets).
4. Push the branch (set upstream if needed, no force-push).
5. Create or show the PR with `gh` (title/body with summary + test plan). If `gh` is missing, provide the exact fallback commands.
Use $ARGUMENTS as extra instruction (e.g. commit message hint or base branch).
