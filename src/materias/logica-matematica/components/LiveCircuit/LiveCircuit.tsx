import { useState } from 'react';
import { boolVariables, safeParseBool, type Bit, type BoolNode } from '../../lib/booleana';
import { BitSwitches, type BitEnv } from '../BitSwitches/BitSwitches';
import { BoolExpression } from '../BoolExpression/BoolExpression';
import { BooleanTruthTable } from '../BooleanTruthTable/BooleanTruthTable';
import { CircuitDiagram } from '../CircuitDiagram/CircuitDiagram';
import styles from './LiveCircuit.module.css';

export type LiveCircuitItem = {
  expr: string;
  /** Heading above this circuit ("NAND"). */
  title?: string;
};

type Props = {
  /** One or more circuits that share the same input switches. */
  items: LiveCircuitItem[];
  initial?: BitEnv;
  /** Table under each circuit: none, only S, or one column per gate. */
  table?: 'none' | 'saida' | 'portas';
  /** Show "S = …" above each circuit. */
  showExpression?: boolean;
};

/** Input switches + live circuit(s) + truth table(s) kept in step (the legacy `group`). */
export function LiveCircuit({ items, initial = {}, table = 'portas', showExpression = true }: Props) {
  const parsed = items.map((it) => safeParseBool(it.expr));
  const nodes = parsed.flatMap((p) => (p.node ? [p.node] : []));
  const names = [...new Set(nodes.flatMap((n: BoolNode) => boolVariables(n)))].sort();
  const [env, setEnv] = useState<BitEnv>(() => Object.fromEntries(names.map((n) => [n, (initial[n] ?? 0) as Bit])));
  const full = Object.fromEntries(names.map((n) => [n, env[n] ?? 0])) as BitEnv;
  const flip = (n: string) => setEnv({ ...full, [n]: full[n] ? 0 : 1 });

  return (
    <div className={styles.live}>
      <BitSwitches names={names} value={full} onChange={setEnv} />
      <div className={styles.items}>
        {items.map((it, i) => (
          <div key={i} className={styles.item}>
            {it.title && <h4 className={styles.title}>{it.title}</h4>}
            {showExpression && parsed[i]!.node && (
              <p className={styles.expr}>
                S = <BoolExpression expr={parsed[i]!.node!} size="lg" />
              </p>
            )}
            <CircuitDiagram expr={it.expr} env={full} onToggleInput={flip} />
            {table !== 'none' && parsed[i]!.node && (
              <BooleanTruthTable expr={it.expr} intermediate={table === 'portas'} current={full} onSelectRow={(e) => setEnv({ ...full, ...e })} />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
