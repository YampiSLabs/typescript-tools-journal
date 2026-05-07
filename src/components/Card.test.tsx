import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Card } from './Card';
import type { Entry } from '../types/journal';

const mockEntry: Entry = {
  id: '2024-01-15-test-entry',
  date: '2024-01-15',
  title: 'Entrada de prueba',
  summary: 'Un resumen de prueba para la entrada',
  body: 'Contenido detallado de la entrada de prueba',
  category: 'models',
  tools: ['Vite'],
  models: ['GPT-4o'],
  tags: ['react', 'typescript'],
  rating: 4,
  status: 'published',
  lessons: ['Aprendizaje 1', 'Aprendizaje 2'],
  links: [
    { url: 'https://example.com', label: 'Ejemplo' },
    { url: 'https://example.org', label: 'Otro enlace' },
  ],
};

const minimalEntry: Entry = {
  id: '2024-02-01-minimal',
  date: '2024-02-01',
  title: 'Entrada mínima',
  summary: 'Resumen mínimo',
  body: 'Cuerpo mínimo',
  category: 'tools',
  tools: [],
  models: [],
  tags: ['vite'],
  rating: 3,
  status: 'draft',
  lessons: [],
  links: [],
};

describe('Card', () => {
  it('renders the entry title', () => {
    render(<Card entry={mockEntry} />);
    expect(screen.getByText('Entrada de prueba')).toBeInTheDocument();
  });

  it('renders the formatted date in Spanish locale', () => {
    render(<Card entry={mockEntry} />);
    expect(screen.getByText(/15 de enero de 2024/i)).toBeInTheDocument();
  });

  it('renders the summary', () => {
    render(<Card entry={mockEntry} />);
    expect(screen.getByText('Un resumen de prueba para la entrada')).toBeInTheDocument();
  });

  it('renders tags as TagBadge components', () => {
    render(<Card entry={mockEntry} />);
    expect(screen.getByText('react')).toBeInTheDocument();
    expect(screen.getByText('typescript')).toBeInTheDocument();
  });

  it('renders the StatusBadge', () => {
    render(<Card entry={mockEntry} />);
    expect(screen.getByText('Publicado')).toBeInTheDocument();
  });

  it('renders the RatingStars', () => {
    render(<Card entry={mockEntry} />);
    expect(screen.getByLabelText('Rating: 4 de 5')).toBeInTheDocument();
  });

  it('does not show expanded content by default', () => {
    render(<Card entry={mockEntry} />);
    expect(screen.queryByText('Contenido detallado de la entrada de prueba')).not.toBeInTheDocument();
    expect(screen.queryByText('Aprendizajes clave:')).not.toBeInTheDocument();
    expect(screen.queryByText('Enlaces relacionados:')).not.toBeInTheDocument();
  });

  it('shows expand hint text when collapsed', () => {
    render(<Card entry={mockEntry} />);
    expect(screen.getByText('Click para expandir')).toBeInTheDocument();
  });

  it('expands to show body when clicked', () => {
    render(<Card entry={mockEntry} />);
    fireEvent.click(screen.getByText('Entrada de prueba'));
    expect(screen.getByText('Contenido detallado de la entrada de prueba')).toBeInTheDocument();
  });

  it('shows collapse hint text when expanded', () => {
    render(<Card entry={mockEntry} />);
    fireEvent.click(screen.getByText('Entrada de prueba'));
    expect(screen.getByText('Click para colapsar')).toBeInTheDocument();
  });

  it('collapses when clicked again', () => {
    render(<Card entry={mockEntry} />);
    fireEvent.click(screen.getByText('Entrada de prueba')); // expand
    expect(screen.getByText('Contenido detallado de la entrada de prueba')).toBeInTheDocument();
    fireEvent.click(screen.getByText('Entrada de prueba')); // collapse
    expect(screen.queryByText('Contenido detallado de la entrada de prueba')).not.toBeInTheDocument();
  });

  it('shows lessons when expanded and entry has lessons', () => {
    render(<Card entry={mockEntry} />);
    fireEvent.click(screen.getByText('Entrada de prueba'));
    expect(screen.getByText('Aprendizajes clave:')).toBeInTheDocument();
    expect(screen.getByText('Aprendizaje 1')).toBeInTheDocument();
    expect(screen.getByText('Aprendizaje 2')).toBeInTheDocument();
  });

  it('does not show lessons section when entry has no lessons', () => {
    render(<Card entry={minimalEntry} />);
    fireEvent.click(screen.getByText('Entrada mínima'));
    expect(screen.queryByText('Aprendizajes clave:')).not.toBeInTheDocument();
  });

  it('shows links when expanded and entry has links', () => {
    render(<Card entry={mockEntry} />);
    fireEvent.click(screen.getByText('Entrada de prueba'));
    expect(screen.getByText('Enlaces relacionados:')).toBeInTheDocument();
    expect(screen.getByText('Ejemplo')).toBeInTheDocument();
    expect(screen.getByText('Otro enlace')).toBeInTheDocument();
  });

  it('does not show links section when entry has no links', () => {
    render(<Card entry={minimalEntry} />);
    fireEvent.click(screen.getByText('Entrada mínima'));
    expect(screen.queryByText('Enlaces relacionados:')).not.toBeInTheDocument();
  });

  it('calls onTagClick when a tag is clicked (not the card)', () => {
    const handleTagClick = vi.fn();
    render(<Card entry={mockEntry} onTagClick={handleTagClick} />);
    fireEvent.click(screen.getByText('react'));
    expect(handleTagClick).toHaveBeenCalledWith('react');
  });

  it('does not propagate tag click to card toggle', () => {
    const handleTagClick = vi.fn();
    render(<Card entry={mockEntry} onTagClick={handleTagClick} />);
    fireEvent.click(screen.getByText('react'));
    expect(screen.queryByText('Contenido detallado de la entrada de prueba')).not.toBeInTheDocument();
  });

  it('renders link with correct href', () => {
    render(<Card entry={mockEntry} />);
    fireEvent.click(screen.getByText('Entrada de prueba'));
    const link = screen.getByText('Ejemplo').closest('a');
    expect(link).toHaveAttribute('href', 'https://example.com');
  });

  it('renders link with target blank and rel noopener', () => {
    render(<Card entry={mockEntry} />);
    fireEvent.click(screen.getByText('Entrada de prueba'));
    const link = screen.getByText('Ejemplo').closest('a');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('renders an article element', () => {
    const { container } = render(<Card entry={mockEntry} />);
    expect(container.querySelector('article')).toBeInTheDocument();
  });

  describe('CRUD actions', () => {
    it('does not show edit/delete buttons when callbacks not provided', () => {
      render(<Card entry={mockEntry} />);
      expect(screen.queryByLabelText('Editar entrada')).not.toBeInTheDocument();
      expect(screen.queryByLabelText('Eliminar entrada')).not.toBeInTheDocument();
    });

    it('shows edit button when onEdit provided', () => {
      const handleEdit = vi.fn();
      render(<Card entry={mockEntry} onEdit={handleEdit} />);
      expect(screen.getByLabelText('Editar entrada')).toBeInTheDocument();
    });

    it('shows delete button when onDelete provided', () => {
      const handleDelete = vi.fn();
      render(<Card entry={mockEntry} onDelete={handleDelete} />);
      expect(screen.getByLabelText('Eliminar entrada')).toBeInTheDocument();
    });

    it('calls onEdit when edit button clicked', () => {
      const handleEdit = vi.fn();
      render(<Card entry={mockEntry} onEdit={handleEdit} />);
      fireEvent.click(screen.getByLabelText('Editar entrada'));
      expect(handleEdit).toHaveBeenCalledWith(mockEntry);
    });

    it('does not expand card when edit button clicked', () => {
      const handleEdit = vi.fn();
      render(<Card entry={mockEntry} onEdit={handleEdit} />);
      fireEvent.click(screen.getByLabelText('Editar entrada'));
      expect(screen.queryByText('Contenido detallado de la entrada de prueba')).not.toBeInTheDocument();
    });

    it('shows confirmation overlay when delete button clicked', () => {
      const handleDelete = vi.fn();
      render(<Card entry={mockEntry} onDelete={handleDelete} />);
      fireEvent.click(screen.getByLabelText('Eliminar entrada'));
      expect(screen.getByText('¿Eliminar esta entrada?')).toBeInTheDocument();
      // The title appears in the confirmation overlay
      const confirmationOverlay = screen.getByText('¿Eliminar esta entrada?').parentElement;
      expect(confirmationOverlay?.textContent).toContain('Entrada de prueba');
    });

    it('calls onDelete when delete confirmed', () => {
      const handleDelete = vi.fn();
      render(<Card entry={mockEntry} onDelete={handleDelete} />);
      fireEvent.click(screen.getByLabelText('Eliminar entrada'));
      fireEvent.click(screen.getByText('Eliminar'));
      expect(handleDelete).toHaveBeenCalledWith(mockEntry.id);
    });

    it('does not call onDelete when delete cancelled', () => {
      const handleDelete = vi.fn();
      render(<Card entry={mockEntry} onDelete={handleDelete} />);
      fireEvent.click(screen.getByLabelText('Eliminar entrada'));
      fireEvent.click(screen.getByText('Cancelar'));
      expect(handleDelete).not.toHaveBeenCalled();
    });
  });
});
