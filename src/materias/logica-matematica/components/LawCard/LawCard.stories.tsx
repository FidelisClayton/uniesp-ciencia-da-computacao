import type { Meta, StoryObj } from '@storybook/react-vite';
import { LawCard } from './LawCard';
import { LEIS } from './leis';

const meta = { title: 'Lógica/Proposições/LawCard', component: LawCard, args: LEIS[6] } satisfies Meta<typeof LawCard>;
export default meta;
type S = StoryObj<typeof meta>;

/** Aula 05: Lei de De Morgan. */
export const Padrao: S = {};
export const UmaForma: S = { args: LEIS[1] };
/** Todas as leis da aula 05. */
export const TodasAsLeis: S = {
  render: () => (
    <div style={{ display: 'grid', gap: 14, gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))' }}>
      {LEIS.map((l) => <LawCard key={l.nome} {...l} />)}
    </div>
  ),
};
export const Celular: S = { args: LEIS[4], globals: { viewport: { value: 'android' } } };
