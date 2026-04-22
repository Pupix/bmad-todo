'use client';

import { TodoContext, useTodoState } from '../../hooks/useTodos';

/** Provides todo state and actions to the component tree via React context. */
export function TodoProvider({ children }: { children: React.ReactNode }) {
  const value = useTodoState();
  return <TodoContext value={value}>{children}</TodoContext>;
}
