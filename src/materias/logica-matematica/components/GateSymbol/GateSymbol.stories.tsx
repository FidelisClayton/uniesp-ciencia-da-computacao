import type { Meta, StoryObj } from '@storybook/react-vite';
import { GATES } from '../../lib/booleana';
import { GateSymbol } from './GateSymbol';

const meta = { title: 'Lógica/Portas e circuitos/GateSymbol', component: GateSymbol, args: { gate: 'AND' } } satisfies Meta<typeof GateSymbol>;
export default meta;
type S = StoryObj<typeof meta>;

export const Padrao: S = {};
/** As sete portas da Aula 07 (E, OU, NÃO) e da Aula 08 (as derivadas, com a bolinha). */
export const AsSetePortas: S = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 16 }}>
      {GATES.map((g) => (
        <figure key={g.key} style={{ margin: 0, display: 'grid', gap: 4, justifyItems: 'start' }}>
          <GateSymbol gate={g.key} />
          <figcaption style={{ fontSize: 14 }}>
            <b>{g.key}</b> · {g.pt}
          </figcaption>
        </figure>
      ))}
    </div>
  ),
};
export const TresEntradas: S = { name: 'E de 3 entradas (Aula 08, slide 9)', args: { gate: 'AND', inputs: 3 } };
