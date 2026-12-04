import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Lang } from './i18n/index.ts';

export type Mode = 'guided' | 'expert';

interface AppState {
  lang: Lang;
  mode: Mode;
  onboardingSeen: boolean;
  setLang: (lang: Lang) => void;
  setMode: (mode: Mode) => void;
  dismissOnboarding: () => void;
}

/**
 * Stato dell'app. Persiste SOLO le preferenze (lingua, modalità, onboarding) — mai input, token
 * o chiavi (vedi promessa di privacy in SECURITY.md).
 */
export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      lang: 'it',
      mode: 'guided',
      onboardingSeen: false,
      setLang: (lang) => set({ lang }),
      setMode: (mode) => set({ mode }),
      dismissOnboarding: () => set({ onboardingSeen: true }),
    }),
    { name: 'hexsmith-preferences' },
  ),
);

/**
 * One-time migration: the theme used to live in this store. The shared design
 * system (src/ds/theme.ts) now owns it under `ds-theme` and calls this reader once.
 */
export function readLegacyTheme(): 'light' | 'dark' | null {
  try {
    const raw = localStorage.getItem('hexsmith-preferences');
    const theme = raw
      ? (JSON.parse(raw) as { state?: { theme?: unknown } }).state?.theme
      : null;
    return theme === 'light' || theme === 'dark' ? theme : null;
  } catch {
    return null;
  }
}
