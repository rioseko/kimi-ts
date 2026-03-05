/**
 * Hook para usar el contexto de tareas
 */

import { useContext } from 'react';
import { TaskContext } from '../context/TaskContext';

interface TaskContextType {
  tasks: import('../types').Task[];
  filteredTasks: import('../types').Task[];
  filters: import('../types').FilterState;
  pendingCount: number;
  isLoading: boolean;
  setFilters: (filters: import('../types').FilterState) => void;
  addTask: (formData: import('../types').TaskFormData) => void;
  updateTask: (taskId: string, formData: import('../types').TaskFormData) => void;
  deleteTask: (taskId: string) => void;
  toggleComplete: (taskId: string) => void;
}

export function useTask(): TaskContextType {
  const context = useContext(TaskContext);
  if (context === null) {
    throw new Error('useTask debe usarse dentro de un TaskProvider');
  }
  return context;
}
