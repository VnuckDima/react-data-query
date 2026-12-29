import { describe, it, expect, vi, afterEach } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';
import { useAppStore } from '../store/useAppStore';
import { renderWithQuery } from './test-utils';

describe('App user mode', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('switches to users mode, shows user results and detail', async () => {
    useAppStore.setState({
      mode: 'repositories',
      query: 'octocat',
      submittedQuery: 'octocat',
      page: 1,
      selectedId: null,
    });

    const fetchMock = vi.fn(async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url.includes('/search/users')) {
        return {
          ok: true,
          json: async () => ({
            total_count: 1,
            items: [
              {
                id: 101,
                login: 'octocat',
                avatar_url: 'https://example.com/octo.png',
                html_url: 'https://github.com/octocat',
              },
            ],
          }),
        } as Response;
      }
      if (url.includes('/users/octocat')) {
        return {
          ok: true,
          json: async () => ({
            id: 101,
            login: 'octocat',
            name: 'The Octocat',
            avatar_url: 'https://example.com/octo.png',
            html_url: 'https://github.com/octocat',
            bio: 'Mascot',
            public_repos: 8,
            followers: 1000,
            following: 1,
            location: 'Internet',
          }),
        } as Response;
      }
      return {
        ok: false,
        status: 404,
        json: async () => ({ message: 'Not Found' }),
      } as Response;
    });
    vi.stubGlobal('fetch', fetchMock);

    const user = userEvent.setup();
    renderWithQuery(<App />);

    await user.selectOptions(screen.getByLabelText('Search mode'), 'users');
    await user.clear(screen.getByLabelText('Search query'));
    await user.type(screen.getByLabelText('Search query'), 'octocat');
    await user.click(screen.getByRole('button', { name: 'Search' }));

    const item = await screen.findByRole('button', { name: /octocat/i });
    await user.click(item);

    expect(await screen.findByText('Public repos')).toBeInTheDocument();
    expect(screen.getByText('The Octocat')).toBeInTheDocument();
    expect(screen.getByText('Mascot')).toBeInTheDocument();
  });

  it('handles search detail error', async () => {
    useAppStore.setState({
      mode: 'repositories',
      query: 'react',
      submittedQuery: 'react',
      page: 1,
      selectedId: 'facebook/react',
    });

    const fetchMock = vi.fn(async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url.includes('/search/repositories')) {
        return {
          ok: true,
          json: async () => ({
            total_count: 1,
            items: [
              {
                id: 1,
                name: 'react',
                full_name: 'facebook/react',
                html_url: 'https://github.com/facebook/react',
                description: 'UI',
                stargazers_count: 1,
                language: 'JS',
                owner: { login: 'facebook', avatar_url: 'https://example.com/fb.png' },
              },
            ],
          }),
        } as Response;
      }
      if (url.includes('/repos/facebook/react')) {
        return {
          ok: false,
          status: 500,
          json: async () => ({ message: 'Server error' }),
        } as Response;
      }
      return { ok: false, status: 404, json: async () => ({}) } as Response;
    });
    vi.stubGlobal('fetch', fetchMock);

    renderWithQuery(<App />);

    expect(await screen.findByText('facebook/react')).toBeInTheDocument();
    const alert = await screen.findByText(/Failed to load details/);
    expect(alert).toBeInTheDocument();
  });
});
