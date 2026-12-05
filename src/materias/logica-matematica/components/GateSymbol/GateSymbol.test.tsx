import { render, screen } from '@testing-library/react';
import { GATES } from '../../lib/booleana';
import { GateSymbol } from './GateSymbol';

test.each(GATES.map((g) => [g.key, g.pt] as const))('%s has a name and a bubble only when negated', (key, pt) => {
  const { container } = render(<GateSymbol gate={key} />);
  expect(screen.getByRole('img', { name: `Porta ${pt}` })).toBeInTheDocument();
  expect(container.querySelectorAll('circle')).toHaveLength(['NOT', 'NAND', 'NOR', 'XNOR'].includes(key) ? 1 : 0);
});
