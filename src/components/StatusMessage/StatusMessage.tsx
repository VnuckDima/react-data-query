import type { PropsWithChildren } from 'react';
import styles from './StatusMessage.module.css';

interface Props extends PropsWithChildren {
  tone?: 'default' | 'error' | 'subtle' | 'muted';
  role?: 'alert';
}

export function StatusMessage({ tone = 'default', role, children }: Props) {
  const toneClass =
    tone === 'error'
      ? styles.error
      : tone === 'subtle'
        ? styles.subtle
        : tone === 'muted'
          ? styles.muted
          : '';

  const className = tone === 'muted' ? toneClass : `${styles.status} ${toneClass}`.trim();

  return (
    <p className={className} role={role}>
      {children}
    </p>
  );
}
