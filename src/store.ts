import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Lang } from './i18n/index.ts';
import type { AssessmentAttempt } from './content/assessment.ts';

export type Mode = 'guided' | 'expert';

interface AppState {
  lang: Lang;
  mode: Mode;
  onboardingSeen: boolean;
  /** Progressi didattici non sensibili: id esercizio → esito e data. */
  assessment: Record<string, AssessmentAttempt>;
  setLang: (lang: Lang) => void;
  setMode: (mode: Mode) => void;
  dismissOnboarding: () => void;
  recordAssessment: (id: string, correct: boolean) => void;
  resetAssessment: () => void;
}

/**
 * Stato dell'app. Persiste SOLO le preferenze (lingua, modalità, onboarding) e i progressi didattici non
 * sensibili della Verifica (id esercizio, esito, giorno) — mai input, token o chiavi (vedi promessa di privacy in SECURITY.md).
 */
export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      lang: 'it',
      mode: 'guided',
      onboardingSeen: false,
      assessment: {},
      setLang: (lang) => set({ lang }),
      setMode: (mode) => set({ mode }),
      dismissOnboarding: () => set({ onboardingSeen: true }),
      recordAssessment: (id, correct) =>
        set((state) => ({
          assessment: {
            ...state.assessment,
            [id]: { correct, at: new Date().toISOString().slice(0, 10) },
          },
        })),
      resetAssessment: () => set({ assessment: {} }),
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
