import type { Meta, StoryObj } from '@storybook/react-vite';
import { KarnaughTrainer } from './KarnaughTrainer';

const meta = { title: 'Lógica/Karnaugh/KarnaughTrainer', component: KarnaughTrainer, args: { seed: 42 } } satisfies Meta<typeof KarnaughTrainer>;
export default meta;
type S = StoryObj<typeof meta>;

/** Tabela sorteada com semente fixa. */
export const Padrao: S = {};
export const DuasVariaveis: S = { args: { initialN: 2 } };
export const QuatroVariaveis: S = { args: { initialN: 4, seed: 7 } };

/** Aula 09, exemplo 6: o enunciado é a expressão A·B + A·!B. */
export const EnunciadoEmExpressao: S = {
  args: { fixed: { n: 2, truth: [2, 3], expr: 'A·B+A·!B', answer: 'A', note: 'Os 1 ficam em 11 e 10.' } },
};

/** Aula 10, exemplo 6: o grupo que dá a volta de cima para baixo. */
export const ExercicioFixo: S = { args: { fixed: { n: 4, truth: [3, 4, 5, 8, 9, 10, 11, 15], answer: 'A·C·D+A·!B+!A·B·!C+!B·C·D' } } };

/** Aula 10, exemplo 5: um 1 sozinho usa as 3 letras. */
export const UmSo: S = { args: { fixed: { n: 3, truth: [7] } } };
