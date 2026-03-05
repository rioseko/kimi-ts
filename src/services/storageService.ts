/**
 * Servicio de almacenamiento local con manejo de errores
 * Patrón: Repository / Service Layer
 */

const STORAGE_KEY = 'todo-app-tasks';
const THEME_KEY = 'todo-app-theme';

/**
 * Guarda datos en localStorage de forma segura
 */
export function saveToStorage<T>(key: string, data: T): void {
  try {
    const serialized = JSON.stringify(data);
    localStorage.setItem(key, serialized);
  } catch (error) {
    console.error(`Error saving to localStorage [${key}]:`, error);
    throw new StorageError(`No se pudo guardar en localStorage: ${key}`);
  }
}

/**
 * Recupera datos de localStorage con manejo de errores
 */
export function loadFromStorage<T>(key: string, defaultValue: T): T {
  try {
    const serialized = localStorage.getItem(key);
    if (serialized === null) {
      return defaultValue;
    }
    return JSON.parse(serialized) as T;
  } catch (error) {
    console.error(`Error loading from localStorage [${key}]:`, error);
    // Si hay datos corruptos, limpiar y retornar default
    localStorage.removeItem(key);
    return defaultValue;
  }
}

/**
 * Guarda el tema en localStorage
 */
export function saveTheme(isDark: boolean): void {
  saveToStorage(THEME_KEY, isDark);
}

/**
 * Carga el tema desde localStorage
 */
export function loadTheme(): boolean {
  return loadFromStorage(THEME_KEY, false);
}

/**
 * Error personalizado para operaciones de storage
 */
export class StorageError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'StorageError';
  }
}

export { STORAGE_KEY, THEME_KEY };
