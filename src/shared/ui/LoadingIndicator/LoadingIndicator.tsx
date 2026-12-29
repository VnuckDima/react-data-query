import { Box } from '@/shared/ui/Box';
import { Text } from '@/shared/ui/Text';
import { Spinner } from '@/shared/ui/Spinner';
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
