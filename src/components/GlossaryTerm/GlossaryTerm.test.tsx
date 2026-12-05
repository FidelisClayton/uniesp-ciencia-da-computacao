import { fireEvent, render, screen } from '@testing-library/react';
import { GlossaryTerm } from './GlossaryTerm';

test('click opens the definition card and Escape closes it', () => {
  render(<p>Uma <GlossaryTerm definition="Sentença declarativa.">proposição</GlossaryTerm></p>);
  const term = screen.getByRole('button', { name: 'proposição' });
  expect(screen.queryByRole('tooltip')).toBeNull();
  fireEvent.click(term);
  expect(screen.getByRole('tooltip')).toHaveTextContent('Sentença declarativa.');
  expect(term).toHaveAttribute('aria-expanded', 'true');
  fireEvent.keyDown(document, { key: 'Escape' });
  expect(screen.queryByRole('tooltip')).toBeNull();
});
