import type { Meta, StoryObj } from '@storybook/react-vite';
import { Veredito } from './Veredito';

const meta = { title: 'Lógica/Proposições/Veredito', component: Veredito, args: { tom: 'verdadeiro', children: 'Tautologia' } } satisfies Meta<typeof Veredito>;
export default meta;
type S = StoryObj<typeof meta>;

export const Padrao: S = {
  render: () => (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
      <Veredito tom="verdadeiro">Tautologia</Veredito>
      <Veredito tom="falso">Contradição</Veredito>
      <Veredito tom="variavel">Contingência</Veredito>
    </div>
  ),
};
