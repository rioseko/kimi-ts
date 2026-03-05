/**
 * Formulario para crear/editar tareas
 */

import { useState, useCallback, type JSX } from 'react';
import { Plus, X } from 'lucide-react';
import type { Priority, TaskFormData, ValidationError } from '../types';
import { validateTaskForm, getFieldError, MAX_TITLE_LENGTH, MAX_DESCRIPTION_LENGTH } from '../utils/validations';
import { useTask } from '../hooks/useTask';

export function TaskForm(): JSX.Element {
  const { addTask } = useTask();
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState<TaskFormData>({
    title: '',
    description: '',
    priority: 'medium',
    dueDate: '',
  });
  const [errors, setErrors] = useState<ValidationError[]>([]);
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const resetForm = useCallback((): void => {
    setFormData({
      title: '',
      description: '',
      priority: 'medium',
      dueDate: '',
    });
    setErrors([]);
    setTouched({});
  }, []);

  const handleOpen = useCallback((): void => {
    setIsOpen(true);
  }, []);

  const handleClose = useCallback((): void => {
    setIsOpen(false);
    resetForm();
  }, [resetForm]);

  const validateField = useCallback((name: keyof TaskFormData, value: string): void => {
    const newFormData = { ...formData, [name]: value };
    const fieldErrors = validateTaskForm(newFormData);
    setErrors(fieldErrors);
  }, [formData]);

  const handleChange = useCallback((name: keyof TaskFormData, value: string): void => {
    setFormData(prev => ({ ...prev, [name]: value }));
    setTouched(prev => ({ ...prev, [name]: true }));
    validateField(name, value);
  }, [validateField]);

  const handleSubmit = useCallback((e: React.FormEvent): void => {
    e.preventDefault();

    // Validar todos los campos
    const validationErrors = validateTaskForm(formData);
    setErrors(validationErrors);
    setTouched({ title: true, description: true, priority: true, dueDate: true });

    if (validationErrors.length === 0) {
      addTask(formData);
      handleClose();
    }
  }, [formData, addTask, handleClose]);

  const priorityOptions: { value: Priority; label: string; color: string }[] = [
    { value: 'low', label: 'Baja', color: 'bg-green-100 text-green-700' },
    { value: 'medium', label: 'Media', color: 'bg-yellow-100 text-yellow-700' },
    { value: 'high', label: 'Alta', color: 'bg-red-100 text-red-700' },
  ];

  // Calcular fecha mínima (hoy)
  const today = new Date().toISOString().split('T')[0];

  if (!isOpen) {
    return (
      <button
        onClick={handleOpen}
        className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium
          flex items-center justify-center gap-2 transition-colors shadow-sm"
      >
        <Plus size={20} />
        Nueva Tarea
      </button>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 p-4 animate-slide-in">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-gray-900 dark:text-gray-100">Nueva Tarea</h3>
        <button
          onClick={handleClose}
          className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
        >
          <X size={20} />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Título */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Título <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => handleChange('title', e.target.value)}
            placeholder="¿Qué necesitas hacer?"
            maxLength={MAX_TITLE_LENGTH}
            className={`
              w-full px-3 py-2 rounded-lg border bg-white dark:bg-gray-900
              focus:outline-none focus:ring-2 transition-all
              ${getFieldError(errors, 'title') && touched.title
                ? 'border-red-500 focus:ring-red-200 dark:focus:ring-red-900'
                : 'border-gray-300 dark:border-gray-600 focus:ring-blue-200 dark:focus:ring-blue-900 focus:border-blue-500'
              }
            `}
          />
          <div className="flex justify-between mt-1">
            {getFieldError(errors, 'title') && touched.title ? (
              <span className="text-xs text-red-500">{getFieldError(errors, 'title')}</span>
            ) : (
              <span />
            )}
            <span className="text-xs text-gray-400">
              {formData.title.length}/{MAX_TITLE_LENGTH}
            </span>
          </div>
        </div>

        {/* Descripción */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Descripción
          </label>
          <textarea
            value={formData.description}
            onChange={(e) => handleChange('description', e.target.value)}
            placeholder="Añade detalles adicionales..."
            rows={2}
            maxLength={MAX_DESCRIPTION_LENGTH}
            className={`
              w-full px-3 py-2 rounded-lg border bg-white dark:bg-gray-900 resize-none
              focus:outline-none focus:ring-2 transition-all
              ${getFieldError(errors, 'description') && touched.description
                ? 'border-red-500 focus:ring-red-200 dark:focus:ring-red-900'
                : 'border-gray-300 dark:border-gray-600 focus:ring-blue-200 dark:focus:ring-blue-900 focus:border-blue-500'
              }
            `}
          />
          <div className="flex justify-between mt-1">
            {getFieldError(errors, 'description') && touched.description ? (
              <span className="text-xs text-red-500">{getFieldError(errors, 'description')}</span>
            ) : (
              <span />
            )}
            <span className="text-xs text-gray-400">
              {formData.description.length}/{MAX_DESCRIPTION_LENGTH}
            </span>
          </div>
        </div>

        {/* Prioridad */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Prioridad
          </label>
          <div className="flex gap-2">
            {priorityOptions.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => handleChange('priority', option.value)}
                className={`
                  flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all
                  ${formData.priority === option.value
                    ? `${option.color} ring-2 ring-offset-1 ring-gray-200 dark:ring-gray-600`
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }
                `}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {/* Fecha de vencimiento */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Fecha de vencimiento
          </label>
          <input
            type="date"
            value={formData.dueDate}
            min={today}
            onChange={(e) => handleChange('dueDate', e.target.value)}
            className={`
              w-full px-3 py-2 rounded-lg border bg-white dark:bg-gray-900
              focus:outline-none focus:ring-2 transition-all
              ${getFieldError(errors, 'dueDate') && touched.dueDate
                ? 'border-red-500 focus:ring-red-200 dark:focus:ring-red-900'
                : 'border-gray-300 dark:border-gray-600 focus:ring-blue-200 dark:focus:ring-blue-900 focus:border-blue-500'
              }
            `}
          />
          {getFieldError(errors, 'dueDate') && touched.dueDate && (
            <span className="text-xs text-red-500 mt-1 block">{getFieldError(errors, 'dueDate')}</span>
          )}
        </div>

        {/* Botones */}
        <div className="flex gap-2 pt-2">
          <button
            type="button"
            onClick={handleClose}
            className="flex-1 py-2.5 px-4 rounded-lg border border-gray-300 dark:border-gray-600
              text-gray-700 dark:text-gray-300 font-medium hover:bg-gray-50 dark:hover:bg-gray-700
              transition-colors"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="flex-1 py-2.5 px-4 rounded-lg bg-blue-600 hover:bg-blue-700
              text-white font-medium transition-colors shadow-sm"
          >
            Crear Tarea
          </button>
        </div>
      </form>
    </div>
  );
}
