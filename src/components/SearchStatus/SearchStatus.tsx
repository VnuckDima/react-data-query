import { StatusMessage } from '../StatusMessage/StatusMessage';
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
      {isRefreshing && <StatusMessage tone="subtle">{refreshingLabel}</StatusMessage>}
    </div>
  );
}
