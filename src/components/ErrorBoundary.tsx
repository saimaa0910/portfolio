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

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Portfolio render error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#F7F7FA] px-6 text-center text-[#0A0A0D] dark:bg-black dark:text-[#F0F0FA]">
          <p className="font-mono text-xs uppercase tracking-[0.2em] opacity-60">
            APPLICATION RECOVERY
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold uppercase tracking-[0.04em]">
            SOMETHING WENT WRONG
          </h1>
          <p className="mt-2 max-w-md text-sm opacity-75">
            An unexpected display error occurred. Reload the page to restore the portfolio view.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="spacex-pill-btn mt-6"
          >
            RELOAD PAGE
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
