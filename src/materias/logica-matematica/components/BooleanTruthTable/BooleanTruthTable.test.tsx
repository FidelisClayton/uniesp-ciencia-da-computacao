import { fireEvent, render, screen } from '@testing-library/react';
import { BooleanTruthTable } from './BooleanTruthTable';

test('one column per gate: S1, S2… then S, with 2^n rows', () => {
  render(<BooleanTruthTable expr="(A+B)·C·(B+D)" />);
  const heads = screen.getAllByRole('columnheader').map((h) => /^S\d?|^[A-D]/.exec(h.textContent!)![0]);
  expect(heads).toEqual(['A', 'B', 'C', 'D', 'S1', 'S2', 'S']);
  expect(screen.getAllByRole('row')).toHaveLength(1 + 16);
});

test('highlights the current row and selects a row on click', () => {
  const onSelect = vi.fn();
  render(<BooleanTruthTable expr="A·B" current={{ A: 1, B: 0 }} onSelectRow={onSelect} />);
  const rows = screen.getAllByRole('row');
  expect(rows[3]).toHaveAttribute('aria-current', 'true');
  fireEvent.click(rows[4]!);
  expect(onSelect).toHaveBeenCalledWith({ A: 1, B: 1 });
});

test('practice: wrong cell is flagged, right ones pass, empty are counted', () => {
  render(<BooleanTruthTable expr="A·B" intermediate={false} mode="practice" />);
  // S = A·B is 0,0,0,1. Fill row 1 right (0), row 4 wrong (0).
  const cell = (r: number) => screen.getByRole('button', { name: new RegExp(`^Linha ${r}, S`) });
  fireEvent.click(cell(1)); // empty -> 0
  fireEvent.click(cell(4)); // empty -> 0 (wrong, should be 1)
  fireEvent.click(screen.getByRole('button', { name: 'Conferir' }));
  expect(cell(1)).toHaveAccessibleName('Linha 1, S: 0, certo');
  expect(cell(4)).toHaveAccessibleName('Linha 4, S: 0, errado');
  expect(screen.getByText('1 de 4 certas.')).toBeInTheDocument();
  expect(screen.getByText(/2 vazias/)).toBeInTheDocument();
  // fix row 4, fill the rest
  fireEvent.click(cell(4)); // 0 -> 1
  fireEvent.click(cell(2));
  fireEvent.click(cell(3));
  fireEvent.click(screen.getByRole('button', { name: 'Conferir' }));
  expect(screen.getByText('Tabela completa e certa.')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Limpar' }));
  expect(cell(1)).toHaveAccessibleName('Linha 1, S: vazio');
});

test('steps: columns appear one at a time with the gate rule', () => {
  render(<BooleanTruthTable expr="A·B+C" mode="steps" outputName="F" />);
  expect(screen.getAllByRole('columnheader')).toHaveLength(3);
  fireEvent.click(screen.getByRole('button', { name: 'Próxima coluna' }));
  expect(screen.getByText(/a porta E dá 1 só quando todas as entradas são 1/)).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Próxima coluna' }));
  expect(screen.getByText(/A tabela está completa/)).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Próxima coluna' })).toBeDisabled();
  fireEvent.click(screen.getByRole('button', { name: 'Recomeçar' }));
  expect(screen.getAllByRole('columnheader')).toHaveLength(3);
});
