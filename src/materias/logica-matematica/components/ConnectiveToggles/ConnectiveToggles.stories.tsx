import type { Meta, StoryObj } from '@storybook/react-vite';
import { ConnectiveToggles } from './ConnectiveToggles';

const meta = { title: 'Lógica/Proposições/ConnectiveToggles', component: ConnectiveToggles } satisfies Meta<typeof ConnectiveToggles>;
export default meta;
type S = StoryObj<typeof meta>;

/** Aula 01, slide 19: os seis conectivos. */
export const Padrao: S = {};
export const Celular: S = { globals: { viewport: { value: 'android' } } };
export const Desktop: S = { globals: { viewport: { value: 'desktop' } } };
