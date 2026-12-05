import { fireEvent, render, screen } from '@testing-library/react';
import { DeMorganProof } from './DeMorganProof';

const ROWS = [
  [0, 0],
  [0, 1],
  [1, 0],
  [1, 1],
];

test('both circuits give the same S for all four inputs, for both laws', () => {
  render(<DeMorganProof />);
  for (const gate of ['NAND', 'NOR']) {
    fireEvent.click(screen.getByRole('button', { name: gate }));
    for (const [a, b] of ROWS) {
      const sw = (n: string) => screen.getByRole('button', { name: `Interruptor ${n}` });
      if ((sw('A').getAttribute('aria-pressed') === 'true') !== !!a) fireEvent.click(sw('A'));
      if ((sw('B').getAttribute('aria-pressed') === 'true') !== !!b) fireEvent.click(sw('B'));
      const outs = screen.getAllByText(/^S = [01]$/).map((e) => e.textContent);
      expect(outs).toHaveLength(2);
      expect(outs[0]).toBe(outs[1]);
    }
  }
});

test('shows the slide quote of the chosen law', () => {
  render(<DeMorganProof law={1} />);
  expect(screen.getByText(/Uma operação NOR é igual a uma operação AND/)).toBeInTheDocument();
});
