export const PER_PAGE = 10;
export const MAX_GITHUB_RESULTS = 1000;
export const SEARCH_DEBOUNCE_MS = 500;

export const APP_TEXT = {
  showingResultsFor: 'Showing results for ',
  emptyValue: '—',
  totalSeparator: ' · ',
  totalSuffix: ' total',
  refreshingList: 'Refreshing list...',
  loadingResults: 'Loading results...',
  loadingDetails: 'Loading details...',
  errorPrefix: 'Failed to load results: ',
  previous: 'Previous',
  next: 'Next',
  page: 'Page',
  of: 'of',
  footerSource: 'GitHub REST API (unauthenticated).',
  footerCache: 'Cache TTL is configured via VITE_CACHE_TTL_MS.',
} as const;

export const APP_CONFIG = {
  rootElementId: 'root',
  rootElementError: 'Root element not found',
  mainLabel: 'GitHub search results',
  searchSectionLabel: 'Search and results',
} as const;
