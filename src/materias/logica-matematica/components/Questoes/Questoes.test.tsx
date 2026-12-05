import { fireEvent, render, screen } from '@testing-library/react';
import { Questoes, toQuizItem } from './Questoes';

test('computes the answer index from the engine', () => {
  expect(toQuizItem({ src: 's', classificar: 'p ∨ q → p' }).a).toBe(2);
  expect(toQuizItem({ src: 's', classificar: 'p ∧ ¬(p ∨ q)' }).a).toBe(1);
  expect(toQuizItem({ src: 's', tautologia: 'p ∨ ¬p' }).a).toBe(0);
  expect(toQuizItem({ src: 's', q: 'q', entre: ['p ∨ q', 'p ∨ ¬p', 'p → q'] }).a).toBe(1);
});

test('a slide key that disagrees with the table fails the build', () => {
  expect(() => toQuizItem({ src: 's', classificar: 'p ∨ q', gabarito: 'tautologia' })).toThrow(/contingência/);
  expect(() => toQuizItem({ src: 's', q: 'q', entre: ['p ∨ q', 'p ∨ ¬p'], gabarito: 0 })).toThrow();
});

test('shows the citation before and after answering', () => {
  render(<Questoes itens={[{ src: 'Aula 04, slide 40', classificar: 'p ∨ q → p' }]} />);
  expect(screen.getByText('Aula 04, slide 40')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Contingência' }));
  expect(screen.getByText('Aula 04, slide 40')).toBeInTheDocument();
});

test('boolean kinds compute the answer from the engine', () => {
  expect(toQuizItem({ src: 's', porta: '!(A·B)' }).a).toBe(2);
  expect(toQuizItem({ src: 's', porta: '!A+!B', q: 'q', opcoes: ['NAND', 'NOR', 'AND'] }).a).toBe(0);
  expect(toQuizItem({ src: 's', valor: 'A·B+C', entradas: { A: 0, B: 1, C: 1 } }).a).toBe(1);
  expect(toQuizItem({ src: 's', valor: '1+0·0', q: 'q' }).a).toBe(1);
  expect(toQuizItem({ src: 's', q: 'q', igual: '!(A+B)', opcoes: ['!A+!B', '!A·!B', 'A·B'] }).a).toBe(1);
  expect(toQuizItem({ src: 's', q: 'q', circuito: '(A·!B+!C)^(A·B)', contar: 'NOT', o: ['1', '2', '3'] }).a).toBe(1);
  expect(toQuizItem({ src: 's', q: 'q', circuito: '(A·!B+!C)^(A·B)', contar: 'saida', o: ['XOR', 'OR', 'AND'] }).a).toBe(0);
});

test('a boolean slide key that disagrees with the engine fails the build', () => {
  expect(() => toQuizItem({ src: 's', porta: 'A·B', gabarito: 'OR' })).toThrow(/AND/);
  expect(() => toQuizItem({ src: 's', valor: 'A+!B', entradas: { A: 0, B: 1 }, gabarito: 1 })).toThrow();
  expect(() => toQuizItem({ src: 's', valor: 'A+B', entradas: { A: 0 } })).toThrow(/falta/);
  expect(() => toQuizItem({ src: 's', q: 'q', igual: 'A·B', opcoes: ['A·B', 'B·A'] })).toThrow();
});

test('propositional kinds compute the answer from the engine', () => {
  expect(toQuizItem({ src: 's', q: 'q', vl: 'p ∧ q', com: { p: true, q: false } }).a).toBe(1);
  expect(toQuizItem({ src: 's', q: 'q', vl: 'p → q', com: { p: true, q: false }, afirma: false }).o).toEqual(['Certo', 'Errado']);
  expect(toQuizItem({ src: 's', q: 'q', vl: 'p → q', com: { p: true, q: false }, afirma: false }).a).toBe(0);
  expect(toQuizItem({ src: 's', q: 'q', vl: 'p ∨ q', com: { p: false, q: false }, o: ['a', 'b', 'c'], ifV: 1, ifF: 2 }).a).toBe(2);
  expect(toQuizItem({ src: 's', q: 'q', equivalente: 'P → Q', formas: ['Q → P', '¬Q → ¬P'] }).a).toBe(1);
  expect(toQuizItem({ src: 's', q: 'q', linhas: 'p ∧ q ∧ r', o: ['4', '8'] }).a).toBe(1);
  expect(toQuizItem({ src: 's', q: 'q', linhas: 'p → q', resultado: false, o: ['1', '2'] }).a).toBe(0);
  expect(toQuizItem({ src: 's', q: 'q', colunaDe: 'q', variaveis: ['p', 'q'], o: ['<code>V V F F</code>', '<code>V F V F</code>'] }).a).toBe(1);
  expect(toQuizItem({ src: 's', q: 'q', brancos: '¬p → ¬q', ocultas: [[0, 2], [1, 4]], o: ['a', 'b'], contagens: [[2, 0], [1, 1]] }).a).toBe(1);
  expect(toQuizItem({ src: 's', q: 'q', modelo: '(p ∧ q) → r', valor: false, variaveis: ['p', 'q', 'r'], o: ['V – F – V', 'V – V – F'] }).a).toBe(1);
});

test('a propositional slide key that disagrees with the engine fails the build', () => {
  expect(() => toQuizItem({ src: 's', q: 'q', vl: 'p ∧ q', com: { p: true, q: false }, gabarito: true })).toThrow(/dá F/);
  expect(() => toQuizItem({ src: 's', q: 'q', vl: 'p ∧ q', com: { p: true } })).toThrow(/falta/);
  expect(() => toQuizItem({ src: 's', q: 'q', equivalente: 'P → Q', formas: ['Q → P', '¬Q → ¬P'], gabarito: 0 })).toThrow();
  expect(() => toQuizItem({ src: 's', q: 'q', equivalente: 'P → Q', formas: ['¬Q → ¬P', '¬P ∨ Q'] })).toThrow(/exatamente/);
  expect(() => toQuizItem({ src: 's', q: 'q', linhas: 'p ∧ q', o: ['4', '8'], gabarito: 1 })).toThrow();
  expect(() => toQuizItem({ src: 's', q: 'q', colunaDe: 'q', variaveis: ['p', 'q'], o: ['V V F F'], gabarito: 0 })).toThrow();
  expect(() => toQuizItem({ src: 's', q: 'q', brancos: '¬p → ¬q', ocultas: [[0, 2]], o: ['a'], contagens: [[1, 0]] })).toThrow();
  expect(() => toQuizItem({ src: 's', q: 'q', modelo: 'p ∨ q', valor: false, variaveis: ['p', 'q'], o: ['V – V', 'V – F'] })).toThrow();
});

test('a circuit gate may be named as the slides do', () => {
  expect(toQuizItem({ src: 's', q: 'q', circuito: 'A+B·C', contar: 'saida', o: ['E', 'OU'], gabarito: 'OR' }).a).toBe(1);
});
