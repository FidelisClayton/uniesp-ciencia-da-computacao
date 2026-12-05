import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ValueSwitch } from './ValueSwitch';

const meta = { title: 'Lógica/Proposições/ValueSwitch', component: ValueSwitch, args: { nome: 'p', value: true, onChange: () => {} } } satisfies Meta<typeof ValueSwitch>;
export default meta;
type S = StoryObj<typeof meta>;

export const Padrao: S = {
  render: () => {
    const [p, setP] = useState(true);
    const [q, setQ] = useState(false);
    return (
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <ValueSwitch nome="p" value={p} onChange={setP} />
        <ValueSwitch nome="q" value={q} onChange={setQ} />
      </div>
    );
  },
};
