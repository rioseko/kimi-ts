/**
 * Encabezado de la aplicación con toggle de tema
 */

import { type JSX } from 'react';
import { CheckSquare, Sun, Moon } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import { useTask } from '../hooks/useTask';

export function Header(): JSX.Element {
  const { isDark, toggleTheme } = useTheme();
  const { pendingCount } = useTask();

  return (
    <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
      <div className="max-w-4xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo y título */}
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-600 rounded-lg">
              <CheckSquare size={24} className="text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                Task Manager
              </h1>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {pendingCount > 0
                  ? `${pendingCount} tarea${pendingCount !== 1 ? 's' : ''} pendiente${pendingCount !== 1 ? 's' : ''}`
                  : 'Todas las tareas completadas'}
              </p>
            </div>
          </div>

          {/* Toggle de tema */}
          <button
            onClick={toggleTheme}
            className="
              p-2.5 rounded-lg bg-gray-100 dark:bg-gray-700
              text-gray-600 dark:text-gray-300
              hover:bg-gray-200 dark:hover:bg-gray-600
              transition-colors
            "
            aria-label={isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
}
