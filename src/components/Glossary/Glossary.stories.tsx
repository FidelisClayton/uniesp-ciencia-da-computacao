import type { Meta, StoryObj } from '@storybook/react-vite';
import { Glossary, type GlossaryEntry } from './Glossary';

const meta = { title: 'Comum/Glossary', component: Glossary } satisfies Meta<typeof Glossary>;
export default meta;
type S = StoryObj<typeof meta>;

const entries: GlossaryEntry[] = [
  { termo: 'Proposição', categoria: 'Proposição', definicao: <>Uma sentença declarativa que pode ser julgada como verdadeira (<code>V</code>) ou falsa (<code>F</code>), nunca as duas. Perguntas, ordens e exclamações não são proposições.</>, busca: 'sentença declarativa verdadeira falsa' },
  { termo: 'Valor lógico', categoria: 'Proposição', definicao: <>O <code>V</code> ou o <code>F</code> de uma proposição. Escrevemos <code>VL(p) = V</code>.</>, busca: 'v f' },
  { termo: 'Sentença aberta', categoria: 'Proposição', definicao: <>Frase com uma variável ou um termo sem dono, como <code>x</code>, <code>y</code> ou "ele". Não dá para dizer se é <code>V</code> ou <code>F</code>, então não é proposição.</>, busca: 'variável termo sem dono' },
  { termo: 'Princípio da identidade', categoria: 'Princípios', definicao: <>Tudo é idêntico a si mesmo: <code>p = p</code>.</> },
  { termo: 'Princípio da não contradição', categoria: 'Princípios', definicao: 'Uma proposição não pode ser verdadeira e falsa ao mesmo tempo.' },
  { termo: 'Princípio do terceiro excluído', categoria: 'Princípios', definicao: 'Toda proposição é verdadeira ou falsa. Não existe um terceiro valor.' },
];

export const Padrao: S = { args: { entries } };
export const SemCategoria: S = { args: { entries: entries.slice(3).map(({ categoria: _c, ...e }) => e) } };
export const Vazio: S = { args: { entries: [] } };
