import { useContext } from 'react';
import { ThemeContext, type IThemeContext } from './ThemeContext';

export function useTheme(): IThemeContext {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
