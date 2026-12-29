import type { PropsWithChildren } from 'react';
import { Box } from '@/shared/ui/Box';
import styles from './Panel.module.css';

interface Props extends PropsWithChildren {
  className?: string;
  as?: 'section' | 'aside' | 'div';
  ariaLabel?: string;
}

export function Panel({ className, children, as = 'div', ariaLabel }: Props) {
  const classes = className ? `${styles.panel} ${className}` : styles.panel;
  return (
    <Box as={as} className={classes} aria-label={ariaLabel}>
      {children}
    </Box>
  );
}
