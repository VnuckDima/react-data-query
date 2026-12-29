import { memo } from 'react';
import { Avatar } from '../Avatar/Avatar';
import styles from './ResultItem.module.css';

interface Props {
  id: string;
  avatarUrl: string;
  meta: string;
  description: string | null;
  selected: boolean;
  onSelect: (id: string) => void;
}

export const ResultItem = memo(function ResultItem({
  id,
  avatarUrl,
  meta,
  description,
  selected,
  onSelect,
}: Props) {
  return (
    <button
      type="button"
      className={`${styles.item} ${selected ? styles.selected : ''}`.trim()}
      onClick={() => onSelect(id)}
      aria-pressed={selected}
    >
      <Avatar src={avatarUrl} alt="" size="sm" />
      <div className={styles.body}>
        <span className={styles.title}>{id}</span>
        <span className={styles.meta}>{meta}</span>
        {description && <span className={styles.description}>{description}</span>}
      </div>
    </button>
  );
});
