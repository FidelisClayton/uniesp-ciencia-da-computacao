import type { Meta, StoryObj } from '@storybook/react-vite';
import { JumpBar } from './JumpBar';
import { Secao } from '../Secao/Secao';

const meta = { title: 'Comum/JumpBar', component: JumpBar, parameters: { layout: 'fullscreen' } } satisfies Meta<typeof JumpBar>;
export default meta;
type S = StoryObj<typeof meta>;

const aulas = ['Proposições e conectivos', 'Tabela-verdade', 'Exercícios', 'Tautologia, contradição e contingência', 'Implicações e equivalências', 'Revisão das aulas 01 a 05', 'Portas lógicas', 'Portas lógicas e exercícios', 'Mapa de Karnaugh com 2 variáveis', 'Mapa de Karnaugh com 3 e 4 variáveis'];
const items = (n: number) =>
  aulas.slice(0, n).map((_, i) => {
    const nn = String(i + 1).padStart(2, '0');
    return { href: `#aula-${nn}`, label: nn, aria: `Aula ${nn}` };
  });

const page = (n: number) => (
  <>
    <JumpBar items={items(n)} />
    {aulas.slice(0, n).map((t, i) => (
      <Secao key={t} id={`aula-${String(i + 1).padStart(2, '0')}`} titulo={t} numero={String(i + 1).padStart(2, '0')}>
        <p style={{ minHeight: 320 }}>Role a página: o número da aula visível fica destacado na barra.</p>
      </Secao>
    ))}
  </>
);

export const Padrao: S = { args: { items: items(10) }, render: () => page(10) };
export const Poucas: S = { args: { items: items(3) }, render: () => page(3) };
