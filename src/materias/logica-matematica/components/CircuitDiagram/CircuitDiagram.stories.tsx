import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import type { BoolEnv } from '../../lib/booleana';
import { CircuitDiagram } from './CircuitDiagram';

const meta = { title: 'Lógica/Portas e circuitos/CircuitDiagram', component: CircuitDiagram, args: { expr: '(A+B)·C·(B+D)' } } satisfies Meta<typeof CircuitDiagram>;
export default meta;
type S = StoryObj<typeof meta>;

/** Exemplo da Aula 07 (slides 8 e 9): cada parêntese vira uma porta OU, a última conta vira a porta E. */
export const Padrao: S = {};
export const ComValores: S = { name: 'Com valores nos fios', args: { env: { A: 0, B: 1, C: 1, D: 0 } } };
export const Interativo: S = {
  name: 'Clicar nas entradas',
  render: (args) => {
    const [env, setEnv] = useState<BoolEnv>({ A: 0, B: 1, C: 1, D: 0 });
    return <CircuitDiagram {...args} env={env} onToggleInput={(n) => setEnv({ ...env, [n]: env[n] ? 0 : 1 })} />;
  },
};
export const Exemplo3: S = { name: 'Exemplo 3 (Aula 08, slides 10 a 12): A + B̄', args: { expr: 'A+!B', env: { A: 0, B: 1 } } };
export const Exemplo1: S = { name: 'Exemplo 1 (Aula 08, slides 10 a 12): A·B + C', args: { expr: 'A·B+C' } };
export const QuatroEntradasAninhado: S = {
  name: 'Barras aninhadas, 4 entradas (exercício em sala 04)',
  args: { expr: '!(!(A+B)+!(C·D))', env: { A: 1, B: 0, C: 0, D: 1 } },
};
export const ProfundidadeTres: S = { name: 'Exercício em sala 06', args: { expr: '!(B+!D)·[(B·!C)+!(A+!D)]' } };
export const XorXnor: S = { args: { expr: '!(A^B)^(B·C)' } };
export const UmaPorta: S = { args: { expr: '!A', env: { A: 1 } } };
export const SoUmaLetra: S = { args: { expr: 'A', env: { A: 1 } } };
export const Invalida: S = { args: { expr: 'A+(B' } };
