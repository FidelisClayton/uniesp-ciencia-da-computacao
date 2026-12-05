import { fireEvent, render, screen } from '@testing-library/react';
import { KarnaughMap } from './KarnaughMap';

const headers = (container: HTMLElement, cls: string) =>
  [...container.querySelectorAll(`[class*="${cls}"] > span`)].map((s) => s.textContent);

test('labels follow the Gray order 00 01 11 10', () => {
  const { container } = render(<KarnaughMap n={4} ones={[]} />);
  expect(headers(container, 'cols')).toEqual(['00', '01', '11', '10']);
  expect(headers(container, 'rows')).toEqual(['00', '01', '11', '10']);
  expect(container.textContent).toContain('AB');
  expect(container.textContent).toContain('CD');
});

test('3 variables: A in the rows, BC in the columns', () => {
  const { container } = render(<KarnaughMap n={3} ones={[]} />);
  expect(headers(container, 'cols')).toEqual(['00', '01', '11', '10']);
  expect(headers(container, 'rows')).toEqual(['0', '1']);
});

test('draws cell values, and one outline per group piece (a wrap-around group has two)', () => {
  const { container } = render(<KarnaughMap n={3} ones={[0, 2, 4, 6]} groups />);
  expect(container.querySelectorAll('[class*="cells"] > *')).toHaveLength(8);
  // columns 00 and 10 form one group split across the edge
  expect(container.querySelectorAll('[class*="groups"] > i')).toHaveLength(2);
});

test('the four corners form one group drawn in four pieces', () => {
  const { container } = render(<KarnaughMap n={4} ones={[0, 2, 8, 10]} groups />);
  expect(container.querySelectorAll('[class*="groups"] > i')).toHaveLength(4);
});

test('interactive cells toggle and move with the arrow keys', () => {
  const onToggle = vi.fn();
  render(<KarnaughMap n={3} ones={[]} onToggle={onToggle} />);
  const first = screen.getByRole('button', { name: 'Célula 000, valor 0' });
  expect(first).toHaveAttribute('tabindex', '0');
  first.focus();
  fireEvent.keyDown(first, { key: 'ArrowRight' });
  expect(screen.getByRole('button', { name: 'Célula 001, valor 0' })).toHaveFocus();
  fireEvent.keyDown(document.activeElement!, { key: 'ArrowDown' });
  expect(screen.getByRole('button', { name: 'Célula 101, valor 0' })).toHaveFocus();
  fireEvent.click(document.activeElement!);
  expect(onToggle).toHaveBeenCalledWith(5);
});

test('legend lists the terms of the solution', () => {
  render(<KarnaughMap n={2} ones={[0, 2]} groups legend />);
  expect(screen.getByText(/2 células/)).toBeInTheDocument();
});

test('empty and full maps explain themselves', () => {
  const { rerender } = render(<KarnaughMap n={3} ones={[]} legend />);
  expect(screen.getByText(/Nenhum/)).toBeInTheDocument();
  rerender(<KarnaughMap n={3} ones={[0, 1, 2, 3, 4, 5, 6, 7]} legend />);
  expect(screen.getByText(/Todas as células/)).toBeInTheDocument();
});
