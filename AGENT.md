# AGENT.md — Project Rules

## Stack
- Vite + React + TypeScript (strict, no `any`, no `@ts-ignore`)
- TanStack Query for all server-state / API calls (no direct `fetch` in components)
- Zustand for client/UI state only (search input, selected item, page, mode)
- Oxlint for linting, Oxfmt for formatting
- Vitest + React Testing Library for unit tests
- Playwright for E2E tests (run against built app)

## Architecture rules
- All API requests go through TanStack Query hooks in `src/hooks/`.
- Raw fetch helpers live in `src/api/` and are used only by query hooks.
- Client state (UI preferences, current search params) lives in Zustand store `src/store/`.
- No direct DOM manipulation.
- No UI component libraries (MUI/AntD/etc.).
- Keep components small and typed; prefer explicit interfaces.

## Data-fetching rules
- Cache TTL is configurable via `VITE_CACHE_TTL_MS` (milliseconds). Default: 60000.
- `staleTime` and `gcTime` are derived from this env value in `src/queryClient.ts`.
- Manual refresh uses `queryClient.invalidateQueries(...)` to force refetch.
- Opening a previously fetched detail must reuse cache (no unnecessary request).

## Testing rules
- Unit tests mock network (`vi.stubGlobal('fetch', ...)` / MSW not required).
- E2E tests stub network via Playwright `page.route`.
- Run E2E against `pnpm build && pnpm preview`.

## Workflow rules
- Every meaningful change is recorded in `CHANGELOG.md` with what and why.
- No secrets committed. `.env` is ignored; `.env.example` is committed.
- Conventional, small commits.
