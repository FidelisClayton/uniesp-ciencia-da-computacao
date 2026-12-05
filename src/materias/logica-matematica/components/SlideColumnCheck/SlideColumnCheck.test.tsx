import { fireEvent, render, screen } from '@testing-library/react';
import { SlideColumnCheck, slideColumnItem } from './SlideColumnCheck';

const ex3 = { expressao: 'A → (B → A)', ultimaColuna: 'VVVF', citacao: 'Aula 04, exercício 3', ordemLinhas: [[1, 1], [1, 0], [0, 0], [0, 1]] as (0 | 1)[][] };

test('Aula 04, exercício 3: shows the slide column, the slide row order and the question', () => {
  render(<SlideColumnCheck {...ex3} />);
  expect(screen.getByText('Última coluna no slide, de cima para baixo:')).toBeInTheDocument();
  expect(screen.getByText('V V V F')).toBeInTheDocument();
  expect(screen.getByText(/ordem do slide/)).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Certo' })).toBeInTheDocument();
  expect(screen.getByText('Aula 04, exercício 3')).toBeInTheDocument();
});

test('the printed column is wrong: Errado is the answer, and the explanation names the row', () => {
  render(<SlideColumnCheck {...ex3} />);
  fireEvent.click(screen.getByRole('button', { name: 'Errado' }));
  expect(screen.getByText('Você acertou.')).toBeInTheDocument();
  expect(screen.getByText(/linha 4 \(A = F, B = V\): o slide traz F, o certo é V/)).toBeInTheDocument();
  expect(screen.getByText('V V V V')).toBeInTheDocument();
  expect(screen.getByText('Aula 04, exercício 3')).toBeInTheDocument();
});

test('Aula 04, exercício 6: a column that matches the table is Certo', () => {
  render(<SlideColumnCheck expressao="(¬P) ∨ (Q → R)" ultimaColuna="VFVVVVVV" citacao="Aula 04, exercício 6" />);
  fireEvent.click(screen.getByRole('button', { name: 'Certo' }));
  expect(screen.getByText('Você acertou.')).toBeInTheDocument();
  expect(screen.getByText('A coluna do slide está certa.')).toBeInTheDocument();
});

test('a gabarito that disagrees with the computed table throws, in the component and in the item', () => {
  const ruim = { expressao: '(¬P) ∨ (Q → R)', ultimaColuna: 'VFVVVVVV', citacao: 'Aula 04, exercício 6', gabarito: false };
  vi.spyOn(console, 'error').mockImplementation(() => {});
  expect(() => render(<SlideColumnCheck {...ruim} />)).toThrow(/gabarito diz Errado/);
  expect(() => slideColumnItem(ruim)).toThrow(/gabarito diz Errado/);
  expect(() => slideColumnItem({ ...ruim, gabarito: true })).not.toThrow();
});
