import { fireEvent, render, screen } from '@testing-library/react';
import { CicloDaAcao } from './CicloDaAcao';

test('starts on stage 1 and shows its gulf and questions', () => {
  render(<CicloDaAcao src="Aula 06, slides 30 a 32" />);
  expect(screen.getByRole('button', { name: /Formação da intenção/ })).toHaveAttribute('aria-pressed', 'true');
  expect(screen.getByText(/Quero procurar a referência completa/)).toBeInTheDocument();
  expect(screen.getByText('Como isto funciona? · O que posso fazer?')).toBeInTheDocument();
  expect(screen.getByText('Aula 06, slides 30 a 32')).toBeInTheDocument();
});

test('tapping an evaluation stage switches example, gulf and questions', () => {
  render(<CicloDaAcao />);
  fireEvent.click(screen.getByRole('button', { name: /Percepção do estado/ }));
  expect(screen.getByRole('button', { name: /Percepção do estado/ })).toHaveAttribute('aria-pressed', 'true');
  expect(screen.getByText('Apareceu uma nova tela com dados de livro.')).toBeInTheDocument();
  expect(screen.getByText('O que aconteceu? · É o que eu esperava?')).toBeInTheDocument();
  expect(screen.getByText(/Dificuldade de entender o resultado/)).toBeInTheDocument();
});
