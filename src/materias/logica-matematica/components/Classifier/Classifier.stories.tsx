import type { Meta, StoryObj } from '@storybook/react-vite';
import { Classifier } from './Classifier';

const meta = { title: 'Lógica/Proposições/Classifier', component: Classifier } satisfies Meta<typeof Classifier>;
export default meta;
type S = StoryObj<typeof meta>;

/** Aula 04, exercício 2: tautologia. */
export const Padrao: S = {};
/** Aula 04, slides 41 e 42: contradição. */
export const Contradicao: S = { args: { expressaoInicial: 'p ∧ ¬(p ∨ q)' } };
/** Aula 04, slide 40: contingência. */
export const Contingencia: S = { args: { expressaoInicial: 'p ∨ q → p' } };
/** Faça a tabela no papel e só depois abra a resposta. */
export const Praticar: S = { args: { praticar: true } };
export const QuatroProposicoes: S = { args: { expressaoInicial: '(p ∧ q) ∨ (r ∧ s)' } };
export const ErroDeSintaxe: S = { args: { expressaoInicial: 'p ∧ ∨ q' } };
export const ExpressaoLonga: S = { args: { expressaoInicial: '((p → q) ∧ (q → r)) → (p → r)' }, globals: { viewport: { value: 'android' } } };
