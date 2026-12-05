import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { OptionPicker } from './OptionPicker';

const meta = { title: 'Lógica/Portas e circuitos/OptionPicker', component: OptionPicker } satisfies Meta<typeof OptionPicker>;
export default meta;
type S = StoryObj<typeof meta>;

export const Padrao: S = {
  args: { options: ['AND', 'OR', 'NOT', 'NAND', 'NOR', 'XOR', 'XNOR'], label: 'Escolha a porta', value: 0, onChange: () => {} },
  render: (args) => {
    const [v, setV] = useState(0);
    return <OptionPicker {...args} value={v} onChange={setV} />;
  },
};
