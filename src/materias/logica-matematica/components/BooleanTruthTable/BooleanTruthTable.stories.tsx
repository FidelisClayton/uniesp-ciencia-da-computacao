import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import type { BoolEnv } from '../../lib/booleana';
import { BooleanTruthTable } from './BooleanTruthTable';

const meta = { title: 'Lógica/Portas e circuitos/BooleanTruthTable', component: BooleanTruthTable, args: { expr: 'A·B+C' } } satisfies Meta<typeof BooleanTruthTable>;
export default meta;
type S = StoryObj<typeof meta>;

/** Uma coluna para cada porta (Aula 08, slide 26): S1 = A·B antes de S. */
export const Padrao: S = {};
export const SoASaida: S = { args: { intermediate: false } };
export const LinhaAtual: S = {
  name: 'Linha atual (clicar na linha)',
  render: (args) => {
    const [cur, setCur] = useState<BoolEnv>({ A: 1, B: 1, C: 0 });
    return <BooleanTruthTable {...args} current={cur} onSelectRow={setCur} />;
  },
};
export const Pratica: S = { name: 'Sua vez: preencha a tabela (Aula 08, slide 26)', args: { mode: 'practice' } };
export const PraticaSlide29: S = { name: 'Sua vez (Aula 08, slide 29): A + B̄', args: { expr: 'A+!B', mode: 'practice' } };
export const PassoAPasso: S = {
  name: 'Uma coluna por vez (exercício final 3, F)',
  args: { expr: '(A·!B+!C)^(A·B)', mode: 'steps', outputName: 'F' },
};
export const QuatroEntradas: S = { name: '4 entradas, 16 linhas', args: { expr: '!(!(A·B)+!(C·D))' } };
export const SaidaComXor: S = { args: { expr: '!(A^B)^(B·C)', intermediate: true } };
export const Invalida: S = { args: { expr: 'A+' } };
