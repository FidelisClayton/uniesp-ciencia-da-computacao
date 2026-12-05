import type { Meta, StoryObj } from '@storybook/react-vite';
import { PadroesDeMenu } from './PadroesDeMenu';

const meta = { title: 'IHC/Estilos de interação/PadroesDeMenu', component: PadroesDeMenu } satisfies Meta<typeof PadroesDeMenu>;
export default meta;
type S = StoryObj<typeof meta>;

export const Hamburger: S = { args: { inicial: 'hamburger' } };
export const BarraDeRolagem: S = { args: { inicial: 'rolagem' } };
export const TabBar: S = { args: { inicial: 'tabbar' } };
export const FloatingActionButton: S = { args: { inicial: 'fab' } };
export const TelaCheia: S = { args: { inicial: 'cheia' } };
