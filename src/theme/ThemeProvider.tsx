import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { chromeStorage } from '@/utils/chromeStorage';
import { ThemeContext, type IThemeContext } from './ThemeContext';
import { themes, type ThemeMode } from './theme';
import { typography } from './typography';

interface IThemeProviderProps {
  children: ReactNode;
}

export function ThemeProvider({ children }: IThemeProviderProps) {
  const [mode, setMode] = useState<ThemeMode>('light');

  useEffect(() => {
    let isMounted = true;
    chromeStorage.get('themeMode').then(storedMode => {
      if (isMounted && (storedMode === 'light' || storedMode === 'dark')) {
        setMode(storedMode);
      }
    });
    return () => {
      isMounted = false;
    };
  }, []);

  const setThemeMode = useCallback((nextMode: ThemeMode) => {
    setMode(nextMode);
    chromeStorage.set('themeMode', nextMode);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeMode(mode === 'light' ? 'dark' : 'light');
  }, [mode, setThemeMode]);

  const value = useMemo<IThemeContext>(
    () => ({ mode, tokens: themes[mode], typography, isDark: mode === 'dark', toggleTheme, setThemeMode }),
    [mode, toggleTheme, setThemeMode],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
