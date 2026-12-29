import { useMemo } from 'react';
import { useQueryClient, useIsFetching } from '@tanstack/react-query';
import { useAppStore } from './store/useAppStore';
import { useSearchQuery, PER_PAGE } from './hooks/useSearchQuery';
import { useDetailQuery } from './hooks/useDetailQuery';
import { SearchResults } from './components/SearchResults';
import { DetailPanel } from './components/DetailPanel';
import { CACHE_TTL_MS } from './queryClient';

const MAX_GITHUB_RESULTS = 1000;

export default function App() {
  const queryClient = useQueryClient();
  const isFetching = useIsFetching({ queryKey: ['github'] });

  const mode = useAppStore((s) => s.mode);
  const query = useAppStore((s) => s.query);
  const submittedQuery = useAppStore((s) => s.submittedQuery);
  const page = useAppStore((s) => s.page);
  const selectedId = useAppStore((s) => s.selectedId);
  const setMode = useAppStore((s) => s.setMode);
  const setQuery = useAppStore((s) => s.setQuery);
  const submitSearch = useAppStore((s) => s.submitSearch);
  const setPage = useAppStore((s) => s.setPage);
  const selectItem = useAppStore((s) => s.selectItem);
  const clearSelection = useAppStore((s) => s.clearSelection);

  const search = useSearchQuery(mode, submittedQuery, page);
  const detail = useDetailQuery(mode, selectedId);

  const totalCount = search.data?.total_count ?? 0;
  const cappedTotal = Math.min(totalCount, MAX_GITHUB_RESULTS);
  const totalPages = Math.max(1, Math.ceil(cappedTotal / PER_PAGE));

  const items = useMemo(() => search.data?.items ?? [], [search.data]);

  const handleRefresh = () => {
    void queryClient.invalidateQueries({ queryKey: ['github'] });
  };

  return (
    <div className="app">
      <header className="header">
        <div>
          <p className="eyebrow">TanStack Query + Zustand</p>
          <h1>GitHub Explorer</h1>
          <p className="muted">
            Search GitHub repositories or users. Data is cached for{' '}
            {Math.round(CACHE_TTL_MS / 1000)}s (configurable via{' '}
            <code>VITE_CACHE_TTL_MS</code>).
          </p>
        </div>
        <div className="header-actions">
          <span className="fetch-indicator" aria-live="polite">
            {isFetching > 0 ? 'Updating...' : 'Idle'}
          </span>
          <button
            type="button"
            className="refresh"
            onClick={handleRefresh}
            aria-label="Refresh data"
          >
            Refresh
          </button>
        </div>
      </header>

      <main className="layout">
        <section className="panel search-panel">
          <form
            className="search-form"
            onSubmit={(e) => {
              e.preventDefault();
              submitSearch();
            }}
          >
            <label className="field">
              <span>Mode</span>
              <select
                value={mode}
                onChange={(e) => setMode(e.target.value as 'repositories' | 'users')}
                aria-label="Search mode"
              >
                <option value="repositories">Repositories</option>
                <option value="users">Users</option>
              </select>
            </label>

            <label className="field grow">
              <span>Search</span>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  mode === 'repositories'
                    ? 'e.g. react, tanstack'
                    : 'e.g. gaearon, torvalds'
                }
                aria-label="Search query"
              />
            </label>

            <button type="submit" className="primary">
              Search
            </button>
          </form>

          <div className="status-row">
            <p className="muted">
              Showing results for <strong>{submittedQuery || '—'}</strong>
              {search.data ? ` · ${totalCount.toLocaleString()} total` : ''}
            </p>
            {search.isFetching && !search.isLoading && (
              <span className="status subtle">Refreshing list...</span>
            )}
          </div>

          {search.isLoading && <p className="status">Loading results...</p>}

          {search.isError && (
            <p className="status error" role="alert">
              Failed to load results: {search.error.message}
            </p>
          )}

          {!search.isLoading && !search.isError && (
            <SearchResults items={items} selectedId={selectedId} onSelect={selectItem} />
          )}

          <div className="pagination">
            <button
              type="button"
              onClick={() => setPage(page - 1)}
              disabled={page <= 1 || search.isFetching}
            >
              Previous
            </button>
            <span className="page-info">
              Page {page} of {totalPages}
            </span>
            <button
              type="button"
              onClick={() => setPage(page + 1)}
              disabled={page >= totalPages || search.isFetching}
            >
              Next
            </button>
          </div>
        </section>

        <DetailPanel
          mode={mode}
          data={detail.data}
          isLoading={detail.isLoading}
          isError={detail.isError}
          error={detail.error instanceof Error ? detail.error : null}
          onClose={clearSelection}
        />
      </main>

      <footer className="footer muted">
        <span>GitHub REST API (unauthenticated).</span>
        <span>
          Cache: staleTime={CACHE_TTL_MS}ms, gcTime={CACHE_TTL_MS * 5}ms.
        </span>
      </footer>
    </div>
  );
}
