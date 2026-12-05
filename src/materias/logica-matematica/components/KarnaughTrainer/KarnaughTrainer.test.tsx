import { fireEvent, render, screen } from '@testing-library/react';
import { mulberry32 } from '../../lib/booleana';
import { karnaughPlace, randomMap, solveKarnaugh } from '../../lib/karnaugh';
import { KarnaughTrainer } from './KarnaughTrainer';

const SEED = 42;
const truth = randomMap(mulberry32(SEED), 3);
const bits = (m: number) => m.toString(2).padStart(3, '0');
const cell = (m: number, v: 0 | 1) => screen.getByRole('button', { name: `Célula ${bits(m)}, valor ${v}` });
const fillMap = (cells: Iterable<number>) => [...cells].forEach((m) => fireEvent.click(cell(m, 0)));
const typeExpr = (s: string) => fireEvent.change(screen.getByLabelText('Expressão de S, em texto'), { target: { value: s } });

test('a seed draws the same table every time', () => {
  const { unmount } = render(<KarnaughTrainer seed={SEED} />);
  const rows = () => [...document.querySelectorAll('tbody tr')].map((r) => r.lastElementChild?.textContent);
  const first = rows();
  expect(first.filter((v) => v === '1')).toHaveLength(truth.size);
  unmount();
  render(<KarnaughTrainer seed={SEED} />);
  expect(rows()).toEqual(first);
});

test('right map, then a right minimal expression', () => {
  const onSolved = vi.fn();
  render(<KarnaughTrainer seed={SEED} onSolved={onSolved} />);
  fillMap(truth);
  fireEvent.click(screen.getByRole('button', { name: 'Conferir o mapa' }));
  expect(screen.getByText('Mapa certo.')).toBeInTheDocument();
  typeExpr(solveKarnaugh(3, truth).expression);
  fireEvent.click(screen.getByRole('button', { name: 'Conferir' }));
  expect(screen.getByText('Certo, e na forma mínima.')).toBeInTheDocument();
  expect(onSolved).toHaveBeenCalledOnce();
});

test('a wrong map marks the wrong cells', () => {
  render(<KarnaughTrainer seed={SEED} />);
  const other = [0, 1, 2, 3, 4, 5, 6, 7].find((m) => !truth.has(m))!;
  fillMap([...truth, other]);
  fireEvent.click(screen.getByRole('button', { name: 'Conferir o mapa' }));
  expect(screen.getByText('1 célula errada.')).toBeInTheDocument();
  expect(screen.queryByText('Mapa certo.')).not.toBeInTheDocument();
});

test('right map but a non-minimal and then a wrong expression', () => {
  render(<KarnaughTrainer fixed={{ n: 2, truth: [0, 2] }} />);
  fireEvent.click(screen.getByRole('button', { name: 'Célula 00, valor 0' }));
  fireEvent.click(screen.getByRole('button', { name: 'Célula 10, valor 0' }));
  fireEvent.click(screen.getByRole('button', { name: 'Conferir o mapa' }));
  typeExpr('!A·!B+A·!B');
  fireEvent.click(screen.getByRole('button', { name: 'Conferir' }));
  expect(screen.getByText('Certo, mas dá para simplificar.')).toBeInTheDocument();
  typeExpr('B');
  fireEvent.click(screen.getByRole('button', { name: 'Conferir' }));
  expect(screen.getByText('Ainda não.')).toBeInTheDocument();
});

test('detects the 00 01 10 11 column order', () => {
  const t = new Set([1, 2, 5]);
  render(<KarnaughTrainer fixed={{ n: 3, truth: t }} />);
  for (const m of karnaughPlace(3, t, false, true)) fireEvent.click(cell(m, 0));
  fireEvent.click(screen.getByRole('button', { name: 'Conferir o mapa' }));
  expect(document.querySelector('[aria-live="polite"]')).toHaveTextContent('Parece que você usou a ordem 00, 01, 10, 11 nas colunas');
});

test('reveal shows the answer; another table draws a new one', () => {
  render(<KarnaughTrainer seed={SEED} />);
  fireEvent.click(screen.getByRole('button', { name: 'Ver resposta' }));
  expect(screen.queryByRole('button', { name: 'Conferir o mapa' })).not.toBeInTheDocument();
  expect(screen.getAllByRole('img').length).toBeGreaterThan(0);
  fireEvent.click(screen.getByRole('button', { name: 'Outra tabela' }));
  expect(screen.getByRole('button', { name: 'Conferir o mapa' })).toBeInTheDocument();
});
