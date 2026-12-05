import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { KarnaughMap } from './KarnaughMap';

const meta = {
  title: 'Lógica/Karnaugh/KarnaughMap',
  component: KarnaughMap,
  args: { n: 3, ones: [2, 3, 6, 7, 5], groups: true, legend: true },
} satisfies Meta<typeof KarnaughMap>;
export default meta;
type S = StoryObj<typeof meta>;

/** Aula 10, exemplo 2: S = B + A·C. A célula 111 fica nos dois grupos. */
export const Padrao: S = {};

/** Aula 09, exemplo 4: dois pares que se sobrepõem. */
export const DuasVariaveis: S = { args: { n: 2, ones: [0, 1, 2] } };

/** Aula 09, exemplo 5: os dois 1 estão na diagonal e nada simplifica. */
export const Diagonal: S = { args: { n: 2, ones: [1, 2] } };

/** Aula 10, exemplo 6: o grupo !B·C·D (0011 e 1011) dá a volta de cima para baixo. */
export const QuatroVariaveis: S = { args: { n: 4, ones: [3, 4, 5, 8, 9, 10, 11, 15] } };

/** Aula 10, exemplo 3: a linha de baixo inteira é um quarteto. */
export const Quarteto: S = { args: { n: 3, ones: [4, 5, 6, 7] } };

/** As quatro pontas formam um grupo só: B e D saem, sobra !B·!D. */
export const GrupoDosCantos: S = { args: { n: 4, ones: [0, 2, 8, 10] } };

/** Aula 10, exemplo 1 com 3 variáveis: as colunas 00 e 10 se tocam (dá a volta). */
export const VoltaDeColuna: S = { args: { n: 3, ones: [0, 2, 4, 6] } };

export const TodosZeros: S = { args: { n: 3, ones: [] } };
export const TodosUns: S = { args: { n: 4, ones: Array.from({ length: 16 }, (_, m) => m) } };

/** Sem os grupos, só os valores. */
export const SoValores: S = { args: { n: 4, ones: [3, 4, 5, 8, 9, 10, 11, 15], groups: false, legend: false } };

/** Versão compacta, para dentro de perguntas. */
export const Pequeno: S = { args: { n: 4, ones: [3, 4, 5, 8, 9, 10, 11, 15], small: true, legend: false } };

/** Com células tocáveis: setas movem o foco, Enter ou espaço trocam o valor. */
export const Interativo: S = {
  render: (args) => {
    const [ones, setOnes] = useState(new Set([1, 6]));
    return (
      <KarnaughMap
        {...args}
        n={3}
        ones={ones}
        groups={false}
        legend={false}
        marked={new Set([0])}
        onToggle={(m) => setOnes((s) => (s.delete(m) ? new Set(s) : new Set(s).add(m)))}
      />
    );
  },
};
