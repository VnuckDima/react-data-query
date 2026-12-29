import type {
  RepoDetail,
  RepoSearchResponse,
  UserDetail,
  UserSearchResponse,
} from '@/shared/types/github';
import { API_CONSTANTS, API_ERROR_TEXT } from './constants';
import { ApiError } from './errors';

async function request<T>(url: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(url, {
    signal,
    headers: {
      Accept: API_CONSTANTS.acceptHeader,
    },
  });

  if (!response.ok) {
    let message = `${API_CONSTANTS.requestFailed} (${response.status})`;
    try {
      const body = (await response.json()) as { message?: string };
      if (body.message) {
        message = `${message}${API_ERROR_TEXT.fallbackSeparator}${body.message}`;
      }
    } catch {
      // ignore JSON parse errors for non-JSON error bodies
    }
    throw new ApiError(message, response.status);
  }

  return (await response.json()) as T;
}

export interface SearchParams {
  query: string;
  page: number;
  perPage: number;
  signal?: AbortSignal;
}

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
    `${API_CONSTANTS.baseUrl}${API_CONSTANTS.repositoriesPath}?${params.toString()}`,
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
    `${API_CONSTANTS.baseUrl}${API_CONSTANTS.usersPath}?${params.toString()}`,
    signal,
  );
}

export function getRepository(
  owner: string,
  repo: string,
  signal?: AbortSignal,
): Promise<RepoDetail> {
  return request<RepoDetail>(
    `${API_CONSTANTS.baseUrl}${API_CONSTANTS.reposPath}/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`,
    signal,
  );
}

export function getUser(login: string, signal?: AbortSignal): Promise<UserDetail> {
  return request<UserDetail>(
    `${API_CONSTANTS.baseUrl}${API_CONSTANTS.usersDetailsPath}/${encodeURIComponent(login)}`,
    signal,
  );
}
