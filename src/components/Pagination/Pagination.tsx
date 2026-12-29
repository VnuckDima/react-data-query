import { memo } from 'react';
import type { APP_TEXT } from '@/shared/config/constants';
import { Box, Button, Text } from '@/shared/ui';
import styles from './Pagination.module.css';

type PaginationLabels = Pick<typeof APP_TEXT, 'previous' | 'next' | 'page' | 'of'>;

interface Props {
  page: number;
  totalPages: number;
  isDisabled: boolean;
  labels: PaginationLabels;
  onPrevious: () => void;
  onNext: () => void;
}

export const Pagination = memo(function Pagination({
  page,
  totalPages,
  isDisabled,
  labels,
  onPrevious,
  onNext,
}: Props) {
  return (
    <Box className={styles.pagination}>
      <Button type="button" onClick={onPrevious} disabled={page <= 1 || isDisabled}>
        {labels.previous}
      </Button>
      <Text as="span" className={styles.pageInfo}>
        {labels.page} {page} {labels.of} {totalPages}
      </Text>
      <Button type="button" onClick={onNext} disabled={page >= totalPages || isDisabled}>
        {labels.next}
      </Button>
    </Box>
  );
});
