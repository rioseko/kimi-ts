/**
 * Tipos para la aplicación de gestión de tareas
 * TypeScript estricto - sin uso de 'any'
 */

/** Nivel de prioridad de una tarea */
export type Priority = 'low' | 'medium' | 'high';

/** Estado de completitud de una tarea */
export type TaskStatus = 'all' | 'completed' | 'pending';

/** Ordenamiento de tareas */
export type SortBy = 'dueDate' | 'createdAt' | 'priority';

/** Representación de una tarea */
export interface Task {
  readonly id: string;
  title: string;
  description: string;
  priority: Priority;
  dueDate: string | null;
  completed: boolean;
  readonly createdAt: string;
  updatedAt: string;
}

/** Estado de los filtros aplicados */
export interface FilterState {
  status: TaskStatus;
  priority: Priority | 'all';
  sortBy: SortBy;
}

/** Errores de validación */
export interface ValidationError {
  field: keyof Task | 'general';
  message: string;
}

/** Props para el formulario de tareas */
export interface TaskFormData {
  title: string;
  description: string;
  priority: Priority;
  dueDate: string;
}

/** Prioridad con metadatos para UI */
export interface PriorityOption {
  value: Priority;
  label: string;
  color: string;
}

/** Opciones de filtro de estado para UI */
export interface StatusOption {
  value: TaskStatus;
  label: string;
}

/** Opciones de ordenamiento para UI */
export interface SortOption {
  value: SortBy;
  label: string;
}
