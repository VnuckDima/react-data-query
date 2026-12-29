import type { PropsWithChildren, HTMLAttributes } from 'react';
import { Text } from '@/shared/ui/Text';
import styles from './StatusMessage.module.css';

interface Props extends PropsWithChildren {
  tone?: 'default' | 'error' | 'subtle' | 'muted';
  role?: HTMLAttributes<HTMLParagraphElement>['role'];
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
    <Text as="p" className={className} role={role}>
      {children}
    </Text>
  );
}
