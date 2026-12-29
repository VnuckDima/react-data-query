import { create } from 'zustand';
import type { SearchMode } from '../types';
import { STORE_DEFAULTS } from './constants';

export interface AppState {
  mode: SearchMode;
  query: string;
  submittedQuery: string;
  page: number;
  selectedId: string | null;
  setMode: (mode: SearchMode) => void;
  setQuery: (query: string) => void;
  submitSearch: (value?: string) => void;
  setPage: (page: number) => void;
  selectItem: (id: string) => void;
  clearSelection: () => void;
}

const initialState = {
  mode: STORE_DEFAULTS.mode,
  query: STORE_DEFAULTS.query,
  submittedQuery: STORE_DEFAULTS.query,
  page: STORE_DEFAULTS.page,
  selectedId: null as string | null,
};

export const useAppStore = create<AppState>((set, get) => ({
  ...initialState,
  setMode: (mode) => set({ mode, page: STORE_DEFAULTS.page, selectedId: null }),
  setQuery: (query) => set({ query }),
  submitSearch: (value) => {
    const next = (value ?? get().query).trim();
    if (!next) return;
    const current = get();
    if (current.submittedQuery === next && current.page === STORE_DEFAULTS.page) return;
    set({ submittedQuery: next, page: STORE_DEFAULTS.page, selectedId: null });
  },
  setPage: (page) => set({ page }),
  selectItem: (selectedId) => {
    if (get().selectedId === selectedId) return;
    set({ selectedId });
  },
  clearSelection: () => set({ selectedId: null }),
}));
