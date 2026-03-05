/**
 * Servicio de gestión de tareas
 * Contiene la lógica de negocio como funciones puras
 * Patrón: Service Layer / Repository
 */

import type { Task, Priority, FilterState, TaskFormData } from '../types';
import { loadFromStorage, saveToStorage, STORAGE_KEY } from './storageService';

/**
 * Genera un ID único para las tareas
 */
export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Crea una nueva tarea a partir de los datos del formulario
 */
export function createTask(formData: TaskFormData): Task {
  const now = new Date().toISOString();
  return {
    id: generateId(),
    title: formData.title.trim(),
    description: formData.description.trim(),
    priority: formData.priority,
    dueDate: formData.dueDate || null,
    completed: false,
    createdAt: now,
    updatedAt: now,
  };
}

/**
 * Actualiza una tarea existente con nuevos datos
 */
export function updateTask(task: Task, formData: TaskFormData): Task {
  return {
    ...task,
    title: formData.title.trim(),
    description: formData.description.trim(),
    priority: formData.priority,
    dueDate: formData.dueDate || null,
    updatedAt: new Date().toISOString(),
  };
}

/**
 * Marca una tarea como completada o pendiente
 */
export function toggleTaskCompletion(task: Task): Task {
  return {
    ...task,
    completed: !task.completed,
    updatedAt: new Date().toISOString(),
  };
}

/**
 * Filtra tareas según los criterios especificados
 */
export function filterTasks(tasks: readonly Task[], filters: FilterState): Task[] {
  return tasks.filter((task) => {
    // Filtrar por estado
    if (filters.status === 'completed' && !task.completed) {
      return false;
    }
    if (filters.status === 'pending' && task.completed) {
      return false;
    }

    // Filtrar por prioridad
    if (filters.priority !== 'all' && task.priority !== filters.priority) {
      return false;
    }

    return true;
  });
}

/**
 * Ordena tareas según el criterio especificado
 */
export function sortTasks(tasks: readonly Task[], sortBy: FilterState['sortBy']): Task[] {
  const sorted = [...tasks];

  switch (sortBy) {
    case 'dueDate':
      return sorted.sort((a, b) => {
        // Tareas sin fecha van al final
        if (!a.dueDate && !b.dueDate) return 0;
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
      });

    case 'priority': {
      const priorityOrder: Record<Priority, number> = {
        high: 0,
        medium: 1,
        low: 2,
      };
      return sorted.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
    }

    case 'createdAt':
    default:
      return sorted.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }
}

/**
 * Obtiene el conteo de tareas pendientes
 */
export function getPendingCount(tasks: readonly Task[]): number {
  return tasks.filter((task) => !task.completed).length;
}

/**
 * Carga todas las tareas desde localStorage
 */
export function loadTasks(): Task[] {
  return loadFromStorage<Task[]>(STORAGE_KEY, []);
}

/**
 * Guarda todas las tareas en localStorage
 */
export function saveTasks(tasks: readonly Task[]): void {
  saveToStorage(STORAGE_KEY, tasks);
}

/**
 * Elimina una tarea por ID
 */
export function deleteTaskById(tasks: readonly Task[], taskId: string): Task[] {
  return tasks.filter((task) => task.id !== taskId);
}

/**
 * Actualiza una tarea en la lista por ID
 */
export function updateTaskInList(tasks: readonly Task[], updatedTask: Task): Task[] {
  return tasks.map((task) => (task.id === updatedTask.id ? updatedTask : task));
}
