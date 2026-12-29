import { getAvatarDisplaySize, getAvatarRequestSize, withAvatarSize } from './constants';
import type { AvatarSize } from './constants';
import styles from './Avatar.module.css';
import { Image } from '@/shared/ui';

interface Props {
  src: string;
  alt: string;
  size?: AvatarSize;
}

export function Avatar({ src, alt, size = 'md' }: Props) {
  const className = size === 'sm' ? `${styles.avatar} ${styles.small}` : styles.avatar;
  const displaySize = getAvatarDisplaySize(size);
  const requestSize = getAvatarRequestSize(size);

  return (
    <Image
      src={withAvatarSize(src, requestSize)}
      alt={alt}
      className={className}
      loading="lazy"
      decoding="async"
      width={displaySize}
      height={displaySize}
    />
  );
}
