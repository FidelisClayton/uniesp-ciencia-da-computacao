import type { Meta, StoryObj } from '@storybook/react-vite';
import { GlossaryTerm } from './GlossaryTerm';

const meta = { title: 'Comum/GlossaryTerm', component: GlossaryTerm, args: { children: 'proposição', definition: 'Sentença declarativa.' } } satisfies Meta<typeof GlossaryTerm>;
export default meta;
type S = StoryObj<typeof meta>;

export const Padrao: S = {
  render: () => (
    <p>
      A lógica começa por aqui. <b>Uma{' '}
        <GlossaryTerm definition={<>Uma sentença declarativa que pode ser julgada como verdadeira (<code>V</code>) ou falsa (<code>F</code>), nunca as duas. Perguntas, ordens e exclamações não são proposições.</>}>
          proposição
        </GlossaryTerm>{' '}
        afirma algo, e esse algo é verdadeiro ou falso.</b> Se não dá para julgar, não é proposição.
    </p>
  ),
};
export const VariosTermos: S = {
  render: () => (
    <p>
      Usamos letras minúsculas para dar nome a ela e <code>VL</code> (
      <GlossaryTerm definition={<>O <code>V</code> ou o <code>F</code> de uma proposição. Escrevemos <code>VL(p) = V</code>.</>}>valor lógico</GlossaryTerm>
      ) para dizer se é <code>V</code> ou <code>F</code>. Uma{' '}
      <GlossaryTerm definition={<>Frase com uma variável ou um termo sem dono, como <code>x</code>, <code>y</code> ou "ele". Não dá para dizer se é <code>V</code> ou <code>F</code>.</>}>sentença aberta</GlossaryTerm>{' '}
      não é proposição.
    </p>
  ),
};
export const DefinicaoLonga: S = {
  render: () => (
    <p>
      O{' '}
      <GlossaryTerm definition={'Tudo é idêntico a si mesmo. Uma proposição não pode ser verdadeira e falsa ao mesmo tempo, e toda proposição é verdadeira ou falsa: não existe um terceiro valor. '.repeat(3)}>
        princípio do terceiro excluído
      </GlossaryTerm>{' '}
      vale em toda a lógica clássica.
    </p>
  ),
};
