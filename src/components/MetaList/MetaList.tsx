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
    <dl className={styles.meta}>
      {items.map((item) => (
        <div key={item.label} className={styles.item}>
          <dt className={styles.label}>{item.label}</dt>
          <dd className={styles.value}>{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
