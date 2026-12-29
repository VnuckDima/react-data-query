import { keepPreviousData, useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';
import { searchRepositories, searchUsers } from '@/api/github';
import { githubKeys } from '@/api/queryKeys';
import { MAX_GITHUB_RESULTS, PER_PAGE } from '@/constants';
import type { SearchMode, SearchResponse } from '@/types';

export function useSearchQuery(mode: SearchMode, query: string, page: number) {
  const queryClient = useQueryClient();
  const normalizedQuery = query.trim();
  const queryKey = githubKeys.search(mode, normalizedQuery, page, PER_PAGE);

  const result = useQuery<SearchResponse>({
    queryKey,
    queryFn: ({ signal }) =>
      mode === 'repositories'
        ? searchRepositories({ query: normalizedQuery, page, perPage: PER_PAGE, signal })
        : searchUsers({ query: normalizedQuery, page, perPage: PER_PAGE, signal }),
    enabled: normalizedQuery.length > 0,
    placeholderData: keepPreviousData,
  });

  useEffect(() => {
    if (!result.data || normalizedQuery.length === 0) return;

    const totalPages = Math.max(
      1,
      Math.ceil(Math.min(result.data.total_count, MAX_GITHUB_RESULTS) / PER_PAGE),
    );
    const nextPage = page + 1;
    if (nextPage > totalPages) return;

    void queryClient.prefetchQuery<SearchResponse>({
      queryKey: githubKeys.search(mode, normalizedQuery, nextPage, PER_PAGE),
      queryFn: ({ signal }) =>
        mode === 'repositories'
          ? searchRepositories({
              query: normalizedQuery,
              page: nextPage,
              perPage: PER_PAGE,
              signal,
            })
          : searchUsers({
              query: normalizedQuery,
              page: nextPage,
              perPage: PER_PAGE,
              signal,
            }),
    });
  }, [mode, normalizedQuery, page, queryClient, result.data]);

  return result;
}
