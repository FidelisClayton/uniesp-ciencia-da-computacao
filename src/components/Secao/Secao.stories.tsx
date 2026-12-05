import type { Meta, StoryObj } from '@storybook/react-vite';
import { Secao } from './Secao';
import { LinkRows } from '../LinkRows/LinkRows';

const meta = { title: 'Comum/Secao', component: Secao, args: { id: 's', titulo: 'Título' }, parameters: { layout: 'fullscreen' } } satisfies Meta<typeof Secao>;
export default meta;
type S = StoryObj<typeof meta>;

export const Padrao: S = {
  render: () => (
    <>
      <Secao id="aula-01" numero="01" titulo="Proposições e conectivos" resumo="O que é proposição, os três princípios e os seis conectivos.">
        <LinkRows
          items={[
            { href: '#p', label: 'Proposição', sub: 'O que é e o que não é' },
            { href: '#c', label: 'Conectivos', sub: 'Como se lê cada um e a tabuada lógica' },
          ]}
        />
      </Secao>
      <Secao id="aula-02" numero="02" titulo="Tabela-verdade" resumo="Quantas linhas, a ideia do dobro e a tabuada lógica.">
        <LinkRows items={[{ href: '#t', label: 'Tabela-verdade', sub: 'Três passos: linhas, ideia do dobro e tabuada' }]} />
      </Secao>
    </>
  ),
};
export const SemNumero: S = {
  render: () => (
    <>
      <Secao id="s1" titulo="Quando usar o ou exclusivo">
        <p>A disjunção exclusiva dá <code>V</code> se os valores forem diferentes.</p>
      </Secao>
      <Secao id="s2" nivel={3} titulo="Exemplo">
        <p>2 + 2 = 4 (V) e 1 + 1 = 3 (F): <code>V ⊻ F = V</code>.</p>
      </Secao>
    </>
  ),
};
export const TituloLongo: S = {
  args: { id: 'longa', numero: '10', titulo: 'Mapa de Karnaugh com 3 e 4 variáveis, agrupamentos e simplificação de expressões', resumo: 'Aula em vídeo.' },
};
