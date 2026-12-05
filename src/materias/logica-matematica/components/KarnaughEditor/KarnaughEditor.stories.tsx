import type { Meta, StoryObj } from '@storybook/react-vite';
import { KarnaughEditor } from './KarnaughEditor';

const meta = { title: 'Lógica/Karnaugh/KarnaughEditor', component: KarnaughEditor } satisfies Meta<typeof KarnaughEditor>;
export default meta;
type S = StoryObj<typeof meta>;

export const Padrao: S = {};
export const DuasVariaveis: S = { args: { initialN: 2 } };
/** Aula 10, exemplo 6. */
export const QuatroVariaveis: S = { args: { initialN: 4, initialOnes: [3, 4, 5, 8, 9, 10, 11, 15] } };
export const MapaVazio: S = { args: { initialN: 3, initialOnes: [] } };
export const MapaCheio: S = { args: { initialN: 4, initialOnes: Array.from({ length: 16 }, (_, m) => m) } };
/** As quatro pontas. */
export const GrupoDosCantos: S = { args: { initialN: 4, initialOnes: [0, 2, 8, 10] } };
