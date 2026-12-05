import { fireEvent, render, screen, within } from '@testing-library/react';
import { truthTable } from '../../lib/proposicional';
import { TruthTable } from './TruthTable';

const vf = (b: boolean) => (b ? 'V' : 'F');
const cells = (tr: HTMLElement) => within(tr).getAllByRole('cell').map((c) => c.textContent);
const bodyRows = () => screen.getAllByRole('row').slice(1);

test('Aula 02, atividade 1: one column per subexpression and every row come from the engine', () => {
  const t = truthTable('(¬p) ∨ (q → r)');
  render(<TruthTable expressao="(¬p) ∨ (q → r)" />);
  expect(screen.getAllByRole('columnheader').map((h) => h.textContent)).toEqual([...t.vars, ...t.strs]);
  expect(bodyRows().map(cells)).toEqual(t.rows.map((r) => [...t.vars.map((v) => vf(r.env[v])), ...r.vals.map(vf)]));
});

test('highlights the requested rows', () => {
  render(<TruthTable expressao="(p ∧ q) → r" destacarLinha={[1]} />);
  const marked = bodyRows().filter((r) => r.hasAttribute('data-destaque'));
  expect(marked).toHaveLength(1);
  expect(cells(marked[0])).toEqual(['V', 'V', 'F', 'V', 'F']);
});

test('practice mode hides the computed columns until "Ver resposta"', () => {
  render(<TruthTable expressao="¬p ∧ ¬q" praticar />);
  expect(bodyRows().map((r) => cells(r).slice(2))).toEqual([['·', '·', '·'], ['·', '·', '·'], ['·', '·', '·'], ['·', '·', '·']]);
  fireEvent.click(screen.getByRole('button', { name: 'Ver resposta' }));
  expect(bodyRows().map((r) => cells(r).slice(-1))).toEqual([['F'], ['F'], ['F'], ['V']]);
  expect(screen.getByRole('button', { name: 'Esconder resposta' })).toHaveAttribute('aria-expanded', 'true');
});

test('keeps the slide row order and the last column the slide printed', () => {
  render(
    <TruthTable
      expressao="A → (B → A)"
      linhas={[{ A: true, B: true }, { A: true, B: false }, { A: false, B: false }, { A: false, B: true }]}
      resultado={[true, true, true, false]}
      soResultado
    />,
  );
  expect(bodyRows().map(cells)).toEqual([['V', 'V', '·', 'V'], ['V', 'F', '·', 'V'], ['F', 'F', '·', 'V'], ['F', 'V', '·', 'F']]);
});

test('an invalid expression shows a message instead of a table', () => {
  render(<TruthTable expressao="p ∧ ∨" />);
  expect(screen.getByRole('alert')).toBeInTheDocument();
  expect(screen.queryByRole('table')).toBeNull();
});

test('ocultas blanks the given cells and keeps the rest', () => {
  render(<TruthTable expressao="¬p → ¬q" ocultas={[[0, 2], [1, 4]]} />);
  expect(bodyRows().map(cells)).toEqual([
    ['V', 'V', '·', 'F', 'V'],
    ['V', 'F', 'F', 'V', '·'],
    ['F', 'V', 'V', 'F', 'F'],
    ['F', 'F', 'V', 'V', 'V'],
  ]);
});
