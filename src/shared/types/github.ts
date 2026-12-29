export type SearchMode = 'repositories' | 'users';

export interface RepoOwner {
  login: string;
  avatar_url: string;
}

export interface RepoSummary {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  stargazers_count: number;
  language: string | null;
  owner: RepoOwner;
}

export interface UserSummary {
  id: number;
  login: string;
  avatar_url: string;
  html_url: string;
}

export interface RepoSearchResponse {
  total_count: number;
  items: RepoSummary[];
}

export interface UserSearchResponse {
  total_count: number;
  items: UserSummary[];
}

export type SearchItem = RepoSummary | UserSummary;
export type SearchResponse = RepoSearchResponse | UserSearchResponse;

export interface RepoDetail {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  stargazers_count: number;
  forks_count: number;
  open_issues_count: number;
  language: string | null;
  html_url: string;
  owner: RepoOwner;
}

export interface UserDetail {
  id: number;
  login: string;
  name: string | null;
  avatar_url: string;
  html_url: string;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  location: string | null;
}

export type Detail = RepoDetail | UserDetail;

export function isRepo(item: SearchItem): item is RepoSummary {
  return 'full_name' in item;
}
