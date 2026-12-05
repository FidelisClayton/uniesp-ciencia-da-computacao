import type { Meta, StoryObj } from '@storybook/react-vite';
import { CicloDaAcao } from './CicloDaAcao';

const meta = { title: 'IHC/Engenharia cognitiva/CicloDaAcao', component: CicloDaAcao } satisfies Meta<typeof CicloDaAcao>;
export default meta;
type S = StoryObj<typeof meta>;

export const Padrao: S = { args: { src: 'Aula 06, slides 30 a 32' } };
export const SemCitacao: S = {};
