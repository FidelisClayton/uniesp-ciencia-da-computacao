import { fireEvent, render, screen } from '@testing-library/react';
import { CircuitBuilderSteps } from './CircuitBuilderSteps';

test('walks the four steps with the buttons and the arrow keys', () => {
  render(<CircuitBuilderSteps />);
  const next = screen.getByRole('button', { name: 'Próximo' });
  const prev = screen.getByRole('button', { name: 'Anterior' });
  expect(prev).toBeDisabled();
  expect(screen.getByRole('tab', { selected: true })).toHaveTextContent('1. Leia a expressão');
  fireEvent.click(next);
  expect(screen.getAllByRole('img', { name: /^Circuito de S = / })).toHaveLength(2);
  fireEvent.keyDown(screen.getByRole('tablist'), { key: 'ArrowRight' });
  expect(screen.getByRole('tab', { selected: true })).toHaveTextContent('3. Monte a última conta');
  fireEvent.click(screen.getByRole('tab', { name: /4\./ }));
  expect(next).toBeDisabled();
});

test('last step is live: S = (A+B)·C·(B+D) with B=1, C=1 gives 1 until B is switched off', () => {
  render(<CircuitBuilderSteps />);
  fireEvent.click(screen.getByRole('tab', { name: /4\./ }));
  expect(screen.getByText('S = 1')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Interruptor C' }));
  expect(screen.getByText('S = 0')).toBeInTheDocument();
});
