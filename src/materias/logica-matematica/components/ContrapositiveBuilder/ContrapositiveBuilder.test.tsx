import { fireEvent, render, screen, within } from '@testing-library/react';
import { ContrapositiveBuilder } from './ContrapositiveBuilder';

const peca = (nome: string) => fireEvent.click(within(screen.getByRole('group', { name: 'Peças' })).getByRole('button', { name: nome }));
const conferir = () => fireEvent.click(screen.getByRole('button', { name: 'Conferir' }));

test('contrapositive of "Se chove, então o chão está molhado" (Aula 05, slide 21)', () => {
  render(<ContrapositiveBuilder />);
  for (const p of ['Se', 'o chão não está molhado', 'então', 'não chove']) peca(p);
  expect(screen.getByRole('group', { name: 'Sua frase' })).toHaveTextContent('Seo chão não está molhadoentãonão chove');
  conferir();
  expect(screen.getByText('Certo.')).toBeInTheDocument();
  expect(screen.getByText('Sua frase: Se o chão não está molhado então não chove')).toBeInTheDocument();
});

test('the inverse is wrong and the message names the row where the columns differ', () => {
  render(<ContrapositiveBuilder />);
  for (const p of ['Se', 'não chove', 'então', 'o chão não está molhado']) peca(p);
  conferir();
  expect(screen.getByText('Ainda não.')).toBeInTheDocument();
  expect(screen.getByText('P=V')).toBeInTheDocument();
});

test('an incomplete sentence, a placed piece is removed by touching it, and Limpar', () => {
  render(<ContrapositiveBuilder />);
  peca('Se');
  conferir();
  expect(screen.getByText('Frase incompleta.')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Tirar: Se' }));
  expect(within(screen.getByRole('group', { name: 'Sua frase' })).queryAllByRole('button')).toHaveLength(0);
  peca('chove');
  fireEvent.click(screen.getByRole('button', { name: 'Limpar' }));
  expect(screen.getByText('Toque nas peças abaixo')).toBeInTheDocument();
});

test('"ou" form: ¬P ∨ Q is right, and an equivalent condicional is flagged as another form', () => {
  render(<ContrapositiveBuilder />);
  fireEvent.click(screen.getByRole('button', { name: 'Forma com "ou"' }));
  for (const p of ['não chove', 'ou', 'o chão está molhado']) peca(p);
  conferir();
  expect(screen.getByText('Certo.')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'João estuda' }));
  for (const p of ['Se', 'ele não passará na prova', 'então', 'João não estuda para a prova']) peca(p);
  conferir();
  expect(screen.getByText('Equivalente, mas é outra forma.')).toBeInTheDocument();
});
