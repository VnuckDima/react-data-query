import { LoadingIndicator } from '@/components/LoadingIndicator/LoadingIndicator';
import styles from './SearchStatus.module.css';

interface Props {
  submittedQuery: string;
  emptyValue: string;
  showingResultsFor: string;
  totalText: string;
  isRefreshing: boolean;
  refreshingLabel: string;
}

export function SearchStatus({
  submittedQuery,
  emptyValue,
  showingResultsFor,
  totalText,
  isRefreshing,
  refreshingLabel,
}: Props) {
  return (
    <div className={styles.row}>
      <p className={styles.muted}>
        {showingResultsFor}
        <strong>{submittedQuery || emptyValue}</strong>
        {totalText}
      </p>
      {isRefreshing && <LoadingIndicator label={refreshingLabel} compact />}
    </div>
  );
}
