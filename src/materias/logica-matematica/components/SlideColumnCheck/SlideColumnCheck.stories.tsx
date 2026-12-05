import type { Meta, StoryObj } from '@storybook/react-vite';
import { SlideColumnCheck } from './SlideColumnCheck';

const meta = { title: 'Lógica/Proposições/SlideColumnCheck', component: SlideColumnCheck, args: { expressao: 'A → (B → A)', ultimaColuna: 'VVVF', citacao: 'Aula 04, exercício 3' } } satisfies Meta<typeof SlideColumnCheck>;
export default meta;
type S = StoryObj<typeof meta>;

/** Aula 04, exercício 3: as linhas seguem a ordem do slide (VV, VF, FF, FV). */
export const Padrao: S = { args: { ordemLinhas: [[1, 1], [1, 0], [0, 0], [0, 1]] } };
export const Exercicio4: S = { args: { expressao: '(¬A) ∨ B → ¬(A ∨ B)', ultimaColuna: 'VFVV', citacao: 'Aula 04, exercício 4' } };
export const Exercicio5: S = { args: { expressao: '¬(A ∧ B) → A ∧ (¬B)', ultimaColuna: 'FVVV', citacao: 'Aula 04, exercício 5' } };
/** Aula 04, exercício 6: três proposições, 8 linhas. */
export const Exercicio6: S = { args: { expressao: '(¬P) ∨ (Q → R)', ultimaColuna: 'VFVVVVVV', citacao: 'Aula 04, exercício 6' } };
export const Celular: S = { args: { expressao: '(¬P) ∨ (Q → R)', ultimaColuna: 'VFVVVVVV', citacao: 'Aula 04, exercício 6' }, globals: { viewport: { value: 'android' } } };
