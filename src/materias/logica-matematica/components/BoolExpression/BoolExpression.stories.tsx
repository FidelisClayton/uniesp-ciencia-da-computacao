import type { Meta, StoryObj } from '@storybook/react-vite';
import { BoolExpression } from './BoolExpression';

const meta = { title: 'Lógica/Portas e circuitos/BoolExpression', component: BoolExpression, args: { expr: '!(A+B)·C' } } satisfies Meta<typeof BoolExpression>;
export default meta;
type S = StoryObj<typeof meta>;

export const Padrao: S = {};
export const ExemploDosSlides: S = {
  name: 'Exemplo 1 (Aula 08, slides 10 a 12): A·B + C',
  args: { expr: 'A·B+C', size: 'lg' },
};
export const BarraNaLetra: S = { name: 'Barra em uma letra (Aula 08, slide 29): A + B̄', args: { expr: "A+B'" } };
export const BarrasAninhadas: S = { name: 'Barras aninhadas (exercício em sala 04)', args: { expr: '!(!(A+B)+!(C·D))', size: 'lg' } };
export const Colchetes: S = { name: 'Colchetes (exercício em sala 06)', args: { expr: '!(B+!D)·[(B·!C)+!(A+!D)]' } };
export const XorEOuAninhado: S = { name: 'XOR e XNOR (exercício em sala 05)', args: { expr: '!(A^B)^(B·C)' } };
export const SaidaIntermediaria: S = { args: { expr: 'S1·C·S2' } };
export const Invalida: S = { args: { expr: 'A+(B' } };
export const Tamanhos: S = {
  render: () => (
    <div style={{ display: 'grid', gap: 8 }}>
      {(['sm', 'md', 'lg'] as const).map((s) => (
        <BoolExpression key={s} expr="!(A·B)+C" size={s} />
      ))}
    </div>
  ),
};
