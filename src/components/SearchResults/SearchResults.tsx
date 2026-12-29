import { memo } from 'react';
import type { SearchItem } from '@/shared/types/github';
import { SEARCH_RESULTS_TEXT } from '../constants';
import { ResultItem } from '@/components/ResultItem';
import { StatusMessage } from '@/components/StatusMessage/StatusMessage';
import { Box, Text } from '@/shared/ui';
import {
  getSearchItemAvatarUrl,
  getSearchItemDescription,
  getSearchItemId,
  getSearchItemMetaText,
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
    <Box as="ul" className={styles.list} aria-label={SEARCH_RESULTS_TEXT.listLabel}>
      {items.map((item) => {
        const id = getSearchItemId(item);
        const isRepository = 'full_name' in item;
        return (
          <Box as="li" key={id}>
            <ResultItem
              id={id}
              avatarUrl={getSearchItemAvatarUrl(item)}
              meta={
                isRepository ? (
                  <>
                    <Text as="span" className={styles.star}>
                      ★
                    </Text>{' '}
                    <Text as="span">{getSearchItemMetaText(item)}</Text>
                  </>
                ) : (
                  getSearchItemMetaText(item)
                )
              }
              description={getSearchItemDescription(item)}
              selected={id === selectedId}
              onSelect={onSelect}
            />
          </Box>
        );
      })}
    </Box>
  );
});
