/**
 * Componente de tarjeta de tarea individual
 */

import { useState, useCallback, type JSX } from 'react';
import { Check, Trash2, Calendar, AlertCircle } from 'lucide-react';
import type { Task, Priority } from '../types';
import { useTask } from '../hooks/useTask';

interface TaskItemProps {
  task: Task;
}

const priorityConfig: Record<Priority, { color: string; bg: string; label: string }> = {
  low: { color: 'text-green-700', bg: 'bg-green-100', label: 'Baja' },
  medium: { color: 'text-yellow-700', bg: 'bg-yellow-100', label: 'Media' },
  high: { color: 'text-red-700', bg: 'bg-red-100', label: 'Alta' },
};

export function TaskItem({ task }: TaskItemProps): JSX.Element {
  const { toggleComplete, deleteTask } = useTask();
  const [isDeleting, setIsDeleting] = useState(false);

  const priority = priorityConfig[task.priority];
  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && !task.completed;

  const handleDelete = useCallback((): void => {
    setIsDeleting(true);
    // Esperar la animación antes de eliminar
    setTimeout(() => {
      deleteTask(task.id);
    }, 300);
  }, [deleteTask, task.id]);

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <div
      className={`
        group relative bg-white dark:bg-gray-800 rounded-lg shadow-sm border
        border-gray-200 dark:border-gray-700 p-4 transition-all duration-300
        hover:shadow-md
        ${task.completed ? 'opacity-75' : ''}
        ${isDeleting ? 'animate-slide-out' : 'animate-slide-in'}
      `}
    >
      <div className="flex items-start gap-3">
        {/* Checkbox */}
        <button
          onClick={() => toggleComplete(task.id)}
          className={`
            flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center
            transition-colors duration-200 mt-0.5
            ${task.completed
              ? 'bg-green-500 border-green-500 text-white'
              : 'border-gray-300 dark:border-gray-500 hover:border-green-400'
            }
          `}
          aria-label={task.completed ? 'Marcar como pendiente' : 'Marcar como completada'}
        >
          {task.completed && <Check size={14} />}
        </button>

        {/* Contenido */}
        <div className="flex-1 min-w-0">
          <h3
            className={`
              font-medium text-gray-900 dark:text-gray-100 truncate
              ${task.completed ? 'line-through text-gray-500' : ''}
            `}
          >
            {task.title}
          </h3>

          {task.description && (
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 line-clamp-2">
              {task.description}
            </p>
          )}

          {/* Metadatos */}
          <div className="flex flex-wrap items-center gap-2 mt-2">
            <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${priority.bg} ${priority.color}`}>
              {priority.label}
            </span>

            {task.dueDate && (
              <span
                className={`
                  inline-flex items-center gap-1 text-xs
                  ${isOverdue ? 'text-red-600 dark:text-red-400' : 'text-gray-500 dark:text-gray-400'}
                `}
              >
                <Calendar size={12} />
                {formatDate(task.dueDate)}
                {isOverdue && <AlertCircle size={12} className="ml-1" />}
              </span>
            )}
          </div>
        </div>

        {/* Acciones */}
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={handleDelete}
            className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-md transition-colors"
            aria-label="Eliminar tarea"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
