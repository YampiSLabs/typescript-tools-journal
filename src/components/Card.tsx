import { useState } from 'react';
import { Pencil, Trash2, ChevronDown, ChevronRight } from 'lucide-react';
import type { Entry } from '../types/journal';
import { TagBadge } from './TagBadge';
import { StatusBadge } from './StatusBadge';
import { RatingStars } from './RatingStars';

interface CardProps {
  entry: Entry;
  onTagClick?: (tag: string) => void;
  onEdit?: (entry: Entry) => void;
  onDelete?: (id: string) => void;
}

export function Card({ entry, onTagClick, onEdit, onDelete }: CardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const formattedDate = new Date(entry.date).toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const handleDeleteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowDeleteConfirm(true);
  };

  const handleConfirmDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    onDelete?.(entry.id);
    setShowDeleteConfirm(false);
  };

  const handleCancelDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowDeleteConfirm(false);
  };

  return (
    <article
      className={`
        bg-bg-secondary border rounded-lg p-6 transition-all cursor-pointer relative
        ${isExpanded ? 'border-accent' : 'border-border-subtle hover:border-accent'}
      `}
      onClick={() => setIsExpanded(!isExpanded)}
    >
      {/* Delete confirmation overlay */}
      {showDeleteConfirm && (
        <div
          className="absolute inset-0 bg-bg-secondary/95 rounded-lg flex flex-col items-center justify-center gap-4 z-10"
          onClick={(e) => e.stopPropagation()}
        >
          <p className="text-text-primary font-medium">¿Eliminar esta entrada?</p>
          <p className="text-text-secondary text-sm">{entry.title}</p>
          <div className="flex gap-3">
            <button
              onClick={handleCancelDelete}
              className="px-4 py-2 text-text-secondary hover:text-text-primary transition-colors"
            >
              Cancelar
            </button>
            <button
              onClick={handleConfirmDelete}
              className="px-4 py-2 bg-error text-white rounded-lg hover:opacity-90 transition-opacity"
            >
              Eliminar
            </button>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1 min-w-0">
          <h3 className="text-xl font-semibold text-text-primary mb-1 truncate">
            {entry.title}
          </h3>
          <time className="text-sm text-text-muted">{formattedDate}</time>
        </div>
        <div className="flex items-center gap-3 shrink-0 ml-4">
          <RatingStars rating={entry.rating} />
          <StatusBadge status={entry.status} />
          {(onEdit || onDelete) && (
            <div className="flex items-center gap-1 ml-2">
              {onEdit && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onEdit(entry);
                  }}
                  className="p-1.5 text-text-muted hover:text-accent transition-colors rounded"
                  aria-label="Editar entrada"
                  title="Editar"
                >
                  <Pencil size={16} />
                </button>
              )}
              {onDelete && (
                <button
                  onClick={handleDeleteClick}
                  className="p-1.5 text-text-muted hover:text-error transition-colors rounded"
                  aria-label="Eliminar entrada"
                  title="Eliminar"
                >
                  <Trash2 size={16} />
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Summary */}
      <p className="text-text-secondary mb-4 line-clamp-2">{entry.summary}</p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-4">
        {entry.tags.map(tag => (
          <span
            key={tag}
            onClick={(e) => e.stopPropagation()}
          >
            <TagBadge
              tag={tag}
              onClick={() => {
                onTagClick?.(tag);
              }}
            />
          </span>
        ))}
      </div>

      {/* Expanded Content */}
      {isExpanded && (
        <div className="mt-4 pt-4 border-t border-border-subtle">
          {/* Body as Markdown */}
          <div className="prose prose-invert max-w-none mb-6">
            <div className="whitespace-pre-wrap text-text-primary">
              {entry.body}
            </div>
          </div>

          {/* Tools */}
          {entry.tools && entry.tools.length > 0 && (
            <div className="mb-4">
              <h4 className="text-sm font-medium text-text-secondary mb-2">
                Herramientas:
              </h4>
              <div className="flex flex-wrap gap-2">
                {entry.tools.map((tool, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-1 bg-bg-tertiary border border-border-subtle rounded text-sm text-text-primary"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Models */}
          {entry.models && entry.models.length > 0 && (
            <div className="mb-4">
              <h4 className="text-sm font-medium text-text-secondary mb-2">
                Modelos:
              </h4>
              <div className="flex flex-wrap gap-2">
                {entry.models.map((model, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-1 bg-bg-tertiary border border-border-subtle rounded text-sm text-text-primary"
                  >
                    {model}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Lessons */}
          {entry.lessons && entry.lessons.length > 0 && (
            <div className="mb-4">
              <h4 className="text-sm font-medium text-text-secondary mb-2">
                Aprendizajes clave:
              </h4>
              <ul className="list-disc list-inside space-y-1 text-text-primary">
                {entry.lessons.map((lesson, idx) => (
                  <li key={idx}>{lesson}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Links */}
          {entry.links && entry.links.length > 0 && (
            <div>
              <h4 className="text-sm font-medium text-text-secondary mb-2">
                Enlaces relacionados:
              </h4>
              <ul className="space-y-1">
                {entry.links.map((link, idx) => (
                  <li key={idx}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent hover:text-accent-hover underline"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {link.label || link.url}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* Expand/Collapse hint */}
      <div className="mt-4 text-center">
        <span className="text-xs text-text-muted inline-flex items-center gap-1">
          {isExpanded ? (
            <>
              <ChevronDown size={12} /> Click para colapsar
            </>
          ) : (
            <>
              <ChevronRight size={12} /> Click para expandir
            </>
          )}
        </span>
      </div>
    </article>
  );
}
