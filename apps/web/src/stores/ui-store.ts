import { create } from 'zustand';

interface UiState {
  isMobileNavigationOpen: boolean;
  setMobileNavigationOpen: (open: boolean) => void;
}

export const useUiStore = create<UiState>((set) => ({
  isMobileNavigationOpen: false,
  setMobileNavigationOpen: (open) => set({ isMobileNavigationOpen: open }),
}));
