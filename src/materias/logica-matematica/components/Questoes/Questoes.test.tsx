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

test('shows citation and explanation only after answering', () => {
  render(<Questoes itens={[{ src: 'Aula 04, slide 40', classificar: 'p ∨ q → p' }]} />);
  expect(screen.queryByText('Aula 04, slide 40')).toBeNull();
  fireEvent.click(screen.getByRole('button', { name: 'Contingência' }));
  expect(screen.getByText('Aula 04, slide 40')).toBeInTheDocument();
});
