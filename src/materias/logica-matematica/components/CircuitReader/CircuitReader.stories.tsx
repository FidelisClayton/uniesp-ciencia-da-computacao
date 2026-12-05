import type { Meta, StoryObj } from '@storybook/react-vite';
import { CircuitReader } from './CircuitReader';

const meta = {
  title: 'Lógica/Portas e circuitos/CircuitReader',
  component: CircuitReader,
  args: { circuits: [{ expr: 'A+!B', label: 'Exemplo 3', src: 'Aula 08, slides 10 a 12' }] },
} satisfies Meta<typeof CircuitReader>;
export default meta;
type S = StoryObj<typeof meta>;

export const Padrao: S = {};
export const VariosCircuitos: S = {
  name: 'Quatro circuitos das aulas 07 e 08',
  args: {
    circuits: [
      { expr: 'A+!B', label: 'Exemplo 3', src: 'Aula 08, slides 10 a 12' },
      { expr: '!(!(A+B)+!(C·D))', label: 'Exercício 04', src: 'Aula 08, slides 13 a 24' },
      { expr: '!(A^B)^(B·C)', label: 'Exercício 05', src: 'Aula 08, slides 13 a 24' },
      { expr: '!(!(A·B)+!(C·D))', label: 'Exercício final 2', src: 'Aula 08, slides 30 e 31' },
    ],
  },
};
export const QuatroEntradasProfundo: S = { args: { circuits: [{ expr: '!(B+!D)·[(B·!C)+!(A+!D)]', label: 'Exercício 06', src: 'Aula 08, slides 13 a 24' }] } };
