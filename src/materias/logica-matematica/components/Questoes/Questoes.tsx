import { Quiz, type QuizItem } from '@/components/Quiz/Quiz';
import { boolAssignments, boolEquivalent, boolVariables, circuitFromExpression, evaluateBool, formatBool, GATES, parseBool, type Bit, type GateKind } from '../../lib/booleana';
import { classify, equivalent, evaluate, format, parse, rows, truthTable, variables, type Classification, type Env } from '../../lib/proposicional';
import { BoolExpression } from '../BoolExpression/BoolExpression';
import { slideColumnItem } from '../SlideColumnCheck/SlideColumnCheck';
import { TruthTable } from '../TruthTable/TruthTable';

/**
 * A Quiz for MDX. Islands only take serializable props, so questions are plain data: text is HTML (`<code>`, `<b>`),
 * and every answer that a truth table decides is computed here. A `gabarito` (the slide's key) must agree with the
 * computation, or the build fails.
 */
type Base = { /** citation only: "Aula 04, slide 33" */ src: string; /** HTML shown after answering, before the computed part */ why?: string };
/** Explicit answer, for questions the engine cannot decide (slide key in `why`). `tabela` appends that expression's table. */
export type Texto = Base & { q: string; o: string[]; a: number; tabela?: string };
/** "Tautologia, contradição ou contingência?" for `classificar`. */
export type Classificar = Base & { classificar: string; q?: string; gabarito?: Classification };
/** "A proposição X é uma tautologia. Esse item está: Certo/Errado". `gabarito`: true = Certo. */
export type Tautologia = Base & { tautologia: string; gabarito?: boolean };
/** Options are expressions; the right one is the only tautology. `gabarito`: index of the slide's key. */
export type Entre = Base & { q: string; entre: string[]; gabarito?: number };
/** Exercise with the last column printed on the slide (see `slideColumnItem`). */
export type Coluna = { why?: string; coluna: { expressao: string; ultimaColuna: string; ordemLinhas?: (0 | 1)[][]; gabarito?: boolean }; src: string };
/** Boolean algebra (aulas 07 e 08). Expressions use `·` `+` `^` and `!` for the bar; `gabarito` is the slide's key. */
/** "Qual porta dá essa saída?": the gate whose table (inputs A, B) matches `porta`, an expression such as `!(A·B)`. */
export type Porta = Base & { porta: string; q?: string; opcoes?: GateKind[]; gabarito?: GateKind };
/** "Quanto vale S?" with the given inputs. `gabarito`: 0 or 1. */
export type Valor = Base & { valor: string; entradas?: Record<string, Bit>; q?: string; /** option texts for 0 and 1 */ o?: [string, string]; gabarito?: Bit };
/** Options are expressions; the right one is the only one equivalent to `igual`. `gabarito`: index of the slide's key. */
export type Igual = Base & { q: string; igual: string; opcoes: string[]; /** option texts as shown, when they differ from the formatted expressions */ o?: string[]; gabarito?: number };
/** Questions about the circuit of `circuito`: how many gates of one kind (`contar`), or which gate gives S (`'saida'`). `o` holds the options. */
export type Circuito = Base & { q: string; circuito: string; contar: GateKind | 'saida'; o: string[]; gabarito?: string };
/** Propositional logic with the slide's own data (aulas 01 to 03, 06). The key is a hand-typed expression; the engine decides. */
type Prop = Base & { q: string; /** the full truth table of this expression, shown after answering */ tabela?: string };
/** "Qual é o valor de `vl` com `com`?" Options V/F. With `afirma`, the item claims that value and the options are Certo/Errado (`gabarito`: true = Certo). With custom `o`, `ifV`/`ifF` are the indexes of the options for V and F, and `gabarito` is the index of the slide's key. */
export type VL = Prop & { vl: string; com: Env; afirma?: boolean; o?: string[]; ifV?: number; ifF?: number; gabarito?: boolean | number };
/**
 * Options say the same as `formas`, one expression each (the option's text may be Portuguese, `formas` is its translation).
 * The right option is the only one equivalent to `equivalente`. `o` defaults to `formas` as typed.
 */
