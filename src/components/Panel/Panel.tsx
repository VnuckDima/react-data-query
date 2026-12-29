import type { PropsWithChildren } from 'react';
import styles from './Panel.module.css';

interface Props extends PropsWithChildren {
  className?: string;
  as?: 'section' | 'aside' | 'div';
  ariaLabel?: string;
}

export function Panel({ className, children, as = 'div', ariaLabel }: Props) {
  const Tag = as;
  const classes = className ? `${styles.panel} ${className}` : styles.panel;
  return (
    <Tag className={classes} aria-label={ariaLabel}>
      {children}
    </Tag>
  );
}
