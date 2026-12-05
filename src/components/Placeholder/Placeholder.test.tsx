import { render, screen } from '@testing-library/react';
import { Placeholder } from './Placeholder';

test('renders its text', () => {
  render(<Placeholder text="Olá" />);
  expect(screen.getByText('Olá')).toBeInTheDocument();
});
