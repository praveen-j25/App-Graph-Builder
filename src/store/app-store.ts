import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AppState {
  // ── State ──────────────────────────────────────────
  selectedAppId: string | null;
  selectedNodeId: string | null;
  isMobilePanelOpen: boolean;
  activeInspectorTab: string;
  theme: 'dark' | 'light';

  // ── Actions ────────────────────────────────────────
  setSelectedAppId: (id: string | null) => void;
  setSelectedNodeId: (id: string | null) => void;
  setMobilePanelOpen: (open: boolean) => void;
  toggleMobilePanel: () => void;
  setActiveInspectorTab: (tab: string) => void;
  setTheme: (theme: 'dark' | 'light') => void;
  toggleTheme: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      selectedAppId: null,
      selectedNodeId: null,
      isMobilePanelOpen: false,
      activeInspectorTab: 'config',
      theme: 'dark',

      setSelectedAppId: (id) =>
        set({
          selectedAppId: id,
          selectedNodeId: null,
        }),

      setSelectedNodeId: (id) =>
        set({
          selectedNodeId: id,
          isMobilePanelOpen: id !== null ? true : false,
        }),

      setMobilePanelOpen: (open) =>
        set({ isMobilePanelOpen: open }),

      toggleMobilePanel: () =>
        set((state) => ({ isMobilePanelOpen: !state.isMobilePanelOpen })),

      setActiveInspectorTab: (tab) =>
        set({ activeInspectorTab: tab }),

      setTheme: (theme) => {
        if (typeof document !== 'undefined') {
          if (theme === 'light') {
            document.documentElement.classList.add('light');
          } else {
            document.documentElement.classList.remove('light');
          }
        }
        set({ theme });
      },

      toggleTheme: () =>
        set((state) => {
          const nextTheme = state.theme === 'dark' ? 'light' : 'dark';
          if (typeof document !== 'undefined') {
            if (nextTheme === 'light') {
              document.documentElement.classList.add('light');
            } else {
              document.documentElement.classList.remove('light');
            }
          }
          return { theme: nextTheme };
        }),
    }),
    {
      name: 'app-graph-builder', // localStorage key
      // Only persist what's needed across reloads
      partialize: (state) => ({
        selectedAppId: state.selectedAppId,
        theme: state.theme,
      }),
    }
  )
);
