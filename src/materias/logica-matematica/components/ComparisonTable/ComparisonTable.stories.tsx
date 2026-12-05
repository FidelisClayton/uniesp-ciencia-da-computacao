import type { Meta, StoryObj } from '@storybook/react-vite';
import { ComparisonTable } from './ComparisonTable';

const meta = { title: 'Lógica/Proposições/ComparisonTable', component: ComparisonTable, args: { expressoes: ['P → Q', '¬P ∨ Q', '¬Q → ¬P', '¬(P ∧ ¬Q)'] } } satisfies Meta<typeof ComparisonTable>;
export default meta;
type S = StoryObj<typeof meta>;

/** Aula 05, slides 17 a 23: P → Q e as três formas equivalentes. */
export const Padrao: S = { args: { legenda: 'P → Q e as três formas equivalentes (Aula 05, slides 17 a 23)' } };
/** Revisão, questão 09, item I: onde as colunas diferem. */
export const Armadilha: S = { args: { expressoes: ['P → Q', 'Q → P', '¬P → ¬Q'], comparar: true } };
export const QuatroProposicoes: S = { args: { expressoes: ['(p ∧ q) ∨ (r ∧ s)', '(p ∨ r) ∧ (q ∨ s)'], comparar: true } };
export const Celular: S = { args: { expressoes: ['¬(p ∧ q)', '¬p ∨ ¬q'], comparar: true }, globals: { viewport: { value: 'android' } } };
