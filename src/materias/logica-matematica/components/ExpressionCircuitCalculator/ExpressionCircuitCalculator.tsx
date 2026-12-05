import { useId, useRef, useState } from 'react';
import { boolVariables, safeParseBool } from '../../lib/booleana';
import { LiveCircuit } from '../LiveCircuit/LiveCircuit';
import styles from './ExpressionCircuitCalculator.module.css';

type Props = {
  initial?: string;
};

const MAX_VARIABLES = 4;

/** Type any expression and see its circuit and truth table. */
export function ExpressionCircuitCalculator({ initial = '!(A+B)·C' }: Props) {
  const [text, setText] = useState(initial);
  const id = useId();
  const p = safeParseBool(text);
  const error = p.node ? (boolVariables(p.node).length > MAX_VARIABLES ? `Use no máximo ${MAX_VARIABLES} letras.` : null) : p.error;
  // keep showing the last good circuit while the student is mid-edit
  const good = useRef(error ? '' : text);
  if (!error) good.current = text;

  return (
    <div className={styles.calc}>
      <label htmlFor={id} className={styles.help}>
        Use as letras A, B, C, D. Use <code>+</code> <code>·</code> <code>^</code> e <code>!</code> (barra). Use parênteses para agrupar.
      </label>
      <input id={id} className={styles.input} value={text} autoComplete="off" spellCheck={false} onChange={(e) => setText(e.target.value)} aria-invalid={!!error} aria-describedby={`${id}-err`} />
      <div id={`${id}-err`} aria-live="polite">
        {error && <p className={styles.err}>{error}</p>}
      </div>
      {good.current && <LiveCircuit items={[{ expr: good.current }]} table="portas" />}
    </div>
  );
}
