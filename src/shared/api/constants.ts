export const API_CONSTANTS = {
  baseUrl: 'https://api.github.com',
  acceptHeader: 'application/vnd.github+json',
  requestFailed: 'Request failed',
  repositoriesPath: '/search/repositories',
  usersPath: '/search/users',
  reposPath: '/repos',
  usersDetailsPath: '/users',
} as const;

export const API_ERROR_TEXT = {
  fallbackSeparator: ': ',
} as const;

export const QUERY_KEYS = {
  github: 'github',
  search: 'search',
  detail: 'detail',
} as const;
