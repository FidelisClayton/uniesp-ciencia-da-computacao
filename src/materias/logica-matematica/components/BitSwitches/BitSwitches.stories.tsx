import type { Meta, StoryObj } from '@storybook/react-vite';
import { BitSwitches } from './BitSwitches';

const meta = { title: 'Lógica/Portas e circuitos/BitSwitches', component: BitSwitches, args: { names: ['A', 'B'] } } satisfies Meta<typeof BitSwitches>;
export default meta;
type S = StoryObj<typeof meta>;

/** 0 é desligado e 1 é ligado (Aula 07). */
export const Padrao: S = {};
export const ComPrefixo: S = { args: { names: ['A', 'B'], prefix: 'Interruptor', defaultValue: { A: 0, B: 1 } } };
export const QuatroEntradas: S = { args: { names: ['A', 'B', 'C', 'D'], defaultValue: { B: 1, D: 1 } } };
