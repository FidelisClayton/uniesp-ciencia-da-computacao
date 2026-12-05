import type { Meta, StoryObj } from '@storybook/react-vite';
import { DeMorganProof } from './DeMorganProof';

const meta = { title: 'Lógica/Portas e circuitos/DeMorganProof', component: DeMorganProof } satisfies Meta<typeof DeMorganProof>;
export default meta;
type S = StoryObj<typeof meta>;

/** NAND = OU com as entradas invertidas (Aula 08, slide 5). */
export const NAND: S = {};
/** NOR = E com as entradas invertidas (Aula 08, slide 5). */
export const NOR: S = { args: { law: 1 } };
