import type { Meta, StoryObj } from '@storybook/react-vite';
import { ValueCalculator } from './ValueCalculator';

const meta = { title: 'Lógica/Proposições/ValueCalculator', component: ValueCalculator } satisfies Meta<typeof ValueCalculator> ;
export default meta;
type S = StoryObj<typeof meta>;

/** Revisão, questão 06: P, Q e S verdadeiras. */
export const Padrao: S = {};
/** Revisão, questão 07: R falsa. */
export const CondicionalFalsa: S = { args: { expressaoInicial: '(p ∧ q) → r', valoresIniciais: { R: false } } };
export const QuatroProposicoes: S = { args: { expressaoInicial: '(P ∧ Q) ∨ (R ∧ S)', valoresIniciais: { Q: false, S: false } } };
export const ErroDeSintaxe: S = { args: { expressaoInicial: 'P ∧ ∨ Q' } };
export const Celular: S = { args: { expressaoInicial: '((P → Q) ∧ (Q → R)) → (P → R)' }, globals: { viewport: { value: 'android' } } };
