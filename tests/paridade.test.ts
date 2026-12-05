import { readFileSync, readdirSync } from 'node:fs';
import { renderToStaticMarkup } from 'react-dom/server';
import { isValidElement, type ReactNode } from 'react';
import { toQuizItem as questoes } from '@/materias/logica-matematica/components/Questoes/Questoes';
import { toQuizItem as karnaugh } from '@/materias/logica-matematica/components/QuestoesKarnaugh/QuestoesKarnaugh';

/**
 * Parity between the archived site's quiz items (fixtures, extracted by scripts/extrair-quiz-arquivado.mjs) and the
 * questions of the migrated aulas (every `itens` of Questoes / QuestoesKarnaugh, as the quiz shows them).
 * An archived item must have a migrated twin with the same question and the same right option, or an entry in
 * paridade-excecoes.json.
 */
type Arquivado = { id: string; q: string; o: string[]; a: number; why: string; src: string | null };
type Migrado = { aula: string; q: string; o: string[]; a: number; src: string };
const fixture = <T>(nome: string): T => JSON.parse(readFileSync(new URL(`./fixtures/${nome}`, import.meta.url), 'utf8'));
const arquivados = fixture<Arquivado[]>('quiz-arquivado.json');
const excecoes = fixture<{ id: string; motivo: string }[]>('paridade-excecoes.json');

