import { useState } from 'react';
import { GATES, gateOutput, type Bit, type GateKind } from '../../lib/booleana';
import { BitSwitches, type BitEnv } from '../BitSwitches/BitSwitches';
import { BoolExpression } from '../BoolExpression/BoolExpression';
import { BooleanTruthTable } from '../BooleanTruthTable/BooleanTruthTable';
import { CircuitDiagram } from '../CircuitDiagram/CircuitDiagram';
import styles from './GateDemo.module.css';

type Props = {
  gate: GateKind;
  /**
   * interruptores: switches in series (E) or in parallel (OU) with a lamp, as in aula 07.
   * porta: the gate symbol with live wires. Default: interruptores for E and OU, porta for the rest.
   */
  variant?: 'interruptores' | 'porta';
  initial?: BitEnv;
};

/** Switches, lamp and the series/parallel drawing of the legacy `portas` section. */
function SwitchCircuit({ parallel, a, b, on }: { parallel: boolean; a: Bit; b: Bit; on: boolean }) {
  const w = (live: boolean) => (live ? styles.on : styles.off);
  const sw = (x1: number, x2: number, y: number, closed: Bit, live: boolean, name: string) => (
    <g className={w(live)}>
      <line x1={x1} y1={y} x2={closed ? x2 : x2 - 6} y2={closed ? y : y - 20} className={styles.blade} />
      <circle cx={x1} cy={y} r={4} className={styles.pivot} />
      <circle cx={x2} cy={y} r={4} className={styles.contact} />
      <text x={(x1 + x2) / 2} y={y - 26} textAnchor="middle" className={styles.swName}>{name}</text>
    </g>
  );
  const lampY = parallel ? 117 : 84;
  const lamp = (
    <g>
      {on && <circle cx={300} cy={lampY} r={26} className={styles.glow} />}
      <circle cx={300} cy={lampY} r={15} className={on ? styles.bulbOn : styles.bulb} />
      <path d={`M293,${lampY - 7}L307,${lampY + 7}M307,${lampY - 7}L293,${lampY + 7}`} className={on ? styles.crossOn : styles.cross} />
    </g>
  );
  const battery = (x: number, y: number) => <path d={`M${x + 6},${y - 14}V${y + 14}M${x - 6},${y - 8}V${y + 8}`} className={`${styles.battery} ${w(on)}`} />;
  return (
    <svg className={styles.svg} viewBox={`0 0 340 ${parallel ? 172 : 162}`} role="img" aria-label={`Circuito com os interruptores A e B ${parallel ? 'em paralelo' : 'em série'} e uma lâmpada ${on ? 'acesa' : 'apagada'}`}>
      {parallel ? (
        <>
          <path d="M40,50H100M140,50H220" className={`${styles.wire} ${w(!!(on && a))}`} />
          <path d="M40,105H100M140,105H220" className={`${styles.wire} ${w(!!(on && b))}`} />
          <path d="M220,50V105M220,78H300V100M300,134V150H182M170,150H40V50" className={`${styles.wire} ${w(on)}`} />
          {sw(100, 140, 50, a, !!(on && a), 'A')}
          {sw(100, 140, 105, b, !!(on && b), 'B')}
          {battery(176, 150)}
        </>
      ) : (
        <>
          <path d="M40,50H100M140,50H190M230,50H300V67M300,101V140H182M170,140H40V50" className={`${styles.wire} ${w(on)}`} />
          {sw(100, 140, 50, a, on, 'A')}
          {sw(190, 230, 50, b, on, 'B')}
          {battery(176, 140)}
        </>
      )}
      {lamp}
    </svg>
  );
}

export function GateDemo({ gate, variant, initial = {} }: Props) {
  const def = GATES.find((g) => g.key === gate)!;
  const names = gate === 'NOT' ? ['A'] : ['A', 'B'];
  const [env, setEnv] = useState<BitEnv>(() => Object.fromEntries(names.map((n) => [n, initial[n] ?? 0])) as BitEnv);
  const full = Object.fromEntries(names.map((n) => [n, env[n] ?? 0])) as BitEnv;
  const on = gateOutput(gate, names.map((n) => full[n]!)) === 1;
  const series = gate === 'AND' || gate === 'OR';
  const shown = variant ?? (series ? 'interruptores' : 'porta');
  const flip = (n: string) => setEnv({ ...full, [n]: full[n] ? 0 : 1 });

  return (
    <div className={styles.demo}>
      <BitSwitches names={names} value={full} onChange={setEnv} prefix={shown === 'interruptores' ? 'Interruptor' : ''} />
      {shown === 'interruptores' && series ? (
        <SwitchCircuit parallel={gate === 'OR'} a={full.A!} b={full.B!} on={on} />
      ) : (
        <CircuitDiagram expr={def.expression} env={full} onToggleInput={flip} />
      )}
      <p className={`${styles.status}${on ? ` ${styles.statusOn}` : ''}`} role="status">
        <span className={`${styles.lamp}${on ? ` ${styles.lampOn}` : ''}`} aria-hidden="true" />
        <span>
          Lâmpada {on ? 'acesa' : 'apagada'}: S = <BoolExpression expr={def.expression} /> = {on ? 1 : 0}
        </span>
      </p>
      <BooleanTruthTable expr={def.expression} intermediate={false} current={full} onSelectRow={(e) => setEnv({ ...full, ...e })} />
    </div>
  );
}
