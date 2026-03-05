/**
 * Componente de lista de tareas
 */

import { type JSX } from 'react';
import { useTask } from '../hooks/useTask';
import { TaskItem } from './TaskItem';
import { LoadingOverlay } from './LoadingOverlay';
import { ClipboardList } from 'lucide-react';

export function TaskList(): JSX.Element {
  const { filteredTasks, isLoading, filters } = useTask();

  if (isLoading) {
    return <LoadingOverlay />;
  }

  if (filteredTasks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <ClipboardList size={48} className="text-gray-300 dark:text-gray-600 mb-4" />
        <p className="text-gray-500 dark:text-gray-400">
          {filters.status !== 'all' || filters.priority !== 'all'
            ? 'No hay tareas que coincidan con los filtros'
            : 'No hay tareas. ¡Crea una nueva!'}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {filteredTasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </div>
  );
}
