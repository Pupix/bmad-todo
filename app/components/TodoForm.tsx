'use client';

import { useRef, useState } from 'react';
import { useTodos } from '../../hooks/useTodos';

/** Form component for creating new todos with client-side validation. */
export function TodoForm() {
  const { addTodo } = useTodos();
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const validateTitle = (value: string): string | null => {
    const trimmed = value.trim();
    if (!trimmed) {
      return 'Please enter a todo title';
    }
    if (trimmed.length > 255) {
      return 'Todo title must be less than 255 characters';
    }
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validationError = validateTitle(title);
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      await addTodo(title.trim());
      setTitle('');
      inputRef.current?.focus();
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Failed to add todo. Try again.';
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value);
    if (error) {
      setError(null);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:gap-3">
          <div className="flex-1">
            <label htmlFor="todo-input" className="sr-only">
              Add a new todo
            </label>
            <input
              ref={inputRef}
              id="todo-input"
              type="text"
              value={title}
              onChange={handleInputChange}
              placeholder="Add a new todo..."
              disabled={loading}
              aria-label="Todo title input"
              className="w-full px-4 py-2 border border-border dark:border-border-dark rounded-default bg-surface dark:bg-surface-dark text-text dark:text-text-dark placeholder-text-muted dark:placeholder-text-muted-dark focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-0 dark:focus:ring-offset-0 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            aria-label={loading ? 'Adding todo' : 'Add todo'}
            className="px-6 py-2 bg-primary hover:bg-primary-hover dark:bg-primary-dark dark:hover:bg-primary-dark-hover text-white font-medium rounded-default transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 dark:focus:ring-offset-surface-dark disabled:opacity-60 disabled:cursor-not-allowed whitespace-nowrap"
          >
            {loading ? 'Adding...' : 'Add'}
          </button>
        </div>

        {error && (
          <div
            role="alert"
            aria-live="polite"
            className="mt-3 text-sm text-error dark:text-error-dark font-medium"
          >
            {error}
          </div>
        )}
      </div>
    </form>
  );
}