const html = (n: ReactNode) => (typeof n === 'string' ? n : isValidElement(n) || Array.isArray(n) ? renderToStaticMarkup(n as never) : String(n ?? ''));
/** Accents, case, spaces, quotes and the many spellings of the connectives are ignored. */
const norm = (s: string) =>
  html(s)
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&[a-z#0-9]+;/g, ' ')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[¬~!̅‾]/g, '!')
    .replace(/[∧·*&.×]/g, '*')
    .replace(/[∨]/g, '+')
    .replace(/[⊕]/g, '^')
    .replace(/→/g, '>')
    .replace(/[\s"'“”‘’,;:?]/g, '');

/** The array literal after `itens={`, found by matching brackets outside strings. */
function arrays(mdx: string): string[] {
  const out: string[] = [];
  for (const m of mdx.matchAll(/<(Questoes|QuestoesKarnaugh)\b[^>]*?\bitens=\{/g)) {
    let i = m.index! + m[0].length;
    const ini = i;
    let prof = 0;
    let str = '';
    for (; i < mdx.length; i++) {
      const c = mdx[i]!;
      if (str) {
        if (c === '\\') i++;
        else if (c === str) str = '';
      } else if (c === "'" || c === '"' || c === '`') str = c;
      else if (c === '[') prof++;
      else if (c === ']' && --prof === 0) break;
    }
    out.push(`${m[1]}|${mdx.slice(ini, i + 1)}`);
  }
  return out;
}

const dir = new URL('../content/logica-matematica/aulas/', import.meta.url);
const migrados: Migrado[] = readdirSync(dir)
  .filter((f) => /^aula-\d\d\.mdx$/.test(f))
  .sort()
  .flatMap((f) =>
    arrays(readFileSync(new URL(f, dir), 'utf8')).flatMap((a) => {
      const [kind, lit] = [a.slice(0, a.indexOf('|')), a.slice(a.indexOf('|') + 1)];
      const itens = new Function(`return ${lit}`)() as never[];
      return itens.map((it) => {
        const q = (kind === 'Questoes' ? questoes : karnaugh)(it);
        return { aula: f.slice(5, 7), q: html(q.q), o: q.o.map(html), a: q.a, src: q.src };
      });
    }),
  );

const aulaDe = (src: string | null) => src?.match(/Aula (\d\d)/)?.[1];

const opcao = (s: string) => norm(s).replace(/^[a-e]\)/, '').replace(/^s=/, '');
const bigramas = (s: string) => new Set([...s].slice(1).map((_, i) => s.slice(i, i + 2)));
const dice = (x: string, y: string) => {
  const [a, b] = [bigramas(x), bigramas(y)];
  return a.size + b.size === 0 ? 0 : (2 * [...a].filter((g) => b.has(g)).length) / (a.size + b.size);
};

/**
 * One-to-one match, best score first. Score: similarity of the question text, plus a bonus for the same set of options
 * and for the same right option. Only option sets with more than two options may match without similar text (maps and
 * gate tables, whose text differs); generic sets (V/F, Certo/Errado, 0/1, Sim/Não) would absorb any lost question.
 */
function casar(migrados: Migrado[]) {
  const pares: { a: Arquivado; m: number; score: number; resposta: boolean }[] = [];
  for (const a of arquivados)
    migrados.forEach((m, i) => {
      const q = dice(norm(a.q), norm(m.q));
      const opts = a.o.map(opcao).sort().join('|') === m.o.map(opcao).sort().join('|');
      const resposta = opcao(a.o[a.a]!) === opcao(m.o[m.a]!);
      if (q >= 0.75 || (opts && resposta && a.o.length > 2)) pares.push({ a, m: i, score: q + (opts ? 0.3 : 0) + (resposta ? 0.3 : 0), resposta });
    });
  const par = new Map<string, { m: number; resposta: boolean }>();
  const usados = new Set<number>();
  for (const p of pares.sort((x, y) => y.score - x.score)) {
    if (par.has(p.a.id) || usados.has(p.m)) continue;
    usados.add(p.m);
    par.set(p.a.id, { m: p.m, resposta: p.resposta });
  }
  return par;
}

const par = casar(migrados);
const dispensados = new Set(excecoes.map((e) => e.id));
const perdidos = arquivados.filter((a) => !par.has(a.id) && !dispensados.has(a.id));
const respostaDiferente = arquivados.filter((a) => par.get(a.id) && !par.get(a.id)!.resposta);

function tabela() {
  const aulas = [...new Set([...migrados.map((m) => m.aula), ...arquivados.map((a) => aulaDe(a.src) ?? (par.has(a.id) ? migrados[par.get(a.id)!.m]!.aula : '--'))])].sort();
  const linhas = aulas.map((n) => {
    const arq = arquivados.filter((a) => (aulaDe(a.src) ?? (par.has(a.id) ? migrados[par.get(a.id)!.m]!.aula : '--')) === n);
    return `aula ${n}: arquivados ${arq.length} (perdidos ${arq.filter((a) => perdidos.includes(a)).length}, excecoes ${arq.filter((a) => dispensados.has(a.id)).length}), migrados ${migrados.filter((m) => m.aula === n).length}`;
  });
  return linhas.join('\n');
}
const rotulo = (a: Arquivado) => `${a.id} [${a.src ?? 'sem src'}] ${a.q.slice(0, 80)}`;

test('todo item arquivado tem um item migrado equivalente (ou uma exceção)', () => {
  expect(arquivados.length).toBeGreaterThan(100);
  expect(migrados.length).toBeGreaterThan(100);
  const msg = `\n${tabela()}\nperdidos:\n${perdidos.map(rotulo).join('\n')}`;
  expect(perdidos.map((a) => a.id), msg).toEqual([]);
});

test('a opção certa de cada item arquivado é a mesma no item migrado', () => {
  expect(respostaDiferente.map((a) => `${rotulo(a)} -> ${migrados[par.get(a.id)!.m]!.o[migrados[par.get(a.id)!.m]!.a]}`)).toEqual([]);
});

test('cada exceção aponta para um item arquivado que existe, sem par migrado, e diz o motivo', () => {
  const ids = new Set(arquivados.map((a) => a.id));
  expect(new Set(excecoes.map((e) => e.id)).size).toBe(excecoes.length);
  for (const e of excecoes) {
    expect(ids.has(e.id), `exceção de item inexistente: ${e.id}`).toBe(true);
    expect(par.has(e.id), `${e.id} tem par migrado: tire a exceção`).toBe(false);
    expect(e.motivo.trim().length).toBeGreaterThan(10);
  }
});

test('autoverificação: tirar um item migrado do conjunto faz o casador acusá-lo como perdido', () => {
  const amostra: [string, (m: Migrado) => boolean][] = [
    ['V/F da aula 01', (m) => m.aula === '01' && m.o.join() === 'V,F'],
    ['Certo/Errado', (m) => m.o.join() === 'Certo,Errado'],
    ['0/1 da unidade 2', (m) => Number(m.aula) >= 7 && m.o.join() === '0,1'],
    ['Karnaugh', (m) => m.aula === '10' && m.o.length > 2],
  ];
  for (const [nome, escolhe] of amostra) {
    const i = migrados.findIndex(escolhe);
    expect(i, `amostra sem item: ${nome}`).toBeGreaterThanOrEqual(0);
    const casados = casar(migrados.filter((_, j) => j !== i));
    const perdeu = arquivados.some((a) => !casados.has(a.id) && !dispensados.has(a.id));
    expect(perdeu, `${nome}: sem o item, nenhum arquivado ficou sem par`).toBe(true);
  }
});
