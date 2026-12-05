import { fireEvent, render, screen } from '@testing-library/react';
import { CircuitReader } from './CircuitReader';

const circuits = [
  { expr: '!(!(A·B)+!(C·D))', label: 'Exercício final 2' },
  { expr: 'A+!B', label: 'Exemplo 3' },
];

const write = (v: string) => fireEvent.change(screen.getByRole('textbox'), { target: { value: v } });

test('accepts an equivalent rewrite (De Morgan)', () => {
  render(<CircuitReader circuits={circuits} />);
  write('(A·B)·(C·D)');
  fireEvent.click(screen.getByRole('button', { name: 'Conferir' }));
  expect(screen.getByText(/^Equivalente/)).toBeInTheDocument();
});

test('rejects a wrong one and names the first differing row', () => {
  render(<CircuitReader circuits={circuits} />);
  write('(A+B)+(C·D)');
  fireEvent.click(screen.getByRole('button', { name: 'Conferir' }));
  expect(screen.getByText(/^Ainda não\. Com A=0, B=0, C=1, D=1, sua expressão dá 1 e o circuito dá 0/)).toBeInTheDocument();
});

test('reports a syntax error and previews valid input', () => {
  render(<CircuitReader circuits={circuits} />);
  write('A+(B');
  expect(screen.getAllByText('Falta fechar um parêntese.')).toHaveLength(1);
  write('A+B');
  expect(screen.getByText(/Você escreveu/)).toBeInTheDocument();
  write('');
  fireEvent.click(screen.getByRole('button', { name: 'Conferir' }));
  expect(screen.getByText('Digite uma expressão.')).toBeInTheDocument();
});

test('shows the answer by gate and resets when the circuit changes', () => {
  render(<CircuitReader circuits={circuits} />);
  fireEvent.click(screen.getByRole('button', { name: 'Mostrar a resposta' }));
  expect(screen.getByText('S1 (NAND)')).toBeInTheDocument();
  expect(screen.getByText('S (NOR)')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Exemplo 3' }));
  expect(screen.queryByText('S1 (NAND)')).toBeNull();
  write('A+!B');
  fireEvent.click(screen.getByRole('button', { name: 'Conferir' }));
  expect(screen.getByText(/^Equivalente/)).toBeInTheDocument();
});