export type Equivalente = Prop & { equivalente: string; formas: string[]; o?: string[]; gabarito?: number };
/** Rows of the truth table of `linhas` (all of them, or those where the result is `resultado`). `o` holds numbers as text. */
export type Linhas = Prop & { linhas: string; resultado?: boolean; o: string[]; gabarito?: number };
/** "Qual é a coluna de `colunaDe`?" in the table of `variaveis` (class order). Options are the columns as text ("V F V F"; tags are ignored). */
export type ColunaDe = Prop & { colunaDe: string; variaveis: string[]; o: string[]; gabarito?: number };
/** A partly filled table: `ocultas` are blank cells (see `TruthTable`). Each option states how many V and F fill them: `contagens[i] = [V, F]`. */
export type Brancos = Prop & { brancos: string; ocultas: [number, number][]; o: string[]; contagens: [number, number][]; gabarito?: number };
/** "`modelo` vale `valor`. Quais os valores de `variaveis`?" Options list letters V/F in that order ("V – F – V"); exactly one makes the expression have that value. */
export type Modelo = Prop & { modelo: string; valor: boolean; variaveis: string[]; o: string[]; gabarito?: number };
export type ItemQuestao = Texto | Classificar | Tautologia | Entre | Coluna | Porta | Valor | Igual | Circuito | VL | Equivalente | Linhas | ColunaDe | Brancos | Modelo;

const KINDS: Classification[] = ['tautologia', 'contradição', 'contingência'];
const LABELS = ['Tautologia', 'Contradição', 'Contingência'];

const bool = (e: string) => {
  try {
    return parseBool(e);
  } catch (err) {
    throw new Error(`Questoes: ${e}: ${err instanceof Error ? err.message : err}`);
  }
};
/** Option text: the bar as ¬, as `fontes/` write it. */
const texto = (e: string) => formatBool(bool(e)).replaceAll('!', '¬');
const AB = boolAssignments(['A', 'B']);
const saidas = (e: string) => AB.map((env) => evaluateBool(bool(e), env));

const html = (s: string) => <span dangerouslySetInnerHTML={{ __html: s }} />;
const code = (e: string) => `<code>${format(parse(e))}</code>`;
const expect = (ok: boolean, msg: string) => {
  if (!ok) throw new Error(`Questoes: ${msg}`);
};

function why(prefix: string | undefined, tabela: string | undefined, text = '') {
  return (
    <>
      {html((prefix ? `${prefix} ` : '') + text)}
      {tabela && <TruthTable expressao={tabela} />}
    </>
  );
}

const letrasVF = (s: string) => [...s.replace(/<[^>]+>/g, '').matchAll(/[VF]/g)].map((m) => m[0] === 'V');
const prop = (e: string) => {
  try {
    return parse(e);
  } catch (err) {
    throw new Error(`Questoes: ${e}: ${err instanceof Error ? err.message : err}`);
  }
};
const resposta = (it: Prop & { gabarito?: boolean | number }, o: string[], a: number, msg: string): QuizItem => {
  expect(a >= 0, msg);
  expect(it.gabarito === undefined || it.gabarito === a, `${msg}: o gabarito diz ${it.gabarito}`);
  return { q: html(it.q), o, a, why: why(it.why, it.tabela), src: it.src };
};

