import type { Meta, StoryObj } from '@storybook/react-vite';
import { ContrapositiveBuilder } from './ContrapositiveBuilder';

const meta = { title: 'Lógica/Proposições/ContrapositiveBuilder', component: ContrapositiveBuilder } satisfies Meta<typeof ContrapositiveBuilder>;
export default meta;
type S = StoryObj<typeof meta>;

/** Aula 05, slide 21 (chove e molha) e slides 23 a 25 (João estuda). */
export const Padrao: S = {};
export const Celular: S = { globals: { viewport: { value: 'android' } } };
