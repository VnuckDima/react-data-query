import type { PropsWithChildren } from 'react';
import { Avatar } from '../Avatar/Avatar';
import { EXTERNAL_LINK_PROPS } from './constants';
import styles from './DetailProfile.module.css';

interface Props extends PropsWithChildren {
  avatarUrl: string;
  avatarAlt: string;
  title: string;
  href: string;
  subtitle: string;
  description: string;
}

export type DetailProfileProps = Props;
export type DetailProfileViewModel = Omit<DetailProfileProps, 'children'>;

export function DetailProfile({
  avatarUrl,
  avatarAlt,
  title,
  href,
  subtitle,
  description,
  children,
}: Props) {
  return (
    <div className={styles.profile}>
      <div className={styles.titleRow}>
        <Avatar src={avatarUrl} alt={avatarAlt} />
        <div>
          <h3 className={styles.name}>
            <a href={href} {...EXTERNAL_LINK_PROPS}>
              {title}
            </a>
          </h3>
          <p className={styles.muted}>{subtitle}</p>
        </div>
      </div>
      <p className={styles.description}>{description}</p>
      {children}
    </div>
  );
}
