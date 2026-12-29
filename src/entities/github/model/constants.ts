import type { SearchMode } from '@/shared/types/github';

export const STORE_DEFAULTS = {
  mode: 'repositories' as SearchMode,
  query: 'react',
  page: 1,
} as const;
