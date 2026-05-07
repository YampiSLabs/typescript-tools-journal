import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FilterBar } from './FilterBar';
import type { Category, Status } from '../types/journal';

const categories: Category[] = ['models', 'agents', 'tools'];
const tags = ['react', 'typescript', 'vite'];

describe('FilterBar', () => {
  const defaultProps = {
    categories,
    tags,
    selectedTags: [] as string[],
    onCategoryChange: vi.fn(),
    onTagToggle: vi.fn(),
    onRatingChange: vi.fn(),
    onStatusChange: vi.fn(),
    onClearFilters: vi.fn(),
  };

  it('renders category select with all categories', () => {
    render(<FilterBar {...defaultProps} />);
    const select = screen.getByLabelText('Categoría');
    expect(select).toBeInTheDocument();
    expect(screen.getByText('Todas')).toBeInTheDocument();
    expect(screen.getByText('models')).toBeInTheDocument();
    expect(screen.getByText('agents')).toBeInTheDocument();
    expect(screen.getByText('tools')).toBeInTheDocument();
  });

  it('renders rating select', () => {
    render(<FilterBar {...defaultProps} />);
    expect(screen.getByLabelText('Rating mínimo')).toBeInTheDocument();
  });

  it('renders status select with all statuses', () => {
    render(<FilterBar {...defaultProps} />);
    const select = screen.getByLabelText('Status');
    expect(select).toBeInTheDocument();
    expect(screen.getByText('Todos')).toBeInTheDocument();
    expect(screen.getByText('Borrador')).toBeInTheDocument();
    expect(screen.getByText('Publicado')).toBeInTheDocument();
    expect(screen.getByText('Archivado')).toBeInTheDocument();
  });

  it('renders tags as TagBadge components', () => {
    render(<FilterBar {...defaultProps} />);
    expect(screen.getByText('react')).toBeInTheDocument();
    expect(screen.getByText('typescript')).toBeInTheDocument();
    expect(screen.getByText('vite')).toBeInTheDocument();
  });

  it('calls onCategoryChange when category is selected', () => {
    const handleCategoryChange = vi.fn();
    render(<FilterBar {...defaultProps} onCategoryChange={handleCategoryChange} />);
    fireEvent.change(screen.getByLabelText('Categoría'), { target: { value: 'models' } });
    expect(handleCategoryChange).toHaveBeenCalledWith('models');
  });

  it('calls onCategoryChange with undefined when "Todas" is selected', () => {
    const handleCategoryChange = vi.fn();
    render(<FilterBar {...defaultProps} onCategoryChange={handleCategoryChange} />);
    fireEvent.change(screen.getByLabelText('Categoría'), { target: { value: '' } });
    expect(handleCategoryChange).toHaveBeenCalledWith(undefined);
  });

  it('calls onRatingChange when rating is selected', () => {
    const handleRatingChange = vi.fn();
    render(<FilterBar {...defaultProps} onRatingChange={handleRatingChange} />);
    fireEvent.change(screen.getByLabelText('Rating mínimo'), { target: { value: '3' } });
    expect(handleRatingChange).toHaveBeenCalledWith(3);
  });

  it('calls onRatingChange with undefined when "Cualquiera" is selected', () => {
    const handleRatingChange = vi.fn();
    render(<FilterBar {...defaultProps} onRatingChange={handleRatingChange} />);
    fireEvent.change(screen.getByLabelText('Rating mínimo'), { target: { value: '' } });
    expect(handleRatingChange).toHaveBeenCalledWith(undefined);
  });

  it('calls onStatusChange when status is selected', () => {
    const handleStatusChange = vi.fn();
    render(<FilterBar {...defaultProps} onStatusChange={handleStatusChange} />);
    fireEvent.change(screen.getByLabelText('Status'), { target: { value: 'published' } });
    expect(handleStatusChange).toHaveBeenCalledWith('published');
  });

  it('calls onTagToggle when a tag is clicked', () => {
    const handleTagToggle = vi.fn();
    render(<FilterBar {...defaultProps} onTagToggle={handleTagToggle} />);
    fireEvent.click(screen.getByText('react'));
    expect(handleTagToggle).toHaveBeenCalledWith('react');
  });

  it('does not show active filters section when no filters are active', () => {
    render(<FilterBar {...defaultProps} />);
    expect(screen.queryByText('Filtros activos:')).not.toBeInTheDocument();
  });

  it('shows active filters section when category is selected', () => {
    render(<FilterBar {...defaultProps} selectedCategory="models" />);
    expect(screen.getByText('Filtros activos:')).toBeInTheDocument();
    expect(screen.getByText(/Categoría: models/)).toBeInTheDocument();
  });

  it('shows active filters section when rating is selected', () => {
    render(<FilterBar {...defaultProps} selectedRating={4} />);
    expect(screen.getByText(/Rating: 4★/)).toBeInTheDocument();
  });

  it('shows active filters section when status is selected', () => {
    render(<FilterBar {...defaultProps} selectedStatus={'published' as Status} />);
    expect(screen.getByText(/Status: published/)).toBeInTheDocument();
  });

  it('shows active filters section when tags are selected', () => {
    render(<FilterBar {...defaultProps} selectedTags={['react']} />);
    expect(screen.getByText(/Tag: react/)).toBeInTheDocument();
  });

  it('calls onClearFilters when clear button is clicked', () => {
    const handleClearFilters = vi.fn();
    render(<FilterBar {...defaultProps} selectedCategory="models" onClearFilters={handleClearFilters} />);
    fireEvent.click(screen.getByText('Limpiar filtros'));
    expect(handleClearFilters).toHaveBeenCalledTimes(1);
  });

  it('removes category filter when its close button is clicked', () => {
    const handleCategoryChange = vi.fn();
    render(<FilterBar {...defaultProps} selectedCategory="models" onCategoryChange={handleCategoryChange} />);
    // The ✕ button inside the category filter span
    const filterSpan = screen.getByText(/Categoría: models/).closest('span');
    const closeButton = filterSpan?.querySelector('button');
    expect(closeButton).toBeInTheDocument();
    fireEvent.click(closeButton!);
    expect(handleCategoryChange).toHaveBeenCalledWith(undefined);
  });

  it('removes tag filter when its close button is clicked', () => {
    const handleTagToggle = vi.fn();
    render(<FilterBar {...defaultProps} selectedTags={['react']} onTagToggle={handleTagToggle} />);
    const filterSpan = screen.getByText(/Tag: react/).closest('span');
    const closeButton = filterSpan?.querySelector('button');
    expect(closeButton).toBeInTheDocument();
    fireEvent.click(closeButton!);
    expect(handleTagToggle).toHaveBeenCalledWith('react');
  });
});