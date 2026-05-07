import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { EmptyState } from './EmptyState';

describe('EmptyState', () => {
  it('renders the emoji', () => {
    render(<EmptyState />);
    expect(screen.getByText('📝')).toBeInTheDocument();
  });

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
});