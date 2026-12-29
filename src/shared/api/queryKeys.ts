import { QUERY_KEYS } from './constants';

export const githubKeys = {
  all: [QUERY_KEYS.github] as const,
  search: (mode: string, query: string, page: number, perPage: number) =>
    [QUERY_KEYS.github, QUERY_KEYS.search, mode, query, page, perPage] as const,
  detail: (mode: string, id: string) =>
    [QUERY_KEYS.github, QUERY_KEYS.detail, mode, id] as const,
};
