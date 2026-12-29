import { LoadingIndicator } from '@/components/LoadingIndicator/LoadingIndicator';
import { Box, Text } from '@/shared/ui';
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
    <Box className={styles.row}>
      <Text as="p" className={styles.muted}>
        {showingResultsFor}
        <Text as="strong">{submittedQuery || emptyValue}</Text>
        {totalText}
      </Text>
      {isRefreshing && <LoadingIndicator label={refreshingLabel} compact />}
    </Box>
  );
}
