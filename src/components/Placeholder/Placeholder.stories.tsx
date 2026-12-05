import type { Meta, StoryObj } from '@storybook/react-vite';
import { Placeholder } from './Placeholder';

const meta = { component: Placeholder } satisfies Meta<typeof Placeholder>;
export default meta;

export const Padrao: StoryObj<typeof meta> = {};
