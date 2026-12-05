import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Burst } from '@/components/Burst/Burst';
import { BoolExpression } from '@/materias/logica-matematica/components/BoolExpression/BoolExpression';
import { mulberry32, parseBool, type Rng } from '../../lib/booleana';
import {
  detectBinaryOrderMistake,
  gradeKarnaughExpression,
  karnaughPosition,
  karnaughWrongCells,
  randomMap,
  solveKarnaugh,
  type MapSize,
} from '../../lib/karnaugh';
import { KarnaughMap } from '../KarnaughMap/KarnaughMap';
import { KarnaughResult, KarnaughTable, KarnaughTerms, VariablePicker } from '../KarnaughMap/KarnaughParts';
import styles from './KarnaughTrainer.module.css';

/** A fixed exercise (the examples of the aulas): the map, optionally given as an expression. */
export type KarnaughProblem = {
  n: MapSize;
  /** cells where S is 1 */
  truth: Iterable<number>;
  /** when set, the statement is this expression instead of the truth table */
  expr?: string;
  /** the answer of the slide, shown on reveal (the engine's minimal form when absent) */
  answer?: string;
  note?: ReactNode;
};

type Props = {
  /** seed of the random tables, so a story or a test draws the same ones */
  seed?: number;
  initialN?: MapSize;
  fixed?: KarnaughProblem;
  revealLabel?: string;
  onSolved?: () => void;
  onReveal?: () => void;
};

type Fb = { tone: 'good' | 'bad' | 'warn'; body: ReactNode } | null;
type Stage = 'map' | 'expr' | 'reveal';

const PAD = ['!', '·', '+', '(', ')'];
const bin = (value: number, width: number) => value.toString(2).padStart(width, '0');
const noun = (k: number, one: string, many: string) => (k === 1 ? one : many);

const draw = (rng: Rng, n: MapSize) => ({ n, truth: randomMap(rng, n) });

