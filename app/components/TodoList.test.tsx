import { render, screen } from '@testing-library/react';
import { TodoList } from './TodoList';
import type { Todo } from '../../lib/types';

const mockTodos: Todo[] = [
  { id: '550e8400-e29b-41d4-a716-446655440000', title: 'Learn React', completed: false, createdAt: '2024-01-15T10:00:00Z', updatedAt: '2024-01-15T10:00:00Z' },
  { id: '6ba7b810-9dad-11d1-80b4-00c04fd430c8', title: 'Build a project', completed: true, createdAt: '2024-01-14T10:00:00Z', updatedAt: '2024-01-14T10:00:00Z' },
];

const mockUseTodos = {
  todos: mockTodos,
  isLoading: false,
  error: null,
  addTodo: jest.fn(),
  updateTodo: jest.fn(),
  deleteTodo: jest.fn(),
  clearError: jest.fn(),
};

jest.mock('../../hooks/useTodos', () => ({
  useTodos: () => mockUseTodos,
}));

jest.mock('./TodoItem', () => ({
  TodoItem: ({ todo }: { todo: Todo }) => (
    <li data-testid={`todo-item-${todo.id}`}>{todo.title}</li>
  ),
}));

describe('TodoList Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockUseTodos.todos = mockTodos;
    mockUseTodos.isLoading = false;
    mockUseTodos.error = null;
  });

  it('shows loading spinner when loading', () => {
    mockUseTodos.isLoading = true;
    render(<TodoList />);
    expect(screen.getByText(/Loading todos/)).toBeInTheDocument();
  });

  it('displays todos after loading', () => {
    render(<TodoList />);
    expect(screen.getByText('Learn React')).toBeInTheDocument();
    expect(screen.getByText('Build a project')).toBeInTheDocument();
  });

  it('displays empty state when no todos', () => {
    mockUseTodos.todos = [];
    render(<TodoList />);
    expect(screen.getByText('No todos yet')).toBeInTheDocument();
    expect(screen.getByText('Create your first todo to get started')).toBeInTheDocument();
  });

  it('displays toast when error exists', () => {
    mockUseTodos.error = 'Something went wrong';
    render(<TodoList />);
    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.getByText('Something went wrong')).toBeInTheDocument();
  });

  it('renders todos in a list with proper aria label', () => {
    const { container } = render(<TodoList />);
    const section = screen.getByLabelText('Todos list');
    expect(section).toBeInTheDocument();
    const list = container.querySelector('ul');
    expect(list?.children.length).toBe(2);
  });

  it('renders full width container', () => {
    const { container } = render(<TodoList />);
    expect(container.firstChild).toHaveClass('w-full');
  });

  it('does not show loading and error simultaneously', () => {
    mockUseTodos.isLoading = true;
    mockUseTodos.error = 'Error';
    render(<TodoList />);
    expect(screen.getByText(/Loading todos/)).toBeInTheDocument();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });
});
