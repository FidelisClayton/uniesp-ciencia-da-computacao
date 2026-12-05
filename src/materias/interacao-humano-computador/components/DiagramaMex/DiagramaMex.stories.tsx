import type { Meta, StoryObj } from '@storybook/react-vite';
import { DiagramaMex } from './DiagramaMex';

const meta = { title: 'IHC/Diagramas/DiagramaMex', component: DiagramaMex } satisfies Meta<typeof DiagramaMex>;
export default meta;
type S = StoryObj<typeof meta>;

/** Aula 08, slide 19. */
export const Aula08: S = {};
/** Aula 10, slide 8: a last step marks the elements the team controls. */
export const Aula10Controlavel: S = { args: { controlavel: true } };
