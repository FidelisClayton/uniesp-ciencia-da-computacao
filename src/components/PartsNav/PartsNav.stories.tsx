import type { Meta, StoryObj } from '@storybook/react-vite';
import { PartsNav } from './PartsNav';
import { Secao } from '../Secao/Secao';

const meta = { title: 'Comum/PartsNav', component: PartsNav, parameters: { layout: 'fullscreen' } } satisfies Meta<typeof PartsNav>;
export default meta;
type S = StoryObj<typeof meta>;

// Sections of aula 04 (content/logica-matematica/aulas/aula-04.mdx)
const secoes = [
  { id: 'definicoes', titulo: 'Tautologia, contradição e contingência' },
  { id: 'classificador', titulo: 'Classifique você' },
  { id: 'exercicios', titulo: 'Exercícios 1 a 6' },
  { id: 'concurso', titulo: 'Questões de concurso' },
];
const home = { href: '#', label: 'Lógica Matemática' };
const items = (n: number) => secoes.slice(0, n).map((s) => ({ href: `#${s.id}`, label: s.titulo }));

const page = (n: number) => (
  <>
    <PartsNav home={home} items={items(n)} />
    {secoes.slice(0, n).map((s) => (
      <Secao key={s.id} id={s.id} titulo={s.titulo}>
        <p style={{ minHeight: 480 }}>Role a página: a seção visível fica destacada na barra.</p>
      </Secao>
    ))}
  </>
);

export const Padrao: S = { args: { home, items: items(4) }, render: () => page(4) };
export const DuasPartes: S = { args: { home, items: items(2) }, render: () => page(2) };
