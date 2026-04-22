'use client';

export interface LoadingSpinnerProps {
  message?: string;
  fullscreen?: boolean;
}

/** Renders an animated spinner with an optional message, supporting both inline and fullscreen modes. */
export function LoadingSpinner({
  message,
  fullscreen = false,
}: LoadingSpinnerProps) {
  const spinnerContent = (
    <div className="flex flex-col items-center justify-center gap-4">
      {/* Animated Spinner */}
      <div
        className="w-12 h-12 border-4 border-border border-t-primary rounded-full animate-spin"
        role="status"
        aria-label={message || 'Loading'}
      />

      {/* Optional message */}
      {message && (
        <p className="text-text-muted dark:text-text-muted-dark text-sm font-medium">
          {message}
        </p>
      )}
    </div>
  );

  if (fullscreen) {
    return (
      <div
        className="fixed inset-0 bg-black/50 dark:bg-black/70 flex items-center justify-center z-50"
        role="alert"
        aria-label={message ? `Loading: ${message}` : 'Loading'}
      >
        <div className="bg-surface dark:bg-surface-dark rounded-default p-8 shadow-lg">
          {spinnerContent}
        </div>
      </div>
    );
  }

  return (
    <div
      className="flex items-center justify-center py-8"
      role="status"
      aria-label={message || 'Loading'}
    >
      {spinnerContent}
    </div>
  );
}
