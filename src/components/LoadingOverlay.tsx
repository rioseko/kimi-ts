/**
 * Componente de overlay de carga
 */

import { type JSX } from 'react';
import { Loader2 } from 'lucide-react';

export function LoadingOverlay(): JSX.Element {
  return (
    <div className="flex flex-col items-center justify-center py-16 animate-fade-in">
      <Loader2 size={40} className="text-blue-500 animate-spin mb-4" />
      <p className="text-gray-500 dark:text-gray-400 text-sm">Cargando tareas...</p>
    </div>
  );
}
