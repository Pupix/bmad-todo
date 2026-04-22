'use client';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="text-center max-w-md">
        <h2 className="text-2xl font-bold text-text dark:text-text-dark mb-4">
          Something went wrong
        </h2>
        <p className="text-text-muted dark:text-text-muted-dark mb-6">
          {error.message || 'An unexpected error occurred.'}
        </p>
        <button
          onClick={reset}
          className="px-6 py-2 bg-primary hover:bg-primary-hover text-white font-medium rounded-default transition-colors focus:outline-none focus:ring-2 focus:ring-primary"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
