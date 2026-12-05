import { render, screen } from '@testing-library/react';
import { Callout } from './Callout';

test('renders a note with title and body', () => {
  render(<Callout titulo="Atenção">Texto</Callout>);
  expect(screen.getByRole('note')).toHaveTextContent('AtençãoTexto');
});
