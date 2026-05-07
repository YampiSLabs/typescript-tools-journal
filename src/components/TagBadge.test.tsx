import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { TagBadge } from './TagBadge';

describe('TagBadge', () => {
  it('renders the tag text', () => {
    render(<TagBadge tag="react" />);
    expect(screen.getByText('react')).toBeInTheDocument();
  });

  it('applies active classes when isActive is true', () => {
    render(<TagBadge tag="react" isActive />);
    const badge = screen.getByText('react');
    expect(badge).toHaveClass('bg-accent');
    expect(badge).toHaveClass('text-white');
  });

  it('applies inactive classes when isActive is false', () => {
    render(<TagBadge tag="react" isActive={false} />);
    const badge = screen.getByText('react');
    expect(badge).toHaveClass('bg-bg-tertiary');
    expect(badge).toHaveClass('text-text-secondary');
  });

  it('defaults to inactive when isActive is not provided', () => {
    render(<TagBadge tag="react" />);
    const badge = screen.getByText('react');
    expect(badge).toHaveClass('bg-bg-tertiary');
  });

  it('calls onClick when clicked', () => {
    const handleClick = vi.fn();
    render(<TagBadge tag="react" onClick={handleClick} />);
    fireEvent.click(screen.getByText('react'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('has cursor-pointer class', () => {
    render(<TagBadge tag="react" />);
    expect(screen.getByText('react')).toHaveClass('cursor-pointer');
  });
});