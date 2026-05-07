import type { Status } from '../types/journal';

interface StatusBadgeProps {
  status: Status;
}

const statusConfig = {
  draft: { color: 'text-warning', dot: 'bg-warning', label: 'Borrador' },
  published: { color: 'text-success', dot: 'bg-success', label: 'Publicado' },
  archived: { color: 'text-error', dot: 'bg-error', label: 'Archivado' },
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const config = statusConfig[status];
  
  return (
    <span className={`inline-flex items-center gap-1.5 text-sm ${config.color}`}>
      <span className={`w-2 h-2 rounded-full ${config.dot}`} />
      {config.label}
    </span>
  );
}