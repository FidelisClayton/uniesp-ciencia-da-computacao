import { Quiz, type QuizItem } from '@/components/Quiz/Quiz';
import { boolEquivalent, formatBool, literalCount, parseBool } from '../../lib/booleana';
import { explainGroup, grayOrder, karnaughPosition, solveKarnaugh, type MapSize } from '../../lib/karnaugh';
import { BoolExpression } from '../BoolExpression/BoolExpression';
import { KarnaughMap } from '../KarnaughMap/KarnaughMap';
import { toQuizItem as toBoolItem, type ItemQuestao } from '../Questoes/Questoes';

/**
 * Multiple-choice items about a Karnaugh map for MDX. Questions are plain data (a map: `n` and `ones`); the right
 * option always comes from `solveKarnaugh`, so it cannot disagree with the engine. A `gabarito` (the video's key)
 * that disagrees with the engine fails the build.
 */
type Base = {
  /** citation only: "Aula 09, vídeo" */
  src: string;
  n: MapSize;
  /** cells (0-based minterms) that hold 1 */
  ones: number[];
  /** HTML after the map; each kind has a default */
  q?: string;
  /** HTML shown after answering, before the computed part */
  why?: string;
  /** where the right option goes among the wrong ones (0 = first); default 0 */
  posicao?: number;
};
/** "Qual é a forma mais simples?": the options are `errados` plus the engine's expression. */
export type Simplificar = Base & { errados: string[]; gabarito?: string };
/** "Quantos grupos tem este mapa?" (draws no groups, so the map does not give the answer away). */
export type Contar = Base & { contar: true; gabarito?: number };
/** "Qual termo o grupo destas células gera?": `celulas` must be one of the minimal groups. */
export type Termo = Base & { celulas: number[]; errados: string[]; gabarito?: string };
type Solta = { src: string; q: string; o: string[]; why?: string; gabarito?: string };
/** "Qual é a ordem das colunas (ou linhas) de `bits` bits?" The options list the labels, as "00 01 11 10". */
export type Ordem = Solta & { ordem: 1 | 2 };
/** "Em qual célula vai a linha `linha` da tabela-verdade?" in a map of `n` variables. Options read "linha A = 1, coluna 10". */
export type Onde = Solta & { n: MapSize; onde: number };
/** "Um grupo de `tamanho` células vira um termo com quantas letras?" (an `n`-variable map). Options are numbers as text. */
export type Letras = Solta & { n: MapSize; tamanho: 1 | 2 | 4 | 8 };
/** Everything `Questoes` takes (plain items, truth-table and boolean kinds) can sit in the same quiz as the maps. */
export type ItemKarnaugh = Simplificar | Contar | Termo | Ordem | Onde | Letras | ItemQuestao;

const html = (s: string) => <span dangerouslySetInnerHTML={{ __html: s }} />;
const bin = (m: number, n: number) => m.toString(2).padStart(n, '0');
const expect = (ok: boolean, msg: string) => {
  if (!ok) throw new Error(`QuestoesKarnaugh: ${msg}`);
};

const sameExpr = (a: string, b: string) => boolEquivalent(parseBool(a), parseBool(b));
const text = (e: string) => formatBool(parseBool(e));

function place(right: string, wrong: string[], at = 0): { o: string[]; a: number } {
  wrong.forEach((w) => expect(!sameExpr(w, right), `a opção errada ${w} é equivalente à resposta ${right}`));
  const o = wrong.map(text);
  const a = Math.min(at, o.length);
  o.splice(a, 0, text(right));
  return { o, a };
}

