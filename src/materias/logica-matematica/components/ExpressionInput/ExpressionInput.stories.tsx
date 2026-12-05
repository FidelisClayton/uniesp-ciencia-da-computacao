import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ExemplosChips, ExpressionInput } from './ExpressionInput';

const meta = { title: 'Lógica/Proposições/ExpressionInput', component: ExpressionInput } satisfies Meta<typeof ExpressionInput>;
export default meta;
type S = StoryObj<typeof meta>;

export const Padrao: S = {};
/** O campo aceita as grafias dos slides: ~ ^ v, -> e <->. */
export const GrafiasDosSlides: S = { args: { defaultValue: '~p ^ q v r -> s' } };
/** O erro traz a posição do caractere. */
export const ErroDeSintaxe: S = { args: { defaultValue: 'p ∧ ∨ q' } };
export const SimboloDesconhecido: S = { args: { defaultValue: 'p ? q' } };
export const MuitasProposicoes: S = { args: { defaultValue: 'a ∧ b ∧ c ∧ d ∧ e ∧ f' } };
export const QuatroProposicoes: S = { args: { defaultValue: '(p ∧ q) ∨ (r ∧ s)' } };
export const SemTeclado: S = { args: { teclado: false, defaultValue: 'p ∨ ¬p' } };
export const ExpressaoLonga: S = { args: { defaultValue: '((p → q) ∧ (q → r)) → (p → r)' }, globals: { viewport: { value: 'android' } } };
/** Aula 02, atividade 1, e o resto dos exemplos do slide. */
export const ComExemplos: S = {
  render: () => {
    const [v, setV] = useState('(¬p) ∨ (q → r)');
    return (
      <div style={{ display: 'grid', gap: 16 }}>
        <ExpressionInput value={v} onChange={(_, t) => setV(t)} />
        <ExemplosChips
          grupos={[{ itens: [{ expressao: '(¬p) ∨ (q → r)', rotulo: 'Aula 02, atividade 1' }, { expressao: 'p ∧ ¬q → p' }, { expressao: 'p ⊻ q' }, { expressao: '¬p ∧ ¬q' }] }]}
          atual={v}
          onEscolher={(e) => setV(e.expressao)}
        />
      </div>
    );
  },
};
