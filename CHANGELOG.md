# CHANGELOG

All notable changes for this task are documented here. Each entry includes what was done and why.

## 2026-12-29 — Session 1 (initial implementation)

### Project scaffold
- **What:** Initialized a Vite `react-ts` project structure manually with TypeScript strict mode, React 18, and Vite 6.
- **Why:** The task requires Vite + React + TS as the base stack. Manual scaffold keeps the setup minimal and auditable.

### Tooling (Oxlint, Oxfmt, Husky)
- **What:** Added Oxlint (`oxlint`) for linting and Oxfmt (`oxfmt`) for formatting, with npm scripts `lint`, `lint:fix`, `format`, `format:check`. Added Husky with a `pre-commit` hook running lint and format check.
- **Why:** Task requires Oxlint + Oxfmt + Husky. Oxfmt/Oxlint are fast Rust-based tools; pre-commit hook enforces quality before commits.

### State and data-fetching libraries
- **What:** Added `zustand` for client/UI state and `@tanstack/react-query` for server state. All API calls go through TanStack Query hooks.
- **Why:** Task requires TanStack Query paired with Zustand (consistent coupling). TanStack Query handles caching, deduplication, loading/error states, and invalidation out of the box; Zustand keeps UI-only state (search mode, query, page, selected item) separate from server state.

### Environment-configurable cache TTL
- **What:** Added `VITE_CACHE_TTL_MS` (default `60000`) in `.env.example` and read it in `src/queryClient.ts` to configure `staleTime` and `gcTime`.
- **Why:** Task explicitly requires cache TTL to be configurable via an environment variable. This makes caching behavior tunable without code changes.

### Cache / invalidation strategy
- **What:** `staleTime = VITE_CACHE_TTL_MS`, `gcTime = VITE_CACHE_TTL_MS * 5`. Manual refresh button calls `queryClient.invalidateQueries({ queryKey: ['github'] })` to invalidate and refetch active queries. Detail queries use a stable key `['github', 'detail', type, id]` so reopening an item serves cached data while fresh (no new request).
- **Why:** `staleTime` prevents redundant refetches when navigating back to a viewed page/detail (cache reuse). `invalidateQueries` is the idiomatic TanStack Query way to mark data stale and trigger refetch for visible queries, which matches the "manual refresh" requirement.

### Features implemented
- **What:** GitHub explorer with search (repositories/users mode), paginated results, detail view, loading/error states, and a refresh control. API: GitHub REST API (unauthenticated).
- **Why:** Matches the task functional requirements (search + paginated results, cached detail view, loading/error handling, manual invalidation, cache reuse across navigation).

### Tests
- **What:** Added Vitest + RTL unit tests covering loading, error, successful render, and cache-reuse behavior (no duplicate fetch for cached detail). Added Playwright E2E specs covering search+paginate, cached detail open, manual refresh, and loading/error states with network stubbed via `page.route`.
- **Why:** Task requires unit tests (coverage ≥ thresholds) and Playwright E2E covering the key journeys. Network is mocked/stubbed to keep tests deterministic and avoid GitHub rate limits.

### Deployment readiness
- **What:** Added `vercel.json` (static build) and documented deploy steps in README.
- **Why:** Task requires the app to be deployed and the live link added to PR description. Vercel/Netlify can deploy directly from the repo.
