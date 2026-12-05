import type { Meta, StoryObj } from '@storybook/react-vite';
import { KarnaughWalkthrough } from './KarnaughWalkthrough';

const meta = {
  title: 'Lógica/Karnaugh/KarnaughWalkthrough',
  component: KarnaughWalkthrough,
  args: { n: 3, ones: [2, 3, 6, 7, 5] },
} satisfies Meta<typeof KarnaughWalkthrough>;
export default meta;
type S = StoryObj<typeof meta>;

/** Aula 10, exemplo 2: S = B + A·C. Use Próximo ou a seta para a direita. */
export const Padrao: S = {};

/** Aula 09, exemplo 1: dois 1 na coluna do !B. */
export const DuasVariaveis: S = { args: { n: 2, ones: [0, 2] } };

/** Aula 09, exemplo 5: nada simplifica. */
export const Diagonal: S = { args: { n: 2, ones: [1, 2] } };

/** Aula 10, exemplo 6: quatro grupos, um deles dá a volta de cima para baixo. */
export const QuatroVariaveis: S = { args: { n: 4, ones: [3, 4, 5, 8, 9, 10, 11, 15] } };

/** Os quatro cantos. */
export const GrupoDosCantos: S = { args: { n: 4, ones: [0, 2, 8, 10] } };

export const TodosZeros: S = { args: { n: 3, ones: [] } };
export const TodosUns: S = { args: { n: 3, ones: [0, 1, 2, 3, 4, 5, 6, 7] } };
