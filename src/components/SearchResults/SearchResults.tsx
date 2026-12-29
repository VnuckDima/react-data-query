import { isRepo, type SearchItem } from '../../types';
import { SEARCH_RESULTS_TEXT } from '../constants';
import { ResultItem } from '../ResultItem';
import { StatusMessage } from '../StatusMessage/StatusMessage';
import styles from './SearchResults.module.css';

interface Props {
  items: SearchItem[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

function getItemId(item: SearchItem): string {
  return isRepo(item) ? item.full_name : item.login;
}

function getAvatarUrl(item: SearchItem): string {
  return isRepo(item) ? item.owner.avatar_url : item.avatar_url;
}

function getMeta(item: SearchItem): string {
  return isRepo(item)
    ? `${SEARCH_RESULTS_TEXT.star}${item.stargazers_count}${SEARCH_RESULTS_TEXT.separator}${item.language ?? SEARCH_RESULTS_TEXT.noLanguage}`
    : item.html_url;
}

function getDescription(item: SearchItem): string | null {
  return isRepo(item) ? item.description : null;
}

export function SearchResults({ items, selectedId, onSelect }: Props) {
  if (items.length === 0) {
    return <StatusMessage tone="muted">{SEARCH_RESULTS_TEXT.empty}</StatusMessage>;
  }

  return (
    <ul className={styles.list} aria-label={SEARCH_RESULTS_TEXT.listLabel}>
      {items.map((item) => {
        const id = getItemId(item);
        return (
          <li key={id}>
            <ResultItem
              id={id}
              avatarUrl={getAvatarUrl(item)}
              meta={getMeta(item)}
              description={getDescription(item)}
              selected={id === selectedId}
              onSelect={onSelect}
            />
          </li>
        );
      })}
    </ul>
  );
}
