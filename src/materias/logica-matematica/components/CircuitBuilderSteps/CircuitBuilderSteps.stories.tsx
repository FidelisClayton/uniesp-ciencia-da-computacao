import type { Meta, StoryObj } from '@storybook/react-vite';
import { CircuitBuilderSteps } from './CircuitBuilderSteps';

const meta = { title: 'Lógica/Portas e circuitos/CircuitBuilderSteps', component: CircuitBuilderSteps } satisfies Meta<typeof CircuitBuilderSteps>;
export default meta;
type S = StoryObj<typeof meta>;

/** S = (A+B)·C·(B+D): primeiro os parênteses, depois a última conta (Aula 07, slides 8 e 9). */
export const Padrao: S = {};
