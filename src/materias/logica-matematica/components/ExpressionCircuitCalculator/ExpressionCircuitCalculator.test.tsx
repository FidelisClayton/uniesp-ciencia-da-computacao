import { fireEvent, render, screen } from '@testing-library/react';
import { ExpressionCircuitCalculator } from './ExpressionCircuitCalculator';

const type = (v: string) => fireEvent.change(screen.getByRole('textbox'), { target: { value: v } });

test('draws the circuit and the table of the typed expression', () => {
  render(<ExpressionCircuitCalculator initial="A·B+C" />);
  expect(screen.getByRole('group', { name: 'Tabela-verdade' })).toBeInTheDocument();
  expect(screen.getAllByRole('row')).toHaveLength(1 + 8);
  type('A+B');
  expect(screen.getAllByRole('row')).toHaveLength(1 + 4);
});

test('errors keep the last good circuit', () => {
  render(<ExpressionCircuitCalculator initial="A+B" />);
  type('A+(B');
  expect(screen.getByText('Falta fechar um parêntese.')).toBeInTheDocument();
  expect(screen.getAllByRole('row')).toHaveLength(1 + 4);
  type('A+B+C+D+E');
  expect(screen.getByText('Use no máximo 4 letras.')).toBeInTheDocument();
});
