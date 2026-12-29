import { memo } from 'react';
import type { SearchItem } from '@/types';
import { SEARCH_RESULTS_TEXT } from '@/components/constants';
import { ResultItem } from '@/components/ResultItem';
import { StatusMessage } from '@/components/StatusMessage/StatusMessage';
import {
  getSearchItemAvatarUrl,
  getSearchItemDescription,
  getSearchItemId,
  getSearchItemMeta,
} from './constants';
import styles from './SearchResults.module.css';

interface Props {
  items: SearchItem[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

export const SearchResults = memo(function SearchResults({
  items,
  selectedId,
  onSelect,
}: Props) {
  if (items.length === 0) {
    return <StatusMessage tone="muted">{SEARCH_RESULTS_TEXT.empty}</StatusMessage>;
  }

  return (
    <ul className={styles.list} aria-label={SEARCH_RESULTS_TEXT.listLabel}>
      {items.map((item) => {
        const id = getSearchItemId(item);
        return (
          <li key={id}>
            <ResultItem
              id={id}
              avatarUrl={getSearchItemAvatarUrl(item)}
              meta={getSearchItemMeta(item)}
              description={getSearchItemDescription(item)}
              selected={id === selectedId}
              onSelect={onSelect}
            />
          </li>
        );
      })}
    </ul>
  );
});
