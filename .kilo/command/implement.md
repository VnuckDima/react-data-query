---
description: Implement a task following project rules
---
Read `AGENTS.md` and follow it strictly before coding.
Task: $ARGUMENTS

Rules to apply:
- Vite + React + TypeScript strict; no `any`, no `@ts-ignore`.
- TanStack Query for server state/API; no direct `fetch` in components. Raw fetch only in `src/api/`, consumed by `src/hooks/`.
- Zustand only for client/UI state.
- No UI libraries, no direct DOM manipulation. Small typed components.
- Keep imports/architecture consistent; prefer existing project structure.
- Run relevant checks after changes: `pnpm run format`, `pnpm run lint`, `pnpm run test`, `pnpm run build`.
- Update `CHANGELOG.md` for meaningful changes. No secrets.
