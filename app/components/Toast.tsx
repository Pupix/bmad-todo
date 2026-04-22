'use client';

import { useEffect, useRef, useState } from 'react';

export type ToastVariant = 'error' | 'success';

export interface ToastProps {
  message: string;
  variant?: ToastVariant;
  onClose: () => void;
  autoDismiss?: boolean;
  duration?: number;
  id?: string;
}

const variantStyles: Record<ToastVariant, { bg: string; border: string; text: string; icon: string; button: string }> = {
  error: {
    bg: 'bg-error-bg dark:bg-error-bg-dark',
    border: 'border-error-border dark:border-error-border-dark',
    text: 'text-error-text dark:text-error-text-dark',
    icon: 'text-error dark:text-error-dark',
    button: 'text-error dark:text-error-dark hover:text-error-border-dark dark:hover:text-error-text-dark focus:ring-error dark:focus:ring-error-dark',
  },
  success: {
    bg: 'bg-success-bg dark:bg-success-bg-dark',
    border: 'border-success-border dark:border-success-border-dark',
    text: 'text-success-text dark:text-success-text-dark',
    icon: 'text-success dark:text-success-dark',
    button: 'text-success dark:text-success-dark hover:text-success-border-dark dark:hover:text-success-text-dark focus:ring-success dark:focus:ring-success-dark',
  },
};

const icons: Record<ToastVariant, React.ReactNode> = {
  error: (
    <path
      fillRule="evenodd"
      d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
      clipRule="evenodd"
    />
  ),
  success: (
    <path
      fillRule="evenodd"
      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
      clipRule="evenodd"
    />
  ),
};

/** Toast notification component for displaying error or success messages. */
export function Toast({
  message,
  variant = 'error',
  onClose,
  autoDismiss = true,
  duration = 5000,
  id,
}: ToastProps) {
  const [isVisible, setIsVisible] = useState(true);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const styles = variantStyles[variant];

  useEffect(() => {
    if (!autoDismiss) return;
    const timer = setTimeout(() => {
      setIsVisible(false);
      onCloseRef.current();
    }, duration);
    return () => clearTimeout(timer);
  }, [autoDismiss, duration]);

  if (!isVisible) return null;

  const handleClose = () => {
    setIsVisible(false);
    onClose();
  };

  return (
    <div
      role="alert"
      aria-label={`${variant === 'error' ? 'Error' : 'Success'}: ${message}`}
      className={`fixed bottom-4 right-4 flex items-start gap-3 ${styles.bg} border ${styles.border} rounded-default p-4 shadow-lg animate-fade-in max-w-sm z-40`}
      data-testid={id ? `toast-${id}` : `toast-${variant}`}
    >
      <div className="flex-shrink-0 mt-0.5">
        <svg className={`w-5 h-5 ${styles.icon}`} fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
          {icons[variant]}
        </svg>
      </div>

      <div className="flex-1 min-w-0">
        <p className={`${styles.text} text-sm font-medium break-words`}>{message}</p>
      </div>

      <button
        onClick={handleClose}
        aria-label={`Close ${variant} notification`}
        className={`flex-shrink-0 ${styles.button} focus:outline-none focus:ring-2 rounded p-1 transition-colors`}
      >
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
          <path
            fillRule="evenodd"
            d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
            clipRule="evenodd"
          />
        </svg>
      </button>
    </div>
  );
}
