import { useState } from 'react';
import type { Entry } from '../types/journal';
import { TagBadge } from './TagBadge';
import { StatusBadge } from './StatusBadge';
import { RatingStars } from './RatingStars';

interface CardProps {
  entry: Entry;
  onTagClick?: (tag: string) => void;
}

export function Card({ entry, onTagClick }: CardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const formattedDate = new Date(entry.date).toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <article
      className={`
        bg-bg-secondary border rounded-lg p-6 transition-all cursor-pointer
        ${isExpanded ? 'border-accent' : 'border-border-subtle hover:border-accent'}
      `}
      onClick={() => setIsExpanded(!isExpanded)}
    >
      {/* Header */}
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 className="text-xl font-semibold text-text-primary mb-1">
            {entry.title}
          </h3>
          <time className="text-sm text-text-muted">{formattedDate}</time>
        </div>
        <div className="flex items-center gap-3">
          <RatingStars rating={entry.rating} />
          <StatusBadge status={entry.status} />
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
        <span className="text-xs text-text-muted">
          {isExpanded ? '▼ Click para colapsar' : '▶ Click para expandir'}
        </span>
      </div>
    </article>
  );
}