import { fireEvent, render, screen, within } from '@testing-library/react';
import { ValueCalculator } from './ValueCalculator';

const passos = () => within(screen.getByRole('list')).getAllByRole('listitem').map((li) => li.textContent);
const campo = () => screen.getByLabelText('Expressão');

test('Revisão, questão 06: P, Q and S true give F, shown inside-out', () => {
  render(<ValueCalculator />);
  expect(passos()).toEqual(['Expressão(P ∨ Q) → ¬S', 'Troco as letras(V ∨ V) → ¬V', 'Resolvo por dentroV → F', 'ResultadoF']);
});

test('a switch changes the result', () => {
  render(<ValueCalculator />);
  fireEvent.click(screen.getByRole('switch', { name: 'S' }));
  expect(passos().at(-1)).toBe('ResultadoV');
  expect(passos()[1]).toBe('Troco as letras(V ∨ V) → ¬F');
});

test('shows a switch only for the propositions in the expression; lower case follows upper case', () => {
  render(<ValueCalculator expressaoInicial="(p ∧ q) → r" valoresIniciais={{ R: false }} />);
  expect(screen.getAllByRole('switch').map((s) => s.getAttribute('aria-label'))).toEqual(['P', 'Q', 'R']);
  expect(passos().at(-1)).toBe('ResultadoF');
});

test('a slide example sets the expression, the values and the source (Aula 03, exercício 1, item C)', () => {
  render(<ValueCalculator />);
  fireEvent.click(screen.getByRole('button', { name: /C\s*Q → R/ }));
  expect(campo()).toHaveValue('Q → R');
  expect(passos().at(-1)).toBe('ResultadoF');
  expect(screen.getByText(/Aula 03, tabela-verdade, exercício 1/)).toBeInTheDocument();
});

test('reports a syntax error', () => {
  render(<ValueCalculator />);
  fireEvent.change(campo(), { target: { value: 'P ∧ ∨ Q' } });
  expect(screen.queryByRole('list')).toBeNull();
  expect(screen.getAllByText(/posição 5/).length).toBeGreaterThan(0);
});
