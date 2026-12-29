import { useQuery } from '@tanstack/react-query';
import { searchRepositories, searchUsers } from '../api/github';
import { githubKeys } from '../api/queryKeys';
import { PER_PAGE } from '../constants';
import type { RepoSearchResponse, SearchMode, UserSearchResponse } from '../types';

export type SearchResponse = RepoSearchResponse | UserSearchResponse;

export function useSearchQuery(mode: SearchMode, query: string, page: number) {
  const normalizedQuery = query.trim();

  return useQuery<SearchResponse>({
    queryKey: githubKeys.search(mode, normalizedQuery, page, PER_PAGE),
    queryFn: ({ signal }) =>
      mode === 'repositories'
        ? searchRepositories({ query: normalizedQuery, page, perPage: PER_PAGE, signal })
        : searchUsers({ query: normalizedQuery, page, perPage: PER_PAGE, signal }),
    enabled: normalizedQuery.length > 0,
    placeholderData: (previous) => previous,
  });
}
