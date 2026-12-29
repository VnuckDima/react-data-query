import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';
import { useAppStore } from '../store/useAppStore';
import { renderWithQuery } from './test-utils';
import { TEST_IDS, TEST_TEXT } from './constants';

const repoSearchResponse = {
  total_count: 2,
  items: [
    {
      id: 1,
      name: 'react',
      full_name: 'facebook/react',
      html_url: 'https://github.com/facebook/react',
      description: 'The library for web and native user interfaces.',
      stargazers_count: 230000,
      language: 'JavaScript',
      owner: { login: 'facebook', avatar_url: 'https://example.com/fb.png' },
    },
    {
      id: 2,
      name: 'react-router',
      full_name: 'remix-run/react-router',
      html_url: 'https://github.com/remix-run/react-router',
      description: 'Declarative routing for React',
      stargazers_count: 54000,
      language: 'TypeScript',
      owner: { login: 'remix-run', avatar_url: 'https://example.com/remix.png' },
    },
  ],
};

const repoDetailResponse = {
  id: 1,
  name: 'react',
  full_name: 'facebook/react',
  description: 'The library for web and native user interfaces.',
  stargazers_count: 230000,
  forks_count: 47000,
  open_issues_count: 1000,
  language: 'JavaScript',
  html_url: 'https://github.com/facebook/react',
  owner: { login: 'facebook', avatar_url: 'https://example.com/fb.png' },
};

function mockFetchSuccess() {
  return vi.fn(async (input: RequestInfo | URL) => {
    const url = String(input);
    if (url.includes('/search/repositories')) {
      return {
        ok: true,
        json: async () => repoSearchResponse,
      } as Response;
    }
    if (url.includes('/repos/facebook/react')) {
      return {
        ok: true,
        json: async () => repoDetailResponse,
      } as Response;
    }
    return {
      ok: false,
      status: 404,
      json: async () => ({ message: 'Not Found' }),
    } as Response;
  });
}

describe('App', () => {
  beforeEach(() => {
    useAppStore.setState({
      mode: 'repositories',
      query: 'react',
      submittedQuery: 'react',
      page: 1,
      selectedId: null,
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('shows loading state then renders results', async () => {
    const fetchMock = mockFetchSuccess();
    vi.stubGlobal('fetch', fetchMock);

    renderWithQuery(<App />);

    expect(screen.getByText(TEST_TEXT.loadingResults)).toBeInTheDocument();

    expect(await screen.findByText(TEST_IDS.repoFullName)).toBeInTheDocument();
    expect(screen.getByText('remix-run/react-router')).toBeInTheDocument();
  });

  it('shows error state when search fails', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => ({
        ok: false,
        status: 403,
        json: async () => ({ message: TEST_TEXT.rateLimitMessage }),
      })) as unknown as typeof fetch,
    );

    renderWithQuery(<App />);

    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent(TEST_TEXT.errorAlert);
    expect(alert).toHaveTextContent(TEST_TEXT.rateLimitMessage);
  });

  it('opens detail and reuses cached detail without a new request', async () => {
    const fetchMock = mockFetchSuccess();
    vi.stubGlobal('fetch', fetchMock);

    const user = userEvent.setup();
    const { queryClient } = renderWithQuery(<App />);

    const item = await screen.findByRole('button', { name: /facebook\/react/i });
    await user.click(item);

    expect(await screen.findByText(TEST_TEXT.forks)).toBeInTheDocument();
    expect(screen.getByText('47000')).toBeInTheDocument();

    const detailCallsAfterFirstOpen = fetchMock.mock.calls.filter((call) =>
      String(call[0]).includes('/repos/facebook/react'),
    ).length;
    expect(detailCallsAfterFirstOpen).toBe(1);

    await user.click(screen.getByRole('button', { name: TEST_TEXT.closeButton }));
    await user.click(screen.getByRole('button', { name: /facebook\/react/i }));

    expect(await screen.findByText(TEST_TEXT.forks)).toBeInTheDocument();

    const detailCallsAfterReopen = fetchMock.mock.calls.filter((call) =>
      String(call[0]).includes('/repos/facebook/react'),
    ).length;
    expect(detailCallsAfterReopen).toBe(1);

    const cached = queryClient.getQueryData([
      'github',
      'detail',
      'repositories',
      'facebook/react',
    ]);
    expect(cached).toBeTruthy();
  });

  it('manual refresh invalidates and refetches', async () => {
    const fetchMock = mockFetchSuccess();
    vi.stubGlobal('fetch', fetchMock);

    const user = userEvent.setup();
    renderWithQuery(<App />);

    await screen.findByText(TEST_IDS.repoFullName);
    const callsBefore = fetchMock.mock.calls.length;

    await user.click(screen.getByRole('button', { name: TEST_TEXT.refreshButton }));

    await waitFor(() => {
      expect(fetchMock.mock.calls.length).toBeGreaterThan(callsBefore);
    });
  });
});
