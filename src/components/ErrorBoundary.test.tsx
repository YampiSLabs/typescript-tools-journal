import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ErrorBoundary } from './ErrorBoundary';

// Component that always throws for testing
function ThrowingComponent(): never {
  throw new Error('Test error message');
}

// Component that renders normally
function NormalComponent(): JSX.Element {
  return <div>Normal content</div>;
}

describe('ErrorBoundary', () => {
  // Suppress console.error for expected errors in tests
  const originalConsoleError = console.error;
  beforeEach(() => {
    console.error = vi.fn();
  });
  afterEach(() => {
    console.error = originalConsoleError;
  });

  it('renders children when no error', () => {
    render(
      <ErrorBoundary>
        <NormalComponent />
      </ErrorBoundary>
    );
    expect(screen.getByText('Normal content')).toBeInTheDocument();
  });

  it('catches errors and shows fallback UI', () => {
    render(
      <ErrorBoundary>
        <ThrowingComponent />
      </ErrorBoundary>
    );
    expect(screen.getByText('Algo salió mal al cargar el journal')).toBeInTheDocument();
  });

  it('shows retry button', () => {
    render(
      <ErrorBoundary>
        <ThrowingComponent />
      </ErrorBoundary>
    );
    expect(screen.getByText('Reintentar')).toBeInTheDocument();
  });

  it('shows error stack in dev mode', () => {
    const originalDev = import.meta.env.DEV;
    // Simulate dev mode
    Object.defineProperty(import.meta, 'env', {
      value: { DEV: true },
      configurable: true,
    });

    render(
      <ErrorBoundary>
        <ThrowingComponent />
      </ErrorBoundary>
    );

    // In dev mode, error stack should be visible
    const errorPre = document.querySelector('pre');
    expect(errorPre).toBeInTheDocument();
    expect(errorPre?.textContent).toContain('Test error message');

    // Restore
    if (originalDev !== undefined) {
      Object.defineProperty(import.meta, 'env', {
        value: { DEV: originalDev },
        configurable: true,
      });
    }
  });
});