import { Quiz, type QuizItem } from '@/components/Quiz/Quiz';
import { classify, format, parse, type Classification } from '../../lib/proposicional';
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
export type ItemQuestao = Texto | Classificar | Tautologia | Entre | Coluna;

const KINDS: Classification[] = ['tautologia', 'contradição', 'contingência'];
const LABELS = ['Tautologia', 'Contradição', 'Contingência'];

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
  return { q: html(it.q), o: it.o, a: it.a, why: why(it.why, it.tabela), src: it.src };
}

type Props = { itens: ItemQuestao[]; label?: string };

export function Questoes({ itens, label = 'Questão' }: Props) {
  return <Quiz items={itens.map(toQuizItem)} label={label} />;
}
