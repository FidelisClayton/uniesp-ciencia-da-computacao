import type { Meta, StoryObj } from '@storybook/react-vite';
import { ExpressionCircuitCalculator } from './ExpressionCircuitCalculator';

const meta = { title: 'Lógica/Portas e circuitos/ExpressionCircuitCalculator', component: ExpressionCircuitCalculator } satisfies Meta<typeof ExpressionCircuitCalculator>;
export default meta;
type S = StoryObj<typeof meta>;

export const Padrao: S = {};
export const ExemploAula07: S = { name: 'S = (A+B)·C·(B+D) (Aula 07, slides 8 e 9)', args: { initial: '(A+B)·C·(B+D)' } };
export const ExemploSlide26: S = { name: 'S = A·B + C (Aula 08, slide 26)', args: { initial: 'A·B+C' } };
export const QuatroEntradasProfundo: S = { args: { initial: '!(B+!D)·[(B·!C)+!(A+!D)]' } };
export const CincoLetras: S = { name: 'Mais de 4 letras', args: { initial: 'A+B+C+D+E' } };
export const Invalida: S = { args: { initial: 'A+(B' } };
