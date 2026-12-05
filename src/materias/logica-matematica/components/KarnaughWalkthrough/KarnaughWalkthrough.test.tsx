import { fireEvent, render, screen } from '@testing-library/react';
import { describeBool, parseBool } from '../../lib/booleana';
import { karnaughSteps, solveKarnaugh, type MapSize } from '../../lib/karnaugh';
import { KarnaughWalkthrough } from './KarnaughWalkthrough';

const cases: [string, MapSize, number[]][] = [
  ['aula 10 ex 2', 3, [2, 3, 6, 7, 5]],
  ['aula 10 ex 6 (wrap-around)', 4, [3, 4, 5, 8, 9, 10, 11, 15]],
  ['all zeros', 3, []],
  ['all ones', 2, [0, 1, 2, 3]],
];

test.each(cases)('%s: one page per karnaughSteps step, ending with the solver\'s expression', (_, n, ones) => {
  render(<KarnaughWalkthrough n={n} ones={ones} />);
  const total = karnaughSteps(n, ones).length;
  expect(screen.getByText(`Passo 1 de ${total}`)).toBeInTheDocument();
  const prev = screen.getByRole('button', { name: 'Anterior' });
  const next = screen.getByRole('button', { name: 'Próximo' });
  expect(prev).toBeDisabled();
  for (let k = 1; k < total; k++) fireEvent.click(next);
  expect(screen.getByText(`Passo ${total} de ${total}`)).toBeInTheDocument();
  expect(next).toBeDisabled();
  const { expression } = solveKarnaugh(n, ones);
  const last = document.querySelector('[aria-live="polite"]') as HTMLElement;
  if (expression === '0') expect(last).toHaveTextContent('S = 0');
  else expect(screen.getAllByRole('img').at(-1)).toHaveAttribute('aria-label', describeBool(parseBool(expression)));
});

test('arrow keys move through the steps', () => {
  render(<KarnaughWalkthrough n={2} ones={[0, 2]} />);
  const root = screen.getByRole('group', { name: 'Passo a passo do mapa de Karnaugh' });
  fireEvent.keyDown(root, { key: 'ArrowRight' });
  expect(screen.getByText(/^Passo 2 de/)).toBeInTheDocument();
  fireEvent.keyDown(root, { key: 'ArrowLeft' });
  expect(screen.getByText(/^Passo 1 de/)).toBeInTheDocument();
});

test('cells fill in as the steps advance', () => {
  render(<KarnaughWalkthrough n={2} ones={[1]} />);
  const values = () => [...document.querySelectorAll('[class*="cells"] > div')].map((c) => c.textContent?.replace(/^\d/, ''));
  expect(values()).toEqual(['0', '', '', '']);
  fireEvent.click(screen.getByRole('button', { name: 'Próximo' }));
  expect(values()).toEqual(['0', '1', '', '']);
});
