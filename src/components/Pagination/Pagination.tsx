import { memo } from 'react';
import type { APP_TEXT } from '@/constants';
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
    <div className={styles.pagination}>
      <button type="button" onClick={onPrevious} disabled={page <= 1 || isDisabled}>
        {labels.previous}
      </button>
      <span className={styles.pageInfo}>
        {labels.page} {page} {labels.of} {totalPages}
      </span>
      <button type="button" onClick={onNext} disabled={page >= totalPages || isDisabled}>
        {labels.next}
      </button>
    </div>
  );
});
