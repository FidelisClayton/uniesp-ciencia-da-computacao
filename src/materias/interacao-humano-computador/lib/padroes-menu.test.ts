import { readFileSync } from 'node:fs';
import { PADROES, padrao } from './padroes-menu';

const fonte = readFileSync('content/interacao-humano-computador/fontes/aula-03.md', 'utf8');
const slide = (n: number) => fonte.split(/^## Slide /m).find((s) => s.startsWith(`${n}\n`)) ?? '';

test('names and labels appear in the slide that cites them', () => {
  for (const p of PADROES) {
    const s = slide(p.slide);
    expect(s, p.nome).toContain(`\n${p.nome}\n`);
    for (const r of p.rotulos) expect(s, `${p.nome}: ${r}`).toContain(r === '+' ? '"+"' : r);
  }
});

test('lists the five patterns in slide order', () => {
  expect(PADROES.map((p) => [p.nome, p.slide])).toEqual([
    ['HAMBURGER MENU', 12],
    ['BARRA DE ROLAGEM HORIZONTAL', 12],
    ['TAB BAR', 12],
    ['FLOATING ACTION BUTTON', 13],
    ['MENU DE NAVEGAÇÃO EM TELA CHEIA', 13],
  ]);
  expect(padrao('cheia').rotulos).toEqual(['SERVICES', 'AUTO', 'JOB', 'REALTY']);
});
