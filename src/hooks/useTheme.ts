/**
 * Hook para usar el contexto del tema
 */

import { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';

interface ThemeContextType {
  isDark: boolean;
  toggleTheme: () => void;
}

export function useTheme(): ThemeContextType {
  const context = useContext(ThemeContext);
  if (context === null) {
    throw new Error('useTheme debe usarse dentro de un ThemeProvider');
  }
  return context;
}
