'use client';

import { LoadingSpinner } from './LoadingSpinner';
import { EmptyState } from './EmptyState';
import { Toast } from './Toast';
import { TodoItem } from './TodoItem';
import { useTodos } from '../../hooks/useTodos';

/** Renders the list of todos with loading, error, and empty state handling. */
export function TodoList() {
  const { todos, isLoading, error, clearError } = useTodos();

  if (isLoading) {
    return <LoadingSpinner message="Loading todos..." />;
  }

  return (
    <div className="w-full">
      {error && (
        <Toast
          message={error}
          variant="error"
          onClose={clearError}
          autoDismiss={false}
        />
      )}

      {todos.length === 0 ? (
        <EmptyState
          title="No todos yet"
          description="Create your first todo to get started"
        />
      ) : (
        <div className="container mx-auto px-4 py-8">
          <section aria-label="Todos list">
            <ul className="space-y-2">
              {todos.map((todo) => (
                <TodoItem key={todo.id} todo={todo} />
              ))}
            </ul>
          </section>
        </div>
      )}
    </div>
  );
}
