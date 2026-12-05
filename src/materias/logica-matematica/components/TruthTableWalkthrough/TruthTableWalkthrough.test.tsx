import { fireEvent, render, screen, within } from '@testing-library/react';
import { truthTable, walkthroughSteps } from '../../lib/proposicional';
import { TruthTableWalkthrough } from './TruthTableWalkthrough';

const proximo = () => fireEvent.click(screen.getByRole('button', { name: /Próximo|Recomeçar/ }));
const bodyRows = () => screen.getAllByRole('row').slice(1);
const textos = (tr: HTMLElement) => within(tr).getAllByRole('cell').map((c) => c.textContent);

test('one step per stage and a final table equal to truthTable', () => {
  const expr = '(¬p) ∨ (q → r)';
  const n = walkthroughSteps(expr).length;
  render(<TruthTableWalkthrough expressao={expr} />);
  expect(screen.getByText(`Passo 1 de ${n}`)).toBeInTheDocument();
  for (let i = 1; i < n; i++) proximo();
  expect(screen.getByText(`Passo ${n} de ${n}`)).toBeInTheDocument();
  const t = truthTable(expr);
  expect(bodyRows().map(textos)).toEqual(t.rows.map((r) => [...t.vars.map((v) => (r.env[v] ? 'V' : 'F')), ...r.vals.map((x) => (x ? 'V' : 'F'))]));
  expect(screen.getByRole('button', { name: 'Recomeçar' })).toBeInTheDocument();
});

test('starts with headers only, then 8 empty rows, then the last variable first', () => {
  render(<TruthTableWalkthrough />);
  expect(bodyRows()).toHaveLength(0);
  proximo();
  expect(bodyRows()).toHaveLength(8);
  expect(screen.getByText(/8 linhas/)).toBeInTheDocument();
  proximo();
  expect(bodyRows().map(textos)[1]).toEqual(['·', '·', 'F', '·', '·', '·']);
});

test('highlights the deciding rows of → (lines 2 and 6) before the table is final', () => {
  render(<TruthTableWalkthrough />);
  for (let i = 0; i < 6; i++) proximo();
  expect(screen.getByText(/V com F dá F/)).toBeInTheDocument();
  expect(bodyRows().flatMap((r, i) => (r.hasAttribute('data-destaque') ? [i + 1] : []))).toEqual([2, 6]);
});

test('Anterior goes back, is disabled at the start, and arrow keys move', () => {
  render(<TruthTableWalkthrough />);
  const anterior = screen.getByRole('button', { name: 'Anterior' });
  expect(anterior).toHaveAttribute('aria-disabled', 'true');
  fireEvent.keyDown(anterior, { key: 'ArrowRight' });
  expect(screen.getByText(/Passo 2 de/)).toBeInTheDocument();
  fireEvent.keyDown(anterior, { key: 'ArrowLeft' });
  expect(screen.getByText(/Passo 1 de/)).toBeInTheDocument();
  proximo();
  fireEvent.click(anterior);
  expect(screen.getByText(/Passo 1 de/)).toBeInTheDocument();
});

test('the last step names the verdict and the citation', () => {
  render(<TruthTableWalkthrough confira="o slide 28 da aula 02" />);
  for (let i = 0; i < 8; i++) proximo();
  expect(screen.getByText(/Confira com o slide 28 da aula 02/)).toBeInTheDocument();
  expect(screen.getByText('contingência')).toBeInTheDocument();
});
