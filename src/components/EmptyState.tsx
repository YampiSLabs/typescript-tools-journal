interface EmptyStateProps {
  hasFilters?: boolean;
}

export function EmptyState({ hasFilters = false }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <span className="text-4xl mb-4">📝</span>
      <h3 className="text-lg font-medium text-text-primary mb-2">
        No hay entradas que mostrar
      </h3>
      <p className="text-text-secondary text-sm max-w-sm">
        {hasFilters 
          ? 'Prueba a limpiar los filtros para ver más resultados.'
          : 'Añade entradas a src/data/entries.json y haz deploy para verlas aquí.'
        }
      </p>
    </div>
  );
}