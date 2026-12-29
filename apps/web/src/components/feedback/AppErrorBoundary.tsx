import { Component, type ErrorInfo, type ReactNode } from 'react';

import { Button } from '@/components/ui/button';

interface AppErrorBoundaryProps {
  children: ReactNode;
}

interface AppErrorBoundaryState {
  hasError: boolean;
}

export class AppErrorBoundary extends Component<AppErrorBoundaryProps, AppErrorBoundaryState> {
  public override state: AppErrorBoundaryState = { hasError: false };

  public static getDerivedStateFromError(): AppErrorBoundaryState {
    return { hasError: true };
  }

  public override componentDidCatch(error: Error, info: ErrorInfo) {
    if (import.meta.env.DEV) {
      console.error('Application boundary caught an error.', error, info);
    }
  }

  public override render() {
    if (this.state.hasError) {
      return (
        <main className="grid min-h-screen place-items-center bg-[var(--color-surface-soft)] px-5">
          <section className="max-w-lg rounded-2xl border border-[var(--color-border)] bg-white p-8 text-center shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--color-brand-orange)]">
              Something went wrong
            </p>
            <h1 className="mt-3 text-3xl font-bold text-[var(--color-brand-green-dark)]">
              The page could not be displayed.
            </h1>
            <p className="mt-3 text-[var(--color-text-muted)]">
              Refresh the page to try again. No sensitive diagnostic details are shown here.
            </p>
            <Button className="mt-6" onClick={() => window.location.reload()}>
              Refresh page
            </Button>
          </section>
        </main>
      );
    }

    return this.props.children;
  }
}
