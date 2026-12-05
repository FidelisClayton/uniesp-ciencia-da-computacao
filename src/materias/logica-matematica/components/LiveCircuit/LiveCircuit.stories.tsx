import type { Meta, StoryObj } from '@storybook/react-vite';
import { Reveal } from '../../../../components/Reveal/Reveal';
import { LiveCircuit } from './LiveCircuit';

const meta = {
  title: 'Lógica/Portas e circuitos/LiveCircuit',
  component: LiveCircuit,
  args: { items: [{ expr: '(A+B)·C·(B+D)' }], initial: { B: 1, C: 1 } },
} satisfies Meta<typeof LiveCircuit>;
export default meta;
type S = StoryObj<typeof meta>;

/** Exemplo da Aula 07 (slides 8 e 9). */
export const Padrao: S = {};
export const ExemploComBarra: S = { name: 'Exemplo 3 (Aula 08, slides 10 a 12)', args: { items: [{ expr: 'A+!B' }], initial: { B: 1 } } };
export const SemTabela: S = { args: { table: 'none' } };
export const QuatroEntradas: S = { name: '4 entradas, exercício final 2', args: { items: [{ expr: '!(!(A·B)+!(C·D))' }], initial: { A: 1, D: 1 }, table: 'saida' } };
export const DoisCircuitos: S = {
  name: 'Dois circuitos com as mesmas entradas',
  args: { items: [{ expr: '!(A·B)', title: 'NAND' }, { expr: '!A+!B', title: 'OU com as entradas invertidas' }], initial: { A: 1 }, table: 'saida' },
};
export const Invalida: S = { args: { items: [{ expr: 'A+(' }] } };

/**
 * "Exercícios finais" (Aula 08, slides 30-31) sem componente próprio: papel primeiro, depois `Reveal`
 * com o circuito ao vivo.
 */
export const ExerciciosFinaisComReveal: S = {
  name: 'Composição: exercício final 1 (Aula 08, slides 30 e 31)',
  render: () => (
    <div style={{ display: 'grid', gap: 12 }}>
      <p>Esboce à mão o circuito de <code>S = A·B + C̄ + (C·D)‾</code>.</p>
      <details>
        <summary>Dica: qual é a última conta?</summary>
        O <code>+</code> é a última conta, com três termos. A saída é uma porta OU de 3 entradas.
      </details>
      <Reveal label="Mostrar circuito" hideLabel="Esconder circuito">
        <LiveCircuit items={[{ expr: 'A·B+!C+!(C·D)' }]} table="none" showExpression={false} />
      </Reveal>
    </div>
  ),
};
