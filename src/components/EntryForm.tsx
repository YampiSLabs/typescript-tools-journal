import { useState, useCallback } from 'react';
import { X } from 'lucide-react';
import type { Entry, Category, Status } from '../types/journal';
import { generateId } from '../lib/entries';

interface EntryFormProps {
  entry?: Entry;
  onSave: (entry: Entry) => void;
  onCancel: () => void;
}

const categories: Category[] = [
  'models', 'agents', 'tools', 'prompts',
  'workflows', 'errors', 'discards', 'learnings',
];

const ratings = [1, 2, 3, 4, 5];
const statuses: Status[] = ['draft', 'published', 'archived'];

function ArrayField({
  label,
  values,
  onChange,
  placeholder,
}: {
  label: string;
  values: string[];
  onChange: (values: string[]) => void;
  placeholder?: string;
}) {
  const [inputValue, setInputValue] = useState('');

  const handleAdd = () => {
    const trimmed = inputValue.trim();
    if (trimmed && !values.includes(trimmed)) {
      onChange([...values, trimmed]);
      setInputValue('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAdd();
    }
  };

  const handleRemove = (idx: number) => {
    onChange(values.filter((_, i) => i !== idx));
  };

  return (
    <div>
      <label className="block text-sm font-medium text-text-secondary mb-2">
        {label}
      </label>
      <div className="flex gap-2 mb-2">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className="flex-1 px-3 py-2 bg-bg-tertiary border border-border-subtle rounded-lg text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent"
        />
        <button
          type="button"
          onClick={handleAdd}
          className="px-3 py-2 bg-accent text-white rounded-lg hover:bg-accent-hover transition-colors"
        >
          Añadir
        </button>
      </div>
      {values.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {values.map((val, idx) => (
            <span
              key={`${val}-${idx}`}
              className="inline-flex items-center gap-1 px-2 py-1 bg-bg-tertiary border border-border-subtle rounded text-sm text-text-primary"
            >
              {val}
              <button
                type="button"
                onClick={() => handleRemove(idx)}
                className="text-text-muted hover:text-error ml-1"
              >
                <X size={14} />
              </button>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

function LinksField({
  links,
  onChange,
}: {
  links: { url: string; label: string }[];
  onChange: (links: { url: string; label: string }[]) => void;
}) {
  const [url, setUrl] = useState('');
  const [label, setLabel] = useState('');

  const handleAdd = () => {
    const trimmedUrl = url.trim();
    const trimmedLabel = label.trim();
    if (trimmedUrl) {
      onChange([...links, { url: trimmedUrl, label: trimmedLabel || trimmedUrl }]);
      setUrl('');
      setLabel('');
    }
  };

  const handleRemove = (idx: number) => {
    onChange(links.filter((_, i) => i !== idx));
  };

  return (
    <div>
      <label className="block text-sm font-medium text-text-secondary mb-2">
        Enlaces
      </label>
      <div className="flex gap-2 mb-2">
        <input
          type="url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://ejemplo.com"
          className="flex-1 px-3 py-2 bg-bg-tertiary border border-border-subtle rounded-lg text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent"
        />
        <input
          type="text"
          value={label}
          onChange={(e) => setLabel(e.target.value)}
          placeholder="Etiqueta (opcional)"
          className="flex-1 px-3 py-2 bg-bg-tertiary border border-border-subtle rounded-lg text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent"
        />
        <button
          type="button"
          onClick={handleAdd}
          className="px-3 py-2 bg-accent text-white rounded-lg hover:bg-accent-hover transition-colors"
        >
          Añadir
        </button>
      </div>
      {links.length > 0 && (
        <ul className="space-y-1">
          {links.map((link, idx) => (
            <li
              key={`${link.url}-${idx}`}
              className="flex items-center justify-between px-3 py-2 bg-bg-tertiary border border-border-subtle rounded text-sm"
            >
              <span className="text-accent truncate">
                {link.label || link.url}
              </span>
              <button
                type="button"
                onClick={() => handleRemove(idx)}
                className="text-text-muted hover:text-error ml-2"
              >
                <X size={14} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function EntryForm({ entry, onSave, onCancel }: EntryFormProps) {
  const isEditing = !!entry;

  const [formData, setFormData] = useState<Entry>(() => {
    if (entry) return { ...entry };
    return {
      id: generateId(new Date().toISOString().split('T')[0], 'nueva-entrada'),
      date: new Date().toISOString().split('T')[0],
      title: '',
      summary: '',
      body: '',
      category: 'learnings',
      tools: [],
      models: [],
      tags: [],
      rating: 3,
      status: 'draft',
      lessons: [],
      links: [],
    };
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const updateField = useCallback(<K extends keyof Entry>(field: K, value: Entry[K]) => {
    setFormData(prev => {
      const next = { ...prev, [field]: value };
      if (field === 'date' || field === 'title') {
        if (!isEditing) {
          next.id = generateId(String(next.date), String(next.title || 'nueva-entrada'));
        }
      }
      return next;
    });
    setErrors(prev => {
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }, [isEditing]);

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!formData.title.trim()) {
      newErrors.title = 'El título es obligatorio';
    }
    if (!formData.summary.trim()) {
      newErrors.summary = 'El resumen es obligatorio';
    }
    if (!formData.body.trim()) {
      newErrors.body = 'El contenido es obligatorio';
    }
    if (formData.tags.length === 0) {
      newErrors.tags = 'Añade al menos una etiqueta';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSave(formData);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-bg-secondary border border-border-subtle rounded-xl shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 bg-bg-secondary border-b border-border-subtle px-6 py-4 flex items-center justify-between rounded-t-xl">
          <h2 className="text-xl font-semibold text-text-primary">
            {isEditing ? 'Editar entrada' : 'Nueva entrada'}
          </h2>
          <button
            onClick={onCancel}
            className="text-text-muted hover:text-text-primary transition-colors"
            aria-label="Cerrar"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* ID (readonly) */}
          <div>
            <label htmlFor="entry-id" className="block text-sm font-medium text-text-secondary mb-2">
              ID
            </label>
            <input
              id="entry-id"
              type="text"
              value={formData.id}
              readOnly
              className="w-full px-3 py-2 bg-bg-primary border border-border-subtle rounded-lg text-text-muted cursor-not-allowed"
            />
          </div>

          {/* Date + Category */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="entry-date" className="block text-sm font-medium text-text-secondary mb-2">
                Fecha
              </label>
              <input
                id="entry-date"
                type="date"
                value={formData.date}
                onChange={(e) => updateField('date', e.target.value)}
                className="w-full px-3 py-2 bg-bg-tertiary border border-border-subtle rounded-lg text-text-primary focus:outline-none focus:border-accent"
              />
            </div>
            <div>
              <label htmlFor="entry-category" className="block text-sm font-medium text-text-secondary mb-2">
                Categoría
              </label>
              <select
                id="entry-category"
                value={formData.category}
                onChange={(e) => updateField('category', e.target.value as Category)}
                className="w-full px-3 py-2 bg-bg-tertiary border border-border-subtle rounded-lg text-text-primary focus:outline-none focus:border-accent"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Title */}
          <div>
            <label htmlFor="entry-title" className="block text-sm font-medium text-text-secondary mb-2">
              Título
            </label>
            <input
              id="entry-title"
              type="text"
              value={formData.title}
              onChange={(e) => updateField('title', e.target.value)}
              placeholder="Título descriptivo"
              className={`w-full px-3 py-2 bg-bg-tertiary border rounded-lg text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent ${errors.title ? 'border-error' : 'border-border-subtle'}`}
            />
            {errors.title && (
              <p className="mt-1 text-sm text-error">{errors.title}</p>
            )}
          </div>

          {/* Summary */}
          <div>
            <label htmlFor="entry-summary" className="block text-sm font-medium text-text-secondary mb-2">
              Resumen
            </label>
            <textarea
              id="entry-summary"
              value={formData.summary}
              onChange={(e) => updateField('summary', e.target.value)}
              placeholder="Resumen de 1-2 frases"
              rows={2}
              className={`w-full px-3 py-2 bg-bg-tertiary border rounded-lg text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent resize-none ${errors.summary ? 'border-error' : 'border-border-subtle'}`}
            />
            {errors.summary && (
              <p className="mt-1 text-sm text-error">{errors.summary}</p>
            )}
          </div>

          {/* Body */}
          <div>
            <label htmlFor="entry-body" className="block text-sm font-medium text-text-secondary mb-2">
              Contenido (Markdown)
            </label>
            <textarea
              id="entry-body"
              value={formData.body}
              onChange={(e) => updateField('body', e.target.value)}
              placeholder="Contenido en Markdown..."
              rows={8}
              className={`w-full px-3 py-2 bg-bg-tertiary border rounded-lg text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent resize-y font-mono text-sm ${errors.body ? 'border-error' : 'border-border-subtle'}`}
            />
            {errors.body && (
              <p className="mt-1 text-sm text-error">{errors.body}</p>
            )}
          </div>

          {/* Rating + Status */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="entry-rating" className="block text-sm font-medium text-text-secondary mb-2">
                Rating
              </label>
              <select
                id="entry-rating"
                value={formData.rating}
                onChange={(e) => updateField('rating', Number(e.target.value))}
                className="w-full px-3 py-2 bg-bg-tertiary border border-border-subtle rounded-lg text-text-primary focus:outline-none focus:border-accent"
              >
                {ratings.map(r => (
                  <option key={r} value={r}>{r} ★</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="entry-status" className="block text-sm font-medium text-text-secondary mb-2">
                Estado
              </label>
              <select
                id="entry-status"
                value={formData.status}
                onChange={(e) => updateField('status', e.target.value as Status)}
                className="w-full px-3 py-2 bg-bg-tertiary border border-border-subtle rounded-lg text-text-primary focus:outline-none focus:border-accent"
              >
                {statuses.map(s => (
                  <option key={s} value={s}>
                    {s === 'draft' ? 'Borrador' : s === 'published' ? 'Publicado' : 'Archivado'}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Tags */}
          <ArrayField
            label="Etiquetas *"
            values={formData.tags}
            onChange={(tags) => updateField('tags', tags)}
            placeholder="Añade una etiqueta y pulsa Enter"
          />
          {errors.tags && (
            <p className="text-sm text-error">{errors.tags}</p>
          )}

          {/* Tools */}
          <ArrayField
            label="Herramientas"
            values={formData.tools}
            onChange={(tools) => updateField('tools', tools)}
            placeholder="Vite, React, TypeScript..."
          />

          {/* Models */}
          <ArrayField
            label="Modelos"
            values={formData.models}
            onChange={(models) => updateField('models', models)}
            placeholder="GPT-4o, Claude 3..."
          />

          {/* Lessons */}
          <ArrayField
            label="Aprendizajes"
            values={formData.lessons}
            onChange={(lessons) => updateField('lessons', lessons)}
            placeholder="Lección clave aprendida..."
          />

          {/* Links */}
          <LinksField
            links={formData.links}
            onChange={(links) => updateField('links', links)}
          />

          {/* Actions */}
          <div className="sticky bottom-0 bg-bg-secondary border-t border-border-subtle pt-4 flex justify-end gap-3">
            <button
              type="button"
              onClick={onCancel}
              className="px-4 py-2 text-text-secondary hover:text-text-primary transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-accent text-white rounded-lg hover:bg-accent-hover transition-colors font-medium"
            >
              {isEditing ? 'Guardar cambios' : 'Crear entrada'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
