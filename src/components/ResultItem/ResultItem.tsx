import { memo, type ReactNode } from 'react';
import { Avatar } from '../Avatar/Avatar';
import { Box, Button, Text } from '@/shared/ui';
import styles from './ResultItem.module.css';

interface Props {
  id: string;
  avatarUrl: string;
  meta: ReactNode;
  description: string | null;
  selected: boolean;
  onSelect: (id: string) => void;
}

export const ResultItem = memo(function ResultItem({
  id,
  avatarUrl,
  meta,
  description,
  selected,
  onSelect,
}: Props) {
  return (
    <Button
      type="button"
      className={`${styles.item} ${selected ? styles.selected : ''}`.trim()}
      onClick={() => onSelect(id)}
      aria-pressed={selected}
    >
      <Avatar src={avatarUrl} alt="" size="sm" />
      <Box className={styles.body}>
        <Text as="span" className={styles.title}>
          {id}
        </Text>
        <Text as="span" className={styles.meta}>
          {meta}
        </Text>
        {description && (
          <Text as="span" className={styles.description}>
            {description}
          </Text>
        )}
      </Box>
    </Button>
  );
});
