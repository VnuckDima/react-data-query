import { describe, it, expect, beforeEach } from 'vitest';
import { useAppStore } from '../store/useAppStore';

describe('useAppStore', () => {
  beforeEach(() => {
    useAppStore.setState({
      mode: 'repositories',
      query: 'react',
      submittedQuery: 'react',
      page: 1,
      selectedId: null,
    });
  });

  it('updates query and submits trimmed value', () => {
    useAppStore.getState().setQuery('  zustand  ');
    useAppStore.getState().submitSearch();

    const state = useAppStore.getState();
    expect(state.submittedQuery).toBe('zustand');
    expect(state.page).toBe(1);
    expect(state.selectedId).toBeNull();
  });

  it('ignores empty submit', () => {
    useAppStore.getState().setQuery('   ');
    useAppStore.getState().submitSearch();

    expect(useAppStore.getState().submittedQuery).toBe('react');
  });

  it('changes mode and resets pagination/selection', () => {
    useAppStore.setState({ page: 3, selectedId: 'facebook/react' });
    useAppStore.getState().setMode('users');

    const state = useAppStore.getState();
    expect(state.mode).toBe('users');
    expect(state.page).toBe(1);
    expect(state.selectedId).toBeNull();
  });

  it('sets page and selection', () => {
    useAppStore.getState().setPage(4);
    useAppStore.getState().selectItem('octocat');
    expect(useAppStore.getState().page).toBe(4);
    expect(useAppStore.getState().selectedId).toBe('octocat');

    useAppStore.getState().clearSelection();
    expect(useAppStore.getState().selectedId).toBeNull();
  });
});
