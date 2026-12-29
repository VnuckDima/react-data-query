import { CACHE_TTL_MS } from '@/queryClient';
import { HEADER_TEXT } from '@/components/constants';
import { Box, Button, Heading, Text } from '@/shared/ui';
import styles from './Header.module.css';

interface Props {
  isBusy: boolean;
  onRefresh: () => void;
}

export function Header({ isBusy, onRefresh }: Props) {
  const cacheSeconds = Math.round(CACHE_TTL_MS / 1000);

  return (
    <Box as="header" className={styles.header}>
      <Box className={styles.topBar}>
        <Box className={styles.topBarInner}>
          <Box className={styles.brand}>
            <Text as="span" className={styles.brandMark} aria-hidden="true">
              GH
            </Text>
            <Text as="span" className={styles.brandText}>
              github explorer
            </Text>
          </Box>
          <Box as="nav" className={styles.nav} aria-label="Primary">
            <Text as="span" className={styles.navItem}>
              Packages
            </Text>
            <Text as="span" className={styles.navItem}>
              Users
            </Text>
            <Text as="span" className={styles.navItem}>
              Details
            </Text>
          </Box>
        </Box>
      </Box>

      <Box className={styles.headerInner}>
        <Box>
          <Text as="p" className={styles.eyebrow}>
            {HEADER_TEXT.eyebrow}
          </Text>
          <Heading as="h1" className={styles.title}>
            {HEADER_TEXT.title}
          </Heading>
          <Text as="p" className={styles.description}>
            {HEADER_TEXT.descriptionPrefix}
            {cacheSeconds}
            {HEADER_TEXT.descriptionMiddle}
            <Text as="code">{HEADER_TEXT.envName}</Text>
            {HEADER_TEXT.descriptionSuffix}
          </Text>
        </Box>
        <Box className={styles.actions}>
          <Text as="span" className={styles.indicator} aria-live="polite">
            {isBusy ? HEADER_TEXT.refreshing : HEADER_TEXT.idle}
          </Text>
          <Button
            type="button"
            className={styles.refreshButton}
            onClick={onRefresh}
            aria-label={HEADER_TEXT.refreshLabel}
          >
            {HEADER_TEXT.refresh}
          </Button>
        </Box>
      </Box>
    </Box>
  );
}
