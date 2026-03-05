/**
 * Context para gestión de tareas
 */

import { createContext, useState, useEffect, useCallback, useMemo, type ReactNode, type JSX } from 'react';
import type { Task, FilterState, TaskFormData } from '../types';
import {
  createTask as createTaskService,
  updateTask as updateTaskService,
  toggleTaskCompletion,
  filterTasks,
  sortTasks,
  getPendingCount,
  loadTasks,
  saveTasks,
  deleteTaskById,
  updateTaskInList,
} from '../services/taskService';

interface TaskContextType {
  tasks: Task[];
  filteredTasks: Task[];
  filters: FilterState;
  pendingCount: number;
  isLoading: boolean;
  setFilters: (filters: FilterState) => void;
  addTask: (formData: TaskFormData) => void;
  updateTask: (taskId: string, formData: TaskFormData) => void;
  deleteTask: (taskId: string) => void;
  toggleComplete: (taskId: string) => void;
}

const TaskContext = createContext<TaskContextType | null>(null);

interface TaskProviderProps {
  children: ReactNode;
}

export function TaskProvider({ children }: TaskProviderProps): JSX.Element {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filters, setFilters] = useState<FilterState>({
    status: 'all',
    priority: 'all',
    sortBy: 'dueDate',
  });
  const [isLoading, setIsLoading] = useState(true);

  // Cargar tareas al montar (con simulación de loader)
  useEffect(() => {
    const loadData = (): void => {
      setIsLoading(true);
      // Simular delay de 500ms para el loader
      setTimeout(() => {
        const loaded = loadTasks();
        setTasks(loaded);
        setIsLoading(false);
      }, 500);
    };

    loadData();
  }, []);

  // Guardar tareas cuando cambian
  useEffect(() => {
    if (!isLoading) {
      saveTasks(tasks);
    }
  }, [tasks, isLoading]);

  // Tareas filtradas y ordenadas (memoizadas)
  const filteredTasks = useMemo(() => {
    const filtered = filterTasks(tasks, filters);
    return sortTasks(filtered, filters.sortBy);
  }, [tasks, filters]);

  // Contador de tareas pendientes (memoizado)
  const pendingCount = useMemo(() => getPendingCount(tasks), [tasks]);

  // Acciones memoizadas para evitar re-renders innecesarios
  const addTask = useCallback((formData: TaskFormData): void => {
    const newTask = createTaskService(formData);
    setTasks((prev) => [newTask, ...prev]);
  }, []);

  const updateTask = useCallback((taskId: string, formData: TaskFormData): void => {
    setTasks((prev) => {
      const task = prev.find((t) => t.id === taskId);
      if (!task) return prev;
      const updated = updateTaskService(task, formData);
      return updateTaskInList(prev, updated);
    });
  }, []);

  const deleteTask = useCallback((taskId: string): void => {
    setTasks((prev) => deleteTaskById(prev, taskId));
  }, []);

  const toggleComplete = useCallback((taskId: string): void => {
    setTasks((prev) => {
      const task = prev.find((t) => t.id === taskId);
      if (!task) return prev;
      const updated = toggleTaskCompletion(task);
      return updateTaskInList(prev, updated);
    });
  }, []);

  const value: TaskContextType = {
    tasks,
    filteredTasks,
    filters,
    pendingCount,
    isLoading,
    setFilters,
    addTask,
    updateTask,
    deleteTask,
    toggleComplete,
  };

  return (
    <TaskContext.Provider value={value}>
      {children}
    </TaskContext.Provider>
  );
}

export { TaskContext };
