import { useMemo, type KeyboardEvent } from 'react';
import { circuitFromExpression, describeBool, evaluateBool, layoutCircuit, safeParseBool, type BoolEnv, type BoolNode, type CircuitSource } from '../../lib/booleana';
import styles from './CircuitDiagram.module.css';

type Props = {
  expr: string | BoolNode;
  /** Input values. With it the wires and gates show live values; without it the drawing is plain. */
  env?: BoolEnv;
  /** Makes each input pill a button that flips that variable. Needs `env`. */
  onToggleInput?: (name: string) => void;
  /** Hide the S1, S2… names next to the gates. */
  hideNames?: boolean;
};

const INPUT_W = 66;

export function CircuitDiagram({ expr, env, onToggleInput, hideNames = false }: Props) {
  const parsed = typeof expr === 'string' ? safeParseBool(expr) : { node: expr };
  const node = parsed.node;
  const circuit = useMemo(() => (node ? circuitFromExpression(node) : null), [node]);
  if (!node || !circuit) return <p className={styles.error}>{parsed.error}</p>;

  const live = env !== undefined;
  const lay = layoutCircuit(circuit, { rightMargin: live ? 96 : 60 });
  const val = (s: CircuitSource) => (live ? evaluateBool(s.node, env) : 0);
  const rootVal = val(circuit.root);
  const wire = (v: number) => (live ? (v ? styles.on : styles.off) : styles.plain);
  const interactive = live && !!onToggleInput;
  const onKey = (name: string) => (e: KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onToggleInput?.(name);
    }
  };
  const label =
    `Circuito de S = ${describeBool(node)}` +
    (live ? `. Entradas: ${circuit.inputs.filter((i) => i.node.type === 'var').map((i) => `${i.label} = ${val(i)}`).join(', ')}. Saída S = ${rootVal}.` : '.');

  return (
    <div className={styles.scroll} tabIndex={0} role="group" aria-label="Diagrama do circuito">
      <svg
        className={styles.svg}
        viewBox={`0 0 ${lay.width} ${lay.height}`}
        style={{ minWidth: Math.min(lay.width, 480), maxWidth: Math.round(lay.width * 1.25) }}
        role={interactive ? 'group' : 'img'}
        aria-label={label}
      >
        {lay.wires.map((w, i) => (
          <path key={i} d={w.d} className={`${styles.wire} ${wire(val(w.from))}`} />
        ))}
        <path d={`M${lay.output.fromX},${lay.output.y}H${lay.output.wireTo}`} className={`${styles.wire} ${wire(rootVal)}`} />
        {lay.inputs.map(({ source, y }, i) => {
          const v = val(source);
          const pill = (
            <>
              <rect x={4} y={y - 14} width={INPUT_W - 12} height={28} rx={14} className={`${styles.pill} ${live && v ? styles.pillOn : ''}`} />
              <text x={4 + (INPUT_W - 12) / 2} y={y + 5} textAnchor="middle" className={styles.pillText}>
                {live ? `${source.label} = ${v}` : source.label}
              </text>
            </>
          );
          return interactive && source.node.type === 'var' ? (
            <g key={i} className={styles.pin} role="button" tabIndex={0} aria-pressed={v === 1} aria-label={`Entrada ${source.label}, valor ${v}`} onClick={() => onToggleInput!(source.label)} onKeyDown={onKey(source.label)}>
              <rect x={0} y={y - 25} width={INPUT_W - 4} height={50} fill="transparent" />
              {pill}
            </g>
          ) : (
            <g key={i}>{pill}</g>
          );
        })}
        {lay.gates.map(({ gate, shape, y, labelX }) => {
          const v = val(gate);
          return (
            <g key={gate.name}>
              <path d={shape.d} className={`${styles.gate} ${live && v ? styles.gateOn : ''}`} />
              {shape.back && <path d={shape.back} className={styles.back} />}
              {shape.bubbleX !== null && <circle cx={shape.bubbleX} cy={y} r={5} className={styles.bubble} />}
              {gate !== circuit.root && !hideNames && (
                <text x={labelX} y={y - 8} className={`${styles.gname} ${live && v ? styles.gnameOn : ''}`}>
                  {live ? `${gate.name} = ${v}` : gate.name}
                </text>
              )}
            </g>
          );
        })}
        <circle cx={lay.output.dotX} cy={lay.output.y} r={4} className={live ? (rootVal ? styles.dotOn : styles.dotOff) : styles.dotPlain} />
        <text x={lay.output.labelX} y={lay.output.y + 6} className={`${styles.out} ${live && rootVal ? styles.outOn : ''}`}>
          {live ? `S = ${rootVal}` : 'S'}
        </text>
      </svg>
    </div>
  );
}
