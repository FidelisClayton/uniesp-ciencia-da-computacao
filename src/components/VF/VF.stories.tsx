import type { Meta, StoryObj } from '@storybook/react-vite';
import { VF } from './VF';

const meta = { title: 'Comum/VF', component: VF, args: { value: true } } satisfies Meta<typeof VF>;
export default meta;
type S = StoryObj<typeof meta>;

export const Padrao: S = {
  render: () => (
    <div style={{ display: 'flex', gap: 8 }}>
      <VF value={true} />
      <VF value={false} />
      <VF value={null} />
    </div>
  ),
};
export const Bits: S = {
  render: () => (
    <div style={{ display: 'flex', gap: 8 }}>
      <VF value={true} bit />
      <VF value={false} bit />
    </div>
  ),
};
export const Grande: S = {
  render: () => (
    <div style={{ display: 'flex', gap: 8 }}>
      <VF value={true} large />
      <VF value={false} large />
      <VF value={true} bit large />
    </div>
  ),
};
export const NaTabela: S = {
  render: () => (
    <table style={{ borderCollapse: 'collapse' }}>
      <caption style={{ textAlign: 'start', paddingBlockEnd: 8 }}>Tabela-verdade de p ∧ q (Aula 01, slide 24)</caption>
      <thead><tr><th>p</th><th>q</th><th>p ∧ q</th></tr></thead>
      <tbody>
        {[[true, true], [true, false], [false, true], [false, false]].map(([p, q]) => (
          <tr key={`${p}${q}`}>
            <td><VF value={p} /></td>
            <td><VF value={q} /></td>
            <td><VF value={p && q} /></td>
          </tr>
        ))}
      </tbody>
    </table>
  ),
};
