import type { Meta, StoryObj } from '@storybook/react-vite';
import { Quiz, type QuizItem } from '../../../../components/Quiz/Quiz';
import { GATES, boolAssignments, gateOutput, type GateKind } from '../../lib/booleana';
import { GateDemo } from './GateDemo';

const meta = { title: 'Lógica/Portas e circuitos/GateDemo', component: GateDemo, args: { gate: 'AND' } } satisfies Meta<typeof GateDemo>;
export default meta;
type S = StoryObj<typeof meta>;

/** Em série é E: a lâmpada só acende com os dois interruptores fechados (Aula 07). */
export const PortaE: S = {};
/** Em paralelo é OU: basta um caminho fechado (Aula 07). */
export const PortaOU: S = { args: { gate: 'OR', initial: { A: 1 } } };
export const PortaNAO: S = { args: { gate: 'NOT' } };
export const EComSimbolo: S = { name: 'Porta E como símbolo', args: { gate: 'AND', variant: 'porta', initial: { A: 1, B: 1 } } };
export const NAND: S = { args: { gate: 'NAND' } };
export const NOR: S = { args: { gate: 'NOR' } };
/** Armadilha: com A=1 e B=1 a OU dá 1, mas a XOR dá 0 (Aula 08, slide 3). */
export const XOR: S = { args: { gate: 'XOR', initial: { A: 1, B: 1 } } };
export const XNOR: S = { args: { gate: 'XNOR' } };

const names: GateKind[] = ['AND', 'OR', 'NAND', 'NOR', 'XOR', 'XNOR'];
const items: QuizItem[] = [3, 5, 1, 4, 0, 6].map((k) => {
  const g = GATES[k]!;
  const out = boolAssignments(['A', 'B']).map((e) => gateOutput(g.key, [e.A!, e.B!]));
  return {
    q: <>Saída para <code>AB = 00, 01, 10, 11</code>: <b>{out.join(' ')}</b>. Qual porta dá essa saída?</>,
    o: names,
    a: names.indexOf(g.key),
    why: <>É a <code>{g.key}</code> ({g.pt}).</>,
    src: 'Aula 08, slides 3 e 4',
  };
});
/** "Qual porta é?" usa o `Quiz` compartilhado; as saídas vêm do motor. */
export const QualPortaE: S = { render: () => <Quiz items={items} label="Porta" /> };
