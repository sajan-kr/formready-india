import { AlertTriangle, RotateCcw } from 'lucide-react';
import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    // Log concise diagnostic message only — never user document contents
    console.error('Application boundary caught error:', error.name, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="mx-auto flex min-h-[60vh] max-w-lg flex-col items-center justify-center px-4 py-16 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-700">
            <AlertTriangle className="h-6 w-6" aria-hidden="true" />
          </div>
          <h1 className="mt-5 font-display text-2xl font-bold text-[#142B4A]">
            Something went wrong
          </h1>
          <p className="mt-2 text-sm text-[#64748B]">
            This view encountered an unexpected error. Your files stay in your browser and were not uploaded.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#142B4A] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0D1D33]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Reload page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
