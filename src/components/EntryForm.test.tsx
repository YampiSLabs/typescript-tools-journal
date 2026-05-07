import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { EntryForm } from './EntryForm';
import type { Entry } from '../types/journal';

const mockEntry: Entry = {
  id: '2024-01-15-test-entry',
  date: '2024-01-15',
  title: 'Entrada de prueba',
  summary: 'Un resumen de prueba',
  body: 'Contenido de prueba',
  category: 'models',
  tools: ['Vite'],
  models: ['GPT-4o'],
  tags: ['react', 'typescript'],
  rating: 4,
  status: 'published',
  lessons: ['Aprendizaje 1'],
  links: [{ url: 'https://example.com', label: 'Ejemplo' }],
};

describe('EntryForm', () => {
  const handleSave = vi.fn();
  const handleCancel = vi.fn();

  beforeEach(() => {
    handleSave.mockClear();
    handleCancel.mockClear();
  });

  describe('creation mode', () => {
    beforeEach(() => {
      render(<EntryForm onSave={handleSave} onCancel={handleCancel} />);
    });

    it('renders creation title', () => {
      expect(screen.getByText('Nueva entrada')).toBeInTheDocument();
    });

    it('renders all form fields', () => {
      expect(screen.getByLabelText('ID')).toBeInTheDocument();
      expect(screen.getByLabelText('Fecha')).toBeInTheDocument();
      expect(screen.getByLabelText('Categoría')).toBeInTheDocument();
      expect(screen.getByLabelText('Título')).toBeInTheDocument();
      expect(screen.getByLabelText('Resumen')).toBeInTheDocument();
      expect(screen.getByLabelText('Contenido (Markdown)')).toBeInTheDocument();
      expect(screen.getByLabelText('Rating')).toBeInTheDocument();
      expect(screen.getByLabelText('Estado')).toBeInTheDocument();
    });

    it('has empty title by default', () => {
      expect(screen.getByLabelText('Título')).toHaveValue('');
    });

    it('calls onCancel when cancel clicked', () => {
      fireEvent.click(screen.getByText('Cancelar'));
      expect(handleCancel).toHaveBeenCalledTimes(1);
    });

    it('calls onCancel when close button clicked', () => {
      fireEvent.click(screen.getByLabelText('Cerrar'));
      expect(handleCancel).toHaveBeenCalledTimes(1);
    });
  });

  describe('edit mode', () => {
    beforeEach(() => {
      render(<EntryForm entry={mockEntry} onSave={handleSave} onCancel={handleCancel} />);
    });

    it('renders edit title', () => {
      expect(screen.getByText('Editar entrada')).toBeInTheDocument();
    });

    it('populates fields with entry data', () => {
      expect(screen.getByLabelText('Título')).toHaveValue('Entrada de prueba');
      expect(screen.getByLabelText('Resumen')).toHaveValue('Un resumen de prueba');
      expect(screen.getByLabelText('Contenido (Markdown)')).toHaveValue('Contenido de prueba');
    });

    it('shows entry id as readonly', () => {
      const idInput = screen.getByLabelText('ID');
      expect(idInput).toHaveValue('2024-01-15-test-entry');
      expect(idInput).toHaveAttribute('readonly');
    });
  });

  describe('validation', () => {
    beforeEach(() => {
      render(<EntryForm onSave={handleSave} onCancel={handleCancel} />);
    });

    it('shows error when title is empty', () => {
      fireEvent.click(screen.getByText('Crear entrada'));
      expect(screen.getByText('El título es obligatorio')).toBeInTheDocument();
      expect(handleSave).not.toHaveBeenCalled();
    });

    it('shows error when summary is empty', () => {
      fireEvent.change(screen.getByLabelText('Título'), { target: { value: 'Título' } });
      fireEvent.click(screen.getByText('Crear entrada'));
      expect(screen.getByText('El resumen es obligatorio')).toBeInTheDocument();
      expect(handleSave).not.toHaveBeenCalled();
    });

    it('shows error when body is empty', () => {
      fireEvent.change(screen.getByLabelText('Título'), { target: { value: 'Título' } });
      fireEvent.change(screen.getByLabelText('Resumen'), { target: { value: 'Resumen' } });
      fireEvent.click(screen.getByText('Crear entrada'));
      expect(screen.getByText('El contenido es obligatorio')).toBeInTheDocument();
      expect(handleSave).not.toHaveBeenCalled();
    });

    it('shows error when no tags added', () => {
      fireEvent.change(screen.getByLabelText('Título'), { target: { value: 'Título' } });
      fireEvent.change(screen.getByLabelText('Resumen'), { target: { value: 'Resumen' } });
      fireEvent.change(screen.getByLabelText('Contenido (Markdown)'), { target: { value: 'Body' } });
      fireEvent.click(screen.getByText('Crear entrada'));
      expect(screen.getByText('Añade al menos una etiqueta')).toBeInTheDocument();
      expect(handleSave).not.toHaveBeenCalled();
    });
  });

  describe('saving valid entry', () => {
    beforeEach(() => {
      render(<EntryForm onSave={handleSave} onCancel={handleCancel} />);
    });

    it('calls onSave with entry data when valid', () => {
      fireEvent.change(screen.getByLabelText('Título'), { target: { value: 'Nueva entrada' } });
      fireEvent.change(screen.getByLabelText('Resumen'), { target: { value: 'Un resumen' } });
      fireEvent.change(screen.getByLabelText('Contenido (Markdown)'), { target: { value: 'Contenido' } });

      // Add a tag
      const tagInput = screen.getByPlaceholderText('Añade una etiqueta y pulsa Enter');
      fireEvent.change(tagInput, { target: { value: 'test-tag' } });
      fireEvent.click(screen.getAllByText('Añadir')[0]);

      fireEvent.click(screen.getByText('Crear entrada'));

      expect(handleSave).toHaveBeenCalledTimes(1);
      const savedEntry = handleSave.mock.calls[0][0] as Entry;
      expect(savedEntry.title).toBe('Nueva entrada');
      expect(savedEntry.summary).toBe('Un resumen');
      expect(savedEntry.body).toBe('Contenido');
      expect(savedEntry.tags).toContain('test-tag');
    });
  });

  describe('array fields', () => {
    beforeEach(() => {
      render(<EntryForm onSave={handleSave} onCancel={handleCancel} />);
    });

    it('can add and remove tags', () => {
      const tagInput = screen.getByPlaceholderText('Añade una etiqueta y pulsa Enter');
      fireEvent.change(tagInput, { target: { value: 'react' } });
      fireEvent.click(screen.getAllByText('Añadir')[0]);

      expect(screen.getByText('react')).toBeInTheDocument();

      fireEvent.click(screen.getByText('react').querySelector('button')!);
      expect(screen.queryByText('react')).not.toBeInTheDocument();
    });

    it('does not add duplicate tags', () => {
      const tagInput = screen.getByPlaceholderText('Añade una etiqueta y pulsa Enter');
      fireEvent.change(tagInput, { target: { value: 'react' } });
      fireEvent.click(screen.getAllByText('Añadir')[0]);
      fireEvent.change(tagInput, { target: { value: 'react' } });
      fireEvent.click(screen.getAllByText('Añadir')[0]);

      const tags = screen.getAllByText('react');
      expect(tags).toHaveLength(1);
    });

    it('can add tag with Enter key', () => {
      const tagInput = screen.getByPlaceholderText('Añade una etiqueta y pulsa Enter');
      fireEvent.change(tagInput, { target: { value: 'enter-tag' } });
      fireEvent.keyDown(tagInput, { key: 'Enter' });

      expect(screen.getByText('enter-tag')).toBeInTheDocument();
    });
  });

  describe('links', () => {
    beforeEach(() => {
      render(<EntryForm onSave={handleSave} onCancel={handleCancel} />);
    });

    it('can add and remove links', () => {
      const urlInput = screen.getByPlaceholderText('https://ejemplo.com');
      const labelInput = screen.getByPlaceholderText('Etiqueta (opcional)');

      fireEvent.change(urlInput, { target: { value: 'https://example.com' } });
      fireEvent.change(labelInput, { target: { value: 'Ejemplo' } });
      fireEvent.click(screen.getAllByText('Añadir')[screen.getAllByText('Añadir').length - 1]);

      expect(screen.getByText('Ejemplo')).toBeInTheDocument();

      // Find and click remove button on the link row
      const linkRow = screen.getByText('Ejemplo').closest('li');
      const removeBtn = linkRow?.querySelector('button');
      if (removeBtn) {
        fireEvent.click(removeBtn);
      }
      expect(screen.queryByText('Ejemplo')).not.toBeInTheDocument();
    });

    it('uses url as label when label empty', () => {
      const urlInput = screen.getByPlaceholderText('https://ejemplo.com');
      fireEvent.change(urlInput, { target: { value: 'https://example.com' } });
      fireEvent.click(screen.getAllByText('Añadir')[screen.getAllByText('Añadir').length - 1]);

      expect(screen.getByText('https://example.com')).toBeInTheDocument();
    });
  });
});
