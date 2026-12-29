import type { PropsWithChildren, ReactNode } from 'react';
import { Avatar } from '../Avatar/Avatar';
import styles from './DetailProfile.module.css';

interface Props extends PropsWithChildren {
  avatarUrl: string;
  avatarAlt: string;
  title: ReactNode;
  subtitle: string;
  description: string;
}

export function DetailProfile({
  avatarUrl,
  avatarAlt,
  title,
  subtitle,
  description,
  children,
}: Props) {
  return (
    <div className={styles.profile}>
      <div className={styles.titleRow}>
        <Avatar src={avatarUrl} alt={avatarAlt} />
        <div>
          <h3 className={styles.name}>{title}</h3>
          <p className={styles.muted}>{subtitle}</p>
        </div>
      </div>
      <p className={styles.description}>{description}</p>
      {children}
    </div>
  );
}