function toSolta(it: Ordem | Onde | Letras): QuizItem {
  let certa: string;
  if ('ordem' in it) certa = grayOrder(it.ordem).map((m) => bin(m, it.ordem)).join(' ');
  else if ('onde' in it) {
    const p = karnaughPosition(it.n, it.onde);
    const r = 'ABCD'.slice(0, it.n === 4 ? 2 : 1);
    certa = `linha ${r} = ${p.rowBits}, coluna ${p.colBits}`;
  } else {
    const g = solveKarnaugh(it.n, Array.from({ length: it.tamanho }, (_, i) => i)).groups[0]!;
    expect(g.size === it.tamanho, `${it.tamanho} células não formam um grupo de ${it.n} variáveis`);
    certa = String(literalCount(parseBool(g.term)));
  }
  const a = it.o.indexOf(certa);
  expect(a >= 0, `a resposta "${certa}" não está nas opções`);
  expect(it.gabarito === undefined || it.gabarito === certa, `a resposta é "${certa}", o gabarito diz "${it.gabarito}"`);
  return { q: html(it.q), o: it.o, a, why: html(it.why ?? ''), src: it.src };
}

export function toQuizItem(it: ItemKarnaugh): QuizItem {
  if ('ordem' in it || 'onde' in it || 'tamanho' in it) return toSolta(it);
  if (!('ones' in it)) return toBoolItem(it);
  const sol = solveKarnaugh(it.n, it.ones);
  const map = (groups: boolean) => <KarnaughMap n={it.n} ones={it.ones} small groups={groups} legend={false} />;
  const wrap = (groups: boolean, q: string) => (
    <>
      {map(groups)}
      {html(q)}
    </>
  );

  if ('contar' in it) {
    const k = sol.groups.length;
    expect(it.gabarito === undefined || it.gabarito === k, `o mapa tem ${k} grupos, o gabarito diz ${it.gabarito}`);
    expect(k >= 1 && k <= 3, 'só há opções 1, 2 e 3');
    const dica = sol.groups.map((g) => `grupo de ${g.size} (<code>${g.term}</code>)`).join('; ');
    return {
      q: wrap(false, it.q ?? 'Quantos grupos tem este mapa, usando os maiores grupos possíveis?'),
      o: ['1', '2', '3'],
      a: k - 1,
      why: html(`${it.why ?? ''} Grupos do mapa: ${dica}.`.trim()),
      src: it.src,
    };
  }

  if ('celulas' in it) {
    const key = [...it.celulas].sort((x, y) => x - y).join();
    const g = sol.groups.find((x) => x.cells.join() === key);
    expect(!!g, `as células ${key} não formam um dos grupos do mapa`);
    expect(it.gabarito === undefined || sameExpr(it.gabarito, g!.term), `o grupo ${key} gera ${g!.term}, o gabarito diz ${it.gabarito}`);
    const { o, a } = place(g!.term, it.errados, it.posicao);
    const cells = it.celulas.map((m) => `<code>${bin(m, it.n)}</code>`).join(' e ');
    return {
      q: wrap(true, it.q ?? `As células ${cells} formam um grupo. Qual termo ele gera?`),
      o,
      a,
      why: (
        <>
          {html(it.why ?? '')}
          {explainGroup(it.n, g!).map((r) => (
            <span key={r.variable}>
              {' '}
              <b>{r.variable}</b> {r.changes ? 'muda e sai.' : <>fica {r.value}: <BoolExpression expr={r.literal!} />.</>}
            </span>
          ))}
        </>
      ),
      src: it.src,
    };
  }

  expect(it.gabarito === undefined || (sameExpr(it.gabarito, sol.expression) && literalCount(parseBool(it.gabarito)) === sol.literals), `a forma mais simples é ${sol.expression}, o gabarito diz ${it.gabarito}`);
  const { o, a } = place(sol.expression, it.errados, it.posicao);
  return {
    q: wrap(false, it.q ?? 'Qual é a forma mais simples?'),
    o,
    a,
    why: (
      <>
        {html(it.why ?? '')}{' '}
        {sol.groups.map((g, i) => (
          <span key={i}>
            Grupo de {g.size}: <BoolExpression expr={g.term} />.{' '}
          </span>
        ))}
      </>
    ),
    src: it.src,
  };
}

type Props = { itens: ItemKarnaugh[]; label?: string };

export function QuestoesKarnaugh({ itens, label = 'Questão' }: Props) {
  return <Quiz items={itens.map(toQuizItem)} label={label} />;
}
