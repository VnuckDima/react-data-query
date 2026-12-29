import { Text } from '@/shared/ui/Text';
import styles from './Spinner.module.css';

interface Props {
  size?: 'md' | 'sm';
  label: string;
  className?: string;
}

export function Spinner({ size = 'md', label, className }: Props) {
  const classes = [styles.spinner, size === 'sm' ? styles.sm : '', className ?? '']
    .filter(Boolean)
    .join(' ');

  return (
    <Text
      as="span"
      className={classes}
      role="status"
      aria-label={label}
      aria-live="polite"
    />
  );
}
