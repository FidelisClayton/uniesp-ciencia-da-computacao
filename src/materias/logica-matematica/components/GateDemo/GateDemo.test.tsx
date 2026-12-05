import { fireEvent, render, screen } from '@testing-library/react';
import { GATES, boolAssignments, gateOutput } from '../../lib/booleana';
import { GateDemo } from './GateDemo';

describe.each(GATES.filter((g) => g.key !== 'NOT'))('$key', ({ key }) => {
  test('lamp follows gateOutput for every input combination', () => {
    render(<GateDemo gate={key} />);
    let a = 0;
    let b = 0;
    for (const e of boolAssignments(['A', 'B'])) {
      if (e.A !== a) (fireEvent.click(screen.getByRole('button', { name: 'Interruptor A' })), (a = e.A!));
      if (e.B !== b) (fireEvent.click(screen.getByRole('button', { name: 'Interruptor B' })), (b = e.B!));
      const out = gateOutput(key, [a, b]);
      expect(screen.getByRole('status')).toHaveTextContent(`Lâmpada ${out ? 'acesa' : 'apagada'}: S = `);
      expect(screen.getByRole('status').textContent).toMatch(new RegExp(`= ${out}$`));
    }
  });
});

test('NOT has one switch and inverts', () => {
  render(<GateDemo gate="NOT" />);
  expect(screen.queryByRole('button', { name: 'Interruptor B' })).toBeNull();
  expect(screen.getByRole('status')).toHaveTextContent('Lâmpada acesa');
  fireEvent.click(screen.getByRole('button', { name: 'Interruptor A' }));
  expect(screen.getByRole('status')).toHaveTextContent('Lâmpada apagada');
});

test('series circuit: both switches are needed; row click sets the inputs', () => {
  render(<GateDemo gate="AND" />);
  expect(screen.getByRole('img', { name: /em série e uma lâmpada apagada/ })).toBeInTheDocument();
  fireEvent.click(screen.getAllByRole('row')[4]!); // A=1, B=1
  expect(screen.getByRole('img', { name: /em série e uma lâmpada acesa/ })).toBeInTheDocument();
});
