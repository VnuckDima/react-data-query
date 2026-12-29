import styles from './Avatar.module.css';

interface Props {
  src: string;
  alt: string;
  size?: 'md' | 'sm';
}

export function Avatar({ src, alt, size = 'md' }: Props) {
  const className = size === 'sm' ? `${styles.avatar} ${styles.small}` : styles.avatar;
  return <img src={src} alt={alt} className={className} loading="lazy" />;
}
