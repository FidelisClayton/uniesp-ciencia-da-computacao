import { fireEvent, render, screen, within } from '@testing-library/react';
import { ConnectiveToggles } from './ConnectiveToggles';

const resumo = () => within(screen.getByRole('list')).getAllByRole('listitem').map((li) => li.textContent);
const linhasDestacadas = (tabela: string) =>
  within(screen.getByRole('region', { name: tabela }))
    .getAllByRole('row')
    .slice(1)
    .flatMap((r, i) => (r.hasAttribute('data-destaque') ? [i] : []));

test('p = V and q = V: the six results of Aula 01, slide 19', () => {
  render(<ConnectiveToggles />);
  expect(resumo()).toEqual(['¬p = F', 'p ∧ q = V', 'p ∨ q = V', 'p ⊻ q = F', 'p → q = V', 'p ↔ q = V']);
  expect(linhasDestacadas('Tabela de p ∧ q')).toEqual([0]);
});

test('switching q to F updates the results and the highlighted row of each table', () => {
  render(<ConnectiveToggles />);
  fireEvent.click(screen.getByRole('switch', { name: 'q' }));
  expect(resumo()).toEqual(['¬p = F', 'p ∧ q = F', 'p ∨ q = V', 'p ⊻ q = V', 'p → q = F', 'p ↔ q = F']);
  expect(linhasDestacadas('Tabela de p → q')).toEqual([1]);
  fireEvent.click(screen.getByRole('switch', { name: 'p' }));
  expect(linhasDestacadas('Tabela de p ∨ q')).toEqual([3]);
  expect(linhasDestacadas('Tabela de ¬p')).toEqual([1]);
});
