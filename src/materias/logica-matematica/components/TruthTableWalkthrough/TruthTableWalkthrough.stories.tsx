import type { Meta, StoryObj } from '@storybook/react-vite';
import { TruthTableWalkthrough } from './TruthTableWalkthrough';

const meta = { title: 'Lógica/Proposições/TruthTableWalkthrough', component: TruthTableWalkthrough } satisfies Meta<typeof TruthTableWalkthrough>;
export default meta;
type S = StoryObj<typeof meta>;

/** Aula 02, atividade 1 (slide 28). */
export const Padrao: S = { args: { citacao: 'Aula 02, atividade 1', confira: 'o slide 28 da aula 02' } };
export const DuasProposicoes: S = { args: { expressao: 'p ∧ ¬q', titulo: 'Montar a tabela de p ∧ ¬q' } };
export const QuatroProposicoes: S = { args: { expressao: '(p ∧ q) ∨ (r ∧ s)' } };
export const Tautologia: S = { args: { expressao: 'p ∨ ¬p', titulo: 'Aula 04, slides 3 a 8' } };
export const Celular: S = { args: { expressao: '(¬p) ∨ (q → r)' }, globals: { viewport: { value: 'android' } } };
