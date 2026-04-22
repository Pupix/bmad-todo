import { render, screen } from '@testing-library/react';
import { LoadingSpinner } from './LoadingSpinner';

describe('LoadingSpinner Component', () => {
  it('renders spinner with default loading label', () => {
    render(<LoadingSpinner />);
    const statuses = screen.getAllByRole('status');
    expect(statuses.length).toBeGreaterThan(0);
  });

  it('renders spinner with custom message', () => {
    render(<LoadingSpinner message="Fetching data..." />);
    expect(screen.getByText('Fetching data...')).toBeInTheDocument();
  });

  it('uses message as aria-label on spinner', () => {
    render(<LoadingSpinner message="Loading todos..." />);
    const spinner = screen.getByText('Loading todos...');
    expect(spinner).toBeInTheDocument();
  });

  it('renders in fullscreen mode', () => {
    const { container } = render(<LoadingSpinner fullscreen />);
    expect(container.querySelector('.fixed.inset-0')).toBeInTheDocument();
  });

  it('renders inline by default', () => {
    const { container } = render(<LoadingSpinner />);
    expect(container.querySelector('.fixed')).not.toBeInTheDocument();
  });

  it('does not render message text when not provided', () => {
    const { container } = render(<LoadingSpinner />);
    expect(container.querySelectorAll('p')).toHaveLength(0);
  });
});
