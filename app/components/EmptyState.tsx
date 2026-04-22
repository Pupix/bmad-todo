'use client';

export interface EmptyStateProps {
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
}

/** Displays a placeholder message when no content is available, with an optional action button. */
export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  return (
    <article
      className="flex items-center justify-center py-16 px-4"
      role="region"
      aria-label="Empty state"
    >
      <div className="flex flex-col items-center justify-center gap-6 max-w-md w-full">
        {/* Icon: Clipboard/Empty List */}
        <figure className="flex-shrink-0">
          <svg
            className="w-16 h-16 text-text-muted dark:text-text-muted-dark"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
            />
          </svg>
        </figure>

        {/* Title */}
        <h2 className="text-2xl font-bold text-text dark:text-text-dark text-center">
          {title}
        </h2>

        {/* Description */}
        {description && (
          <p className="text-text-muted dark:text-text-muted-dark text-center text-sm leading-relaxed">
            {description}
          </p>
        )}

        {/* Optional Action Button */}
        {actionLabel && onAction && (
          <button
            onClick={onAction}
            className="mt-4 px-6 py-2.5 bg-primary hover:bg-primary-hover active:bg-primary-active text-white font-medium rounded-default transition-colors focus:outline-none focus:ring-2 focus:ring-primary dark:focus:ring-primary focus:ring-offset-2 dark:focus:ring-offset-surface-dark cursor-pointer"
            type="button"
          >
            {actionLabel}
          </button>
        )}
      </div>
    </article>
  );
}
