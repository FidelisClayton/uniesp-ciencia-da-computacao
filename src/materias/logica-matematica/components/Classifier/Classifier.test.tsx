import { fireEvent, render, screen } from '@testing-library/react';
import { Classifier } from './Classifier';

const escrever = (v: string) => fireEvent.change(screen.getByLabelText('Expressão'), { target: { value: v } });

test('Aula 04, exercício 2: (A ∧ B) → (A ∨ B) is a tautologia, with the table', () => {
  render(<Classifier />);
  expect(screen.getByText('Tautologia')).toBeInTheDocument();
  expect(screen.getByText('todas as linhas são V: 4 de 4 linhas V.')).toBeInTheDocument();
  expect(screen.getAllByRole('row')).toHaveLength(1 + 4);
});

test('contradição and contingência (Aula 04, slides 40 to 42)', () => {
  render(<Classifier />);
  escrever('p ∧ ¬(p ∨ q)');
  expect(screen.getByText('Contradição')).toBeInTheDocument();
  escrever('p ∨ q → p');
  expect(screen.getByText('Contingência')).toBeInTheDocument();
  expect(screen.getByText('o resultado varia: 3 de 4 linhas V.')).toBeInTheDocument();
});

test('an example button fills the field', () => {
  render(<Classifier />);
  fireEvent.click(screen.getByRole('button', { name: /33 D/ }));
  expect(screen.getByLabelText('Expressão')).toHaveValue('p ∨ ¬p');
  expect(screen.getByText('Tautologia')).toBeInTheDocument();
});

test('an invalid expression shows the error and no verdict', () => {
  render(<Classifier />);
  escrever('p ∧ ∨ q');
  expect(screen.getByText(/posição 5/)).toBeInTheDocument();
  expect(screen.queryByText('Tautologia')).toBeNull();
  escrever('');
  expect(screen.getByText('Escreva uma expressão.')).toBeInTheDocument();
});

test('practice mode keeps the answer behind "Ver tabela e resposta"', () => {
  render(<Classifier praticar />);
  expect(screen.getByText('Tautologia')).not.toBeVisible();
  fireEvent.click(screen.getByRole('button', { name: 'Ver tabela e resposta' }));
  expect(screen.getByText('Tautologia')).toBeVisible();
});
