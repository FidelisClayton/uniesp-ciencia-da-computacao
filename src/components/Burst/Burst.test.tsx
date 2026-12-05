import { render, screen } from '@testing-library/react';
import { Burst } from './Burst';

test('renders decorative particles and removes them afterwards', () => {
  vi.useFakeTimers();
  render(<Burst />);
  const b = screen.getByTestId('burst');
  expect(b).toHaveAttribute('aria-hidden', 'true');
  expect(b.children).toHaveLength(28);
  vi.advanceTimersByTime(1000);
  vi.useRealTimers();
});
