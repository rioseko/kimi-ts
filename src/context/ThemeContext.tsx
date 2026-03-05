/**
 * Context para gestión del tema (claro/oscuro)
 */

import { createContext, useEffect, useState, type ReactNode, type JSX } from 'react';
import { saveTheme, loadTheme } from '../services/storageService';

interface ThemeContextType {
  isDark: boolean;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | null>(null);

interface ThemeProviderProps {
  children: ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps): JSX.Element {
  const [isDark, setIsDark] = useState<boolean>(() => loadTheme());

  useEffect(() => {
    // Aplicar clase al documento para Tailwind dark mode
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    // Persistir en localStorage
    saveTheme(isDark);
  }, [isDark]);

  const toggleTheme = (): void => {
    setIsDark((prev) => !prev);
  };

  const value: ThemeContextType = { isDark, toggleTheme };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

export { ThemeContext };
