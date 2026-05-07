import { Component, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Error caught by ErrorBoundary:', error, errorInfo);
  }

  handleRetry = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center min-h-screen p-8 text-center">
          <span className="text-4xl mb-4">⚠️</span>
          <h2 className="text-xl font-semibold text-text-primary mb-2">
            Algo salió mal al cargar el journal
          </h2>
          <p className="text-text-secondary mb-6 max-w-md">
            Ha ocurrido un error inesperado. Por favor, recarga la página para intentarlo de nuevo.
          </p>
          {import.meta.env.DEV && this.state.error && (
            <pre className="text-left text-xs text-error bg-bg-secondary p-4 rounded mb-4 overflow-auto max-w-full">
              {this.state.error.stack}
            </pre>
          )}
          <button
            onClick={this.handleRetry}
            className="px-4 py-2 bg-accent hover:bg-accent-hover text-white rounded transition-colors"
          >
            Reintentar
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}