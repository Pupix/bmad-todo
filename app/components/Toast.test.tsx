import { render, screen, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Toast } from './Toast';

describe('Toast Component', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('renders error message with error styling', () => {
    render(<Toast message="Something failed" variant="error" onClose={jest.fn()} />);
    expect(screen.getByText('Something failed')).toBeInTheDocument();
    expect(screen.getByRole('alert')).toHaveAttribute('aria-label', 'Error: Something failed');
  });

  it('renders success message with success styling', () => {
    render(<Toast message="Todo created!" variant="success" onClose={jest.fn()} />);
    expect(screen.getByText('Todo created!')).toBeInTheDocument();
    expect(screen.getByRole('alert')).toHaveAttribute('aria-label', 'Success: Todo created!');
  });

  it('defaults to error variant', () => {
    render(<Toast message="Error" onClose={jest.fn()} />);
    expect(screen.getByTestId('toast-error')).toBeInTheDocument();
  });

  it('has role="alert" for accessibility', () => {
    render(<Toast message="Error" onClose={jest.fn()} />);
    expect(screen.getByRole('alert')).toBeInTheDocument();
  });

  it('calls onClose when close button clicked', async () => {
    jest.useRealTimers();
    const user = userEvent.setup();
    const onClose = jest.fn();
    render(<Toast message="Error" onClose={onClose} autoDismiss={false} />);
    await user.click(screen.getByRole('button', { name: /close/i }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('auto-dismisses after duration', () => {
    const onClose = jest.fn();
    render(<Toast message="Error" onClose={onClose} autoDismiss duration={3000} />);
    act(() => { jest.advanceTimersByTime(3000); });
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('does not auto-dismiss when autoDismiss is false', () => {
    const onClose = jest.fn();
    render(<Toast message="Error" onClose={onClose} autoDismiss={false} />);
    act(() => { jest.advanceTimersByTime(10000); });
    expect(onClose).not.toHaveBeenCalled();
  });

  it('uses default duration of 5000ms', () => {
    const onClose = jest.fn();
    render(<Toast message="Error" onClose={onClose} />);
    act(() => { jest.advanceTimersByTime(4999); });
    expect(onClose).not.toHaveBeenCalled();
    act(() => { jest.advanceTimersByTime(1); });
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('renders custom data-testid when id provided', () => {
    render(<Toast message="Error" onClose={jest.fn()} id="custom" />);
    expect(screen.getByTestId('toast-custom')).toBeInTheDocument();
  });

  it('applies green styling for success variant', () => {
    const { container } = render(<Toast message="Done" variant="success" onClose={jest.fn()} />);
    expect(container.querySelector('.bg-success-bg')).toBeInTheDocument();
  });

  it('applies red styling for error variant', () => {
    const { container } = render(<Toast message="Fail" variant="error" onClose={jest.fn()} />);
    expect(container.querySelector('.bg-error-bg')).toBeInTheDocument();
  });
});
