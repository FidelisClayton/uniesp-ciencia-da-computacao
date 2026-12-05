import { fireEvent, render, screen } from '@testing-library/react';
import { Quiz, type QuizItem } from './Quiz';

const items: QuizItem[] = [
  { q: 'p ∧ q com V e V?', o: ['V', 'F'], a: 0, why: 'V ∧ V = V.', src: 'Aula 01, slide 24' },
  { q: 'p ∨ q com F e F?', o: ['V', 'F'], a: 1, why: 'F ∨ F = F.', src: 'Aula 01, slide 26' },
];

test('right answer: feedback, explanation, citation, then next', () => {
  render(<Quiz items={items} />);
  expect(screen.getByText('Questão 1 de 2')).toBeInTheDocument();
  expect(screen.getByText('Aula 01, slide 24')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'V' }));
  expect(screen.getByText('Você acertou.')).toBeInTheDocument();
  expect(screen.getByText('V ∧ V = V.')).toBeInTheDocument();
  expect(screen.getByText('Aula 01, slide 24')).toBeInTheDocument();
  expect(screen.getByText('1 certa')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Próxima' })).toHaveFocus();
});

test('wrong answer, score at the end, onDone and restart', () => {
  const onDone = vi.fn();
  render(<Quiz items={items} onDone={onDone} />);
  fireEvent.click(screen.getByRole('button', { name: 'V' }));
  fireEvent.click(screen.getByRole('button', { name: 'Próxima' }));
  fireEvent.click(screen.getByRole('button', { name: 'V' }));
  expect(screen.getByText('Não foi essa.')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /^F/ })).toHaveTextContent('resposta certa');
  fireEvent.click(screen.getByRole('button', { name: 'Ver resultado' }));
  expect(screen.getByText('1 de 2')).toBeInTheDocument();
  expect(screen.getByText('Quase lá.')).toBeInTheDocument();
  expect(onDone).toHaveBeenCalledExactlyOnceWith(1, 2);
  fireEvent.click(screen.getByRole('button', { name: 'Refazer' }));
  expect(screen.getByText('Questão 1 de 2')).toBeInTheDocument();
});

test('a perfect score wins', () => {
  render(<Quiz items={items.slice(0, 1)} />);
  fireEvent.click(screen.getByRole('button', { name: 'V' }));
  fireEvent.click(screen.getByRole('button', { name: 'Ver resultado' }));
  expect(screen.getByText('Muito bem.')).toBeInTheDocument();
});

test('logs an error when src gives the answer away', () => {
  const err = vi.spyOn(console, 'error').mockImplementation(() => {});
  render(<Quiz items={[{ ...items[0], src: 'Aula 01, gabarito: A' }]} />);
  expect(err).toHaveBeenCalledWith(expect.stringContaining('gabarito'));
  err.mockRestore();
});

test('renders nothing without items', () => {
  const { container } = render(<Quiz items={[]} />);
  expect(container).toBeEmptyDOMElement();
});
