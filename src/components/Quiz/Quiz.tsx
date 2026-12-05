import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { Burst } from '../Burst/Burst';
import styles from './Quiz.module.css';

export type QuizItem = {
  q: ReactNode;
  o: string[];
  /** index of the right option in `o` */
  a: number;
  /** explanation, shown after answering */
  why: ReactNode;
  /** citation only ("Aula 04, slide 17"); never the answer */
  src: string;
};

type Props = {
  items: QuizItem[];
  label?: string;
  /** share of right answers that counts as a win */
  win?: number;
  onDone?: (score: number, total: number) => void;
};

export function Quiz({ items, label = 'Questão', win = 0.7, onDone }: Props) {
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [results, setResults] = useState<boolean[]>([]);
  const [finished, setFinished] = useState(false);
  const qid = useId();
  const next = useRef<HTMLButtonElement>(null);
  const total = items.length;
  const score = results.filter(Boolean).length;

  useEffect(() => {
    if (!import.meta.env.DEV) return;
    items.forEach((it, k) => {
      if (/gabarito/i.test(it.src)) console.error(`Quiz: o item ${k + 1} tem "gabarito" em src (entrega a resposta); mova para why`);
    });
  }, [items]);

  useEffect(() => {
    if (picked !== null) next.current?.focus({ preventScroll: true });
  }, [picked]);

  if (total === 0) return null;

  const bar = (
    <span className={styles.bar} aria-hidden="true">
      {items.map((_, j) => (
        <i key={j} className={results[j] === undefined ? (j === i && !finished ? styles.cur : '') : results[j] ? styles.ok : styles.no} />
      ))}
    </span>
  );
  const certas = `${score} ${score === 1 ? 'certa' : 'certas'}`;
  const restart = () => {
    setI(0);
    setPicked(null);
    setResults([]);
    setFinished(false);
  };

  if (finished) {
    const p = score / total;
    const tone = p >= win ? 'good' : p >= 0.4 ? 'warn' : 'bad';
    return (
      <div className={styles.quiz}>
        <div className={styles.head}>
          <span className={styles.pill}>Resultado</span>
          {bar}
          <span />
        </div>
        <div className={styles.resbig}>
          {score} de {total}
          {p >= win && <Burst />}
        </div>
        <div aria-live="polite">
          <div className={`${styles.fb} ${styles[tone]}`}>
            <b>{p >= win ? 'Muito bem.' : p >= 0.4 ? 'Quase lá.' : 'Vale rever a parte.'}</b>{' '}
            <span>{p >= win ? 'Você acertou a maior parte.' : 'Releia as explicações e tente de novo.'}</span>
          </div>
        </div>
        <button type="button" className={styles.next} onClick={restart}>
          Refazer
        </button>
      </div>
    );
  }

  const it = items[i];
  const two = it.o.length === 2 && it.o.every((t) => t.length < 12);
  const right = picked === it.a;
  const answer = (j: number) => {
    if (picked !== null) return;
    setPicked(j);
    setResults((r) => Object.assign([...r], { [i]: j === it.a }));
  };
  const advance = () => {
    if (i < total - 1) {
      setI(i + 1);
      setPicked(null);
    } else {
      setFinished(true);
      onDone?.(score, total);
    }
  };

  return (
    <div className={styles.quiz}>
      <div className={styles.head}>
        <span className={styles.pill}>
          {label} {i + 1} de {total}
        </span>
        {bar}
        <span className={styles.small}>{certas}</span>
      </div>
      <div key={i} className={styles.qwrap}>
        <div className={styles.q} id={`${qid}-q`}>
          {it.q}
        </div>
        {it.src && <p className={styles.src}>{it.src}</p>}
      </div>
      <div className={`${styles.opts}${two ? ` ${styles.row2}` : ''}`} role="group" aria-labelledby={`${qid}-q`}>
        {it.o.map((t, j) => {
          const state = picked === null ? '' : j === it.a ? styles.right : j === picked ? styles.wrong : '';
          return (
            <button key={j} type="button" className={`${styles.opt} ${state}`} disabled={picked !== null} onClick={() => answer(j)}>
              <span>{t}</span>
              {picked !== null && j === it.a && (
                <>
                  <span aria-hidden="true" className={styles.mark}>✓</span>
                  <span className={styles.sr}> (resposta certa)</span>
                </>
              )}
              {picked !== null && j === picked && j !== it.a && (
                <>
                  <span aria-hidden="true" className={styles.mark}>✕</span>
                  <span className={styles.sr}> (sua resposta)</span>
                </>
              )}
            </button>
          );
        })}
      </div>
      <div aria-live="polite">
        {picked !== null && (
          <div className={`${styles.fb} ${right ? styles.good : styles.bad}`}>
            <b>{right ? 'Você acertou.' : 'Não foi essa.'}</b>
            <span>{it.why}</span>
          </div>
        )}
      </div>
      {picked !== null && (
        <button ref={next} type="button" className={styles.next} onClick={advance}>
          {i < total - 1 ? 'Próxima' : 'Ver resultado'}
        </button>
      )}
    </div>
  );
}
