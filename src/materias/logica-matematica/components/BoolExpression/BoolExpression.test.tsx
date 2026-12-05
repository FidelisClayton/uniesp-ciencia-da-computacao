import { render, screen } from '@testing-library/react';
import { parseBool } from '../../lib/booleana';
import { BoolExpression } from './BoolExpression';

test('draws operators, subscripts and the parentheses the user typed', () => {
  render(<BoolExpression expr="(A+B)·S1^C" />);
  expect(screen.getByRole('img').textContent).toBe('(A + B) · S1 ⊕ C');
});

test('NOT is an overbar and nested bars stack', () => {
  const { container } = render(<BoolExpression expr="!(!(A+B)+!(C·D))" />);
  const bars = container.querySelectorAll('[class*="bar"]');
  expect(bars).toHaveLength(3);
  expect(bars[0]!.querySelectorAll('[class*="bar"]')).toHaveLength(2);
  expect(screen.getByRole('img').textContent).toBe('((A + B) + (C · D))');
});

test('reads aloud a linear form', () => {
  render(<BoolExpression expr={parseBool("A'")} />);
  expect(screen.getByRole('img', { name: 'A barra' })).toBeInTheDocument();
});

test('shows the parser message for an invalid expression', () => {
  render(<BoolExpression expr="A+(B" />);
  expect(screen.getByText('Falta fechar um parêntese.')).toBeInTheDocument();
});
