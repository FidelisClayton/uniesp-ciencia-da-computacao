import type { Meta, StoryObj } from '@storybook/react-vite';
import { KarnaughExamples } from './KarnaughExamples';

const meta = { title: 'Lógica/Karnaugh/KarnaughExamples', component: KarnaughExamples } satisfies Meta<typeof KarnaughExamples>;
export default meta;
type S = StoryObj<typeof meta>;

/** Os exemplos das aulas 09 e 10. Toque num exemplo para resolvê-lo. */
export const Padrao: S = {};
export const SoAula09: S = { args: { aulas: [9] } };
export const SoAula10: S = { args: { aulas: [10] } };
