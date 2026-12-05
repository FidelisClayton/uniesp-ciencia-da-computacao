import type { Meta, StoryObj } from '@storybook/react-vite';
import { Callout } from './Callout';

const meta = { title: 'Comum/Callout', component: Callout } satisfies Meta<typeof Callout>;
export default meta;
type S = StoryObj<typeof meta>;

export const Padrao: S = {
  args: {
    tipo: 'nota',
    titulo: 'Ser falsa não tira a condição de proposição',
    children: <>Uma frase como <code>1 &gt; 7</code> é proposição, e é <code>F</code>. (Aula 01, slide 16)</>,
  },
};
export const Dica: S = {
  args: { tipo: 'dica', children: <>Ao negar um <code>∧</code>, troque por <code>∨</code> e negue cada parte (De Morgan).</> },
};
export const Atencao: S = {
  args: {
    tipo: 'atencao',
    titulo: 'Armadilha de inverter',
    children: <><code>P → Q</code> não é equivalente a <code>Q → P</code>. A recíproca tem outra tabela-verdade.</>,
  },
};
export const TextoLongo: S = {
  args: {
    tipo: 'nota',
    titulo: 'Sentença aberta',
    children: 'Frase com uma variável ou um termo sem dono, como x, y ou "ele". Não dá para dizer se é V ou F, então não é proposição. '.repeat(4),
  },
};
