import type { Meta, StoryObj } from '@storybook/react-vite';
import { QuestoesKarnaugh } from './QuestoesKarnaugh';

const meta = { title: 'Lógica/Karnaugh/QuestoesKarnaugh', component: QuestoesKarnaugh } satisfies Meta<typeof QuestoesKarnaugh>;
export default meta;
type S = StoryObj<typeof meta>;

/** Forma mais simples de mapas de 2, 3 e 4 variáveis. A resposta certa vem do solver. */
export const FormaMaisSimples: S = {
  args: {
    itens: [
      { src: 'Aula 09, exemplo 6', n: 2, ones: [2, 3], errados: ['B', 'A·B'] },
      { src: 'Aula 10, exemplo 1', n: 3, ones: [0, 2, 4, 6], errados: ['C', '!A·!C'], posicao: 1 },
      { src: 'Aula 10, exemplo 6', n: 4, ones: [0, 2, 8, 10], errados: ['!B', 'B·D'], posicao: 2 },
    ],
  },
};

/** Quantos grupos, e o termo de um grupo que dá a volta. */
export const GruposETermos: S = {
  args: {
    itens: [
      { src: 'Aula 10, exemplo 4', n: 3, ones: [1, 5, 4, 7, 6], contar: true },
      { src: 'Aula 10, exemplo 6', n: 4, ones: [3, 4, 5, 8, 9, 10, 11, 15], celulas: [3, 11], errados: ['A·C·D', 'B·C·D'] },
    ],
  },
};
