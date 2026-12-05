import { fireEvent, render, screen, within } from '@testing-library/react';
import { describeBool, parseBool } from '../../lib/booleana';
import { solveKarnaugh } from '../../lib/karnaugh';
import { KarnaughEditor } from './KarnaughEditor';

const shown = () => within(document.querySelector('[aria-live="polite"]') as HTMLElement).getByRole('img').getAttribute('aria-label');
const expected = (n: 2 | 3 | 4, ones: number[]) => describeBool(parseBool(solveKarnaugh(n, ones).expression));

test('starts with the preset and shows its minimal expression', () => {
  render(<KarnaughEditor />);
  expect(shown()).toBe(expected(3, [0, 1, 4, 5, 7]));
});

test('toggling cells updates the expression to the solver\'s', () => {
  render(<KarnaughEditor initialN={3} initialOnes={[]} />);
  expect(document.querySelector('[aria-live="polite"]')).toHaveTextContent('0');
  for (const bits of ['010', '011', '110', '111', '101']) fireEvent.click(screen.getByRole('button', { name: `Célula ${bits}, valor 0` }));
  expect(shown()).toBe(expected(3, [2, 3, 6, 7, 5]));
  fireEvent.click(screen.getByRole('button', { name: 'Célula 101, valor 1' }));
  expect(shown()).toBe(expected(3, [2, 3, 6, 7]));
  expect(screen.getByText('Confere com todas as células')).toBeInTheDocument();
});

test('switching the number of variables loads that size\'s preset; clear empties the map', () => {
  render(<KarnaughEditor />);
  fireEvent.click(screen.getByRole('button', { name: '4 variáveis' }));
  expect(screen.getAllByRole('button', { name: /^Célula/ })).toHaveLength(16);
  expect(shown()).toBe(expected(4, [0, 2, 8, 10, 5, 7, 13, 15]));
  fireEvent.click(screen.getByRole('button', { name: 'Limpar' }));
  expect(screen.getByText('Nenhum', { exact: false })).toBeInTheDocument();
});

test('all ones gives 1', () => {
  render(<KarnaughEditor initialN={2} initialOnes={[0, 1, 2, 3]} />);
  expect(screen.getByText(/^Todas as células têm/)).toBeInTheDocument();
});
