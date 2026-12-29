import { useQuery } from '@tanstack/react-query';
import { searchRepositories, searchUsers } from '../api/github';
import type { RepoSearchResponse, SearchMode, UserSearchResponse } from '../types';

export const PER_PAGE = 10;

export type SearchResponse = RepoSearchResponse | UserSearchResponse;

export function useSearchQuery(mode: SearchMode, query: string, page: number) {
  return useQuery<SearchResponse>({
    queryKey: ['github', 'search', mode, query, page, PER_PAGE],
    queryFn: ({ signal }) => {
      if (mode === 'repositories') {
        return searchRepositories({ query, page, perPage: PER_PAGE, signal });
      }
      return searchUsers({ query, page, perPage: PER_PAGE, signal });
    },
    enabled: query.trim().length > 0,
    placeholderData: (previous) => previous,
  });
}
