import type { Meta, StoryObj } from '@storybook/react-vite';
import { Quiz, type QuizItem } from './Quiz';

const meta = { title: 'Comum/Quiz', component: Quiz } satisfies Meta<typeof Quiz>;
export default meta;
type S = StoryObj<typeof meta>;

const items: QuizItem[] = [
  {
    q: <>p: João Pessoa é a capital da Paraíba (V). q: 5 + 2 = 7 (V). Qual é o valor de <code>p ∧ q</code>?</>,
    o: ['V', 'F'],
    a: 0,
    why: <><code>V ∧ V = V</code>. Só dá V se os dois forem V.</>,
    src: 'Aula 01, slide 24',
  },
  {
    q: <>Qual frase traduz <code>p ∨ ¬q</code>? (p: está quente; q: está chovendo)</>,
    o: ['Está quente e não está chovendo.', 'Se está quente, então não está chovendo.', 'Não está quente ou está chovendo.', 'Está quente ou não está chovendo.'],
    a: 3,
    why: <>O <code>¬</code> está só em q, e <code>∨</code> é "ou".</>,
    src: 'Aula 02, atividade 1, item f',
  },
  {
    q: 'Sílvia vai ao teatro. É proposição?',
    o: ['Sim', 'Não'],
    a: 0,
    why: 'Afirma um fato e dá para julgar.',
    src: 'Aula 03, exercício 1',
  },
];

export const Padrao: S = { args: { items } };
export const ComRotulo: S = { args: { items, label: 'Pergunta' } };
export const TextoLongo: S = {
  args: {
    items: [
      {
        q: '"Das cinco frases abaixo, quatro delas não são proposições." Esse item está certo ou errado, considerando as frases: Que belo dia! Um excelente livro de raciocínio lógico. O jogo terminou empatado? João é professor de matemática. Escreva uma poesia.',
        o: ['Certo', 'Errado'],
        a: 0,
        why: 'Só a quarta é proposição. A primeira é exclamação, a segunda não tem verbo, a terceira é pergunta e a quinta é ordem. Uma explicação longa para testar a quebra de linha em telas estreitas e o espaçamento entre o texto e a citação.',
        src: 'Revisão, questão 01 (CESPE)',
      },
    ],
  },
};
export const MuitosItens: S = { args: { items: Array.from({ length: 12 }, (_, k) => items[k % items.length]) } };
export const UmItem: S = { args: { items: items.slice(0, 1) } };
export const Vazio: S = { args: { items: [] } };
