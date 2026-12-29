import { Spinner } from '@/components/Spinner';
import styles from './LoadingIndicator.module.css';

interface Props {
  label: string;
  compact?: boolean;
}

export function LoadingIndicator({ label, compact = false }: Props) {
  const className = compact ? `${styles.row} ${styles.compact}` : styles.row;

  return (
    <div className={className}>
      <Spinner size={compact ? 'sm' : 'md'} label={label} />
      <span className={styles.label}>{label}</span>
    </div>
  );
}
