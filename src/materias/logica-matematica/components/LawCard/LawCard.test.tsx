import { fireEvent, render, screen } from '@testing-library/react';
import { equivalent } from '../../lib/proposicional';
import { LawCard } from './LawCard';
import { LEIS } from './leis';

test.each(LEIS.flatMap((l) => l.formas.map((f) => [l.nome, f.a, f.b])))('%s: %s ≡ %s according to the engine', (_nome, a, b) => {
  expect(equivalent(a, b).ok).toBe(true);
});

test('Conferir runs the engine on each form', () => {
  render(<LawCard {...LEIS[6]} />);
  expect(screen.getByRole('heading', { name: 'Lei de De Morgan' })).toBeInTheDocument();
  expect(screen.getByText('¬(p ∧ q) ≡ ¬p ∨ ¬q')).toBeInTheDocument();
  const [primeiro] = screen.getAllByRole('button', { name: /Conferir/ });
  fireEvent.click(primeiro);
  expect(screen.getAllByText('Equivalentes')).toHaveLength(1);
});

test('a pair that is not equivalent is reported', () => {
  render(<LawCard nome="Falsa" descricao="A condicional não comuta." formas={[{ a: 'p → q', b: 'q → p' }]} />);
  fireEvent.click(screen.getByRole('button', { name: /Conferir/ }));
  expect(screen.getByText('Não equivalentes')).toBeInTheDocument();
});
