/**
 * Barra de filtros y ordenamiento
 */

import { type JSX } from 'react';
import { Filter, ArrowUpDown, CheckCircle2, Circle, ListTodo, AlertTriangle } from 'lucide-react';
import type { TaskStatus, Priority, SortBy } from '../types';
import { useTask } from '../hooks/useTask';

export function FilterBar(): JSX.Element {
  const { filters, setFilters, pendingCount } = useTask();

  const statusOptions: { value: TaskStatus; label: string; icon: typeof ListTodo }[] = [
    { value: 'all', label: 'Todas', icon: ListTodo },
    { value: 'pending', label: 'Pendientes', icon: Circle },
    { value: 'completed', label: 'Completadas', icon: CheckCircle2 },
  ];

  const priorityOptions: { value: Priority | 'all'; label: string; color: string }[] = [
    { value: 'all', label: 'Todas', color: 'bg-gray-100 text-gray-700' },
    { value: 'high', label: 'Alta', color: 'bg-red-100 text-red-700' },
    { value: 'medium', label: 'Media', color: 'bg-yellow-100 text-yellow-700' },
    { value: 'low', label: 'Baja', color: 'bg-green-100 text-green-700' },
  ];

  const sortOptions: { value: SortBy; label: string }[] = [
    { value: 'dueDate', label: 'Fecha vencimiento' },
    { value: 'priority', label: 'Prioridad' },
    { value: 'createdAt', label: 'Fecha creación' },
  ];

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4 space-y-4">
      {/* Contador y título */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Filter size={18} className="text-gray-500" />
          <span className="font-medium text-gray-700 dark:text-gray-300">Filtros</span>
        </div>
        {pendingCount > 0 && (
          <div className="flex items-center gap-1 text-sm text-amber-600 dark:text-amber-400">
            <AlertTriangle size={14} />
            <span>{pendingCount} pendiente{pendingCount !== 1 ? 's' : ''}</span>
          </div>
        )}
      </div>

      {/* Filtro por estado */}
      <div>
        <label className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-2 block">
          Estado
        </label>
        <div className="flex gap-2">
          {statusOptions.map((option) => {
            const Icon = option.icon;
            const isActive = filters.status === option.value;
            return (
              <button
                key={option.value}
                onClick={() => setFilters({ ...filters, status: option.value })}
                className={`
                  flex-1 flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg text-sm
                  transition-colors
                  ${isActive
                    ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 font-medium'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }
                `}
              >
                <Icon size={14} />
                <span className="hidden sm:inline">{option.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Filtro por prioridad */}
      <div>
        <label className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-2 block">
          Prioridad
        </label>
        <div className="flex flex-wrap gap-2">
          {priorityOptions.map((option) => {
            const isActive = filters.priority === option.value;
            return (
              <button
                key={option.value}
                onClick={() => setFilters({ ...filters, priority: option.value })}
                className={`
                  py-1.5 px-3 rounded-full text-sm transition-all
                  ${isActive
                    ? `${option.color} ring-2 ring-offset-1 ring-gray-200 dark:ring-gray-600 font-medium`
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }
                `}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Ordenamiento */}
      <div>
        <label className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-2 block">
          Ordenar por
        </label>
        <div className="relative">
          <ArrowUpDown size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <select
            value={filters.sortBy}
            onChange={(e) => setFilters({ ...filters, sortBy: e.target.value as SortBy })}
            className="
              w-full pl-9 pr-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600
              bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 text-sm
              focus:outline-none focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-900
              appearance-none cursor-pointer
            "
          >
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
