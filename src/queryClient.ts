import { QueryClient } from '@tanstack/react-query';

const rawTtl = Number(import.meta.env.VITE_CACHE_TTL_MS);
export const CACHE_TTL_MS = Number.isFinite(rawTtl) && rawTtl > 0 ? rawTtl : 60_000;

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: CACHE_TTL_MS,
      gcTime: CACHE_TTL_MS * 5,
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});
