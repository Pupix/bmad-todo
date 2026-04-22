import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TodoForm } from './TodoForm';

const mockAddTodo = jest.fn();

jest.mock('../../hooks/useTodos', () => ({
  useTodos: () => ({
    todos: [],
    isLoading: false,
    error: null,
    addTodo: mockAddTodo,
    updateTodo: jest.fn(),
    deleteTodo: jest.fn(),
    clearError: jest.fn(),
  }),
}));

describe('TodoForm Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockAddTodo.mockResolvedValue(undefined);
  });

  it('renders input and submit button', () => {
    render(<TodoForm />);
    expect(screen.getByLabelText('Todo title input')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /add todo/i })).toBeInTheDocument();
  });

  it('shows validation error for empty submission', async () => {
    const user = userEvent.setup();
    render(<TodoForm />);
    await user.click(screen.getByRole('button', { name: /add todo/i }));
    expect(screen.getByRole('alert')).toHaveTextContent('Please enter a todo title');
  });

  it('shows validation error for title exceeding 255 characters', async () => {
    const user = userEvent.setup();
    render(<TodoForm />);
    const input = screen.getByLabelText('Todo title input');
    await user.type(input, 'a'.repeat(256));
    await user.click(screen.getByRole('button', { name: /add todo/i }));
    expect(screen.getByRole('alert')).toHaveTextContent('less than 255');
  });

  it('calls addTodo with trimmed title on valid submission', async () => {
    const user = userEvent.setup();
    render(<TodoForm />);
    const input = screen.getByLabelText('Todo title input');
    await user.type(input, '  Buy groceries  ');
    await user.click(screen.getByRole('button', { name: /add todo/i }));
    expect(mockAddTodo).toHaveBeenCalledWith('Buy groceries');
  });

  it('clears input after successful submission', async () => {
    const user = userEvent.setup();
    render(<TodoForm />);
    const input = screen.getByLabelText('Todo title input');
    await user.type(input, 'Test todo');
    await user.click(screen.getByRole('button', { name: /add todo/i }));
    expect(input).toHaveValue('');
  });

  it('shows error message on API failure', async () => {
    mockAddTodo.mockRejectedValueOnce(new Error('Server error'));
    const user = userEvent.setup();
    render(<TodoForm />);
    await user.type(screen.getByLabelText('Todo title input'), 'Test');
    await user.click(screen.getByRole('button', { name: /add todo/i }));
    expect(screen.getByRole('alert')).toHaveTextContent('Server error');
  });

  it('disables input and button while submitting', async () => {
    mockAddTodo.mockImplementation(() => new Promise(() => {}));
    const user = userEvent.setup();
    render(<TodoForm />);
    await user.type(screen.getByLabelText('Todo title input'), 'Test');
    await user.click(screen.getByRole('button', { name: /add todo/i }));
    expect(screen.getByLabelText('Todo title input')).toBeDisabled();
    expect(screen.getByRole('button', { name: /adding/i })).toBeDisabled();
  });

  it('clears error when user types', async () => {
    const user = userEvent.setup();
    render(<TodoForm />);
    await user.click(screen.getByRole('button', { name: /add todo/i }));
    expect(screen.getByRole('alert')).toBeInTheDocument();
    await user.type(screen.getByLabelText('Todo title input'), 'a');
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('has accessible label for screen readers', () => {
    render(<TodoForm />);
    expect(screen.getByText('Add a new todo')).toBeInTheDocument();
  });
});
