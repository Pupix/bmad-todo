import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TodoItem } from './TodoItem';
import type { Todo } from '../../lib/types';

const mockUpdateTodo = jest.fn();
const mockDeleteTodo = jest.fn();
const mockClearError = jest.fn();

jest.mock('../../hooks/useTodos', () => ({
  useTodos: () => ({
    todos: [],
    isLoading: false,
    error: null,
    addTodo: jest.fn(),
    updateTodo: mockUpdateTodo,
    deleteTodo: mockDeleteTodo,
    clearError: mockClearError,
  }),
}));

describe('TodoItem Component', () => {
  const mockTodo: Todo = {
    id: '550e8400-e29b-41d4-a716-446655440000',
    title: 'Learn React',
    completed: false,
    createdAt: '2024-01-15T10:30:00Z',
    updatedAt: '2024-01-15T10:30:00Z',
  };

  const completedTodo: Todo = { ...mockTodo, completed: true };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders todo title', () => {
    render(<TodoItem todo={mockTodo} />);
    expect(screen.getByText('Learn React')).toBeInTheDocument();
  });

  it('renders unchecked checkbox for incomplete todo', () => {
    render(<TodoItem todo={mockTodo} />);
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).not.toBeChecked();
  });

  it('renders checked checkbox for completed todo', () => {
    render(<TodoItem todo={completedTodo} />);
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).toBeChecked();
  });

  it('calls updateTodo when checkbox is toggled', async () => {
    const user = userEvent.setup();
    render(<TodoItem todo={mockTodo} />);
    await user.click(screen.getByRole('checkbox'));
    expect(mockUpdateTodo).toHaveBeenCalledWith('550e8400-e29b-41d4-a716-446655440000', { completed: true });
  });

  it('calls deleteTodo when delete button is clicked', async () => {
    const user = userEvent.setup();
    render(<TodoItem todo={mockTodo} />);
    await user.click(screen.getByRole('button', { name: /delete/i }));
    expect(mockDeleteTodo).toHaveBeenCalledWith('550e8400-e29b-41d4-a716-446655440000');
  });

  it('applies strikethrough styling when completed', () => {
    render(<TodoItem todo={completedTodo} />);
    const title = screen.getByText('Learn React');
    expect(title).toHaveClass('line-through');
  });

  it('does not apply strikethrough when not completed', () => {
    render(<TodoItem todo={mockTodo} />);
    const title = screen.getByText('Learn React');
    expect(title).not.toHaveClass('line-through');
  });

  it('renders timestamp', () => {
    render(<TodoItem todo={mockTodo} />);
    expect(screen.getByText(/Jan 15/)).toBeInTheDocument();
  });

  it('has proper accessibility attributes on checkbox', () => {
    render(<TodoItem todo={mockTodo} />);
    const checkbox = screen.getByRole('checkbox');
    expect(checkbox).toHaveAttribute('aria-label', 'Toggle todo: Learn React');
  });

  it('has proper accessibility attributes on delete button', () => {
    render(<TodoItem todo={mockTodo} />);
    const btn = screen.getByRole('button', { name: /delete todo/i });
    expect(btn).toHaveAttribute('aria-label', 'Delete todo: Learn React');
  });

  it('enters edit mode when edit button clicked', async () => {
    const user = userEvent.setup();
    render(<TodoItem todo={mockTodo} />);
    await user.click(screen.getByRole('button', { name: /edit todo/i }));
    expect(screen.getByLabelText('Edit todo title')).toBeInTheDocument();
  });

  it('saves edited title on Enter', async () => {
    const user = userEvent.setup();
    render(<TodoItem todo={mockTodo} />);
    await user.click(screen.getByRole('button', { name: /edit todo/i }));
    const input = screen.getByLabelText('Edit todo title');
    await user.clear(input);
    await user.type(input, 'Updated title{Enter}');
    expect(mockUpdateTodo).toHaveBeenCalledWith('550e8400-e29b-41d4-a716-446655440000', { title: 'Updated title' });
  });

  it('cancels edit on Escape', async () => {
    const user = userEvent.setup();
    render(<TodoItem todo={mockTodo} />);
    await user.click(screen.getByRole('button', { name: /edit todo/i }));
    await user.keyboard('{Escape}');
    expect(screen.getByText('Learn React')).toBeInTheDocument();
    expect(screen.queryByLabelText('Edit todo title')).not.toBeInTheDocument();
  });

  it('does not save if title unchanged', async () => {
    const user = userEvent.setup();
    render(<TodoItem todo={mockTodo} />);
    await user.click(screen.getByRole('button', { name: /edit todo/i }));
    await user.keyboard('{Enter}');
    expect(mockUpdateTodo).not.toHaveBeenCalled();
  });
});
