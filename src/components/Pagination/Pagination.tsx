import styles from './Pagination.module.css';

interface Props {
  page: number;
  totalPages: number;
  isDisabled: boolean;
  labels: {
    previous: string;
    next: string;
    page: string;
    of: string;
  };
  onPrevious: () => void;
  onNext: () => void;
}

export function Pagination({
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
}
