import { Spinner } from '@/components/Spinner';
import { Box, Text } from '@/shared/ui';
import styles from './LoadingIndicator.module.css';

interface Props {
  label: string;
  compact?: boolean;
}

export function LoadingIndicator({ label, compact = false }: Props) {
  const className = compact ? `${styles.row} ${styles.compact}` : styles.row;

  return (
    <Box className={className}>
      <Spinner size={compact ? 'sm' : 'md'} label={label} />
      <Text as="span" className={styles.label}>
        {label}
      </Text>
    </Box>
  );
}
