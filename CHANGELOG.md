# CHANGELOG

All notable changes for this task are documented here. Each entry includes what was done and why.

## 2026-12-29 — Session 2 (refactor / optimization)

### What
- Decomposed `App.tsx` into focused components: `Header`, `SearchForm`, `SearchResults` (kept), `DetailPanel` (split into repo/user subviews).
- Added `useDebounce` hook (`src/hooks/useDebounce.ts`, 500ms) and auto-submit of debounced search input to prevent redundant requests while typing.
- Centralized query keys in `src/api/queryKeys.ts` and shared constants in `src/constants.ts` (DRY, single source for pagination/cache-key params).
- Simplified store action `submitSearch(value?)` to avoid duplicate submissions and support immediate (button/Enter) + debounced submit.
- Small render/logic cleanups: stable derived values, no-op guards, extracted helpers for result mapping.

### Why
- Reduce unnecessary GitHub API calls (debounce) and lower rate-limit risk.
- Improve readability/maintainability (decomposition, DRY, KISS) without changing required behavior.
- Keep query-key structure consistent so cache reuse/invalidation works predictably.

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
## 2026-12-29 — Session 3 (UI text constants)

### What
- Extracted UI text/labels into per-folder `constants.ts` objects and reused them in components/hooks/store/api/app entry.
- Added `src/components/constants.ts`, `src/api/constants.ts`, `src/hooks/constants.ts`, `src/store/constants.ts`, and extended root `src/constants.ts`.
- Updated `src/main.tsx` to use root config constants for root element lookup/error.

### Why
- Remove scattered string literals (DRY), make copy changes safer, and keep folder-level ownership of text/config clear.
## 2026-12-29 — Session 4 (component decomposition + CSS modules)

### What
- Decomposed UI into smaller reusable components: `Avatar`, `Panel`, `StatusMessage`, `MetaList`, `DetailProfile`, `Pagination`, `SearchStatus`, `ResultItem`.
- Split feature components into folders with dedicated CSS modules (`Header`, `SearchForm`, `SearchResults`, `DetailPanel`, `RepoDetail`, `UserDetail`).
- Moved global styling to a minimal `index.css` (tokens/base/reset) and component-specific styles into `*.module.css` files.
- Kept existing behavior (search, pagination, cached detail, refresh, loading/error states) and updated tests/import paths.

### Why
- Improve maintainability and reuse (DRY/KISS) by isolating UI responsibilities.
- Make styling predictable and scoped per component via CSS modules.
- Keep the codebase easier to extend (new views/states) without growing monolithic components.
## 2026-12-29 — Session 5 (detail meta constants + import alias)

### What
- Moved repo/user detail meta item definitions out of JSX into per-component `constants.ts` factory functions (`getRepoMetaItems`, `getUserMetaItems`).
- Added `@` import alias (`@ -> src`) in `vite.config.ts`, `vitest.config.ts`, and `tsconfig.app.json`.
- Updated `RepoDetail` and `UserDetail` to use alias imports and constants-based meta config.

### Why
- Keep component rendering focused (KISS) and move data-shape config into constants (DRY/consistent folder pattern).
- Alias imports reduce fragile relative paths and make refactors safer.
## 2026-12-29 — Session 6 (detail view-model cleanup)

### What
- Moved detail presentation mapping (title/link/subtitle/description/avatar/meta) into per-component `constants.ts` as `getRepoDetailViewModel` / `getUserDetailViewModel`.
- Simplified `RepoDetail` and `UserDetail` components to render view-model data only.
- Centralized external-link props in `DetailProfile/constants.ts` and moved anchor rendering into `DetailProfile`.

### Why
- Keep components focused on rendering (KISS) and avoid repeated fallback/mapping logic in JSX (DRY).
- Make detail field formatting/link behavior consistent and easier to change in one place.
## 2026-12-29 — Session 7 (TypeScript utility types)

### What
- Added/used TypeScript utility types where appropriate:
  - `Pick` / `Omit` for detail view-model typing (`DetailProfileViewModel`, repo/user view models).
  - `Extract` / `Exclude` for narrowing `Detail` union in `DetailPanel`.
  - `Omit` in store typing to derive state shape from actions+state contract.
  - `Pick<typeof APP_TEXT, ...>` for `Pagination` labels type.
  - `HTMLAttributes<HTMLParagraphElement>['role']` for `StatusMessage` role prop typing.
