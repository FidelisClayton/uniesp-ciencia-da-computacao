import type { Meta, StoryObj } from '@storybook/react-vite';
import { AfirmacaoNegacao } from './AfirmacaoNegacao';

const meta = { title: 'Lógica/Proposições/AfirmacaoNegacao', component: AfirmacaoNegacao } satisfies Meta<typeof AfirmacaoNegacao>;
export default meta;
type S = StoryObj<typeof meta>;

/** Aula 04, slide 3: afirmação ou negação da afirmação. */
export const Padrao: S = {};
export const Celular: S = { globals: { viewport: { value: 'android' } } };
