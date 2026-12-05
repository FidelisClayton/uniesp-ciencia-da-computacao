import { fireEvent, render, screen } from '@testing-library/react';
import { LiveCircuit } from './LiveCircuit';

test('switches, circuit and table stay in step', () => {
  render(<LiveCircuit items={[{ expr: 'A·B' }]} table="saida" initial={{ A: 1 }} />);
  expect(screen.getByText('S = 0')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Interruptor B' }));
  expect(screen.getByText('S = 1')).toBeInTheDocument();
  const rows = screen.getAllByRole('row');
  expect(rows[4]).toHaveAttribute('aria-current', 'true');
});

test('clicking a table row sets the inputs', () => {
  render(<LiveCircuit items={[{ expr: 'A+B' }]} table="saida" />);
  fireEvent.click(screen.getAllByRole('row')[3]!); // A=1, B=0
  expect(screen.getByRole('button', { name: 'Interruptor A' })).toHaveAttribute('aria-pressed', 'true');
  expect(screen.getByRole('button', { name: 'Interruptor B' })).toHaveAttribute('aria-pressed', 'false');
});

test('two circuits share the switches (De Morgan)', () => {
  render(<LiveCircuit items={[{ expr: '!(A·B)' }, { expr: '!A+!B' }]} table="none" initial={{ A: 1, B: 1 }} />);
  expect(screen.getAllByText('S = 0')).toHaveLength(2);
  fireEvent.click(screen.getByRole('button', { name: 'Interruptor A' }));
  expect(screen.getAllByText('S = 1')).toHaveLength(2);
});