- Reused shared `SearchResponse` type in `useSearchQuery` (removed duplicate local union).

### Why
- Reduce duplication and keep types derived from single sources of truth.
- Make refactors safer by coupling view-model/prop types to existing contracts.
## 2026-12-29 — Session 8 (avatar loading performance)

### What
- Optimized avatar images: added `decoding="async"`, explicit `width/height`, and smaller GitHub avatar request size via `?s=...`.
- Added avatar sizing constants/helpers in `src/components/Avatar/constants.ts`.
- Added `preconnect`/`dns-prefetch` for `avatars.githubusercontent.com` in `index.html`.

### Why
- Reduce image payload and layout shift for list/detail avatars.
- Speed up avatar connection setup and improve perceived loading time during search/detail navigation.
## 2026-12-29 — Session 9 (loading spinner)

### What
- Added reusable `Spinner` and `LoadingIndicator` components (with CSS modules).
- Replaced plain loading text in search results and detail panel with spinner + label.
- Replaced "Refreshing list..." text with compact spinner indicator.

### Why
- Avoid empty/blank-feeling states during slow requests and make loading status visible.
## 2026-12-29 — Session 10 (Vite build optimization)

### What
- Optimized `vite.config.ts` build settings: explicit `es2020` target, esbuild minify, disabled sourcemaps, CSS code splitting, and manual vendor chunking (`react`, `@tanstack`, `zustand`).

### Why
- Produce smaller, cache-friendlier production bundles and parallel-loadable vendor chunks instead of a single large JS bundle.
## 2026-12-29 — Session 11 (rerender/perf + SEO + Lighthouse-oriented fixes)

### What
- Reduced rerenders and interaction jank:
  - Added `useTransition` for debounced search submit, mode switch, pagination, and selection updates.
  - Added `useCallback`/`useMemo` for handlers and pagination labels.
  - Memoized `SearchForm`, `SearchResults`, `ResultItem`, and `Pagination`.
  - Lazy-loaded `DetailPanel` and lazy-loaded `RepoDetail`/`UserDetail` inside the panel (Suspense fallback spinner).
- Improved perceived loading: kept spinner fallbacks for async UI chunks and data loading.
- SEO/a11y metadata improvements in `index.html` (description, robots, theme-color, Open Graph/Twitter meta, API/avatar preconnect hints).
- Added semantic labels for main/section regions in `App`.

### Why
- Keep input responsive while list/detail updates are processed (transitioned non-urgent updates).
- Avoid unnecessary child rerenders in list/form/pagination.
- Split detail UI into smaller async chunks to reduce initial work.
- Improve baseline Lighthouse SEO/accessibility signals for a deployed SPA.
## 2026-12-29 — Session 12 (TanStack Query caching/error handling)

### What
- Added `ApiError` + status-aware retry policy in query client (`shouldRetry`, retry delay) for retryable statuses (429/5xx/network) and no-retry for 403/404/422.
- Centralized query defaults in `queryClient` (TTL-based `staleTime`/`gcTime`, `refetchOnReconnect`, online network mode).
- Improved search query behavior: `keepPreviousData` for pagination and prefetch of next page when available.
- Kept detail/search hooks on shared query defaults and stable query keys.
- Added tests for error utility and search prefetch behavior.

### Why
- Make caching/retry behavior explicit and resilient for GitHub API limits/transient errors.
- Reduce UI flicker during pagination and speed up next-page navigation via cache prefetch.
## 2026-12-29 — Session 13 (npmjs-like visual redesign)

### What
- Restyled the app to an npmjs-like visual language (red/white/gray palette, flat borders, npm-like header/search/results layout).
- Reworked header structure (top brand bar + search/content header) and adjusted page layout spacing.
- Updated component styles (panel, form, result list, pagination, detail panel/profile, status, spinner, avatar, meta list) to match the new theme.

### Why
- Match the requested npmjs.com visual direction while preserving existing functionality and component structure.
