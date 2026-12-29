import { create } from 'zustand';
import type { SearchMode } from '../types';

interface AppState {
  mode: SearchMode;
  query: string;
  submittedQuery: string;
  page: number;
  selectedId: string | null;
  setMode: (mode: SearchMode) => void;
  setQuery: (query: string) => void;
  submitSearch: () => void;
  setPage: (page: number) => void;
  selectItem: (id: string) => void;
  clearSelection: () => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  mode: 'repositories',
  query: 'react',
  submittedQuery: 'react',
  page: 1,
  selectedId: null,
  setMode: (mode) =>
    set({
      mode,
      page: 1,
      selectedId: null,
    }),
  setQuery: (query) => set({ query }),
  submitSearch: () => {
    const next = get().query.trim();
    if (!next) return;
    set({
      submittedQuery: next,
      page: 1,
      selectedId: null,
    });
  },
  setPage: (page) => set({ page }),
  selectItem: (id) => set({ selectedId: id }),
  clearSelection: () => set({ selectedId: null }),
}));
