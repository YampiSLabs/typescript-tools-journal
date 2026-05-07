interface TagBadgeProps {
  tag: string;
  onClick?: () => void;
  isActive?: boolean;
}

export function TagBadge({ tag, onClick, isActive = false }: TagBadgeProps) {
  return (
    <span
      onClick={onClick}
      className={`
        inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium
        transition-colors cursor-pointer
        ${isActive 
          ? 'bg-accent text-white' 
          : 'bg-bg-tertiary text-text-secondary hover:bg-accent/20 hover:text-accent'
        }
      `}
    >
      {tag}
    </span>
  );
}