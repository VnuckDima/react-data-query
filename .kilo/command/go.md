---
description: One command end-to-end: implement, verify, commit, push, PR
---
Follow `AGENTS.md` strictly.
Task/request: $ARGUMENTS

Execute end-to-end. Stop and report only on real blockers (missing auth/tooling, failing checks you cannot fix safely, ambiguous destructive action).

1. If $ARGUMENTS includes implementation work, do it with minimal typed changes (no `any`/`@ts-ignore`, no direct fetch in components, TanStack Query/Zustand boundaries).
2. Run: `pnpm run format` then `pnpm run lint` then `pnpm run test` then `pnpm run build`. Fix failures.
3. Update `CHANGELOG.md` for meaningful changes.
4. Inspect `git status`, `git diff --stat`, `git diff`, `git log --oneline -5`. Stage only intended files (no secrets/.env). Commit with a concise repo-style message. No amend, no hook skipping.
5. Push current branch; set upstream if needed (`git push -u origin <branch>`). Never force-push.
6. Create or update PR. Prefer `gh pr create`/`gh pr view`; if `gh` is unavailable use GitHub MCP when available; otherwise return the exact manual command/URL. PR body: summary + test plan.
7. Check PR/CI status (`gh pr checks` / `gh pr view`) when available.
8. Deploy only if $ARGUMENTS explicitly asks to deploy. Use `vercel` or `pnpm dlx vercel@latest`; if not logged in/linked, stop and report the exact command.

Final response: changed files, checks, commit SHA/message, push result, PR link/status, deploy result/blockers.
