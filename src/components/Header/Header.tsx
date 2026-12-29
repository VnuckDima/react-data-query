import { CACHE_TTL_MS } from '../../queryClient';
import { HEADER_TEXT } from '../constants';
import styles from './Header.module.css';

interface Props {
  isBusy: boolean;
  onRefresh: () => void;
}

export function Header({ isBusy, onRefresh }: Props) {
  const cacheSeconds = Math.round(CACHE_TTL_MS / 1000);

  return (
    <header className={styles.header}>
      <div>
        <p className={styles.eyebrow}>{HEADER_TEXT.eyebrow}</p>
        <h1 className={styles.title}>{HEADER_TEXT.title}</h1>
        <p className={styles.description}>
          {HEADER_TEXT.descriptionPrefix}
          {cacheSeconds}
          {HEADER_TEXT.descriptionMiddle}
          <code>{HEADER_TEXT.envName}</code>
          {HEADER_TEXT.descriptionSuffix}
        </p>
      </div>
      <div className={styles.actions}>
        <span className={styles.indicator} aria-live="polite">
          {isBusy ? HEADER_TEXT.refreshing : HEADER_TEXT.idle}
        </span>
        <button
          type="button"
          className={styles.refreshButton}
          onClick={onRefresh}
          aria-label={HEADER_TEXT.refreshLabel}
        >
          {HEADER_TEXT.refresh}
        </button>
      </div>
    </header>
  );
}
