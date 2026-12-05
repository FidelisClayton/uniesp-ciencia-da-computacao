import type { Meta, StoryObj } from '@storybook/react-vite';
import { LinkRows } from './LinkRows';

const meta = { title: 'Comum/LinkRows', component: LinkRows } satisfies Meta<typeof LinkRows>;
export default meta;
type S = StoryObj<typeof meta>;

export const Padrao: S = {
  args: {
    items: [
      { href: '#proposicao', label: 'Proposição', sub: <>Frase que só pode ser <code>V</code> ou <code>F</code>: o que é e o que não é</> },
      { href: '#conectivos', label: 'Conectivos', sub: 'Os seis conectivos, como se lê cada um e a tabuada lógica' },
      { href: '#traduzir', label: 'Traduzir', sub: 'Da frase para os símbolos e de volta' },
    ],
  },
};
export const ComLinkExterno: S = {
  args: {
    items: [
      { href: '#karnaugh', label: 'Mapa de Karnaugh', sub: <>Junte os <code>1</code> vizinhos e apague a letra que muda</> },
      { href: 'https://www.youtube.com/watch?v=ZtQLsH1SxC4', label: 'Vídeo da aula', sub: 'Abre no YouTube', external: true },
    ],
  },
};
export const SemDescricao: S = { args: { items: [{ href: '#a', label: 'Bits' }, { href: '#b', label: 'Portas derivadas' }] } };
export const TextoLongo: S = {
  args: {
    items: [
      {
        href: '#longo',
        label: 'Equivalências entre a implicação, a contrapositiva e a disjunção com a primeira parte negada',
        sub: 'Leis lógicas e De Morgan: mesma tabela, outro jeito de dizer a mesma coisa, repetido para forçar quebra de linha em telas estreitas',
      },
    ],
  },
};
export const Vazio: S = { args: { items: [] } };
