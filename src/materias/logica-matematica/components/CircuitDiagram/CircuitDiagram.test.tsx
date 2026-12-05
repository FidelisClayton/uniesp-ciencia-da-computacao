import { fireEvent, render, screen } from '@testing-library/react';
import { CircuitDiagram } from './CircuitDiagram';

test('plain drawing names the circuit and shows gate names S1, S2, S', () => {
  render(<CircuitDiagram expr="(A+B)·C·(B+D)" />);
  expect(screen.getByRole('img', { name: /^Circuito de S = \(A ou B\) e C e \(B ou D\)/ })).toBeInTheDocument();
  expect(screen.getByText('S1')).toBeInTheDocument();
  expect(screen.getByText('S2')).toBeInTheDocument();
});

test('live values follow the environment', () => {
  render(<CircuitDiagram expr="!(A+B)" env={{ A: 0, B: 0 }} />);
  expect(screen.getByText('S = 1')).toBeInTheDocument();
});

test('input pills are buttons that toggle the variable', () => {
  const onToggle = vi.fn();
  render(<CircuitDiagram expr="A·B" env={{ A: 1, B: 0 }} onToggleInput={onToggle} />);
  fireEvent.click(screen.getByRole('button', { name: 'Entrada B, valor 0' }));
  expect(onToggle).toHaveBeenCalledWith('B');
  fireEvent.keyDown(screen.getByRole('button', { name: 'Entrada A, valor 1' }), { key: 'Enter' });
  expect(onToggle).toHaveBeenCalledWith('A');
});

test('invalid expression shows the parser message', () => {
  render(<CircuitDiagram expr="A+(B" />);
  expect(screen.getByText('Falta fechar um parêntese.')).toBeInTheDocument();
});
