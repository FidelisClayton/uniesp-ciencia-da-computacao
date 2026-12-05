import type { Meta, StoryObj } from '@storybook/react-vite';
import { mulberry32 } from '../../lib/booleana';
import { ValueChallenge } from './ValueChallenge';

const meta = { title: 'Lógica/Portas e circuitos/ValueChallenge', component: ValueChallenge, args: { expr: '(A·B)+C', rng: mulberry32(3) } } satisfies Meta<typeof ValueChallenge>;
export default meta;
type S = StoryObj<typeof meta>;

/** Exercício em sala 02 (Aula 08, slides 13 a 24), com valores sorteados. */
export const Padrao: S = {};
export const SorteioSemSemente: S = { name: 'Sorteio a cada carga', args: { rng: undefined } };
export const QuatroEntradas: S = { name: 'Exercício em sala 06, 4 entradas', args: { expr: '!(B+!D)·[(B·!C)+!(A+!D)]', rng: mulberry32(11) } };
export const ValoresFixos: S = {
  name: 'Exercício final 2 (Aula 08, slides 30 e 31): A=1, B=0, C=0, D=1',
  args: { expr: '!(!(A·B)+!(C·D))', rng: undefined, values: { A: 1, B: 0, C: 0, D: 1 }, after: <>S1 e S2 são NAND e dão 1; a NOR final dá 0.</> },
};
export const Invalida: S = { args: { expr: '(A+' } };
