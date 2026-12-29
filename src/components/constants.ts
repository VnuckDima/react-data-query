export const HEADER_TEXT = {
  eyebrow: 'TanStack Query + Zustand',
  title: 'GitHub Explorer',
  descriptionPrefix: 'Search GitHub repositories or users. Data is cached for ',
  descriptionMiddle: 's (configurable via ',
  descriptionSuffix: ').',
  envName: 'VITE_CACHE_TTL_MS',
  refreshing: 'Updating...',
  idle: 'Idle',
  refreshLabel: 'Refresh data',
  refresh: 'Refresh',
} as const;

export const SEARCH_FORM_TEXT = {
  modeLabel: 'Mode',
  modeAriaLabel: 'Search mode',
  repositoriesOption: 'Repositories',
  usersOption: 'Users',
  searchLabel: 'Search',
  searchAriaLabel: 'Search query',
  submit: 'Search',
  repoPlaceholder: 'e.g. react, tanstack',
  userPlaceholder: 'e.g. gaearon, torvalds',
} as const;

export const SEARCH_RESULTS_TEXT = {
  empty: 'No results.',
  listLabel: 'Search results',
  noLanguage: 'n/a',
  separator: ' В· ',
  star: '★ ',
} as const;

export const DETAIL_PANEL_TEXT = {
  title: 'Details',
  close: 'Close',
  placeholder: 'Select an item to see details.',
  loading: 'Loading details...',
  errorPrefix: 'Failed to load details: ',
  unknownError: 'Unknown error',
  noDescription: 'No description.',
  byPrefix: 'by ',
  stars: 'Stars',
  forks: 'Forks',
  openIssues: 'Open issues',
  language: 'Language',
  noLanguage: 'n/a',
  noName: 'Name not provided',
  noBio: 'No bio.',
  publicRepos: 'Public repos',
  followers: 'Followers',
  following: 'Following',
  location: 'Location',
  noLocation: 'n/a',
  ariaLabel: 'Details',
} as const;
