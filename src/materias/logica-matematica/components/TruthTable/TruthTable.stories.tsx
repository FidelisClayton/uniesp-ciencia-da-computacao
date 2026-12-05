import type { Meta, StoryObj } from '@storybook/react-vite';
import { TruthTable } from './TruthTable';

const meta = { title: 'Lógica/Proposições/TruthTable', component: TruthTable, args: { expressao: '(¬p) ∨ (q → r)' } } satisfies Meta<typeof TruthTable>;
export default meta;
type S = StoryObj<typeof meta>;

/** Aula 02, atividade 1 (slide 28). */
export const Padrao: S = {};
export const DuasVariaveis: S = { args: { expressao: 'p ∧ q', legenda: 'Conjunção (Aula 01, slide 24)' } };
export const LinhaDestacada: S = { args: { expressao: '(p ∧ q) → r', destacarLinha: 1, legenda: 'A única linha falsa (Revisão, questão 07)' } };
/** Praticar: monte no papel e confira. */
export const Praticar: S = { args: { expressao: '¬p ∧ ¬q', praticar: true } };
/** Aula 04, exercício 3: linhas na ordem do slide. */
export const OrdemDoSlide: S = {
  args: {
    expressao: 'A → (B → A)',
    linhas: [[1, 1], [1, 0], [0, 0], [0, 1]].map(([A, B]) => ({ A: !!A, B: !!B })),
    legenda: 'Aula 04, exercício 3 (linhas na ordem do slide)',
  },
};
export const QuatroVariaveis: S = { args: { expressao: '(p ∧ q) ∨ (r ∧ s)' } };
export const ExpressaoLonga: S = { args: { expressao: '((p → q) ∧ (q → r)) → (p → r)', legenda: 'Silogismo hipotético, 360px de largura' }, globals: { viewport: { value: 'android' } } };
export const Invalida: S = { args: { expressao: 'p ∧ ∨' } };
