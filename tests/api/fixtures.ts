import type { Todo } from '../../lib/types';

export const mockTodo: Todo = {
  id: '550e8400-e29b-41d4-a716-446655440000',
  title: 'Learn React',
  completed: false,
  createdAt: '2024-01-15T10:30:00Z',
  updatedAt: '2024-01-15T10:30:00Z',
};

export const mockCompletedTodo: Todo = {
  ...mockTodo,
  id: '6ba7b810-9dad-11d1-80b4-00c04fd430c8',
  title: 'Build a project',
  completed: true,
};

export const mockTodos: Todo[] = [mockTodo, mockCompletedTodo];

export const validCreatePayload = { title: 'Buy groceries' };
export const invalidCreatePayload = { title: '' };
export const longTitlePayload = { title: 'a'.repeat(256) };
export const validUpdatePayload = { completed: true };
export const invalidUpdatePayload = { completed: 'yes' };
