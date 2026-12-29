import { isRepo, type SearchItem } from '@/types';
import { SEARCH_RESULTS_TEXT } from '@/components/constants';

export function getSearchItemId(item: SearchItem): string {
  return isRepo(item) ? item.full_name : item.login;
}

export function getSearchItemAvatarUrl(item: SearchItem): string {
  return isRepo(item) ? item.owner.avatar_url : item.avatar_url;
}

export function getSearchItemMeta(item: SearchItem): string {
  return isRepo(item)
    ? `${SEARCH_RESULTS_TEXT.star}${item.stargazers_count}${SEARCH_RESULTS_TEXT.separator}${item.language ?? SEARCH_RESULTS_TEXT.noLanguage}`
    : item.html_url;
}

export function getSearchItemDescription(item: SearchItem): string | null {
  return isRepo(item) ? item.description : null;
}
