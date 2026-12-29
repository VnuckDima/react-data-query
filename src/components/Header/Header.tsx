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
      <div className={styles.topBar}>
        <div className={styles.topBarInner}>
          <div className={styles.brand}>
            <span className={styles.brandMark} aria-hidden="true">
              GH
            </span>
            <span className={styles.brandText}>github explorer</span>
          </div>
          <nav className={styles.nav} aria-label="Primary">
            <span className={styles.navItem}>Packages</span>
            <span className={styles.navItem}>Users</span>
            <span className={styles.navItem}>Details</span>
          </nav>
        </div>
      </div>

      <div className={styles.headerInner}>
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
      </div>
    </header>
  );
}
