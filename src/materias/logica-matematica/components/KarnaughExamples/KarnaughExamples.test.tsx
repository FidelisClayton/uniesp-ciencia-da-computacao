import { fireEvent, render, screen } from '@testing-library/react';
import { boolEquivalent, literalCount, parseBool } from '../../lib/booleana';
import { karnaughFromExpression, solveKarnaugh } from '../../lib/karnaugh';
import { KARNAUGH_EXAMPLES, KarnaughExamples } from './KarnaughExamples';

test.each(KARNAUGH_EXAMPLES.map((e) => [`aula ${e.aula} ex ${e.k}`, e] as const))('%s: the engine agrees with the video', (_, e) => {
  const r = solveKarnaugh(e.n, e.truth);
  expect(boolEquivalent(parseBool(r.expression), parseBool(e.answer))).toBe(true);
  expect(r.literals).toBe(literalCount(parseBool(e.answer)));
  if (e.expr) expect(karnaughFromExpression(e.expr)).toEqual({ n: e.n, ones: new Set(e.truth) });
});

test('lists the 12 examples and opens one as a workbench', () => {
  render(<KarnaughExamples />);
  expect(screen.getAllByRole('button', { name: /^Exemplo/ })).toHaveLength(12);
  fireEvent.click(screen.getAllByRole('button', { name: /^Exemplo 1/ })[0]!);
  expect(screen.getByRole('button', { name: 'Conferir o mapa' })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Ver resposta' }));
  expect(screen.getByText(/Resposta vista/)).toBeInTheDocument();
});
