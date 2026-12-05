import { useState } from 'react';
import type { Bit } from '../../lib/booleana';
import styles from './BitSwitches.module.css';

export type BitEnv = Record<string, Bit>;

type Props = {
  /** One switch per name, in order. */
  names: string[];
  /** Controlled values. Leave out to let the component keep its own. */
  value?: BitEnv;
  defaultValue?: BitEnv;
  onChange?: (env: BitEnv) => void;
  /** Word before each name ("Interruptor A"). */
  prefix?: string;
};

/** Switches for input bits: 0 is desligado, 1 is ligado. */
export function BitSwitches({ names, value, defaultValue, onChange, prefix = '' }: Props) {
  const [own, setOwn] = useState<BitEnv>(defaultValue ?? {});
  const env = value ?? own;
  const flip = (n: string) => {
    const next = { ...env, [n]: env[n] ? 0 : 1 } as BitEnv;
    if (!value) setOwn(next);
    onChange?.(next);
  };
  return (
    <div className={styles.tg} role="group" aria-label="Entradas">
      {names.map((n) => (
        <button key={n} type="button" className={styles.sw} aria-pressed={env[n] === 1} aria-label={`Interruptor ${n}`} onClick={() => flip(n)}>
          <span className={styles.sk} aria-hidden="true"><i /></span>
          <b aria-hidden="true">{prefix ? `${prefix} ${n}` : n}</b>
          <output aria-hidden="true">{env[n] ? 1 : 0}</output>
        </button>
      ))}
    </div>
  );
}
