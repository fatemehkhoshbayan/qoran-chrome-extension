import { createContext } from 'react';
import type { ThemeMode, ThemeTokens } from './theme';
import type { typography } from './typography';

export interface IThemeContext {
  mode: ThemeMode;
  tokens: ThemeTokens;
  typography: typeof typography;
  isDark: boolean;
  toggleTheme: () => void;
  setThemeMode: (mode: ThemeMode) => void;
}

export const ThemeContext = createContext<IThemeContext | null>(null);
