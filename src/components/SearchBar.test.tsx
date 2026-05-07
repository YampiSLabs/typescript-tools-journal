import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SearchBar } from './SearchBar';

describe('SearchBar', () => {
  it('renders an input with the given value', () => {
    render(<SearchBar value="react" onChange={() => {}} />);
    const input = screen.getByPlaceholderText('Buscar por título, resumen o etiqueta...');
    expect(input).toHaveValue('react');
  });

  it('renders with default placeholder', () => {
    render(<SearchBar value="" onChange={() => {}} />);
    expect(screen.getByPlaceholderText('Buscar por título, resumen o etiqueta...')).toBeInTheDocument();
  });

  it('renders with custom placeholder', () => {
    render(<SearchBar value="" onChange={() => {}} placeholder="Buscar..." />);
    expect(screen.getByPlaceholderText('Buscar...')).toBeInTheDocument();
  });

  it('calls onChange when typing', () => {
    const handleChange = vi.fn();
    render(<SearchBar value="" onChange={handleChange} />);
    const input = screen.getByPlaceholderText('Buscar por título, resumen o etiqueta...');
    fireEvent.change(input, { target: { value: 'typescript' } });
    expect(handleChange).toHaveBeenCalledWith('typescript');
  });

  it('shows clear button when value is not empty', () => {
    render(<SearchBar value="react" onChange={() => {}} />);
    expect(screen.getByLabelText('Limpiar búsqueda')).toBeInTheDocument();
  });

  it('does not show clear button when value is empty', () => {
    render(<SearchBar value="" onChange={() => {}} />);
    expect(screen.queryByLabelText('Limpiar búsqueda')).not.toBeInTheDocument();
  });

  it('clears value when clear button is clicked', () => {
    const handleChange = vi.fn();
    render(<SearchBar value="react" onChange={handleChange} />);
    fireEvent.click(screen.getByLabelText('Limpiar búsqueda'));
    expect(handleChange).toHaveBeenCalledWith('');
  });

  it('has role="search" on the container', () => {
    const { container } = render(<SearchBar value="" onChange={() => {}} />);
    expect(container.querySelector('[role="search"]')).toBeInTheDocument();
  });

  it('renders the search icon', () => {
    const { container } = render(<SearchBar value="" onChange={() => {}} />);
    expect(container.querySelector('.lucide-search')).toBeInTheDocument();
  });
});