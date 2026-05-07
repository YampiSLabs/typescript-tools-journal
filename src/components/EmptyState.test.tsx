import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { EmptyState } from './EmptyState';

describe('EmptyState', () => {
  it('renders the title', () => {
    render(<EmptyState />);
    expect(screen.getByText('No hay entradas que mostrar')).toBeInTheDocument();
  });

  it('shows default message when hasFilters is false', () => {
    render(<EmptyState hasFilters={false} />);
    expect(screen.getByText(/Añade entradas a src\/data\/entries\.json/)).toBeInTheDocument();
  });

  it('shows filter message when hasFilters is true', () => {
    render(<EmptyState hasFilters />);
    expect(screen.getByText(/Prueba a limpiar los filtros/)).toBeInTheDocument();
  });

  it('defaults to hasFilters false', () => {
    render(<EmptyState />);
    expect(screen.getByText(/Añade entradas a src\/data\/entries\.json/)).toBeInTheDocument();
  });

  it('shows create button when onCreate provided and no filters', () => {
    const handleCreate = vi.fn();
    render(<EmptyState hasFilters={false} onCreate={handleCreate} />);
    expect(screen.getByText('Crear primera entrada')).toBeInTheDocument();
  });

  it('does not show create button when hasFilters is true', () => {
    const handleCreate = vi.fn();
    render(<EmptyState hasFilters onCreate={handleCreate} />);
    expect(screen.queryByText('Crear primera entrada')).not.toBeInTheDocument();
  });

  it('does not show create button when onCreate not provided', () => {
    render(<EmptyState hasFilters={false} />);
    expect(screen.queryByText('Crear primera entrada')).not.toBeInTheDocument();
  });

  it('calls onCreate when create button clicked', () => {
    const handleCreate = vi.fn();
    render(<EmptyState hasFilters={false} onCreate={handleCreate} />);
    fireEvent.click(screen.getByText('Crear primera entrada'));
    expect(handleCreate).toHaveBeenCalledTimes(1);
  });
});
