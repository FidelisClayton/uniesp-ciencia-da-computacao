import { fireEvent, render, screen } from '@testing-library/react';
import { EquivalenceChecker } from './EquivalenceChecker';

const escrever = (rotulo: string, v: string) => fireEvent.change(screen.getByLabelText(rotulo), { target: { value: v } });
const marcadas = () => screen.getAllByRole('row').filter((r) => r.hasAttribute('data-destaque'));

test('De Morgan (Aula 05, slide 12): equivalentes, no row marked', () => {
  render(<EquivalenceChecker />);
  expect(screen.getByText('Equivalentes')).toBeInTheDocument();
  expect(screen.getByText('As duas colunas são iguais nas 4 linhas.')).toBeInTheDocument();
  expect(marcadas()).toHaveLength(0);
});

test('P → Q against ¬P → ¬Q: the two differing rows are marked', () => {
  render(<EquivalenceChecker />);
  escrever('Expressão A', 'P → Q');
  escrever('Expressão B', '¬P → ¬Q');
  expect(screen.getByText('Não são equivalentes')).toBeInTheDocument();
  expect(screen.getByText('As colunas diferem em 2 de 4 linhas (marcadas).')).toBeInTheDocument();
  expect(marcadas().map((r) => r.textContent)).toEqual(['VFFV≠', 'FVVF≠']);
});

test('a syntax error in one field hides the verdict and shows the error', () => {
  render(<EquivalenceChecker />);
  escrever('Expressão B', '¬p ∨');
  expect(screen.queryByText('Equivalentes')).toBeNull();
  expect(screen.getByText(/terminou antes da hora/)).toBeInTheDocument();
});

test('compares expressions with different variables over the union of them', () => {
  render(<EquivalenceChecker a="p" b="p ∧ (p ∨ q)" />);
  expect(screen.getByText('Equivalentes')).toBeInTheDocument();
  expect(screen.getAllByRole('row')).toHaveLength(1 + 4);
});

test('only the focused field shows the keypad', () => {
  render(<EquivalenceChecker />);
  expect(screen.getAllByRole('group', { name: 'Teclado de expressão' })).toHaveLength(1);
  fireEvent.focus(screen.getByLabelText('Expressão B'));
  expect(screen.getAllByRole('group', { name: 'Teclado de expressão' })).toHaveLength(1);
});
