import type { Meta, StoryObj } from '@storybook/react-vite';
import { EquivalenceChecker } from './EquivalenceChecker';

const meta = { title: 'Lógica/Proposições/EquivalenceChecker', component: EquivalenceChecker } satisfies Meta<typeof EquivalenceChecker>;
export default meta;
type S = StoryObj<typeof meta>;

/** Aula 05, slide 12: De Morgan. */
export const Padrao: S = {};
/** Revisão, questão 09, item I: a inversa não equivale à condicional. */
export const NaoEquivalentes: S = { args: { a: 'P → Q', b: '¬P → ¬Q' } };
/** Aula 05, slides 17 a 23: a contrapositiva. */
export const Contrapositiva: S = { args: { a: 'P → Q', b: '¬Q → ¬P' } };
export const QuatroProposicoes: S = { args: { a: '(p ∧ q) ∨ (r ∧ s)', b: '(r ∧ s) ∨ (p ∧ q)' } };
export const ErroDeSintaxe: S = { args: { a: 'p ∧ ∨ q', b: '¬p' } };
export const Celular: S = { args: { a: '¬(p ∨ q)', b: '¬p ∧ ¬q' }, globals: { viewport: { value: 'android' } } };
