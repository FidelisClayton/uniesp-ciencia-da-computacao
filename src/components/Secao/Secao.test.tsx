import { render, screen } from '@testing-library/react';
import { Secao } from './Secao';

test('renders a labelled section with the chosen heading level', () => {
  render(<Secao id="aula-04" nivel={3} titulo="Tautologia">corpo</Secao>);
  expect(screen.getByRole('heading', { level: 3, name: 'Tautologia' })).toBeInTheDocument();
  expect(screen.getByRole('region', { name: 'Tautologia' })).toHaveAttribute('id', 'aula-04');
});
