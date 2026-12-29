# AGENTS.md

Project rules for agent work in this repository.

## Stack and constraints
- Vite + React + TypeScript (strict). No `any`, no `@ts-ignore`.
- TanStack Query for all server-state/API calls. No direct `fetch` in components.
- Zustand for client/UI state only (search input, selected item, page, mode).
- No UI component libraries (MUI/AntD/etc.). No direct DOM manipulation.
- Prefer small, typed components with explicit interfaces.

## Architecture
- Raw fetch helpers: `src/api/` (used only by query hooks).
- TanStack Query hooks: `src/hooks/`.
- Zustand store: `src/store/`.
- Shared UI primitives/components: `src/shared/ui/`.
- Feature/UI composition follows existing project structure; when refactoring to FSD, keep imports consistent and avoid duplicate layers.

## Data fetching
- Cache TTL comes from `VITE_CACHE_TTL_MS` (ms), default 60000.
- `staleTime`/`gcTime` are derived in `src/queryClient.ts`.
- Manual refresh uses `queryClient.invalidateQueries(...)`.
- Opening a previously fetched detail must reuse cache (no unnecessary request).

## Code style
- Run `pnpm run format` / `pnpm run format:check` (oxfmt) and `pnpm run lint` (oxlint).
- Do not add comments unless requested.
- Do not commit secrets. `.env` is ignored; `.env.example` is committed.

## Testing / verification
- Unit tests: Vitest + React Testing Library; mock network (`vi.stubGlobal('fetch', ...)` or route stubs).
- E2E: Playwright against built app (`pnpm build && pnpm preview`).
- Before finishing meaningful changes, run relevant checks: `pnpm run lint`, `pnpm run test`, `pnpm run build`.

## Workflow
- Record meaningful changes in `CHANGELOG.md` (what/why).
- Use small, conventional commits. Do not amend or skip hooks unless explicitly requested.
