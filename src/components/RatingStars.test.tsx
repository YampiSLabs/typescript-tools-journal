import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { RatingStars } from './RatingStars';

describe('RatingStars', () => {
  it('renders correct number of filled stars', () => {
    render(<RatingStars rating={3} />);
    const filledStars = screen.getByLabelText('Rating: 3 de 5').textContent;
    const filledCount = (filledStars?.match(/★/g) || []).length;
    expect(filledCount).toBe(3);
  });

  it('renders correct number of empty stars', () => {
    render(<RatingStars rating={2} />);
    const stars = screen.getByLabelText('Rating: 2 de 5').textContent;
    const emptyCount = (stars?.match(/☆/g) || []).length;
    expect(emptyCount).toBe(3);
  });

  it('has aria-label for accessibility', () => {
    render(<RatingStars rating={4} />);
    expect(screen.getByLabelText('Rating: 4 de 5')).toBeInTheDocument();
  });

  it('works with different maxRating values', () => {
    render(<RatingStars rating={2} maxRating={10} />);
    expect(screen.getByLabelText('Rating: 2 de 10')).toBeInTheDocument();
    const stars = screen.getByLabelText('Rating: 2 de 10').textContent;
    const filledCount = (stars?.match(/★/g) || []).length;
    const emptyCount = (stars?.match(/☆/g) || []).length;
    expect(filledCount).toBe(2);
    expect(emptyCount).toBe(8);
  });

  it('renders all filled stars when rating equals maxRating', () => {
    render(<RatingStars rating={5} />);
    const stars = screen.getByLabelText('Rating: 5 de 5').textContent;
    const filledCount = (stars?.match(/★/g) || []).length;
    const emptyCount = (stars?.match(/☆/g) || []).length;
    expect(filledCount).toBe(5);
    expect(emptyCount).toBe(0);
  });

  it('renders all empty stars when rating is 0', () => {
    render(<RatingStars rating={0} />);
    const stars = screen.getByLabelText('Rating: 0 de 5').textContent;
    const filledCount = (stars?.match(/★/g) || []).length;
    const emptyCount = (stars?.match(/☆/g) || []).length;
    expect(filledCount).toBe(0);
    expect(emptyCount).toBe(5);
  });
});