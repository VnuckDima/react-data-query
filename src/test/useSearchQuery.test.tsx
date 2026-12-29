import { describe, it, expect, vi, afterEach } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import type { ReactNode } from 'react';
import { useSearchQuery } from '../hooks/useSearchQuery';

function wrapper(client: QueryClient) {
  return function Wrapper({ children }: { children: ReactNode }) {
    return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
  };
}

describe('useSearchQuery', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('does not fetch when query is empty', async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);
    const client = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });

    const { result } = renderHook(() => useSearchQuery('repositories', '   ', 1), {
      wrapper: wrapper(client),
    });

    expect(result.current.fetchStatus).toBe('idle');
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('fetches users endpoint when mode is users', async () => {
    const fetchMock = vi.fn(async () => ({
      ok: true,
      json: async () => ({ total_count: 0, items: [] }),
    })) as unknown as typeof fetch;
    vi.stubGlobal('fetch', fetchMock);

    const client = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });

    const { result } = renderHook(() => useSearchQuery('users', 'octocat', 1), {
      wrapper: wrapper(client),
    });

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    const mockedFetch = fetchMock as unknown as ReturnType<typeof vi.fn>;
    expect(String(mockedFetch.mock.calls[0]?.[0])).toContain('/search/users?');
  });

  it('prefetches next page when more results exist', async () => {
    const fetchMock = vi.fn(async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url.includes('page=2')) {
        return {
          ok: true,
          json: async () => ({ total_count: 25, items: [] }),
        } as Response;
      }
      return {
        ok: true,
        json: async () => ({
          total_count: 25,
          items: Array.from({ length: 10 }, (_, i) => ({ id: i + 1 })),
        }),
      } as Response;
    });
    vi.stubGlobal('fetch', fetchMock);

    const client = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });

    const { result } = renderHook(() => useSearchQuery('repositories', 'react', 1), {
      wrapper: wrapper(client),
    });

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    await waitFor(() => {
      const calls = (fetchMock as unknown as ReturnType<typeof vi.fn>).mock.calls;
      expect(calls.some((c) => String(c[0]).includes('page=2'))).toBe(true);
    });
  });
});
