import { useEffect, useMemo } from 'react';
import { useIsFetching, useQueryClient } from '@tanstack/react-query';
import { DetailPanel } from '@/components/DetailPanel/DetailPanel';
import { Header } from '@/components/Header/Header';
import { Panel } from '@/components/Panel/Panel';
import { Pagination } from '@/components/Pagination';
import { SearchForm } from '@/components/SearchForm/SearchForm';
import { SearchResults } from '@/components/SearchResults/SearchResults';
import { SearchStatus } from '@/components/SearchStatus';
import { StatusMessage } from '@/components/StatusMessage/StatusMessage';
import { LoadingIndicator } from '@/components/LoadingIndicator/LoadingIndicator';
import { APP_TEXT, MAX_GITHUB_RESULTS, PER_PAGE, SEARCH_DEBOUNCE_MS } from '@/constants';
import { useDebounce } from '@/hooks/useDebounce';
import { useDetailQuery } from '@/hooks/useDetailQuery';
import { useSearchQuery } from '@/hooks/useSearchQuery';
import { useAppStore } from '@/store/useAppStore';
import { githubKeys } from '@/api/queryKeys';
import type { SearchMode } from '@/types';
import styles from './App.module.css';

export default function App() {
  const queryClient = useQueryClient();
  const isFetching = useIsFetching({ queryKey: githubKeys.all });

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

  const debouncedQuery = useDebounce(query, SEARCH_DEBOUNCE_MS);

  const handleDebouncedSubmit = (value: string) => {
    submitSearch(value);
  };

  useEffect(() => {
    handleDebouncedSubmit(debouncedQuery);
  }, [debouncedQuery, submitSearch]);

  const search = useSearchQuery(mode, submittedQuery, page);
  const detail = useDetailQuery(mode, selectedId);

  const totalCount = search.data?.total_count ?? 0;
  const totalPages = Math.max(
    1,
    Math.ceil(Math.min(totalCount, MAX_GITHUB_RESULTS) / PER_PAGE),
  );
  const items = useMemo(() => search.data?.items ?? [], [search.data]);

  const handleRefresh = () => {
    void queryClient.invalidateQueries({ queryKey: githubKeys.all });
  };

  const handleModeChange = (nextMode: SearchMode) => {
    setMode(nextMode);
  };

  const totalText = search.data
    ? `${APP_TEXT.totalSeparator}${totalCount.toLocaleString()}${APP_TEXT.totalSuffix}`
    : '';

  return (
    <div className={styles.app}>
      <Header isBusy={isFetching > 0} onRefresh={handleRefresh} />

      <main className={styles.layout}>
        <Panel as="section" className={styles.searchPanel}>
          <SearchForm
            mode={mode}
            query={query}
            onModeChange={handleModeChange}
            onQueryChange={setQuery}
            onSubmit={() => submitSearch(query)}
          />

          <SearchStatus
            submittedQuery={submittedQuery}
            emptyValue={APP_TEXT.emptyValue}
            showingResultsFor={APP_TEXT.showingResultsFor}
            totalText={totalText}
            isRefreshing={search.isFetching && !search.isLoading}
            refreshingLabel={APP_TEXT.refreshingList}
          />

          {search.isLoading && <LoadingIndicator label={APP_TEXT.loadingResults} />}

          {search.isError && (
            <StatusMessage tone="error" role="alert">
              {APP_TEXT.errorPrefix}
              {search.error.message}
            </StatusMessage>
          )}

          {!search.isLoading && !search.isError && (
            <SearchResults items={items} selectedId={selectedId} onSelect={selectItem} />
          )}

          <Pagination
            page={page}
            totalPages={totalPages}
            isDisabled={search.isFetching}
            labels={{
              previous: APP_TEXT.previous,
              next: APP_TEXT.next,
              page: APP_TEXT.page,
              of: APP_TEXT.of,
            }}
            onPrevious={() => setPage(page - 1)}
            onNext={() => setPage(page + 1)}
          />
        </Panel>

        <DetailPanel
          mode={mode}
          data={detail.data}
          isLoading={detail.isLoading}
          isError={detail.isError}
          error={detail.error instanceof Error ? detail.error : null}
          onClose={clearSelection}
        />
      </main>

      <footer className={styles.footer}>
        <span>{APP_TEXT.footerSource}</span>
        <span>{APP_TEXT.footerCache}</span>
      </footer>
    </div>
  );
}
