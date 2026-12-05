import { fireEvent, render, screen } from '@testing-library/react';
import { Reveal } from './Reveal';

test('toggles the answer and the button label', () => {
  render(<Reveal>Resposta: F</Reveal>);
  const btn = screen.getByRole('button', { name: 'Ver resposta' });
  expect(btn).toHaveAttribute('aria-expanded', 'false');
  expect(screen.getByText('Resposta: F')).not.toBeVisible();
  fireEvent.click(btn);
  expect(btn).toHaveAttribute('aria-expanded', 'true');
  expect(btn).toHaveTextContent('Esconder resposta');
  expect(screen.getByText('Resposta: F')).toBeVisible();
  fireEvent.click(btn);
  expect(screen.getByText('Resposta: F')).not.toBeVisible();
});
