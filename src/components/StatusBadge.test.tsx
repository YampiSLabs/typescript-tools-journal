import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { StatusBadge } from './StatusBadge';
import type { Status } from '../types/journal';

describe('StatusBadge', () => {
  it('renders correct label for draft status', () => {
    render(<StatusBadge status={'draft' as Status} />);
    expect(screen.getByText('Borrador')).toBeInTheDocument();
  });

  it('renders correct label for published status', () => {
    render(<StatusBadge status="published" />);
    expect(screen.getByText('Publicado')).toBeInTheDocument();
  });

  it('renders correct label for archived status', () => {
    render(<StatusBadge status="archived" />);
    expect(screen.getByText('Archivado')).toBeInTheDocument();
  });

  it('has correct color dot for draft status', () => {
    render(<StatusBadge status="draft" />);
    const dot = document.querySelector('.bg-warning');
    expect(dot).toBeInTheDocument();
  });

  it('has correct color dot for published status', () => {
    render(<StatusBadge status="published" />);
    const dot = document.querySelector('.bg-success');
    expect(dot).toBeInTheDocument();
  });

  it('has correct color dot for archived status', () => {
    render(<StatusBadge status="archived" />);
    const dot = document.querySelector('.bg-error');
    expect(dot).toBeInTheDocument();
  });

  it('has correct text color for draft status', () => {
    render(<StatusBadge status="draft" />);
    const badge = screen.getByText('Borrador');
    expect(badge).toHaveClass('text-warning');
  });

  it('has correct text color for published status', () => {
    render(<StatusBadge status="published" />);
    const badge = screen.getByText('Publicado');
    expect(badge).toHaveClass('text-success');
  });

  it('has correct text color for archived status', () => {
    render(<StatusBadge status="archived" />);
    const badge = screen.getByText('Archivado');
    expect(badge).toHaveClass('text-error');
  });
});