/**
 * Utilidades de validación para formularios de tareas
 */

import type { TaskFormData, ValidationError, Priority } from '../types';

const MAX_TITLE_LENGTH = 100;
const MAX_DESCRIPTION_LENGTH = 500;

/**
 * Valida el título de una tarea
 */
function validateTitle(title: string): ValidationError | null {
  const trimmed = title.trim();

  if (trimmed.length === 0) {
    return { field: 'title', message: 'El título es obligatorio' };
  }

  if (trimmed.length > MAX_TITLE_LENGTH) {
    return {
      field: 'title',
      message: `El título no puede exceder ${MAX_TITLE_LENGTH} caracteres`,
    };
  }

  return null;
}

/**
 * Valida la fecha de vencimiento
 */
function validateDueDate(dueDate: string): ValidationError | null {
  if (!dueDate) {
    return null; // Fecha es opcional
  }

  const selectedDate = new Date(dueDate);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (selectedDate < today) {
    return { field: 'dueDate', message: 'La fecha no puede ser anterior a hoy' };
  }

  return null;
}

/**
 * Valida la prioridad
 */
function validatePriority(priority: Priority): ValidationError | null {
  const validPriorities: Priority[] = ['low', 'medium', 'high'];

  if (!validPriorities.includes(priority)) {
    return { field: 'priority', message: 'Prioridad no válida' };
  }

  return null;
}

/**
 * Valida la descripción
 */
function validateDescription(description: string): ValidationError | null {
  if (description.trim().length > MAX_DESCRIPTION_LENGTH) {
    return {
      field: 'description',
      message: `La descripción no puede exceder ${MAX_DESCRIPTION_LENGTH} caracteres`,
    };
  }

  return null;
}

/**
 * Valida todos los campos del formulario de tarea
 * Retorna array de errores (vacío si no hay errores)
 */
export function validateTaskForm(formData: TaskFormData): ValidationError[] {
  const errors: ValidationError[] = [];

  const titleError = validateTitle(formData.title);
  if (titleError) errors.push(titleError);

  const dueDateError = validateDueDate(formData.dueDate);
  if (dueDateError) errors.push(dueDateError);

  const priorityError = validatePriority(formData.priority);
  if (priorityError) errors.push(priorityError);

  const descriptionError = validateDescription(formData.description);
  if (descriptionError) errors.push(descriptionError);

  return errors;
}

/**
 * Obtiene el primer error para un campo específico
 */
export function getFieldError(
  errors: ValidationError[],
  field: string
): string | null {
  const error = errors.find((e) => e.field === field);
  return error?.message ?? null;
}

/**
 * Verifica si el formulario es válido
 */
export function isFormValid(formData: TaskFormData): boolean {
  return validateTaskForm(formData).length === 0;
}

export { MAX_TITLE_LENGTH, MAX_DESCRIPTION_LENGTH };
