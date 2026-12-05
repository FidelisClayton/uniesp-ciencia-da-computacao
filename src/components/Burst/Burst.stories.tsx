import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Burst } from './Burst';

const meta = { title: 'Comum/Burst', component: Burst } satisfies Meta<typeof Burst>;
export default meta;

function Demo({ size }: { size?: number }) {
  const [n, setN] = useState(1);
  return (
    <div style={{ position: 'relative', display: 'grid', justifyItems: 'center', gap: 16, paddingTop: 80 }}>
      <b style={{ fontSize: 40 }}>7 de 10</b>
      <button type="button" onClick={() => setN(n + 1)} style={{ minHeight: 44, padding: '0 18px' }}>
        Disparar de novo
      </button>
      <Burst key={n} size={size} />
    </div>
  );
}

export const Padrao: StoryObj<typeof meta> = { render: () => <Demo /> };
export const Grande: StoryObj<typeof meta> = { render: () => <Demo size={1.6} /> };
