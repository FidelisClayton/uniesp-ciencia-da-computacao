import { fireEvent, render, screen } from '@testing-library/react';
import { Glossary } from './Glossary';

const entries = [
  { termo: 'Proposição', definicao: 'Sentença declarativa.', categoria: 'Base' },
  { termo: 'Tautologia', definicao: 'Sempre V.', categoria: 'Classes' },
];

test('groups by category and filters by search', () => {
  render(<Glossary entries={entries} />);
  expect(screen.getByRole('heading', { name: /Base/ })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: /Classes/ })).toBeInTheDocument();
  fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'taut' } });
  expect(screen.queryByRole('heading', { name: /Base/ })).toBeNull();
  expect(screen.getByText('Tautologia')).toBeInTheDocument();
  fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'zzz' } });
  expect(screen.getByText(/Nenhum termo/)).toBeVisible();
});
