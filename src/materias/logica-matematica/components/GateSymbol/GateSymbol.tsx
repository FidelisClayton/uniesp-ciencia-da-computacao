import { GATES, gateShape, type GateKind } from '../../lib/booleana';
import styles from './GateSymbol.module.css';

type Props = {
  gate: GateKind;
  /** Number of inputs. NOT always has one. */
  inputs?: number;
};

const LEAD = 14;
const X = 24;

/** The standard symbol of a gate; negated gates have the bubble on the output. */
export function GateSymbol({ gate, inputs = 2 }: Props) {
  const n = gate === 'NOT' ? 1 : inputs;
  const h = 4;
  const s = gateShape(gate, n, X, 0);
  const cy = s.height / 2 + h;
  const shape = gateShape(gate, n, X, cy);
  const width = shape.outX + LEAD + 4;
  const name = GATES.find((g) => g.key === gate)!.pt;
  return (
    <svg className={styles.svg} viewBox={`0 0 ${width} ${s.height + 2 * h}`} style={{ width: width * 1.6 }} role="img" aria-label={`Porta ${name}`}>
      {shape.pins.map((p, i) => (
        <path key={i} className={styles.lead} d={`M4,${p.y}H${p.x}`} />
      ))}
      <path className={styles.lead} d={`M${shape.outX},${cy}h${LEAD}`} />
      <path className={styles.body} d={shape.d} />
      {shape.back && <path className={styles.back} d={shape.back} />}
      {shape.bubbleX !== null && <circle className={styles.body} cx={shape.bubbleX} cy={cy} r={5} />}
    </svg>
  );
}
