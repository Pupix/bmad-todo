'use client';

import { createContext, useContext, useCallback, useEffect, useState } from 'react';
import type { Todo } from '../lib/types';
import { api } from '../lib/api';

interface TodoContextValue {
  todos: Todo[];
  isLoading: boolean;
  error: string | null;
  addTodo: (title: string) => Promise<void>;
  updateTodo: (id: string, data: { title?: string; completed?: boolean }) => Promise<void>;
  deleteTodo: (id: string) => Promise<void>;
  clearError: () => void;
}

export const TodoContext = createContext<TodoContextValue | null>(null);

/** Manages todo CRUD state, API calls, and optimistic updates for use by TodoProvider. */
export function useTodoState(): TodoContextValue {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const data = await api.getTodos('createdAt', 'desc', controller.signal);
        setTodos(data);
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(err instanceof Error ? err.message : 'Failed to fetch todos');
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }
    load();
    return () => controller.abort();
  }, []);

  const addTodo = useCallback(async (title: string) => {
    const tempId = `temp-${Date.now()}`;
    const optimistic: Todo = {
      id: tempId,
      title,
      completed: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setTodos(prev => [optimistic, ...prev]);
    setError(null);
    try {
      const created = await api.createTodo(title);
      setTodos(prev => prev.map(t => t.id === tempId ? created : t));
    } catch (err) {
      setTodos(prev => prev.filter(t => t.id !== tempId));
      const msg = err instanceof Error ? err.message : 'Failed to add todo';
      setError(msg);
      throw err;
    }
  }, []);

  const updateTodo = useCallback(async (id: string, data: { title?: string; completed?: boolean }) => {
    let original: Todo | undefined;
    setTodos(prev => {
      original = prev.find(t => t.id === id);
      return prev.map(t => t.id === id ? { ...t, ...data } : t);
    });
    setError(null);
    try {
      const updated = await api.updateTodo(id, data);
      setTodos(prev => prev.map(t => t.id === id ? updated : t));
    } catch (err) {
      if (original) {
        setTodos(prev => prev.map(t => t.id === id ? original! : t));
      }
      const msg = err instanceof Error ? err.message : 'Failed to update todo';
      setError(msg);
    }
  }, []);

  const deleteTodo = useCallback(async (id: string) => {
    let snapshot: Todo[] = [];
    setTodos(prev => {
      snapshot = prev;
      return prev.filter(t => t.id !== id);
    });
    setError(null);
    try {
      await api.deleteTodo(id);
    } catch (err) {
      setTodos(snapshot);
      const msg = err instanceof Error ? err.message : 'Failed to delete todo';
      setError(msg);
    }
  }, []);

  const clearError = useCallback(() => setError(null), []);

  return { todos, isLoading, error, addTodo, updateTodo, deleteTodo, clearError };
}

/** Consumes the TodoContext; must be used within a TodoProvider. */
export function useTodos(): TodoContextValue {
  const context = useContext(TodoContext);
  if (!context) {
    throw new Error('useTodos must be used within a TodoProvider');
  }
  return context;
}
