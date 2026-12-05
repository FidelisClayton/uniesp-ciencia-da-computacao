import type { Meta, StoryObj } from '@storybook/react-vite';
import { Reveal } from './Reveal';

const meta = { title: 'Comum/Reveal', component: Reveal, args: { children: 'Resposta' } } satisfies Meta<typeof Reveal>;
export default meta;
type S = StoryObj<typeof meta>;

export const Padrao: S = {
  render: () => (
    <div style={{ display: 'grid', gap: 12 }}>
      <p>Qual é o valor de <code>V ⊻ V</code>?</p>
      <Reveal>
        <b>F.</b> A disjunção exclusiva dá <code>V</code> se os valores forem diferentes. (Aula 01, slide 29)
      </Reveal>
    </div>
  ),
};
export const RotulosProprios: S = {
  render: () => (
    <Reveal label="Ver a tabela" hideLabel="Esconder a tabela">
      Quatro linhas: <code>VV</code>, <code>VF</code>, <code>FV</code>, <code>FF</code>.
    </Reveal>
  ),
};
export const TextoLongo: S = {
  render: () => (
    <Reveal>
      {'Uma proposição é uma sentença declarativa que pode ser julgada como verdadeira ou falsa, nunca as duas. Perguntas, ordens e exclamações não são proposições, e sentenças abertas (com x e y, ou um "ele" sem dono) também não. '.repeat(3)}
    </Reveal>
  ),
};
