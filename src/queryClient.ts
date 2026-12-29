import { QueryClient } from '@tanstack/react-query';
import { getErrorStatus } from '@/api/errors';

const rawTtl = Number(import.meta.env.VITE_CACHE_TTL_MS);
export const CACHE_TTL_MS = Number.isFinite(rawTtl) && rawTtl > 0 ? rawTtl : 60_000;

const RETRYABLE_STATUS_CODES = new Set([429, 500, 502, 503, 504]);
const MAX_RETRY_COUNT = 2;

function shouldRetry(failureCount: number, error: unknown): boolean {
  const status = getErrorStatus(error);
  if (status === undefined) {
    return failureCount < MAX_RETRY_COUNT;
  }
  if (status === 403 || status === 404 || status === 422) {
    return false;
  }
  return RETRYABLE_STATUS_CODES.has(status) && failureCount < MAX_RETRY_COUNT;
}

function retryDelay(attemptIndex: number): number {
  return Math.min(1000 * 2 ** attemptIndex, 4000);
}

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: CACHE_TTL_MS,
      gcTime: CACHE_TTL_MS * 5,
      refetchOnWindowFocus: false,
      refetchOnReconnect: true,
      retry: shouldRetry,
      retryDelay,
      networkMode: 'online',
    },
  },
});
