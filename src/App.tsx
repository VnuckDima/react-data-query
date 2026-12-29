import { useCallback, useEffect, useMemo, useTransition } from 'react';
import { useIsFetching, useQueryClient } from '@tanstack/react-query';
import { Header } from '@/components/Header/Header';
import { Panel } from '@/components/Panel/Panel';
import { Pagination } from '@/components/Pagination';
import { SearchForm } from '@/components/SearchForm/SearchForm';
import { SearchResults } from '@/components/SearchResults/SearchResults';
import { SearchStatus } from '@/components/SearchStatus';
import { StatusMessage } from '@/components/StatusMessage/StatusMessage';
import { LoadingIndicator } from '@/components/LoadingIndicator/LoadingIndicator';
import { DetailPanel } from '@/components/DetailPanel/DetailPanel';
import {
  APP_CONFIG,
  APP_TEXT,
  MAX_GITHUB_RESULTS,
  PER_PAGE,
  SEARCH_DEBOUNCE_MS,
} from '@/constants';
import { useDebounce } from '@/hooks/useDebounce';
import { useDetailQuery } from '@/hooks/useDetailQuery';
import { useSearchQuery } from '@/hooks/useSearchQuery';
import { useAppStore } from '@/store/useAppStore';
import { githubKeys } from '@/api/queryKeys';
import type { SearchMode } from '@/types';
import { Box, Text } from '@/shared/ui';
import styles from './App.module.css';

export default function App() {
  const queryClient = useQueryClient();
  const isFetching = useIsFetching({ queryKey: githubKeys.all });
  const [isPending, startTransition] = useTransition();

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

  useEffect(() => {
    startTransition(() => {
      submitSearch(debouncedQuery);
    });
  }, [debouncedQuery, submitSearch, startTransition]);

  const search = useSearchQuery(mode, submittedQuery, page);
  const detail = useDetailQuery(mode, selectedId);

  const totalCount = search.data?.total_count ?? 0;
  const totalPages = Math.max(
    1,
    Math.ceil(Math.min(totalCount, MAX_GITHUB_RESULTS) / PER_PAGE),
  );
  const items = useMemo(() => search.data?.items ?? [], [search.data]);

  const handleRefresh = useCallback(() => {
    void queryClient.invalidateQueries({ queryKey: githubKeys.all });
  }, [queryClient]);

  const handleModeChange = useCallback(
    (nextMode: SearchMode) => {
      startTransition(() => {
        setMode(nextMode);
      });
    },
    [setMode, startTransition],
  );

  const handleSubmit = useCallback(() => {
    startTransition(() => {
      submitSearch(query);
    });
  }, [query, submitSearch, startTransition]);

  const handleSelectItem = useCallback(
    (id: string) => {
      startTransition(() => {
        selectItem(id);
      });
    },
    [selectItem, startTransition],
  );

  const handleClearSelection = useCallback(() => {
    startTransition(() => {
      clearSelection();
    });
  }, [clearSelection, startTransition]);

  const handlePreviousPage = useCallback(() => {
    startTransition(() => {
      setPage(page - 1);
    });
  }, [page, setPage, startTransition]);

  const handleNextPage = useCallback(() => {
    startTransition(() => {
      setPage(page + 1);
    });
  }, [page, setPage, startTransition]);

  const totalText = search.data
    ? `${APP_TEXT.totalSeparator}${totalCount.toLocaleString()}${APP_TEXT.totalSuffix}`
    : '';

  const paginationLabels = useMemo(
    () => ({
      previous: APP_TEXT.previous,
      next: APP_TEXT.next,
      page: APP_TEXT.page,
      of: APP_TEXT.of,
    }),
    [],
  );

  const isBusy = isFetching > 0 || isPending;
  const isRefreshing = search.isFetching && !search.isLoading;

  return (
    <Box className={styles.page}>
      <Header isBusy={isBusy} onRefresh={handleRefresh} />

      <Box className={styles.app}>
        <Box as="main" className={styles.layout} aria-label={APP_CONFIG.mainLabel}>
          <Panel
            as="section"
            className={styles.searchPanel}
            ariaLabel={APP_CONFIG.searchSectionLabel}
          >
            <SearchForm
              mode={mode}
              query={query}
              onModeChange={handleModeChange}
              onQueryChange={setQuery}
              onSubmit={handleSubmit}
            />

            <SearchStatus
              submittedQuery={submittedQuery}
              emptyValue={APP_TEXT.emptyValue}
              showingResultsFor={APP_TEXT.showingResultsFor}
              totalText={totalText}
              isRefreshing={isRefreshing}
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
              <SearchResults
                items={items}
                selectedId={selectedId}
                onSelect={handleSelectItem}
              />
            )}

            <Pagination
              page={page}
              totalPages={totalPages}
              isDisabled={search.isFetching || isPending}
              labels={paginationLabels}
              onPrevious={handlePreviousPage}
              onNext={handleNextPage}
            />
          </Panel>

          <DetailPanel
            mode={mode}
            data={detail.data}
            isLoading={detail.isLoading}
            isError={detail.isError}
            error={detail.error instanceof Error ? detail.error : null}
            onClose={handleClearSelection}
          />
        </Box>

        <Box as="footer" className={styles.footer}>
          <Text as="span">{APP_TEXT.footerSource}</Text>
          <Text as="span">{APP_TEXT.footerCache}</Text>
        </Box>
      </Box>
    </Box>
  );
}
