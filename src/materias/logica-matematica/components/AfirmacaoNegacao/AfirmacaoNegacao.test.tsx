import { fireEvent, render, screen } from '@testing-library/react';
import { AfirmacaoNegacao } from './AfirmacaoNegacao';

const itens = () => screen.getAllByRole('listitem').map((li) => li.textContent);

const lados = () => {
  const par = document.querySelector('[aria-live="polite"]')!;
  return [...par.children].map((l) => l.textContent);
};

test('p = V: p ∨ ¬p is V and p ∧ ¬p is F (Aula 04, slides 3 and 5)', () => {
  render(<AfirmacaoNegacao />);
  expect(lados()).toEqual(['pV', '¬pF']);
  expect(itens()[0]).toMatch(/^p ∨ ¬pV/);
  expect(itens()[1]).toMatch(/^p ∧ ¬pF/);
});

test('flipping p swaps p and ¬p but not the two verdicts', () => {
  render(<AfirmacaoNegacao />);
  fireEvent.click(screen.getByRole('switch', { name: 'p' }));
  expect(screen.getByRole('switch', { name: 'p' })).toHaveAttribute('aria-checked', 'false');
  expect(lados()).toEqual(['pF', '¬pV']);
  expect(itens()[0]).toMatch(/^p ∨ ¬pV/);
  expect(itens()[1]).toMatch(/^p ∧ ¬pF/);
});
