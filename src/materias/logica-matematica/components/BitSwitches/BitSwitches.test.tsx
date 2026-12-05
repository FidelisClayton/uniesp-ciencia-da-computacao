import { fireEvent, render, screen } from '@testing-library/react';
import { BitSwitches } from './BitSwitches';

test('toggles 0 and 1 and reports the new values', () => {
  const onChange = vi.fn();
  render(<BitSwitches names={['A', 'B']} defaultValue={{ B: 1 }} onChange={onChange} />);
  const a = screen.getByRole('button', { name: 'Interruptor A' });
  expect(a).toHaveAttribute('aria-pressed', 'false');
  fireEvent.click(a);
  expect(a).toHaveAttribute('aria-pressed', 'true');
  expect(onChange).toHaveBeenLastCalledWith({ A: 1, B: 1 });
  fireEvent.click(screen.getByRole('button', { name: 'Interruptor B' }));
  expect(onChange).toHaveBeenLastCalledWith({ A: 1, B: 0 });
});
