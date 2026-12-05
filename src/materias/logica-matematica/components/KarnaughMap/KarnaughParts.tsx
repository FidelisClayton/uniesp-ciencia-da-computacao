import type { CSSProperties, ReactNode } from 'react';
import { BoolExpression } from '@/materias/logica-matematica/components/BoolExpression/BoolExpression';
import { VF } from '@/components/VF/VF';
import { explainGroup, solveKarnaugh, type KarnaughGroup, type MapSize } from '../../lib/karnaugh';
import styles from './KarnaughParts.module.css';

export const GROUP_COLORS = 6;
/** CSS colour of the i-th group (needs a `.palette` ancestor, which the map and the term list both set). */
export const groupColor = (i: number) => `var(--kg${i % GROUP_COLORS})`;


/** Letter by letter reading of one group, as in the page's "A muda → sai". */
function Why({ n, group }: { n: MapSize; group: KarnaughGroup }) {
  return (
    <span className={styles.why}>
      {explainGroup(n, group).map((r) => (
        <span key={r.variable} className={r.changes ? styles.gone : undefined}>
          <span>
            {r.variable} {r.changes ? 'muda' : `fica ${r.value}`}
          </span>
          <i className={styles.arrow}>→</i>
          <span>{r.changes ? 'sai' : <BoolExpression expr={r.literal!} />}</span>
        </span>
      ))}
    </span>
  );
}

type TermsProps = {
  n: MapSize;
  ones: Iterable<number>;
  /** show only the first `count` groups (the walkthrough reveals them one by one) */
  count?: number;
  /** extra class on the list */
  className?: string;
};

/** The groups of the minimal solution, each with its colour, size, term and letter reading. */
export function KarnaughTerms({ n, ones, count, className }: TermsProps) {
  const solution = solveKarnaugh(n, ones);
  if (solution.expression === '0' || solution.expression === '1')
    return (
      <p className={styles.small}>
        {solution.expression === '0' ? (
          <>Nenhum <code>1</code> no mapa: <code>S = 0</code>.</>
        ) : (
          <>Todas as células têm <code>1</code>: <code>S = 1</code>.</>
        )}
      </p>
    );
  return (
    <ul className={`${styles.terms} ${styles.palette} ${className ?? ''}`}>
      {solution.groups.slice(0, count).map((g, i) => (
        <li key={g.term} className={styles.term} style={{ '--g': groupColor(i) } as CSSProperties}>
          <i className={styles.swatch} />
          <span>
            <b className={styles.termHead}>
              {g.size} {g.size === 1 ? 'célula' : 'células'} → <BoolExpression expr={g.term} />
            </b>
            <Why n={n} group={g} />
          </span>
        </li>
      ))}
    </ul>
  );
}

/** `S = <expression>`, announced when it changes. */
export function KarnaughResult({ expression, live = true }: { expression: string; live?: boolean }) {
  return (
    <p className={styles.result} aria-live={live ? 'polite' : undefined} aria-atomic="true">
      <span>S =</span>
      <span className={styles.exprScroll}>
        <BoolExpression expr={expression} />
      </span>
    </p>
  );
}

/** Truth table with one row per cell (rows numbered from 1 like the slides' S1, S2...). */
export function KarnaughTable({ n, ones, highlight, hidden }: { n: MapSize; ones: ReadonlySet<number>; highlight?: number; hidden?: ReadonlySet<number> }) {
  const vars = 'ABCD'.slice(0, n).split('');
  return (
    <div className={styles.tableWrap}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th scope="col">#</th>
            {vars.map((v) => (
              <th key={v} scope="col">{v}</th>
            ))}
            <th scope="col">S</th>
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: 1 << n }, (_, m) => (
            <tr key={m} className={m === highlight ? styles.src : undefined}>
              <td>{m + 1}</td>
              {vars.map((v, i) => (
                <td key={v}>{(m >> (n - 1 - i)) & 1}</td>
              ))}
              <td>{hidden?.has(m) ? '·' : <VF value={ones.has(m)} bit />}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** 2 / 3 / 4 variables switch. */
export function VariablePicker({ n, onChange, label = 'Número de variáveis' }: { n: MapSize; onChange: (n: MapSize) => void; label?: ReactNode }) {
  return (
    <div className={styles.pick} role="group" aria-label={typeof label === 'string' ? label : undefined}>
      {([2, 3, 4] as const).map((k) => (
        <button key={k} type="button" aria-pressed={n === k} onClick={() => onChange(k)}>
          {k} variáveis
        </button>
      ))}
    </div>
  );
}

