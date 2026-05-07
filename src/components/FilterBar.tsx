import type { Category, Status } from '../types/journal';
import { TagBadge } from './TagBadge';

interface FilterBarProps {
  categories: Category[];
  tags: string[];
  selectedCategory?: Category;
  selectedTags: string[];
  selectedRating?: number;
  selectedStatus?: Status;
  onCategoryChange: (category?: Category) => void;
  onTagToggle: (tag: string) => void;
  onRatingChange: (rating?: number) => void;
  onStatusChange: (status?: Status) => void;
  onClearFilters: () => void;
}

const ratings = [1, 2, 3, 4, 5];
const statuses: Status[] = ['draft', 'published', 'archived'];

export function FilterBar({
  categories,
  tags,
  selectedCategory,
  selectedTags,
  selectedRating,
  selectedStatus,
  onCategoryChange,
  onTagToggle,
  onRatingChange,
  onStatusChange,
  onClearFilters,
}: FilterBarProps) {
  const hasActiveFilters =
    selectedCategory || selectedTags.length > 0 || selectedRating || selectedStatus;

  return (
    <div className="space-y-4">
      {/* Active filters display */}
      {hasActiveFilters && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm text-text-secondary">Filtros activos:</span>
          {selectedCategory && (
            <span className="inline-flex items-center gap-1 px-2 py-1 bg-accent/20 text-accent text-xs rounded">
              Categoría: {selectedCategory}
              <button onClick={() => onCategoryChange(undefined)}>✕</button>
            </span>
          )}
          {selectedRating && (
            <span className="inline-flex items-center gap-1 px-2 py-1 bg-accent/20 text-accent text-xs rounded">
              Rating: {selectedRating}★
              <button onClick={() => onRatingChange(undefined)}>✕</button>
            </span>
          )}
          {selectedStatus && (
            <span className="inline-flex items-center gap-1 px-2 py-1 bg-accent/20 text-accent text-xs rounded">
              Status: {selectedStatus}
              <button onClick={() => onStatusChange(undefined)}>✕</button>
            </span>
          )}
          {selectedTags.map(tag => (
            <span
              key={tag}
              className="inline-flex items-center gap-1 px-2 py-1 bg-accent/20 text-accent text-xs rounded"
            >
              Tag: {tag}
              <button onClick={() => onTagToggle(tag)}>✕</button>
            </span>
          ))}
          <button
            onClick={onClearFilters}
            className="text-xs text-accent hover:text-accent-hover underline ml-2"
          >
            Limpiar filtros
          </button>
        </div>
      )}

      {/* Category filter */}
      <div>
        <label htmlFor="filter-category" className="block text-sm font-medium text-text-secondary mb-2">
          Categoría
        </label>
        <select
          id="filter-category"
          value={selectedCategory || ''}
          onChange={(e) => onCategoryChange(e.target.value as Category || undefined)}
          className="w-full px-3 py-2 bg-bg-tertiary border border-border-subtle rounded-lg text-text-primary focus:outline-none focus:border-accent"
        >
          <option value="">Todas</option>
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {/* Rating filter */}
      <div>
        <label htmlFor="filter-rating" className="block text-sm font-medium text-text-secondary mb-2">
          Rating mínimo
        </label>
        <select
          id="filter-rating"
          value={selectedRating || ''}
          onChange={(e) => onRatingChange(e.target.value ? Number(e.target.value) : undefined)}
          className="w-full px-3 py-2 bg-bg-tertiary border border-border-subtle rounded-lg text-text-primary focus:outline-none focus:border-accent"
        >
          <option value="">Cualquiera</option>
          {ratings.map(rating => (
            <option key={rating} value={rating}>{rating}★</option>
          ))}
        </select>
      </div>

      {/* Status filter */}
      <div>
        <label htmlFor="filter-status" className="block text-sm font-medium text-text-secondary mb-2">
          Status
        </label>
        <select
          id="filter-status"
          value={selectedStatus || ''}
          onChange={(e) => onStatusChange(e.target.value as Status || undefined)}
          className="w-full px-3 py-2 bg-bg-tertiary border border-border-subtle rounded-lg text-text-primary focus:outline-none focus:border-accent"
        >
          <option value="">Todos</option>
          {statuses.map(status => (
            <option key={status} value={status}>
              {status === 'draft' ? 'Borrador' : status === 'published' ? 'Publicado' : 'Archivado'}
            </option>
          ))}
        </select>
      </div>

      {/* Tags filter */}
      <div>
        <label className="block text-sm font-medium text-text-secondary mb-2">
          Tags
        </label>
        <div className="flex flex-wrap gap-2">
          {tags.map(tag => (
            <TagBadge
              key={tag}
              tag={tag}
              isActive={selectedTags.includes(tag)}
              onClick={() => onTagToggle(tag)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}