import { Box, Text } from '@/shared/ui';
import styles from './MetaList.module.css';

export interface MetaItem {
  label: string;
  value: string | number;
}

interface Props {
  items: MetaItem[];
}

export function MetaList({ items }: Props) {
  return (
    <Box as="dl" className={styles.meta}>
      {items.map((item) => (
        <Box key={item.label} className={styles.item}>
          <Box as="dt" className={styles.label}>
            {item.label}
          </Box>
          <Box as="dd" className={styles.value}>
            <Text as="span">{item.value}</Text>
          </Box>
        </Box>
      ))}
    </Box>
  );
}