export function KarnaughTrainer({ seed, initialN = 3, fixed, revealLabel = 'Ver resposta', onSolved, onReveal }: Props) {
  const [core, setCore] = useState(() => {
    const rng = mulberry32(seed ?? 1);
    return { rng, problem: fixed ? { n: fixed.n, truth: new Set(fixed.truth) } : draw(rng, initialN) };
  });
  const { n, truth } = core.problem;
  const [mine, setMine] = useState<Set<number>>(new Set());
  const [marks, setMarks] = useState<Set<number>>(new Set());
  const [hint, setHint] = useState<number | null>(null);
  const [stage, setStage] = useState<Stage>('map');
  const [mapFb, setMapFb] = useState<Fb>(null);
  const [exprFb, setExprFb] = useState<Fb>(null);
  const [text, setText] = useState('');
  const [solved, setSolved] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const solution = solveKarnaugh(n, truth);
  const vars = 'ABCD'.slice(0, n).split('');

  const load = (rng: Rng, size: MapSize) => {
    setCore({ rng, problem: draw(rng, size) });
    setMine(new Set());
    setMarks(new Set());
    setHint(null);
    setStage('map');
    setMapFb(null);
    setExprFb(null);
    setText('');
    setSolved(false);
  };
  // Without a seed the first table is fixed (the same on server and client); after mount it becomes random.
  useEffect(() => {
    if (seed === undefined && !fixed) load(mulberry32((Date.now() ^ (Math.random() * 2 ** 31)) >>> 0), initialN);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggle = (m: number) => {
    if (stage !== 'map') return;
    setMine((s) => {
      const next = new Set(s);
      if (!next.delete(m)) next.add(m);
      return next;
    });
    setMarks(new Set());
    setHint(null);
    setMapFb(null);
  };

  const checkMap = () => {
    const wrong = karnaughWrongCells(n, truth, mine);
    setMarks(wrong);
    setHint(null);
    if (!wrong.size) {
      setMapFb({ tone: 'good', body: <><b>Mapa certo.</b> Cada <code>1</code> está na célula certa.</> });
      setStage('expr');
      return;
    }
    const swap = detectBinaryOrderMistake(n, truth, mine);
    setMapFb({
      tone: 'bad',
      body: (
        <>
          <b>
            {wrong.size} {noun(wrong.size, 'célula errada', 'células erradas')}.
          </b>{' '}
          As marcadas em vermelho estão trocadas.
          {swap && (
            <>
              {' '}Parece que você usou a ordem <code>00, 01, 10, 11</code> {swap === 'col' ? 'nas colunas' : swap === 'row' ? 'nas linhas' : 'nas linhas e nas colunas'}. No mapa, a ordem é{' '}
              <code>00, 01, 11, 10</code>.
            </>
          )}
        </>
      ),
    });
  };

  const showHint = () => {
    const m = [...truth].sort((a, b) => a - b).find((x) => !mine.has(x));
    setMarks(new Set());
    if (m === undefined) {
      setHint(null);
      setMapFb({ tone: 'bad', body: <>Todos os <code>1</code> já estão no mapa. Procure uma célula marcada com <code>1</code> que deveria ser <code>0</code>.</> });
      return;
    }
    const p = karnaughPosition(n, m);
    setHint(m);
    setMapFb({
      tone: 'bad',
      body: (
        <>
          Falta um <code>1</code>:{' '}
          {fixed?.expr ? (
            <>a célula <code>{bin(m, n)}</code> ({vars.map((v, i) => `${v}=${(m >> (n - 1 - i)) & 1}`).join(', ')}) faz a expressão valer 1. </>
          ) : (
            <>linha <code>{m + 1}</code> da tabela ({vars.map((v, i) => `${v}=${(m >> (n - 1 - i)) & 1}`).join(', ')}). </>
          )}
          Ela vai para a linha <code>{p.rowBits}</code> e a coluna <code>{p.colBits}</code> do mapa. Lembre da ordem das colunas: <code>00, 01, 11, 10</code>.
        </>
      ),
    });
  };

  const checkExpr = () => {
    const g = gradeKarnaughExpression(n, truth, text);
    setSolved(false);
    if (g.status === 'invalid') setExprFb({ tone: 'bad', body: g.message });
    else if (g.status === 'wrong')
      setExprFb({
        tone: 'bad',
        body: (
          <>
            <b>Ainda não.</b> Na célula {g.minterm} (<code>{vars.map((v, i) => `${v}=${(g.minterm >> (n - 1 - i)) & 1}`).join(', ')}</code>) o mapa tem {g.mapValue}, mas a sua expressão dá{' '}
            {g.expressionValue}.
          </>
        ),
      });
    else if (g.status === 'notMinimal')
      setExprFb({
        tone: 'warn',
        body: (
          <>
            <b>Certo, mas dá para simplificar.</b> A forma mínima tem {g.expectedTerms} {noun(g.expectedTerms, 'termo', 'termos')} e {g.expectedLiterals}{' '}
            {noun(g.expectedLiterals, 'letra', 'letras')}. Você usou {g.used}. Procure grupos maiores.
          </>
        ),
      });
    else {
      setExprFb({ tone: 'good', body: <><b>Certo, e na forma mínima.</b></> });
      setSolved(true);
      onSolved?.();
    }
  };

  const insert = (s: string) => {
    const el = input.current;
    const a = el?.selectionStart ?? text.length;
    const b = el?.selectionEnd ?? text.length;
    setText(text.slice(0, a) + s + text.slice(b));
    requestAnimationFrame(() => {
      el?.focus();
      el?.setSelectionRange(a + s.length, a + s.length);
    });
  };

  let preview: ReactNode = <span className={styles.ph}>Digite ou toque nas teclas para montar S</span>;
  if (text.trim()) {
    try {
      preview = (
        <>
          <span>S =</span> <BoolExpression expr={parseBool(text)} />
        </>
      );
    } catch (e) {
      preview = <span className={styles.ph}>{(e as Error).message}</span>;
    }
  }

  const reveal = () => {
    setStage('reveal');
    setMapFb(null);
    setExprFb(null);
    setMarks(new Set());
    onReveal?.();
  };

  const stageNo = stage === 'map' ? 1 : 2;

  return (
    <div className={styles.root}>
      <div className={styles.head}>
        <b>{fixed ? 'Monte o mapa e escreva a forma mínima' : 'Treino: da tabela-verdade ao mapa simplificado'}</b>
        {!fixed && <VariablePicker n={n} onChange={(k) => load(core.rng, k)} label="Variáveis do treino" />}
      </div>
      <div className={styles.body}>
        <div className={styles.col}>
          <details className={styles.given} open={n < 4}>
            <summary>Enunciado: {fixed?.expr ? 'expressão' : 'tabela-verdade'}</summary>
            {fixed?.expr ? (
              <p className={styles.exprBig}>
                S = <BoolExpression expr={fixed.expr} size="lg" />
              </p>
            ) : (
              <KarnaughTable n={n} ones={truth} highlight={hint ?? undefined} />
            )}
          </details>
        </div>
        <div className={styles.col}>
          <ol className={styles.steps} aria-label="Etapas">
            <li aria-current={stageNo === 1 ? 'step' : undefined}>1 Mapa</li>
            <li aria-current={stageNo === 2 ? 'step' : undefined}>2 Expressão</li>
          </ol>
          {stage === 'reveal' ? (
            <div className={styles.answer}>
              <KarnaughMap n={n} ones={truth} groups legend={false} />
              <KarnaughResult expression={fixed?.answer ?? solution.expression} />
              <KarnaughTerms n={n} ones={truth} />
              {fixed?.note && <p className={styles.small}>{fixed.note}</p>}
            </div>
          ) : (
            <>
              <p className={styles.small}>
                {fixed?.expr
                  ? 'Descubra em quais células S vale 1 e toque nelas. Cada termo da soma cobre algumas células. Célula vazia vale 0.'
                  : 'Toque nas células que valem 1. Célula vazia vale 0.'}
              </p>
              <KarnaughMap n={n} ones={mine} marked={marks} highlight={hint === null ? undefined : new Set([hint])} onToggle={stage === 'map' ? toggle : undefined} label={`Seu mapa de ${n} variáveis`} />
              <div className={styles.live} aria-live="polite">
                {mapFb && <div className={`${styles.fb} ${styles[mapFb.tone]}`}>{mapFb.body}</div>}
              </div>
              {stage === 'map' && (
                <div className={styles.row}>
                  <button type="button" className={`${styles.btn} ${styles.primary}`} onClick={checkMap}>
                    Conferir o mapa
                  </button>
                  <button type="button" className={styles.btn} onClick={showHint}>
                    Dica
                  </button>
                </div>
              )}
              {stage === 'expr' && (
                <div className={styles.field}>
                  <p className={styles.preview}>{preview}</p>
                  <input
                    ref={input}
                    className={styles.input}
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && checkExpr()}
                    aria-label="Expressão de S, em texto"
                    placeholder="por exemplo: !B+A·C"
                    autoComplete="off"
                    spellCheck={false}
                  />
                  <div className={styles.pad}>
                    {[...vars, ...PAD].map((k) => (
                      <button key={k} type="button" className={styles.key} onClick={() => insert(k)} aria-label={`Inserir ${k}`}>
                        {k}
                      </button>
                    ))}
                    <button type="button" className={styles.key} onClick={() => setText(text.slice(0, -1))} aria-label="Apagar o último símbolo">
                      ⌫
                    </button>
                  </div>
                  <div className={styles.live} aria-live="polite">
                    {exprFb && (
                      <div className={`${styles.fb} ${styles[exprFb.tone]}`}>
                        {exprFb.body}
                        {solved && <Burst />}
                      </div>
                    )}
                  </div>
                  <div className={styles.row}>
                    <button type="button" className={`${styles.btn} ${styles.primary}`} onClick={checkExpr}>
                      Conferir
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
          <div className={styles.row}>
            {stage !== 'reveal' && (
              <button type="button" className={styles.btn} onClick={reveal}>
                {revealLabel}
              </button>
            )}
            {!fixed && (
              <button type="button" className={styles.btn} onClick={() => load(core.rng, n)}>
                Outra tabela
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