function toPropItem(it: VL | Equivalente | Linhas | ColunaDe | Brancos | Modelo): QuizItem {
  if ('vl' in it) {
    const e = prop(it.vl);
    const falta = variables(e).filter((v) => !(v in it.com));
    expect(falta.length === 0, `${it.vl}: falta valor para ${falta.join(', ')}`);
    const v = evaluate(e, it.com);
    const certo = it.afirma === undefined ? v : v === it.afirma;
    if (it.o) {
      expect(it.ifV !== undefined && it.ifF !== undefined, `${it.vl}: com o personalizado, diga ifV e ifF`);
      return resposta(it, it.o, v ? it.ifV! : it.ifF!, `${it.vl} dá ${v ? 'V' : 'F'}`);
    }
    expect(it.gabarito === undefined || it.gabarito === certo, `${it.vl} dá ${v ? 'V' : 'F'}, o gabarito diz ${it.gabarito}`);
    return { q: html(it.q), o: it.afirma === undefined ? ['V', 'F'] : ['Certo', 'Errado'], a: certo ? 0 : 1, why: why(it.why, it.tabela), src: it.src };
  }
  if ('equivalente' in it) {
    const certas = it.formas.flatMap((f, i) => (equivalent(it.equivalente, prop(f)).ok ? [i] : []));
    expect(certas.length === 1, `${it.equivalente}: deve haver exatamente uma opção equivalente (há ${certas.length})`);
    return resposta(it, it.o ?? it.formas, certas[0]!, it.equivalente);
  }
  if ('linhas' in it) {
    const t = truthTable(it.linhas);
    const n = it.resultado === undefined ? t.rows.length : t.res.filter((r) => r === it.resultado).length;
    return resposta(it, it.o, it.o.indexOf(String(n)), `${it.linhas}: a resposta ${n} não está nas opções`);
  }
  if ('colunaDe' in it) {
    const col = rows(it.variaveis).map((env) => (env[it.colunaDe] ? 'V' : 'F')).join('');
    const a = it.o.findIndex((x) => letrasVF(x).map((b) => (b ? 'V' : 'F')).join('') === col);
    return resposta(it, it.o, a, `coluna de ${it.colunaDe}: ${col} não está nas opções`);
  }
  if ('brancos' in it) {
    const t = truthTable(it.brancos);
    const nv = t.vars.length;
    const vals = it.ocultas.map(([i, j]) => (j < nv ? t.rows[i]!.env[t.vars[j]!]! : t.rows[i]!.vals[j - nv]!));
    const v = vals.filter(Boolean).length;
    const a = it.contagens.findIndex(([cv, cf]) => cv === v && cf === vals.length - v);
    const out = resposta(it, it.o, a, `${it.brancos}: as células em branco têm ${v} V e ${vals.length - v} F`);
    return { ...out, q: <><div style={{ marginBlockEnd: 12 }}><TruthTable expressao={it.brancos} ocultas={it.ocultas} /></div>{html(it.q)}</> };
  }
  const e = prop(it.modelo);
  const hits = it.o.flatMap((x, i) => {
    const b = letrasVF(x);
    expect(b.length === it.variaveis.length, `${it.modelo}: a opção "${x}" não tem ${it.variaveis.length} valores`);
    return evaluate(e, Object.fromEntries(it.variaveis.map((v, k) => [v, b[k]!]))) === it.valor ? [i] : [];
  });
  expect(hits.length === 1, `${it.modelo}: deve haver exatamente uma opção que dá ${it.valor ? 'V' : 'F'} (há ${hits.length})`);
  return resposta(it, it.o, hits[0]!, it.modelo);
}

