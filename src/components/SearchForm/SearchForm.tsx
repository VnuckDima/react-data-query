import { memo } from 'react';
import type { SearchMode } from '@/shared/types/github';
import { SEARCH_FORM_TEXT } from '../constants';
import { Box, Button, Form, Input, Option, Select, Text } from '@/shared/ui';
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
    <Form
      className={styles.form}
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
    >
      <Text as="label" className={styles.field}>
        <Text as="span">{SEARCH_FORM_TEXT.modeLabel}</Text>
        <Select
          value={mode}
          onChange={(e) => onModeChange(e.target.value as SearchMode)}
          aria-label={SEARCH_FORM_TEXT.modeAriaLabel}
        >
          <Option value="repositories">{SEARCH_FORM_TEXT.repositoriesOption}</Option>
          <Option value="users">{SEARCH_FORM_TEXT.usersOption}</Option>
        </Select>
      </Text>

      <Text as="label" className={`${styles.field} ${styles.grow}`}>
        <Text as="span">{SEARCH_FORM_TEXT.searchLabel}</Text>
        <Input
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder={placeholder}
          aria-label={SEARCH_FORM_TEXT.searchAriaLabel}
          name="search"
          autoComplete="off"
          spellCheck={false}
          inputMode="search"
        />
      </Text>

      <Button type="submit" className={styles.submit}>
        {SEARCH_FORM_TEXT.submit}
      </Button>
    </Form>
  );
});
