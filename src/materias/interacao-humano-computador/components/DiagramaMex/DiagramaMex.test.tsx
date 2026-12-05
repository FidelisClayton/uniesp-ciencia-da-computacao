import { fireEvent, render, screen } from '@testing-library/react';
import { DiagramaMex } from './DiagramaMex';

const next = () => fireEvent.click(screen.getByRole('button', { name: 'Próximo' }));

test('grows one element per step and jumps back when a drawn part is tapped', () => {
  render(<DiagramaMex />);
  expect(screen.getByRole('button', { name: 'Indivíduo' })).toBeInTheDocument();
  expect(screen.queryByRole('button', { name: 'Artefatos' })).toBeNull();
  next();
  next();
  expect(screen.getByText('Passo 3 de 6')).toBeInTheDocument();
  expect(screen.getByText('Aula 08, slide 24')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Indivíduo' }));
  expect(screen.getByText('Passo 1 de 6')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Voltar' })).toBeDisabled();
});

test('without controlavel the build ends at Contexto', () => {
  render(<DiagramaMex />);
  for (let k = 0; k < 5; k++) next();
  expect(screen.getByText('Aula 08, slide 22')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Próximo' })).toBeDisabled();
});

test('controlavel adds a last step citing aula 10, slide 8', () => {
  render(<DiagramaMex controlavel />);
  for (let k = 0; k < 6; k++) next();
  expect(screen.getByText('Passo 7 de 7')).toBeInTheDocument();
  expect(screen.getByText(/mais prováveis de se controlar/)).toBeInTheDocument();
  expect(screen.getByText('Aula 10, slide 8')).toBeInTheDocument();
});