export function toQuizItem(it: ItemQuestao): QuizItem {
  if ('vl' in it || 'equivalente' in it || 'linhas' in it || 'colunaDe' in it || 'brancos' in it || 'modelo' in it) return toPropItem(it);
  if ('coluna' in it) {
    const item = slideColumnItem({ ...it.coluna, citacao: it.src });
    return it.why ? { ...item, why: <>{html(it.why)}{item.why}</> } : item;
  }
  if ('classificar' in it) {
    const k = classify(it.classificar);
    expect(!it.gabarito || it.gabarito === k, `${it.classificar} é ${k}, o gabarito diz ${it.gabarito}`);
    return {
      q: html(it.q ?? `Complete a tabela de ${code(it.classificar)}. Ela é:`),
      o: LABELS,
      a: KINDS.indexOf(k),
      why: why(it.why, it.classificar, `${code(it.classificar)} é <b>${k}</b>.`),
      src: it.src,
    };
  }
  if ('tautologia' in it) {
    const certo = classify(it.tautologia) === 'tautologia';
    expect(it.gabarito === undefined || it.gabarito === certo, `${it.tautologia}: o gabarito discorda da tabela`);
    return {
      q: html(`A proposição ${code(it.tautologia)} é uma tautologia. Esse item está:`),
      o: ['Certo', 'Errado'],
      a: certo ? 0 : 1,
      why: why(it.why, it.tautologia, `${code(it.tautologia)} é <b>${classify(it.tautologia)}</b>.`),
      src: it.src,
    };
  }
  if ('entre' in it) {
    const taut = it.entre.flatMap((e, i) => (classify(e) === 'tautologia' ? [i] : []));
    expect(taut.length === 1, 'deve haver exatamente uma tautologia entre as opções');
    expect(it.gabarito === undefined || it.gabarito === taut[0], 'o gabarito discorda da tabela');
    const outras = it.entre.filter((_, i) => i !== taut[0]).map((e) => `${code(e)} é ${classify(e)}`).join('; ');
    return {
      q: html(it.q),
      o: it.entre.map((e) => format(parse(e))),
      a: taut[0],
      why: why(it.why, it.entre[taut[0]], `${code(it.entre[taut[0]])} é tautologia. Das outras: ${outras}.`),
      src: it.src,
    };
  }
  if ('porta' in it) {
    const want = saidas(it.porta).join();
    const opcoes = it.opcoes ?? (['AND', 'OR', 'NAND', 'NOR', 'XOR', 'XNOR'] as GateKind[]);
    const hits = opcoes.filter((k) => saidas(GATES.find((g) => g.key === k)!.expression).join() === want);
    expect(hits.length === 1, `${it.porta}: deve haver exatamente uma porta com essa tabela entre as opções`);
    expect(!it.gabarito || it.gabarito === hits[0], `${it.porta} é ${hits[0]}, o gabarito diz ${it.gabarito}`);
    const out = saidas(it.porta);
    return {
      q: it.q ? html(it.q) : <>Saída para <code>AB = 00, 01, 10, 11</code>: <b>{out.join(' ')}</b>. Qual porta dá essa saída?</>,
      o: opcoes,
      a: opcoes.indexOf(hits[0]!),
      why: html(`É a <code>${hits[0]}</code>.${it.why ? ` ${it.why}` : ''}`),
      src: it.src,
    };
  }
  if ('valor' in it) {
    const node = bool(it.valor);
    const env = it.entradas ?? {};
    const falta = boolVariables(node).filter((v) => !(v in env));
    expect(falta.length === 0, `${it.valor}: falta valor para ${falta.join(', ')}`);
    const v = evaluateBool(node, env);
    expect(it.gabarito === undefined || it.gabarito === v, `${it.valor} dá ${v}, o gabarito diz ${it.gabarito}`);
    const dados = Object.entries(env).map(([k, x]) => `${k}=${x}`).join(', ');
    return {
      q: it.q ? html(it.q) : <>Com <code>{dados}</code>, quanto vale <BoolExpression expr={node} />?</>,
      o: it.o ?? (Object.keys(env).length ? ['S = 0', 'S = 1'] : ['0', '1']),
      a: v,
      why: html(`Resultado: <code>${v}</code>.${it.why ? ` ${it.why}` : ''}`),
      src: it.src,
    };
  }
  if ('igual' in it) {
    const alvo = bool(it.igual);
    const certas = it.opcoes.flatMap((o, i) => (boolEquivalent(alvo, bool(o)) ? [i] : []));
    expect(certas.length === 1, `${it.igual}: deve haver exatamente uma opção equivalente`);
    expect(it.gabarito === undefined || it.gabarito === certas[0], `${it.igual}: o gabarito discorda da tabela`);
    return { q: html(it.q), o: it.o ?? it.opcoes.map(texto), a: certas[0]!, why: html(it.why ?? ''), src: it.src };
  }
  if ('circuito' in it) {
    const c = circuitFromExpression(bool(it.circuito));
    const resposta = it.contar === 'saida' ? (c.root.kind === 'gate' ? c.root.gate : 'entrada') : String(c.gates.filter((g) => g.gate === it.contar).length);
    const pt = GATES.find((g) => g.key === resposta)?.pt; // options may use the slides' Portuguese names
    const a = it.o.findIndex((x) => x === resposta || x === pt);
    expect(a >= 0, `${it.circuito}: a resposta ${resposta} não está nas opções`);
    expect(it.gabarito === undefined || it.gabarito === resposta || it.gabarito === pt, `${it.circuito}: o gabarito discorda do circuito`);
    return { q: html(it.q), o: it.o, a, why: html(it.why ?? ''), src: it.src };
  }
  return { q: html(it.q), o: it.o, a: it.a, why: why(it.why, it.tabela), src: it.src };
}

type Props = { itens: ItemQuestao[]; label?: string };

export function Questoes({ itens, label = 'Questão' }: Props) {
  return <Quiz items={itens.map(toQuizItem)} label={label} />;
}
