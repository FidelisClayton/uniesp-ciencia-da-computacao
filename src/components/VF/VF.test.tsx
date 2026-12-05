import { render, screen } from '@testing-library/react';
import { VF } from './VF';

test('shows V, F and bits', () => {
  render(<><VF value /><VF value={false} /><VF value bit /><VF value={false} bit /></>);
  expect(screen.getByText('V')).toBeInTheDocument();
  expect(screen.getByText('F')).toBeInTheDocument();
  expect(screen.getByText('1')).toBeInTheDocument();
  expect(screen.getByText('0')).toBeInTheDocument();
});
