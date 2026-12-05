import { useEffect, useRef, useState, type ReactNode } from 'react';
import { boolVariables, evaluateBool, randomAssignment, safeParseBool, type BoolEnv, type Rng } from '../../lib/booleana';
import { BoolExpression } from '../BoolExpression/BoolExpression';
import styles from './ValueChallenge.module.css';

type Props = {
  expr: string;
  /** Source of the random values. Pass a seeded one (mulberry32) in stories and tests. Default: Math.random. */
  rng?: Rng;
  /** Fixed values instead of random ones (no "Outro desafio"). */
  values?: BoolEnv;
  /** Shown after the answer, e.g. the worked solution. */
  after?: ReactNode;
  onAnswer?: (env: BoolEnv, right: boolean) => void;
};

/** "Desafio de valores": random inputs, the student computes S, then checks. */
export function ValueChallenge({ expr, rng, values, after, onAnswer }: Props) {
  const parsed = safeParseBool(expr);
  const source = useRef<Rng>(rng ?? Math.random);
  const draw = () => (parsed.node ? randomAssignment(boolVariables(parsed.node), source.current) : {});
  // Without a seed the values are drawn after mount, so the server and client renders agree.
  const [env, setEnv] = useState<BoolEnv | null>(() => values ?? (rng ? draw() : null));
  const [picked, setPicked] = useState<number | null>(null);
  useEffect(() => {
    if (env === null) setEnv(draw());
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  if (!parsed.node) return <p className={styles.error}>{parsed.error}</p>;
  if (env === null) return <p className={styles.q}>Sorteando valores…</p>;

  const right = evaluateBool(parsed.node, env);
  const answered = picked !== null;
  const answer = (v: number) => {
    if (answered) return;
    setPicked(v);
    onAnswer?.(env, v === right);
  };
  const again = () => {
    setEnv(draw());
    setPicked(null);
  };

  return (
    <div className={styles.chal}>
      <p className={styles.q}>
        Com {Object.keys(env).sort().map((v, i) => (
          <span key={v}>{i ? ', ' : ''}<code>{v}={env[v]}</code></span>
        ))}, quanto vale <code>S = <BoolExpression expr={parsed.node} /></code>?
      </p>
      <div className={styles.opts} role="group" aria-label="Valor de S">
        {[0, 1].map((v) => (
          <button
            key={v}
            type="button"
            className={`${styles.opt}${answered && v === right ? ` ${styles.right}` : answered && v === picked ? ` ${styles.wrong}` : ''}`}
            disabled={answered}
            onClick={() => answer(v)}
          >
            S = {v}
            {answered && v === right && <span className={styles.sr}> (resposta certa)</span>}
            {answered && v === picked && v !== right && <span className={styles.sr}> (sua resposta)</span>}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {answered && (
          <div className={`${styles.fb} ${picked === right ? styles.good : styles.bad}`}>
            <b>{picked === right ? 'Certo.' : 'Ainda não.'}</b> <code>S = {right}</code>. {after}
          </div>
        )}
      </div>
      {!values && (
        <button type="button" className={styles.again} onClick={again}>
          Outro desafio
        </button>
      )}
    </div>
  );
}
