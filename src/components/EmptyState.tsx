import { FileText } from 'lucide-react';

interface EmptyStateProps {
  hasFilters?: boolean;
  onCreate?: () => void;
}

export function EmptyState({ hasFilters = false, onCreate }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <FileText size={48} className="text-text-muted mb-4" />
      <h3 className="text-lg font-medium text-text-primary mb-2">
        No hay entradas que mostrar
      </h3>
      <p className="text-text-secondary text-sm max-w-sm mb-4">
        {hasFilters
          ? 'Prueba a limpiar los filtros para ver más resultados.'
          : 'Añade entradas a src/data/entries.json y haz deploy para verlas aquí.'
        }
      </p>
      {!hasFilters && onCreate && (
        <button
          onClick={onCreate}
          className="px-4 py-2 bg-accent text-white rounded-lg hover:bg-accent-hover transition-colors text-sm font-medium"
        >
          Crear primera entrada
        </button>
      )}
    </div>
  );
}
