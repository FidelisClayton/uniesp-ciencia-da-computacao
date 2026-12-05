import { fireEvent, render, screen } from '@testing-library/react';
import { format } from '../../lib/proposicional';
import { ExpressionInput } from './ExpressionInput';

const campo = () => screen.getByLabelText('Expressão') as HTMLInputElement;
const tecla = (nome: string) => fireEvent.click(screen.getByRole('button', { name: nome }));

test('the keypad types symbols and letters, and ⌫ and limpar remove them', () => {
  render(<ExpressionInput />);
  tecla('p');
  tecla('e');
  tecla('q');
  expect(campo().value).toBe('p∧q');
  tecla('apagar');
  expect(campo().value).toBe('p∧');
  tecla('limpar');
  expect(campo().value).toBe('');
});

test('inserts at the caret', () => {
  render(<ExpressionInput defaultValue="pq" />);
  campo().setSelectionRange(1, 1);
  tecla('ou');
  expect(campo().value).toBe('p∨q');
});

test('keypad has the connectives, parentheses, V, F and the letters', () => {
  render(<ExpressionInput />);
  for (const n of ['não', 'e', 'ou', 'ou exclusivo', 'se, então', 'se e somente se', 'abre parênteses', 'fecha parênteses', 'V', 'F', 'p', 'q', 'r', 's']) {
    expect(screen.getByRole('button', { name: n })).toBeInTheDocument();
  }
});

test('accepts the slide spellings and reports the parsed expression', () => {
  const onChange = vi.fn();
  render(<ExpressionInput onChange={onChange} />);
  fireEvent.change(campo(), { target: { value: '~p ^ q v r -> s' } });
  const [expr] = onChange.mock.calls.at(-1)!;
  expect(format(expr)).toBe('¬p ∧ q ∨ r → s');
});

test('shows the engine error with its position and gives null', () => {
  const onChange = vi.fn();
  render(<ExpressionInput onChange={onChange} />);
  fireEvent.change(campo(), { target: { value: 'p ∧ ∨ q' } });
  expect(screen.getByText(/posição 5/)).toBeInTheDocument();
  expect(campo()).toHaveAttribute('aria-invalid', 'true');
  expect(onChange).toHaveBeenLastCalledWith(null, 'p ∧ ∨ q');
});

test('rejects more than five different propositions', () => {
  render(<ExpressionInput defaultValue="a ∧ b ∧ c ∧ d ∧ e ∧ f" />);
  expect(screen.getByText('Use no máximo 5 proposições diferentes.')).toBeInTheDocument();
});

test('teclado=false hides the keypad', () => {
  render(<ExpressionInput teclado={false} />);
  expect(screen.queryByRole('group', { name: 'Teclado de expressão' })).toBeNull();
});
