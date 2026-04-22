import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { EmptyState } from './EmptyState';

describe('EmptyState Component', () => {
  it('renders title', () => {
    render(<EmptyState title="No items" />);
    expect(screen.getByText('No items')).toBeInTheDocument();
  });

  it('renders description when provided', () => {
    render(<EmptyState title="Empty" description="Add something" />);
    expect(screen.getByText('Add something')).toBeInTheDocument();
  });

  it('does not render description when not provided', () => {
    const { container } = render(<EmptyState title="Empty" />);
    expect(container.querySelectorAll('p')).toHaveLength(0);
  });

  it('renders action button when both label and handler provided', () => {
    const handler = jest.fn();
    render(<EmptyState title="Empty" actionLabel="Retry" onAction={handler} />);
    expect(screen.getByRole('button', { name: 'Retry' })).toBeInTheDocument();
  });

  it('does not render button when only label provided', () => {
    render(<EmptyState title="Empty" actionLabel="Retry" />);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('calls onAction when button clicked', async () => {
    const user = userEvent.setup();
    const handler = jest.fn();
    render(<EmptyState title="Empty" actionLabel="Retry" onAction={handler} />);
    await user.click(screen.getByRole('button', { name: 'Retry' }));
    expect(handler).toHaveBeenCalledTimes(1);
  });

  it('has proper accessibility region', () => {
    render(<EmptyState title="Empty" />);
    expect(screen.getByRole('region', { name: 'Empty state' })).toBeInTheDocument();
  });
});
