import { memo } from 'react';
import type { SearchMode } from '../../types';
import { SEARCH_FORM_TEXT } from '../constants';
import styles from './SearchForm.module.css';

interface Props {
  mode: SearchMode;
  query: string;
  onModeChange: (mode: SearchMode) => void;
  onQueryChange: (value: string) => void;
  onSubmit: () => void;
}

export const SearchForm = memo(function SearchForm({
  mode,
  query,
  onModeChange,
  onQueryChange,
  onSubmit,
}: Props) {
  const placeholder =
    mode === 'repositories'
      ? SEARCH_FORM_TEXT.repoPlaceholder
      : SEARCH_FORM_TEXT.userPlaceholder;

  return (
    <form
      className={styles.form}
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
    >
      <label className={styles.field}>
        <span>{SEARCH_FORM_TEXT.modeLabel}</span>
        <select
          value={mode}
          onChange={(e) => onModeChange(e.target.value as SearchMode)}
          aria-label={SEARCH_FORM_TEXT.modeAriaLabel}
        >
          <option value="repositories">{SEARCH_FORM_TEXT.repositoriesOption}</option>
          <option value="users">{SEARCH_FORM_TEXT.usersOption}</option>
        </select>
      </label>

      <label className={`${styles.field} ${styles.grow}`}>
        <span>{SEARCH_FORM_TEXT.searchLabel}</span>
        <input
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder={placeholder}
          aria-label={SEARCH_FORM_TEXT.searchAriaLabel}
          name="search"
          autoComplete="off"
          spellCheck={false}
          inputMode="search"
        />
      </label>

      <button type="submit" className={styles.submit}>
        {SEARCH_FORM_TEXT.submit}
      </button>
    </form>
  );
});
