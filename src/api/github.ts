const BASE_URL = 'https://api.github.com';

async function request<T>(url: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(url, {
    signal,
    headers: {
      Accept: 'application/vnd.github+json',
    },
  });

  if (!response.ok) {
    let message = `Request failed (${response.status})`;
    try {
      const body = (await response.json()) as { message?: string };
      if (body.message) {
        message = `${message}: ${body.message}`;
      }
    } catch {
      // ignore JSON parse errors for non-JSON error bodies
    }
    throw new Error(message);
  }

  return (await response.json()) as T;
}

export interface SearchParams {
  query: string;
  page: number;
  perPage: number;
  signal?: AbortSignal;
}

import type {
  RepoDetail,
  RepoSearchResponse,
  UserDetail,
  UserSearchResponse,
} from '../types';

export function searchRepositories({
  query,
  page,
  perPage,
  signal,
}: SearchParams): Promise<RepoSearchResponse> {
  const params = new URLSearchParams({
    q: query,
    page: String(page),
    per_page: String(perPage),
  });
  return request<RepoSearchResponse>(
    `${BASE_URL}/search/repositories?${params.toString()}`,
    signal,
  );
}

export function searchUsers({
  query,
  page,
  perPage,
  signal,
}: SearchParams): Promise<UserSearchResponse> {
  const params = new URLSearchParams({
    q: query,
    page: String(page),
    per_page: String(perPage),
  });
  return request<UserSearchResponse>(
    `${BASE_URL}/search/users?${params.toString()}`,
    signal,
  );
}

export function getRepository(
  owner: string,
  repo: string,
  signal?: AbortSignal,
): Promise<RepoDetail> {
  return request<RepoDetail>(
    `${BASE_URL}/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`,
    signal,
  );
}

export function getUser(login: string, signal?: AbortSignal): Promise<UserDetail> {
  return request<UserDetail>(`${BASE_URL}/users/${encodeURIComponent(login)}`, signal);
}
