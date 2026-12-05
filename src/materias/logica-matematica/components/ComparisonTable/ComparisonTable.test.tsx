import { render, screen } from '@testing-library/react';
import { ComparisonTable } from './ComparisonTable';

test('Aula 05: P → Q and its three equivalent forms share one result column', () => {
  render(<ComparisonTable expressoes={['P → Q', '¬P ∨ Q', '¬Q → ¬P', '¬(P ∧ ¬Q)']} />);
  const linhas = screen.getAllByRole('row').slice(1);
  expect(linhas.map((r) => r.textContent)).toEqual(['VVVVVV', 'VFFFFF', 'FVVVVV', 'FFVVVV']);
});

test('comparar marks the rows where a column differs from the first', () => {
  render(<ComparisonTable expressoes={['P → Q', 'Q → P', '¬P → ¬Q']} comparar />);
  const marcadas = screen.getAllByRole('row').filter((r) => r.hasAttribute('data-destaque'));
  expect(marcadas.map((r) => r.textContent)).toEqual(['VFFVV≠', 'FVVFF≠']);
});
