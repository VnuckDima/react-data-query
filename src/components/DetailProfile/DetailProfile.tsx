import type { PropsWithChildren } from 'react';
import { Avatar } from '../Avatar/Avatar';
import { Box, Heading, Link, Text } from '@/shared/ui';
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
    <Box className={styles.profile}>
      <Box className={styles.titleRow}>
        <Avatar src={avatarUrl} alt={avatarAlt} />
        <Box>
          <Heading as="h3" className={styles.name}>
            <Link href={href} {...EXTERNAL_LINK_PROPS}>
              {title}
            </Link>
          </Heading>
          <Text as="p" className={styles.muted}>
            {subtitle}
          </Text>
        </Box>
      </Box>
      <Text as="p" className={styles.description}>
        {description}
      </Text>
      {children}
    </Box>
  );
}
