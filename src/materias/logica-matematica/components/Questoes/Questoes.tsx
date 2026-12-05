import { Quiz, type QuizItem } from '@/components/Quiz/Quiz';
import { boolAssignments, boolEquivalent, boolVariables, circuitFromExpression, evaluateBool, formatBool, GATES, parseBool, type Bit, type GateKind } from '../../lib/booleana';
import { classify, format, parse, type Classification } from '../../lib/proposicional';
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
export type Valor = Base & { valor: string; entradas?: Record<string, Bit>; q?: string; gabarito?: Bit };
/** Options are expressions; the right one is the only one equivalent to `igual`. `gabarito`: index of the slide's key. */
export type Igual = Base & { q: string; igual: string; opcoes: string[]; gabarito?: number };
/** Questions about the circuit of `circuito`: how many gates of one kind (`contar`), or which gate gives S (`'saida'`). `o` holds the options. */
export type Circuito = Base & { q: string; circuito: string; contar: GateKind | 'saida'; o: string[]; gabarito?: string };
export type ItemQuestao = Texto | Classificar | Tautologia | Entre | Coluna | Porta | Valor | Igual | Circuito;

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

export function toQuizItem(it: ItemQuestao): QuizItem {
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
      o: Object.keys(env).length ? ['S = 0', 'S = 1'] : ['0', '1'],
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
    return { q: html(it.q), o: it.opcoes.map(texto), a: certas[0]!, why: html(it.why ?? ''), src: it.src };
  }
  if ('circuito' in it) {
    const c = circuitFromExpression(bool(it.circuito));
    const resposta = it.contar === 'saida' ? (c.root.kind === 'gate' ? c.root.gate : 'entrada') : String(c.gates.filter((g) => g.gate === it.contar).length);
    const a = it.o.indexOf(resposta);
    expect(a >= 0, `${it.circuito}: a resposta ${resposta} não está nas opções`);
    expect(it.gabarito === undefined || it.gabarito === resposta, `${it.circuito}: o gabarito discorda do circuito`);
    return { q: html(it.q), o: it.o, a, why: html(it.why ?? ''), src: it.src };
  }
  return { q: html(it.q), o: it.o, a: it.a, why: why(it.why, it.tabela), src: it.src };
}

type Props = { itens: ItemQuestao[]; label?: string };

export function Questoes({ itens, label = 'Questão' }: Props) {
  return <Quiz items={itens.map(toQuizItem)} label={label} />;
}
